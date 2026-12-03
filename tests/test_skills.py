"""HU-34 · Henry: unificar nombres de skills con el catálogo oficial."""
import pytest

from talentscope.limpieza.normalizadores import cargar_catalogo_skills, normalizar_skills


@pytest.fixture(scope="module")
def catalogo():
    return cargar_catalogo_skills()


def test_java_spring_con_barra(catalogo):
    assert normalizar_skills("java / spring", catalogo) == "Java|Spring Boot"


def test_coma_y_repetidos(catalogo):
    assert normalizar_skills("Python, python, SQL", catalogo) == "Python|SQL"


def test_separador_del_portal(catalogo):
    assert normalizar_skills("Docker|Git", catalogo) == "Docker|Git"


def test_vacio(catalogo):
    assert normalizar_skills(None, catalogo) is None
