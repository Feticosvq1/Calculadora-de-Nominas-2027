# Informe de validación · Nóminas R 2027

## Resultado general

- **16 escenarios completos** comparados contra el libro original con sus fórmulas.
- **10 turnos distintos** (X1–X10) y **los 12 meses** representados.
- En todos los casos, los importes de **devengos (F35), deducciones (F49) y líquido (F51)** coinciden exactamente con el libro de referencia: diferencia 0,00 €.
- No se detectaron errores de fórmula en ninguna de las seis hojas del modelo en los escenarios comparados.

## Escenarios de cálculo

| Caso | Turno / mes | Comprobaciones principales |
|---|---|---|
| 01 | X1 · Enero | Caso base IB |
| 02 | X2 · Marzo | Festivos del mes anterior y domingos rotativos/no rotativos |
| 03 | X5 · Junio | Reducción de jornada al 50 % |
| 04 | X8 · Octubre | Reducción de jornada al 75 % |
| 05 | X10 · Febrero | Baja común de 3 días |
| 06 | X4 · Abril | Baja común de 12 días y tramos de prestación |
| 07 | X6 · Julio | Segunda baja de 25 días y tramos del 60 % / 75 % |
| 08 | X8 · Septiembre | Accidente laboral de 10 días |
| 09 | X3 · Noviembre | Maternidad/paternidad de 30 días |
| 10 | X7 · Diciembre | Festivos, vacaciones, domingos y pluses de los últimos seis meses |
| 11 | X9 · Mayo | Seguro de salud, plan de pensiones, horas extra, IRPF, edad, ECO, horas/días no retribuidos y pluses de seis meses |
| 12 | X10 · Agosto | Reducción al 80 %, baja de 7 días y datos del mes anterior |
| 13 | X1 · Febrero | Departamento OB, antigüedad inferior a un año y jornada al 100 % |

### Comprobación adicional de antigüedad

También se probaron las cinco opciones de antigüedad: «Menos 1 año», «Menos 2 años», «Más 2 años», «Más 3 años» y «Más 5 años». Las cuatro alternativas no predeterminadas se compararon también con el modelo optimizado y coincidieron en los tres totales.

## Comparación del modelo optimizado

Para aligerar el motor del navegador, las hojas de calendario `2027 R` y `2027 MVR` se han convertido en valores precalculados. El modelo completo contenía 62.678 fórmulas; el modelo web conserva 8.471 fórmulas dinámicas. Se repitieron los 16 escenarios con esta versión optimizada y los tres totales de nómina coincidieron exactamente en todos ellos.

Además, se revisaron las 8.471 fórmulas del modelo exportado: no se encontraron errores de sintaxis ni referencias `#REF!` en fórmulas. Se normalizó `Bases!Z14`, que en el archivo fuente estaba guardada como texto (`18,75`) aunque se utiliza en operaciones aritméticas; en el modelo web queda como valor numérico (18,75).

## Pruebas de interfaz

Pruebas automatizadas en Chromium con motor de cálculo simulado para aislar la interfaz:

- 28 controles de entrada presentes y enlazados a su celda correspondiente.
- Conversión del porcentaje de jornada (por ejemplo, 65 % → 0,65) y del selector de seguro de salud.
- Desplegable de turnos limitado a X1–X10.
- Cambio entre devengos y deducciones.
- Restauración de los valores iniciales.
- Botón de impresión / guardar PDF conectado.
- Vista móvil a 390 px sin desbordamiento horizontal.
- Sin errores JavaScript en consola.

**Nota de alcance:** la validación numérica se hizo con LibreOffice Calc como motor de referencia, comparando el modelo optimizado contra el libro completo. La prueba de navegador verificó la interfaz y el mapeo de los 28 campos con un motor simulado; la descarga de HyperFormula desde CDN depende de la conexión del navegador al publicar la web.
