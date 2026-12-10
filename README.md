# Generador de Nóminas 2027 · FETICO Sindicato Moderno

Aplicación web estática que reproduce la hoja **«Nóminas R»** del libro facilitado, con una interfaz moderna adaptada a ordenador, tablet y móvil.

## Contenido

- `index.html`: estructura de la aplicación.
- `styles.css`: diseño corporativo FETICO.
- `app.js`: controles, validaciones de entrada, cálculo y desglose.
- `workbook-data.json`: modelo de cálculo con las fórmulas necesarias.
- `assets/logo-fetico-alargado.webp`: logotipo alargado oficial.
- `assets/logo-fetico-cuadrado.webp`: logotipo cuadrado oficial.
- `VALIDACION.md`: resumen de las comprobaciones realizadas.

## Funcionamiento

- Los cálculos se realizan en el navegador; los datos introducidos no se envían a ningún servidor.
- El motor de fórmulas HyperFormula 3.4.0 se carga desde jsDelivr y dispone de una segunda vía de carga desde unpkg.
- Es necesaria conexión a Internet para cargar ese motor la primera vez.
- El modelo conserva las fórmulas de `Nóminas R`, `Bases`, `Bases MV` y `Minutos`. Las hojas de calendario `2027 R` y `2027 MVR` se incorporan como datos precalculados, ya que sus resultados son estáticos para esta herramienta.
- La validación comparativa documentada recoge 17 escenarios del libro original. Además, GitHub Actions ejecuta 146 escenarios de regresión: las 120 combinaciones de turnos X1–X10 y meses, los nueve niveles de cobertura del seguro de salud (0–8 personas), las cinco opciones de antigüedad y 11 situaciones especiales, usando la misma configuración de HyperFormula que la web. Comprueba que no haya errores de fórmula en `Nóminas R!A1:F51` y que los tres totales sean numéricos. El escenario inicial también se contrasta con los importes de referencia del Excel original.
- Se han habilitado los turnos X1 a X10, que son los que tienen cobertura completa en las tablas auxiliares utilizadas por Nóminas R.

## Publicar en GitHub Pages

El repositorio está preparado para publicarse desde la rama `main` y la carpeta raíz (`/ (root)`) mediante **Settings → Pages → Deploy from a branch**.

No cambies los nombres de `workbook-data.json`, `app.js`, `styles.css` ni la carpeta `assets`, porque están enlazados desde la página.

## Licencia del motor

HyperFormula se distribuye bajo GPL-3.0-only. Revisa sus condiciones si se redistribuye o integra en otro producto.
