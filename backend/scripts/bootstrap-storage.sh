#!/bin/sh
set -eu

STORAGE_PATH="${STORAGE_PATH:-/storage}"
SEED_MARKER="${STORAGE_PATH}/.booknex-seeded"
BUNDLE_PATH="/app/bundled-storage"

mkdir -p "${STORAGE_PATH}"

if [ -d "${BUNDLE_PATH}" ]; then
	if [ ! -f "${SEED_MARKER}" ]; then
		echo "[bootstrap-storage] seeding ${STORAGE_PATH} from bundled storage"
		cp -a "${BUNDLE_PATH}/." "${STORAGE_PATH}/"
		touch "${SEED_MARKER}"
	else
		echo "[bootstrap-storage] storage already seeded, skipping"
	fi
else
	echo "[bootstrap-storage] no bundled storage found"
fi

exec node dist/main.js
