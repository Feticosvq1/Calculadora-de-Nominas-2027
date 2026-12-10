# Generador de nóminas 2027 · FETICO

Aplicación web estática basada en la hoja **Nóminas R** del libro de trabajo facilitado.

## Publicación
La web se publica con GitHub Pages desde la rama `main` y la carpeta raíz. El flujo de GitHub Actions ejecuta las pruebas de navegador en cada push.

## Pruebas
- Inicio del motor HyperFormula y carga del modelo completo.
- Cálculo inicial y actualización al cambiar parámetros.
- Cambio entre devengos y deducciones.
- Restauración de valores.
- Diseño móvil sin desbordamiento horizontal.

## Uso
Abre la web, introduce los datos laborales y del mes, y revisa el desglose. La herramienta es orientativa; contrasta siempre el resultado con la nómina emitida por la empresa.

## Modelo
El archivo `workbook-data.json` contiene las seis hojas del modelo: 2027 R, Minutos, Bases MV, Bases, 2027 MVR y Nóminas R. El motor calcula las fórmulas en el navegador.
