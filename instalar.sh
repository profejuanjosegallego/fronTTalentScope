#!/usr/bin/env bash
# HU-85: instalación paso a paso de TalentScope en Linux / Mac
set -e
cd "$(dirname "$0")"
echo "[1/4] Creando el entorno virtual .venv ..."
python3 -m venv .venv
echo "[2/4] Actualizando pip ..."
.venv/bin/python -m pip install --upgrade pip --quiet
echo "[3/4] Instalando dependencias ..."
.venv/bin/python -m pip install -r requirements.txt --quiet
.venv/bin/python -m pip install -e . --quiet
echo "[4/4] Corriendo los tests ..."
.venv/bin/python -m pytest -q
echo
echo "Listo. Activa el entorno con:  source .venv/bin/activate"
