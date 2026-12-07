#!/usr/bin/env bash
set -Eeuo pipefail

# Resolve the deployed mailer and STARTTLS certificate paths beside this script.
APP_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"
BINARY_PATH="${MAILER_BINARY_PATH:-$APP_DIR/neupmailer}"
SUPERVISOR_CONF_DIR="${SUPERVISOR_CONF_DIR:-/etc/supervisor/conf.d}"
CERT_DIR="$APP_DIR/_cert"
CERT_FILE="$CERT_DIR/fullchain.pem"
KEY_FILE="$CERT_DIR/privkey.pem"
CERT_HOSTNAME="${SMTP_TLS_HOSTNAME:-$(hostname -f)}"

# Require the deployed binary and OpenSSL before changing service configuration.
if [[ ! -f "$BINARY_PATH" ]]; then
	printf 'Mailer binary not found: %s\n' "$BINARY_PATH" >&2
	exit 1
fi
if ! command -v openssl >/dev/null 2>&1; then
	printf 'OpenSSL is required to create the STARTTLS certificate.\n' >&2
	exit 1
fi
if [[ -z "$CERT_HOSTNAME" ]]; then
	printf 'Could not determine the SMTP certificate hostname; set SMTP_TLS_HOSTNAME.\n' >&2
	exit 1
fi

# Create a local self-signed STARTTLS certificate only if its pair is incomplete.
sudo mkdir -p "$CERT_DIR"
if [[ ! -s "$CERT_FILE" || ! -s "$KEY_FILE" ]]; then
	sudo openssl req -x509 -newkey rsa:2048 -nodes -sha256 -days 365 \
		-keyout "$KEY_FILE" \
		-out "$CERT_FILE" \
		-subj "/CN=$CERT_HOSTNAME" \
		-addext "subjectAltName=DNS:$CERT_HOSTNAME"
fi

# Grant only the low-port bind capability needed for SMTP port 25.
sudo setcap 'cap_net_bind_service=+ep' "$BINARY_PATH"

# Find the one Supervisor configuration that launches this exact binary.
shopt -s nullglob
config_files=("$SUPERVISOR_CONF_DIR"/*.conf)
matching_configs=()
for config_file in "${config_files[@]}"; do
	if sudo grep -Fqx "command=$BINARY_PATH" "$config_file"; then
		matching_configs+=("$config_file")
	fi
done

if [[ "${#matching_configs[@]}" -ne 1 ]]; then
	printf 'Expected one Supervisor config for %s; found %s. Certificate and capability are ready, but no service was restarted.\n' \
		"$BINARY_PATH" "${#matching_configs[@]}" >&2
	exit 1
fi

config_file="${matching_configs[0]}"
program_name="$(sudo awk -v expected="command=$BINARY_PATH" '
/^\[program:/ {
	section = $0
}
$0 == expected {
	sub(/^\[program:/, "", section)
	sub(/\]$/, "", section)
	print section
}' "$config_file")"

if [[ -z "$program_name" ]]; then
	printf 'Could not read a Supervisor program name from %s\n' "$config_file" >&2
	exit 1
fi

# Let the configured Supervisor service account read the certificate and private key.
service_user="$(sudo awk -v target="[program:$program_name]" '
$0 == target { in_target = 1; next }
/^\[/ { if (in_target) exit }
in_target && /^user=/ { sub(/^user=/, ""); print; exit }
' "$config_file")"
if [[ -n "$service_user" ]]; then
	service_group="$(id -gn "$service_user")"
	certificate_owner="$service_user:$service_group"
else
	certificate_owner="$(stat -c '%U:%G' "$BINARY_PATH")"
fi
sudo chown "$certificate_owner" "$CERT_DIR" "$CERT_FILE" "$KEY_FILE"
sudo chmod 750 "$CERT_DIR"
sudo chmod 644 "$CERT_FILE"
sudo chmod 640 "$KEY_FILE"

# Add or update the STARTTLS paths in this program's Supervisor environment.
sudo python3 - "$config_file" "$program_name" "$CERT_FILE" "$KEY_FILE" <<'PY'
import sys
from pathlib import Path

config_path = Path(sys.argv[1])
program_name, cert_file, key_file = sys.argv[2:]
lines = config_path.read_text().splitlines()
section_header = f"[program:{program_name}]"
in_target = False
environment_index = None
command_index = None

for index, line in enumerate(lines):
    stripped = line.strip()
    if stripped.startswith("[") and stripped.endswith("]"):
        if in_target:
            break
        in_target = stripped == section_header
        continue
    if in_target:
        if stripped.startswith("command="):
            command_index = index
        if stripped.startswith("environment="):
            environment_index = index

if not in_target and environment_index is None and command_index is None:
    # The target section may have ended before the loop's final check.
    found = any(line.strip() == section_header for line in lines)
    if not found:
        raise SystemExit(f"Supervisor section {section_header} not found")

cert_entry = f'SMTP_TLS_CERT_FILE="{cert_file}"'
key_entry = f'SMTP_TLS_KEY_FILE="{key_file}"'
if environment_index is not None:
    entries = [entry.strip() for entry in lines[environment_index].split("=", 1)[1].split(",") if entry.strip()]
    entries = [entry for entry in entries if not entry.startswith(("SMTP_TLS_CERT_FILE=", "SMTP_TLS_KEY_FILE="))]
    entries.extend((cert_entry, key_entry))
    lines[environment_index] = "environment=" + ",".join(entries)
elif command_index is not None:
    lines.insert(command_index + 1, "environment=" + cert_entry + "," + key_entry)
else:
    raise SystemExit(f"No command entry found in {section_header}")

config_path.write_text("\n".join(lines) + "\n")
PY

# Reload the changed environment and restart the mailer with STARTTLS enabled.
sudo supervisorctl reread
sudo supervisorctl update "$program_name"
sudo supervisorctl restart "$program_name"
printf 'STARTTLS certificate configured for %s using %s\n' "$CERT_HOSTNAME" "$CERT_FILE"
printf 'Note: this generated certificate is self-signed; use a publicly trusted certificate for production mail delivery.\n'
