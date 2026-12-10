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
- El modelo conserva las fórmulas de `Nóminas R`, `Bases`, `Bases MV` y `Minutos`. Las hojas de calendario `2027 R` y `2027 MVR` se incorporan como datos precalculados, ya que sus resultados son estáticos para esta herramienta. Esta optimización se contrastó contra el libro completo en 16 escenarios, con coincidencia exacta en devengos, deducciones y líquido.
- Se han habilitado los turnos X1 a X10, que son los que tienen cobertura completa en las tablas auxiliares utilizadas por Nóminas R.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub.
2. Sube **todo el contenido de esta carpeta** a la raíz del repositorio, manteniendo la carpeta `assets`.
3. Entra en **Settings → Pages**.
4. Selecciona **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
5. Guarda los cambios y espera a que GitHub Pages publique la dirección.

No cambies los nombres de `workbook-data.json`, `app.js`, `styles.css` ni la carpeta `assets`, porque están enlazados desde la página.

## Licencia del motor

HyperFormula se distribuye bajo GPL-3.0-only. Revisa sus condiciones si se redistribuye o integra en otro producto.
