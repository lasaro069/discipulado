# Plan de Implementación: Integración de la Biblia Reina-Valera 1960

Añadiremos un lector interactivo de la Biblia Reina-Valera 1960 directamente en la landing page. La Biblia se cargará dinámicamente desde el archivo `Reina-Valera-1960.xml` mediante JavaScript y se presentará en una interfaz premium a pantalla completa.

## Cambios Propuestos

### 1. Botón de Apertura en el Header
- Agregaremos un enlace de navegación "Biblia" en el menú principal (`nav-menu`) antes de "Contacto".
- Agregaremos un botón "Leer Biblia" con estilo de botón secundario en las acciones del header (`header-actions`) antes del botón principal de contacto ("Comenzar hoy").

### 2. Contenedor de la Biblia (Modal a Pantalla Completa)
Crearemos un modal interactivo (`#bible-modal`) que conste de:
- **Barra de navegación/filtro**: Selectores de Libro (Génesis a Apocalipsis) y Capítulo.
- **Buscador de versículos**: Campo de búsqueda rápida que permita buscar palabras clave en toda la Biblia.
- **Área de lectura**: Un contenedor optimizado para lectura con tipografía elegante y espaciado generoso.
- **Indicador de carga**: Un spinner visual que se muestra mientras se parsea el archivo XML (4.8MB).

### 3. Lógica de Carga y Parseo (JavaScript)
- Implementaremos la carga del XML bajo demanda mediante `fetch()` cuando el usuario abra el lector por primera vez.
- Usaremos `DOMParser` para estructurar los libros, capítulos y versículos.
- Almacenaremos en memoria el documento parseado para búsquedas instantáneas y cambios de capítulo rápidos.

---

## Modificaciones de Archivos

### [MODIFY] [index.html](file:///d:/PROYECTOS/discipulado/index.html)
- Añadir el botón en el header y en el menú de navegación.
- Añadir la estructura HTML del modal del lector de la Biblia (`#bible-modal`) al final del archivo.

### [MODIFY] [styles.css](file:///d:/PROYECTOS/discipulado/styles.css)
- Estilos para el botón de la Biblia en el header.
- Estilos para el lector de la Biblia (diseño a pantalla completa, controles de navegación, caja de búsqueda, tipografía de lectura y visor de resultados).

### [MODIFY] [app.js](file:///d:/PROYECTOS/discipulado/app.js)
- Eventos para abrir y cerrar el modal de la Biblia.
- Lógica de descarga y parseo de `Reina-Valera-1960.xml`.
- Funciones para renderizar dinámicamente los libros y capítulos seleccionados.
- Buscador interactivo por palabra clave en toda la Biblia con resaltado de resultados.

---

## Plan de Verificación

### Verificación Manual
- Comprobar que el botón "Leer Biblia" aparece en el header antes del botón de contacto.
- Hacer clic en el botón y verificar que el lector de la Biblia se carga correctamente.
- Cambiar de libros y capítulos para comprobar que el texto se actualice al instante.
- Probar el buscador escribiendo palabras como "amor" o "fe" y verificar los versículos devueltos.
