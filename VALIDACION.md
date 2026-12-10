# Informe de validación · Nóminas R 2027

## Resultado general

- **17 escenarios únicos** contrastados entre el libro original y el modelo optimizado de la web.
- Están representados **los 10 turnos (X1–X10), los 12 meses y las cinco opciones de antigüedad**.
- En los 13 escenarios funcionales, los importes de devengos (F35), deducciones (F49) y líquido (F51) coinciden con el libro de referencia con una diferencia inferior a 0,01 €.
- En la zona completa de nómina `Nóminas R!A1:F51` no aparecen errores de fórmula. La mayor diferencia numérica observada entre motores fue inferior a 0,00000000002 €, debida a precisión de coma flotante y sin efecto en el redondeo monetario.
- Los cinco niveles de antigüedad se contrastaron adicionalmente; los tres totales coinciden con el libro de referencia.

## Escenarios funcionales

| Caso | Turno / mes | Comprobaciones principales |
|---|---|---|
| 01 | X1 · Enero | Caso base IB |
| 02 | X2 · Marzo | Festivos del mes anterior y domingos rotativos/no rotativos |
| 03 | X5 · Junio | Reducción de jornada al 50 % |
| 04 | X8 · Octubre | Reducción de jornada al 75 % |
| 05 | X10 · Febrero | Baja común de 3 días |
| 06 | X4 · Abril | Baja común de 12 días y tramos de prestación |
| 07 | X6 · Julio | Baja común de 25 días y tramos del 60 % / 75 % |
| 08 | X8 · Septiembre | Accidente laboral de 10 días |
| 09 | X3 · Noviembre | Maternidad/paternidad de 30 días |
| 10 | X7 · Diciembre | Festivos, vacaciones, domingos y pluses de los últimos seis meses |
| 11 | X9 · Mayo | Seguro de salud, plan de pensiones, horas extra, IRPF, edad, ECO, horas/días no retribuidos y pluses de seis meses |
| 12 | X10 · Agosto | Reducción al 80 %, baja de 7 días y datos del mes anterior |
| 13 | X1 · Febrero | Departamento OB, antigüedad inferior a un año y jornada al 100 % |

## Antigüedad

Se contrastaron las cinco opciones disponibles: «Menos 1 año», «Menos 2 años», «Más 2 años», «Más 3 años» y «Más 5 años». La opción «Más 5 años» ya está incluida en el caso base; las otras cuatro se añadieron como escenarios independientes. En todos los casos coinciden devengos, deducciones y líquido.

## Método de comparación y alcance

1. Se generaron copias de prueba del libro original para cada combinación de entradas.
2. Se recalculó el libro de referencia con LibreOffice Calc y se compararon sus resultados con el modelo exportado que utiliza la web.
3. Se compararon los tres totales de nómina y, para los 13 escenarios funcionales, la zona `Nóminas R!A1:F51` completa.
4. Se revisó que no hubiera errores de fórmula en las áreas recalculadas.

**Normalización necesaria para la prueba:** en el libro original, `Bases!Z14` está almacenada como texto (`18,75`), aunque se utiliza en una operación aritmética y el archivo conserva un resultado calculado numérico. Para que LibreOffice pudiera recalcular la copia de referencia sin devolver `#VALUE!`, se convirtió esa celda a número `18.75` únicamente en las copias temporales de prueba. El modelo web ya contiene ese dato como número. El archivo original del usuario no se modificó.

## Modelo web

- El libro completo contenía 62.678 fórmulas; el modelo web conserva 8.471 fórmulas dinámicas.
- Las hojas de calendario `2027 R` y `2027 MVR` se incorporan como valores precalculados; las hojas `Nóminas R`, `Bases`, `Bases MV` y `Minutos` mantienen sus fórmulas dinámicas.
- Se revisaron las fórmulas exportadas y no se encontraron referencias `#REF!` en ellas.
- Los 28 campos de entrada están definidos en la interfaz y enlazados a las celdas J correspondientes según el código de la aplicación.

## Limitaciones pendientes

La validación numérica anterior se ha ejecutado fuera del navegador, con LibreOffice como motor de referencia. En este entorno no ha sido posible ejecutar una prueba de extremo a extremo en Chromium con la descarga real de HyperFormula desde CDN; por tanto, no se certifica aquí el comportamiento de esa dependencia en todos los navegadores o redes. La página publicada sí ha sido accesible para el usuario, que ha confirmado que permite introducir datos. Se recomienda mantener la calculadora como herramienta orientativa y contrastar casos reales con la nómina emitida por la empresa.
