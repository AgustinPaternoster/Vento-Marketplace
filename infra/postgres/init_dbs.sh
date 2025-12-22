#!/bin/bash
set -e

# Crea las 3 bases de datos requeridas por tu diagrama
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
    CREATE DATABASE auth_db;
    CREATE DATABASE catalog_db;
    CREATE DATABASE chat_db;
EOSQL