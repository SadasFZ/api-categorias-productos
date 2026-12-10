# Guía sencilla para explicar la API

Esta guía sirve para preparar el video de la actividad. Usa tus propias palabras y muestra el funcionamiento real del proyecto.

## Antes de grabar

1. Abre XAMPP e inicia MySQL.
2. En la carpeta del proyecto ejecuta `pnpm install` si acabas de descargarlo y `pnpm dev` para iniciar la API.
3. Abre `http://localhost:3000/api/docs`.
4. No muestres el archivo `.env` ni escribas contraseñas durante la grabación. Ese archivo contiene la configuración local de la base de datos.

## Orden sugerido y guion

### 1. Presentación

> Hola, voy a presentar una API REST hecha con Node.js y Express. Sirve para administrar categorías y productos. Cada producto pertenece a una categoría, por eso las dos tablas están relacionadas.

### 2. Base de datos y configuración

Muestra `models/CategoryModel.js` y `models/ProductModel.js`.

> La tabla Category guarda el nombre y la descripción de la categoría. La tabla Product guarda el nombre, precio, stock y la clave de su categoría. En los modelos se define que una categoría puede tener varios productos y que cada producto pertenece a una categoría. La relación se conecta mediante `categoryId`.

Después muestra `db/conexion.js` y `config/config.js`, sin abrir `.env`.

> La conexión usa Sequelize y MySQL. Los valores de conexión se leen desde variables de entorno para no escribir credenciales directamente en el código. Al iniciar, el servidor comprueba la conexión y sincroniza los modelos con la base de datos.

### 3. Organización del proyecto

Muestra `index.js`, `router/apiRouter.js`, `controllers/` y `models/`.

> El archivo index configura Express, permite leer solicitudes JSON y conecta la aplicación con las rutas. El router relaciona cada dirección y método HTTP con su función. Los controladores contienen las operaciones y los modelos representan las tablas.

### 4. Operaciones de la API

Muestra `router/apiRouter.js` y explica que se usan los métodos HTTP:

- `GET` consulta registros.
- `POST` crea un registro.
- `PUT` y `PATCH` actualizan un registro.
- `DELETE` elimina un registro.

> Hay estas operaciones para categorías y también para productos. Por ejemplo, `GET /api/products` lista productos, `POST /api/products` crea uno y `DELETE /api/products/:id` elimina el producto cuyo identificador se envía en la dirección.

Si te preguntan por `await`:

> `await` espera a que termine la operación con la base de datos antes de continuar y enviar la respuesta.

### 5. Validación y errores

Muestra una validación de los controladores, sin intentar memorizar el código línea por línea.

> Antes de guardar, la API revisa datos como el nombre, el precio, el stock y el identificador de categoría. Si los datos no son válidos devuelve 400. Si el registro no existe devuelve 404. Una categoría con productos asociados no se elimina y devuelve 409. Para una falla no prevista se devuelve 500.

### 6. Swagger y demostración

Abre `http://localhost:3000/api/docs` y muestra uno o dos endpoints.

> Swagger presenta la documentación de la API. Aquí se ven las rutas, los parámetros, ejemplos de solicitudes y respuestas. También permite probar los endpoints desde el navegador.

Demuestra en orden, con datos temporales:

1. Crear una categoría.
2. Crear un producto usando el ID de esa categoría.
3. Consultar la lista y comprobar que el producto muestra su categoría.
4. Actualizar el producto.
5. Eliminar primero el producto y luego la categoría.

> El producto se elimina primero porque la categoría tiene productos relacionados.

### 7. Cierre

> Con esto demostré la configuración, la relación de las tablas, las operaciones CRUD, las respuestas de la API y su documentación en Swagger. El código fuente está en el repositorio de GitHub de la actividad.

## Archivos para repasar antes de exponer

- `index.js`: configuración e inicio del servidor.
- `config/config.js` y `db/conexion.js`: variables y conexión a MySQL.
- `models/CategoryModel.js` y `models/ProductModel.js`: tablas y relación.
- `router/apiRouter.js`: rutas HTTP.
- `controllers/categoryController.js` y `controllers/productController.js`: CRUD y validaciones.
- `docs/openapi.json`: documentación de Swagger.
