#!/usr/bin/env sh
set -eu

COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.prod.yml}"

if [ ! -f ".env.production" ]; then
  echo ".env.production is missing. Copy .env.production.example and edit it first."
  exit 1
fi

docker compose -f "${COMPOSE_FILE}" up -d --build postgres
docker compose -f "${COMPOSE_FILE}" --profile tools run --rm migrate

if [ "${RUN_SEED:-0}" = "1" ]; then
  docker compose -f "${COMPOSE_FILE}" --profile tools run --rm seed
fi

docker compose -f "${COMPOSE_FILE}" up -d --build app caddy
docker compose -f "${COMPOSE_FILE}" ps
