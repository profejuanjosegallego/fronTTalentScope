@echo off
REM HU-85: instalacion paso a paso de TalentScope en Windows
cd /d "%~dp0"
echo [1/4] Creando el entorno virtual .venv ...
python -m venv .venv || (echo No se encontro Python. Ver "Errores comunes" en el README. & exit /b 1)
echo [2/4] Actualizando pip ...
.venv\Scripts\python.exe -m pip install --upgrade pip --quiet
echo [3/4] Instalando dependencias ...
.venv\Scripts\python.exe -m pip install -r requirements.txt --quiet || exit /b 1
.venv\Scripts\python.exe -m pip install -e . --quiet || exit /b 1
echo [4/4] Corriendo los tests ...
.venv\Scripts\python.exe -m pytest -q
echo.
echo Listo. Activa el entorno con:  .venv\Scripts\activate
