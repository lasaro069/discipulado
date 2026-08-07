# Plan de Implementación: Panel de Administración (CRUD de Prédicas)

Agregaremos un sistema de administración básico para actualizar dinámicamente la información de la landing page (comenzando por las Prédicas) a través de un login y un panel CRUD persistido en `localStorage`.

---

## Estructura Propuesta

### 1. Nueva Página de Administración (`admin.html`)
Un portal administrativo que contendrá:
- **Vista de Login**: Tarjeta de acceso elegante (usuario: `admin`, contraseña: `admin`).
- **Vista de Dashboard**: Panel de control visible únicamente después de iniciar sesión.
  - Tabla interactiva con el listado de prédicas actuales.
  - Botones de acción rápido: **Crear nueva prédica**, **Editar** y **Eliminar**.
  - Formulario modal emergente para el ingreso/edición de datos de prédicas (Título, Predicador, Serie, Duración, Fecha, Categoría, Descripción).

### 2. Persistencia Dinámica en `localStorage`
- En el primer inicio, si no existen datos en `localStorage`, se inicializarán con las 3 prédicas predeterminadas.
- Toda operación de inserción, edición y eliminación en `admin.html` actualizará el objeto `localStorage.getItem('sermons')`.

---

## Archivos a Modificar y Crear

### [MODIFY] [index.html](file:///d:/PROYECTOS/discipulado/index.html)
- Añadir un enlace discreto de acceso de administrador en el menú del footer (ej. "Acceso Admin" que redirige a `admin.html`).
- Eliminar el código estático de las tarjetas de prédicas en el contenedor `#sermons-grid` para que el script `app.js` las inserte dinámicamente desde la fuente de datos.

### [NEW] [admin.html](file:///d:/PROYECTOS/discipulado/admin.html)
Interfaz del panel de administrador que maneja los estados de login y la tabla CRUD de gestión.

### [NEW] [admin.css](file:///d:/PROYECTOS/discipulado/admin.css)
Estilos del login card, tablas de administración, botones de acción (Editar, Crear, Eliminar) y alineaciones del panel de control, integrados con las variables CSS del sitio.

### [MODIFY] [app.js](file:///d:/PROYECTOS/discipulado/app.js)
- Cargar las prédicas desde `localStorage` al iniciar la página.
- Renderizar de forma dinámica las tarjetas de prédicas en `#sermons-grid` aplicando los filtros correctamente.
- Mantener los datos mockeados en `sermonsData` sincronizados para el reproductor modal.

### [NEW] [admin.js](file:///d:/PROYECTOS/discipulado/admin.js)
Lógica del panel de administración:
- Autenticación simulada del administrador.
- Cargar, guardar, editar y borrar prédicas del `localStorage`.
- Formulario de edición/creación con validaciones interactivas.

---

## Plan de Verificación

### Verificación Manual
1. Acceder a `admin.html` e intentar ingresar con credenciales incorrectas.
2. Ingresar con `admin` / `admin` y verificar el acceso al dashboard.
3. Crear una nueva prédica y validar que aparezca en la lista de administración.
4. Volver a `index.html`, comprobar que la nueva prédica se renderice en la sección correspondiente y funcione en el modal.
5. Editar y eliminar la prédica en `admin.html` y confirmar que los cambios se reflejen inmediatamente en la landing page.
