#!/usr/bin/env bash
set -Eeuo pipefail

# Resolve paths from this script so it can be launched from any working directory.
SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"
MAILER_DIR="$SCRIPT_DIR/@mailer"

# Refuse to clean a directory unless it contains the expected mailer source.
if [[ "$SCRIPT_DIR" == "/" || ! -f "$MAILER_DIR/go.mod" || ! -f "$MAILER_DIR/main.go" ]]; then
	printf 'Expected @mailer/go.mod and @mailer/main.go under %s; refusing to continue.\n' "$SCRIPT_DIR" >&2
	exit 1
fi

# Remove root entries other than Git metadata, the source folder, and this script.
while IFS= read -r -d '' entry; do
	rm -rf -- "$entry"
done < <(find "$SCRIPT_DIR" -mindepth 1 -maxdepth 1 \
	! -name '.git' \
	! -name '@mailer' \
	! -name 'produce-mailer.sh' \
	-print0)

# Move all mailer files, including hidden entries, to the parent directory.
shopt -s dotglob nullglob
for entry in "$MAILER_DIR"/*; do
	mv -- "$entry" "$SCRIPT_DIR/"
done

rmdir -- "$MAILER_DIR"
printf 'Mailer files are now in %s\n' "$SCRIPT_DIR"
