#!/bin/bash
set -e

SCRIPT_PATH="$( cd "$(dirname "$0")" >/dev/null 2>&1 ; pwd -P )"
cd ${SCRIPT_PATH}/../../

docker compose stop kotka
docker compose up -d elastic redis kotka-api
exec npm run start:kotka:local
