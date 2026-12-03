"""
Punto de entrada único del proyecto.

    python -m talentscope.pipeline scraping    # necesita el portal levantado (ver README)
    python -m talentscope.pipeline excel
    python -m talentscope.pipeline reporte
    python -m talentscope.pipeline dashboard   # JSON para el dashboard en React (dashboard/)
    python -m talentscope.pipeline todo        # HU-88 (Squad D, Sprint 2)
"""
import argparse
import logging
from datetime import date

from talentscope.config import CARPETA_LOGS, DATA_RAW_EXCEL

log = logging.getLogger("talentscope")


def configurar_logging():  # HU-83 · Camilo
    # Crea la carpeta logs/ si no existe (si ya existe, no da error)
    CARPETA_LOGS.mkdir(exist_ok=True)
    # Un archivo por día, por ejemplo: talentscope_2026-11-12.log
    ruta_del_log = CARPETA_LOGS / f"talentscope_{date.today().isoformat()}.log"
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s %(levelname)s %(name)s: %(message)s",
        handlers=[
            logging.StreamHandler(),                              # a la pantalla
            logging.FileHandler(ruta_del_log, encoding="utf-8"),  # al archivo
        ],
    )
    return ruta_del_log


def etapa_scraping():
    from talentscope.limpieza.normalizadores import normalizar_ciudad, parsear_salario
    from talentscope.scraping import portal_scraper
    df = portal_scraper.scrapear()
    portal_scraper.guardar(df)
    con_skills = (df["skills"].fillna("") != "").sum()
    log.info("Scraping: %s ofertas, %s con skills -> data/processed/ofertas_crudas.csv", len(df), con_skills)
    # Vista previa de la limpieza (HU-15 la aplica al CSV en el Sprint 2)
    ciudades = df["ciudad"].map(normalizar_ciudad).value_counts().to_dict()                  # BUG-01
    con_salario = df["salario_texto"].map(lambda t: parsear_salario(t)[0] is not None).sum()  # HU-13
    log.info("%s variantes de ciudad quedan en %s: %s", df["ciudad"].nunique(), len(ciudades), ciudades)
    log.info("Salarios convertidos a número: %s de %s", con_salario, len(df))


def etapa_excel():
    from talentscope.excel import lector_encuestas as lector
    from talentscope.limpieza.normalizadores import (cargar_catalogo_skills, limpiar_experiencia,
                                                     limpiar_salarios, normalizar_skills)
    uniandina = lector.leer_encuesta_uniandina(DATA_RAW_EXCEL / "encuesta_salarial_uniandina_2026.xlsx")
    talentia = lector.leer_estudio_talentia(DATA_RAW_EXCEL / "estudio_salarios_talentia_Q3.xlsx")
    catalogo = cargar_catalogo_skills()
    for nombre, df in [("Uniandina", uniandina), ("Talentia", talentia)]:
        salarios = limpiar_salarios(df["salario_mensual_cop"])          # HU-33
        experiencia = limpiar_experiencia(df["anios_experiencia"])      # HU-33
        skills = df["skills"].map(lambda t: normalizar_skills(t, catalogo))  # HU-34
        log.info("Excel %s: %s filas, %s salarios numéricos, %s con experiencia, %s skills distintas",
                 nombre, len(df), salarios.notna().sum(), experiencia.notna().sum(),
                 skills.str.split("|").explode().nunique())
    egresados = lector.leer_egresados()                                  # HU-35
    lector.guardar_egresados(egresados)
    log.info("Excel egresados: %s filas limpias -> data/processed/egresados.csv", len(egresados))


def etapa_reporte():
    from talentscope.reportes.reporte_semanal import generar_reporte
    generar_reporte()


def etapa_dashboard():
    from talentscope.dashboard.exportar import exportar_todo
    exportar_todo()


ETAPAS = {"scraping": etapa_scraping, "excel": etapa_excel, "reporte": etapa_reporte, "dashboard": etapa_dashboard}


def main():
    configurar_logging()  # un solo lugar para configurar el logging
    parser = argparse.ArgumentParser(description="Pipeline TalentScope")
    parser.add_argument("etapa", choices=[*ETAPAS, "todo"])
    args = parser.parse_args()
    if args.etapa == "todo":
        raise NotImplementedError("HU-88 (Sprint 2): orquestar las tres etapas con manejo de errores")
    ETAPAS[args.etapa]()


if __name__ == "__main__":
    main()
