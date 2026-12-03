"""HU-83 · Camilo: el logging escribe en consola y en logs/talentscope_AAAA-MM-DD.log."""
from datetime import date

from talentscope import pipeline


def test_configurar_logging_crea_archivo_del_dia(tmp_path, monkeypatch):
    monkeypatch.setattr(pipeline, "CARPETA_LOGS", tmp_path)
    ruta = pipeline.configurar_logging()
    assert ruta == tmp_path / f"talentscope_{date.today().isoformat()}.log"
    assert ruta.exists()
