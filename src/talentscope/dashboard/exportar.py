"""
Genera los JSON que lee el dashboard:  python -m talentscope.pipeline dashboard

Cómo funciona:
  - Cada archivo de la carpeta talentscope/dashboard/datos/ tiene una función exportar()
    que devuelve un diccionario {nombre: DataFrame o dict o list}.
  - Este módulo los descubre solo (no hay que registrarlos) y escribe cada uno en
    dashboard/public/data/<nombre>.json
  - Al final escribe indice.json con la lista de archivos y la fecha.

Para agregar un JSON nuevo: crea tu propio archivo en datos/ (ej. datos/salario_ciudad.py)
con una función exportar(). Así nadie choca con nadie.
"""
import importlib
import json
import logging
import pkgutil
from datetime import datetime

import pandas as pd

from talentscope.config import RAIZ
from talentscope.dashboard import datos

log = logging.getLogger(__name__)
CARPETA_DATOS = RAIZ / "dashboard" / "public" / "data"


def a_json(valor):
    """DataFrame -> lista de filas; lo demás se deja igual. NaN y fechas quedan listos para JSON."""
    if isinstance(valor, pd.DataFrame):
        return json.loads(valor.to_json(orient="records", force_ascii=False, date_format="iso"))
    if isinstance(valor, pd.Series):
        return json.loads(valor.to_json(force_ascii=False, date_format="iso"))
    return valor


def exportar_todo(carpeta=CARPETA_DATOS) -> list[str]:
    carpeta.mkdir(parents=True, exist_ok=True)
    escritos, errores = [], []
    for modulo in pkgutil.iter_modules(datos.__path__):
        try:
            mod = importlib.import_module(f"{datos.__name__}.{modulo.name}")
            if not hasattr(mod, "exportar"):
                continue
            for nombre, valor in mod.exportar().items():
                ruta = carpeta / f"{nombre}.json"
                ruta.write_text(json.dumps(a_json(valor), ensure_ascii=False, indent=1), encoding="utf-8")
                escritos.append(nombre)
        except Exception as e:  # un exportador roto no tumba a los demás
            log.error("Dashboard: falló %s: %s", modulo.name, e)
            errores.append(modulo.name)
    indice = {"generado": datetime.now().replace(microsecond=0).isoformat(), "archivos": sorted(escritos), "errores": errores}
    (carpeta / "indice.json").write_text(json.dumps(indice, ensure_ascii=False, indent=1), encoding="utf-8")
    log.info("Dashboard: %s archivos JSON en dashboard/public/data/ (%s con error)", len(escritos), len(errores))
    return escritos
