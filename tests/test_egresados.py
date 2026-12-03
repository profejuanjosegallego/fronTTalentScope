"""HU-35 · Juan Stiven: limpiar la base de egresados."""
from talentscope.excel.lector_encuestas import leer_egresados
from talentscope.limpieza.normalizadores import a_booleano


def test_egresados_sin_duplicados_ni_documento():
    df = leer_egresados()
    assert len(df) == 120
    assert "Documento" not in df.columns
    assert list(df.columns) == ["programa", "fecha_grado", "empleado", "cargo", "salario"]


def test_empleado_solo_true_false_o_vacio():
    df = leer_egresados()
    assert set(df["empleado"].dropna().unique()) <= {True, False}
    assert df["empleado"].sum() == 64


def test_fechas_en_varios_formatos():
    assert leer_egresados()["fecha_grado"].isna().sum() == 0


def test_a_booleano():
    assert [a_booleano(x) for x in ["Sí", "SI", "no", "N/A", None]] == [True, True, False, None, None]
