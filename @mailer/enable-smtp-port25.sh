#!/usr/bin/env bash
set -Eeuo pipefail

# Resolve the deployed mailer binary from this script's directory.
APP_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"
BINARY_PATH="${MAILER_BINARY_PATH:-$APP_DIR/neupmailer}"
SUPERVISOR_CONF_DIR="${SUPERVISOR_CONF_DIR:-/etc/supervisor/conf.d}"

# Require the deployed binary before changing its Linux capabilities.
if [[ ! -f "$BINARY_PATH" ]]; then
	printf 'Mailer binary not found: %s\n' "$BINARY_PATH" >&2
	exit 1
fi

# Grant only the low-port bind capability needed for SMTP port 25.
sudo setcap 'cap_net_bind_service=+ep' "$BINARY_PATH"

# Find the Supervisor configuration that launches this binary.
shopt -s nullglob
config_files=("$SUPERVISOR_CONF_DIR"/*.conf)
matching_configs=()
for config_file in "${config_files[@]}"; do
	if sudo grep -Fqx "command=$BINARY_PATH" "$config_file"; then
		matching_configs+=("$config_file")
	fi
done

if [[ "${#matching_configs[@]}" -ne 1 ]]; then
	printf 'Expected one Supervisor config for %s; found %s. Capability was set, but no service was restarted.\n' \
		"$BINARY_PATH" "${#matching_configs[@]}" >&2
	exit 1
fi

# Extract the generated Supervisor program name from the matching config section.
program_name="$(sudo awk -v expected="command=$BINARY_PATH" '
/^\[program:/ {
	section = $0
}
$0 == expected {
	sub(/^\[program:/, "", section)
	sub(/\]$/, "", section)
	print section
}' "${matching_configs[0]}")"

if [[ -z "$program_name" ]]; then
	printf 'Could not read a Supervisor program name from %s\n' "${matching_configs[0]}" >&2
	exit 1
fi

# Restart the discovered service so the process starts with the new capability.
sudo supervisorctl restart "$program_name"
