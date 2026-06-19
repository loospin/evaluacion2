# Sistema de Registro de Solicitudes - TeslaSys Chile

Este proyecto consiste en una aplicacion web basica desarrollada para la Evaluacion Sumativa 2 de la asignatura Desarrollo Frontend. Permite el ingreso de solicitudes de soporte tecnico y su visualizacion dinamica en un listado inferior.

El desarrollo se enfoca en mantener una estructura lineal y limpia, utilizando la misma metodologia aplicada en los ejercicios practicos de clases anteriores.

## Requerimientos Implementados

1. Estructura HTML (index.html):
- Un menu superior estandar de navegacion con el nombre de la empresa y el perfil del usuario.
- Un formulario tradicional con entradas de texto para Nombre, Correo, Area de trabajo, una lista de seleccion para el Tipo de Solicitud y un area de texto para la Descripcion.
- Botones de accion que ejecutan las funciones de JavaScript a traves de la propiedad nativa onclick.
- Una tabla tradicional con bordes basicos para listar los elementos y un parrafo para mostrar el total de registros en tiempo real.

2. Estilos CSS (style.css):
- Diseno basado en bloques centrales alineados con el flujo normal de la pagina.
- Uso del color azul oscuro asignado a la marca TeslaSys Chile.
- Estilos aplicados de forma global a los elementos del formulario (input, select, textarea) para homogeneizar su tamano y visualizacion.

3. Logica JavaScript (script.js):
- Uso de variables globales y locales mediante la declaracion clasica var.
- Manejo de un arreglo de objetos obligatorio para el almacenamiento persistente en memoria durante la sesion.
- Validacion condicional simple (if-else) para corroborar que no existan campos vacios y asegurar la presencia del caracter arroba en el correo electronico.
- Manipulacion del DOM directa insertando texto y etiquetas a traves de la propiedad innerHTML dentro de un bucle for tradicional.

## Archivos del Proyecto

- index.html: Define la estructura general de la pagina.
- style.css: Define el aspecto visual y la paleta de colores.
- script.js: Contiene el algoritmo de validacion y el control de la tabla.
- IA_UTILIZADA.txt: Declaracion del uso de la herramienta de inteligencia artificial y el prompt utilizado para las mejoras.
- enlace_github.txt: Archivo de texto plano con el enlace al repositorio publico del proyecto.

## Instrucciones de Uso

Para ejecutar la aplicacion de forma local:
1. Descargar y descomprimir la carpeta del proyecto.
2. Hacer doble clic sobre el archivo index.html o arrastrarlo hacia la ventana de cualquier navegador web.
3. Completar los campos del formulario y presionar el boton para registrar. La informacion se vera reflejada inmediatamente en la tabla inferior.