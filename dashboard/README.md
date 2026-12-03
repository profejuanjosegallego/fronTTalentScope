# Dashboard TalentScope (React + Vite + Chart.js)

Muestra los indicadores del proyecto en el navegador. Python calcula; React solo lee archivos JSON.

```
Python (pipeline dashboard)  ──>  dashboard/public/data/*.json  ──>  React (widgets)
```

## Correrlo

Necesitas Node.js 18 o más nuevo (`node -v`).

```bash
# 1. Desde la raíz del proyecto, con el .venv activado: genera los JSON
python -m talentscope.pipeline dashboard

# 2. Entra a la carpeta del dashboard e instala (solo la primera vez)
cd dashboard
npm install

# 3. Enciéndelo y abre http://localhost:5173
npm run dev
```

Cada vez que guardas un archivo .jsx, el navegador se actualiza solo.

## Dónde está cada cosa

| Carpeta | Qué hay |
|---|---|
| `public/data/` | Los JSON que genera Python. No se editan a mano. |
| `src/widgets/` | **Un archivo por estudiante.** Aquí trabajas tú. `KpisResumen.jsx` y `TopSkills.jsx` son ejemplos terminados. |
| `src/tareas/` | Las HU que no son un widget (contrato, pipeline, menú, tema, estados, publicación). |
| `src/componentes/` | Piezas comunes: `Tarjeta`, `ConDatos`, `Menu`, `TemaToggle`. |
| `src/datos/` | `useDatos("nombre")` lee un JSON; `graficos.js` configura Chart.js; `formato.js` formatea pesos y porcentajes. |
| `src/paginas/` | Qué widget va en qué página. La página **Equipo** muestra el avance. |

## Cómo hacer tu widget

1. Abre tu archivo en `src/widgets/` (arriba tiene tu HU, criterios y pistas).
2. Si tu HU necesita un JSON nuevo, crea tu exportador en `src/talentscope/dashboard/datos/<nombre>.py`
   con una función `exportar()` que devuelva `{"nombre_json": DataFrame}` y corre `python -m talentscope.pipeline dashboard`.
3. Copia la estructura de `TopSkills.jsx`: `useDatos` → `ConDatos` → tu gráfico o tabla.
4. Cuando cumplas los criterios, cambia `estado: "listo"` en el `meta` de tu archivo.
5. `npm run build` debe terminar sin errores antes de abrir el PR.
