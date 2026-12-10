# API REST de categorías y productos

API para administrar productos organizados por categorías. Usa Node.js, Express, Sequelize y MySQL/MariaDB. Cada producto pertenece a una categoría; una categoría puede tener varios productos. Las respuestas incluyen la información relacionada.

## Requisitos

- Node.js 18 o superior.
- pnpm (recomendado) o npm.
- MySQL 8 o MariaDB en ejecución. En Windows puede utilizarse MySQL desde XAMPP.

## Configuración y ejecución

1. Inicia MySQL en XAMPP.
2. Crea la base de datos si aún no existe: `CREATE DATABASE api_productos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`. Puedes ejecutar la sentencia en phpMyAdmin o en el cliente MySQL.
3. Copia `.env.example` a `.env` y configura host, puerto, nombre de base, usuario y contraseña de tu instalación. `.env` es local y está excluido de Git.
4. En esta carpeta, ejecuta `pnpm install` (o `npm install` si usas npm).
5. Inicia la API con `pnpm dev` para desarrollo o `pnpm start` para ejecución normal (con npm, usa `npm run dev` o `npm start`).
6. Abre `http://localhost:3000`; `GET /api` muestra los recursos disponibles.
7. Abre `http://localhost:3000/api/docs` para consultar y probar los endpoints en Swagger UI.

Al arrancar, Sequelize se conecta y crea las tablas si no existen. `sequelize.sync()` se usa para este ejercicio; en producción se recomienda emplear migraciones.

## Endpoints

Todas las rutas usan el prefijo `/api`. Los IDs deben ser enteros positivos. Las respuestas de creación usan `201`, las eliminaciones exitosas `204`; los errores comunes usan `400`, `404`, `409` y `500`.

| Método | Ruta | Acción |
|---|---|---|
| GET | `/categories` | Listar categorías con sus productos |
| GET | `/categories/:id` | Consultar una categoría con sus productos |
| POST | `/categories` | Crear categoría |
| PUT/PATCH | `/categories/:id` | Actualizar categoría |
| DELETE | `/categories/:id` | Eliminar categoría sin productos asociados |
| GET | `/products` | Listar productos con su categoría |
| GET | `/products/:id` | Consultar un producto con su categoría |
| POST | `/products` | Crear producto |
| PUT/PATCH | `/products/:id` | Actualizar producto |
| DELETE | `/products/:id` | Eliminar producto |

La especificación OpenAPI que utiliza Swagger UI está en `docs/openapi.json`.

### Ejemplos JSON

Crear categoría:

```json
{ "name": "Bebidas", "description": "Bebidas frías y calientes" }
```

Crear producto (usa un `categoryId` existente):

```json
{ "name": "Café", "description": "Café molido, 250 g", "price": 4.5, "stock": 20, "categoryId": 1 }
```

Las solicitudes POST, PUT y PATCH usan `Content-Type: application/json`. Una categoría no se puede eliminar mientras tenga productos; primero elimina o reasigna los productos asociados.

## Prueba en Postman

Importa `postman_collection.json`. Con la API y MySQL activos, ejecuta la colección en orden. Crea una categoría y un producto temporales, consulta las relaciones, actualiza ambos registros y los elimina al finalizar. La colección verifica las respuestas HTTP y limpia los registros de prueba.

## Repositorio

Antes de publicar, confirma que `.env` no se incluya en el repositorio. Comparte el enlace GitHub solo después de subir el código y confirmar la visibilidad requerida por la actividad.
