#!/usr/bin/env sh
set -eu

COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.prod.yml}"
BACKUP_DIR="${BACKUP_DIR:-backups}"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"
POSTGRES_DB="${POSTGRES_DB:-hanaon}"
POSTGRES_USER="${POSTGRES_USER:-hanaon}"
OUTPUT_FILE="${BACKUP_DIR}/hanaon-${TIMESTAMP}.sql.gz"

mkdir -p "${BACKUP_DIR}"

docker compose -f "${COMPOSE_FILE}" exec -T postgres \
  pg_dump -U "${POSTGRES_USER}" "${POSTGRES_DB}" \
  | gzip > "${OUTPUT_FILE}"

echo "Created ${OUTPUT_FILE}"
