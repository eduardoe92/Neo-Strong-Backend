# 🏋️‍♂️ NEO-STRONG | API E-Commerce Fitness (Backend)

¡Bienvenido al backend de **NEO-STRONG**! Esta es la API REST robusta y segura que impulsa el comercio electrónico enfocado en el mundo del entrenamiento pesado, powerlifting, hipertrofia y suplementación deportiva premium.

Este desarrollo forma parte del proyecto final e integración de arquitectura para el programa **<Talento Tech />**.

---

## 🚀 Estado del Proyecto

Actualmente, el backend se encuentra **100% desarrollado, funcional y desplegado en la nube (Render)**. Cuenta con una arquitectura limpia (Model-Controller-Route) y conexión directa a una base de datos relacional.

### ✨ Características actuales:

- **Autenticación Segura (JWT):** Registro e inicio de sesión de usuarios con contraseñas encriptadas mediante `bcryptjs` y emisión de tokens JSON Web Tokens para accesos protegidos.
- **Control de Roles (Admin vs Client):** Capa de seguridad integrada (Middlewares) que restringe la creación, edición, pausa o eliminación de productos únicamente al Administrador.
- **Gestión de Inventario y Descuento de Stock:** Los compradores pueden simular un checkout completo; el sistema procesa el carrito, calcula totales y descuenta automáticamente las unidades del stock en PostgreSQL.
- **Arquitectura Escalable:** Separación estricta de responsabilidades (Config, Models, Controllers, Middlewares, Routes) para facilitar el mantenimiento.

---

## 🛠️ Tecnologías Utilizadas

- **Node.js & Express** - Entorno de ejecución y framework para la creación de la API REST.
- **PostgreSQL** - Base de datos relacional para el almacenamiento seguro de usuarios, productos y órdenes.
- **JSON Web Tokens (JWT)** - Manejo de sesiones de usuario y seguridad de endpoints de forma stateless.
- **BcryptJS** - Algoritmo de hash para la encriptación segura de credenciales.
- **Render** - Infraestructura cloud utilizada para el despliegue del Web Service y la base de datos gestionada.

---

## 💻 Instalación y Uso Local

Si querés clonar el repositorio y correr la API en tu máquina conectada a tu base de datos, seguí estos pasos:

1. **Clonar el repositorio:**
   
   ```bash
   git clone https://github.com/eduardoe92/Neo-Strong-Backend.git
   ```

3. **Instalar las dependencias:**

   ```bash
   cd Neo-Strong-Backend
   npm install
   ```

5. **Configurar las Variables de Entorno:**

   Creá un archivo .env en la raíz del proyecto y configurá tus credenciales:

   ```bash
   PORT=3000
   
   DATABASE_URL=postgres://usuario:contraseña@servidor:puerto/base_de_datos
   
   JWT_SECRET=tu_frase_secreta_aleatoria_para_tokens
   ```

7. **Correr el servidor de desarrollo:**

   ```bash 
   npm run dev
   ```

---

## 🔌 Endpoints Principales de la API

La API se encuentra desplegada en vivo en Render

### 🔑 Autenticación
- POST /api/auth/register - Registro de nuevos clientes.
- POST /api/auth/login - Inicio de sesión (Devuelve el Token JWT y datos del usuario).

### 📦 Productos
- GET /api/products - Listar productos activos (Público).
- GET /api/products/:id - Detalle de un producto específico (Público).
- POST /api/products - Crear un producto nuevo (Solo Admin)
- PUT /api/products/:id - Editar o pausar un producto (Solo Admin)
- DELETE /api/products/:id - Eliminar físicamente un producto (Solo Admin)

### 🛒 Órdenes y Carrito
- POST /api/orders/checkout - Procesar compra del carrito y restar stock (Requiere Login)
- GET /api/orders/history - Historial de compras del usuario autenticado (Requiere Login)

---
