import pandas as pd

from talentscope.reportes.graficos import barras_top_skills


def test_barras_top_skills_crea_png(tmp_path):
    top = pd.DataFrame({"skill": ["A", "B"], "ofertas": [5, 3]})
    ruta = barras_top_skills(top, tmp_path)
    assert ruta.exists()
    assert ruta.suffix == ".png"

    

def test_boxplot_salarios_crea_png(tmp_path):  # HU-81 · Santiago Posada
    from talentscope.reportes.graficos import boxplot_salarios
    encuestas = pd.DataFrame({"rol": ["A", "A", "B", "B"], "salario_mensual_cop": [3e6, 4e6, 6e6, 7e6]})
    ruta = boxplot_salarios(encuestas, tmp_path)
    assert ruta.name == "salarios_por_rol.png" and ruta.exists()
