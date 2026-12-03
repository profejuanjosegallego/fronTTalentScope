# TalentScope · Observatorio del mercado laboral tech

**Cliente:** Red de Empleabilidad Universitaria (ficticio)
**Proveedor:** DataNexo S.A.S. (ustedes)
**Estado:** en curso · versión 0.4.0 · Sprint 1 cerrado (clase 8, 19 nov 2026)

## El problema del cliente

La oficina de empleabilidad quiere responder cada semana tres preguntas:

1. ¿Qué habilidades están pidiendo las empresas para cargos de tecnología?
2. ¿Cuánto se paga por cada rol, ciudad y nivel de experiencia?
3. ¿Qué tan alineados están nuestros programas académicos con eso?

Hoy lo hacen a mano: copian ofertas de portales de empleo y juntan Excel que les mandan
universidades aliadas y consultoras, cada uno en un formato distinto. Tardan dos días por semana.

## Lo que hay al cerrar el Sprint 1

Las 24 HU del Sprint 1 están integradas y **pytest queda en verde (62 tests)**.

| Módulo | Qué hace hoy | HU |
|---|---|---|
| `scraping/portal_scraper.py` | Recorre las 6 páginas (118 ofertas), entra al detalle de cada una, respeta robots.txt, pausa, timeout y 3 reintentos | HU-10, HU-11, HU-12, BUG-04 |
| `limpieza/normalizadores.py` | Ciudad, salario, fecha, salarios y experiencia en texto, catálogo de skills | BUG-01, HU-13, HU-14, HU-33, HU-34 |
| `excel/lector_encuestas.py` | Uniandina, Talentia (una hoja por ciudad) y egresados limpios | BUG-02, HU-31, HU-35 |
| `analisis/indicadores.py` | Top de skills, salarios por rol y experiencia, ciudad × modalidad, empleabilidad, salario por skill | HU-50 a HU-54 |
| `reportes/` | Excel semanal con 9 hojas, 2 gráficos y salarios.xlsx en `reportes/AAAA-MM-DD/` | BUG-03, HU-80 a HU-82, HU-84 |
| `pipeline.py` | Etapas `scraping`, `excel` y `reporte` con logging a consola y archivo | HU-83 |
| `instalar.bat` / `instalar.sh` | Instalación en un paso | HU-85 |

Pendiente para el Sprint 2: `pipeline todo` (HU-88) y que los indicadores lean los datos reales
en vez de `data/sample/` (HU-15, HU-40, HU-60).

## Instalación (HU-85)

**Windows:** doble clic en `instalar.bat` o, en una terminal dentro de la carpeta del proyecto:

```bat
instalar.bat
```

**Linux / Mac:**

```bash
bash instalar.sh
```

El script crea el `.venv`, actualiza pip, instala las dependencias y corre `pytest`.
Al final debe decir **62 passed**.

## Cómo correrlo

Necesitas **dos terminales** con el `.venv` activado (`.venv\Scripts\activate` en Windows).

```bash
# Terminal 1: el portal de empleos simulado (déjala abierta)
python -m http.server 8000 --directory portal_mock

# Terminal 2: las tres etapas, en orden
python -m talentscope.pipeline scraping   # data/processed/ofertas_crudas.csv (118 ofertas)
python -m talentscope.pipeline excel      # data/processed/egresados.csv (120 egresados)
python -m talentscope.pipeline reporte    # reportes/AAAA-MM-DD/ con Excel y gráficos
```

Cada corrida deja su registro en `logs/talentscope_AAAA-MM-DD.log`.

## Dashboard (Sprint 2)

El dashboard en React está en [`dashboard/`](dashboard/README.md). Resumen:

```bash
python -m talentscope.pipeline dashboard   # genera dashboard/public/data/*.json
cd dashboard && npm install && npm run dev # abre http://localhost:5173
```

## Errores comunes (HU-85)

| Lo que ves | Por qué pasa | Qué hacer |
|---|---|---|
| `"python" no se reconoce como un comando` | Python no está en el PATH | Reinstala Python marcando *Add python.exe to PATH*, o usa `py` en vez de `python` |
| `No module named talentscope` (aunque pytest sí pase) | No activaste el `.venv`, o falta `pip install -e .` | `.venv\Scripts\activate`, luego `python -m pip install --upgrade pip` y `pip install -e .` |
| `pip install -e .` falla con *setup.py not found* | pip viejo (el que trae Python 3.10) | `python -m pip install --upgrade pip` |
| `No se pudo descargar ... después de 3 intentos` | El portal no está levantado | Abre la terminal 1 con `python -m http.server 8000 --directory portal_mock` |
| `PermissionError` al guardar un .xlsx | El Excel está abierto | Ciérralo y vuelve a correr la etapa |
| `activate` no se puede ejecutar en PowerShell | Política de ejecución de scripts | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` o usa cmd |

## Estructura

```
talentscope/
├── portal_mock/            Portal EmpleosTech simulado (HTML estático) para scraping
├── data/
│   ├── raw/excel/          Excel tal como los mandan los aliados (¡no editarlos a mano!)
│   ├── referencia/         Catálogo de skills y planes de estudio
│   ├── sample/             Datos LIMPIOS de ejemplo que cumplen el contrato
│   └── processed/          Salidas del pipeline (no se versionan)
├── src/talentscope/        Código Python
├── tests/                  pytest
├── api/                    API Spring Boot (la crea el Squad C, HU-65 y HU-66)
└── docs/                   Onboarding, contrato de datos, backlog
```

## Cómo trabajamos

- Lean primero [`docs/ONBOARDING.md`](docs/ONBOARDING.md).
- El backlog está en [`docs/BACKLOG.md`](docs/BACKLOG.md).
- Los squads se comunican a través del [contrato de datos](docs/CONTRATO_DATOS.md). Si necesitan cambiarlo, se negocia en el refinamiento, no por WhatsApp.

## Scraping responsable

Un scraper que descarga todo lo más rápido posible puede saturar un sitio y hacer que nos bloqueen. Si el portal nos bloquea, el proyecto se queda sin su fuente principal de datos. Por eso hacemos tres cosas:

- **robots.txt**: antes de descargar, leemos qué permite el sitio (con `urllib.robotparser`). Un sitio tiene derecho a decir qué páginas se pueden visitar, y respetarlo es parte de hacer scraping de forma ética. Si una página está prohibida (por ejemplo `/admin/`), no la descargamos y mostramos un aviso.
- **Pausa**: esperamos `PAUSA_SEGUNDOS` (0.1 s por defecto, en `config.py`) entre páginas para no saturar el servidor. Si el `robots.txt` pide una pausa distinta con `Crawl-delay`, usamos esa.
- **User-Agent**: nos identificamos como `TalentScopeBot` (`USER_AGENT` en `config.py`) para que el dueño del sitio sepa quiénes somos y pueda contactarnos si hay un problema.

Para comprobarlo: `pytest -k robots`.

## Logging (HU-83)

En cada archivo:

    import logging
    log = logging.getLogger(__name__)

- `log.info(...)` para lo normal ("Scraping: 118 ofertas").
- `log.warning(...)` para lo raro que no detiene el programa ("Ciudad no reconocida").
- `log.error(...)` cuando algo falló.

No uses `print`. Los logs quedan en `logs/talentscope_AAAA-MM-DD.log`.
