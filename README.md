# Club26 - Backend API

Backend API con autenticación de usuarios y panel de administrador construido con Node.js, Express, TypeScript y MongoDB.

## Características

- Registro y autenticación de usuarios con JWT
- Sistema de roles (usuario y administrador)
- Panel de administrador con gestión de usuarios
- Contraseñas encriptadas con bcrypt
- Validación de datos con express-validator
- TypeScript para type safety
- MongoDB con Mongoose

## Requisitos Previos

- Node.js (v16 o superior)
- MongoDB (v5 o superior)
- npm o yarn

## Instalación

1. Clonar el repositorio:
```bash
git clone <repository-url>
cd Club26
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno:
```bash
cp .env.example .env
```

Editar el archivo `.env` con tus configuraciones:
```
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/club26
JWT_SECRET=tu-clave-secreta-muy-segura
JWT_EXPIRES_IN=7d
```

4. Iniciar MongoDB (si está instalado localmente):
```bash
mongod
```

5. Iniciar el servidor en modo desarrollo:
```bash
npm run dev
```

6. Para producción, compilar y ejecutar:
```bash
npm run build
npm start
```

## Endpoints de la API

### Autenticación (`/api/auth`)

#### Registro de Usuario
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "usuario@ejemplo.com",
  "password": "contraseña123",
  "name": "Nombre Usuario"
}
```

Respuesta:
```json
{
  "message": "User registered successfully",
  "token": "jwt-token-aqui",
  "user": {
    "id": "user-id",
    "email": "usuario@ejemplo.com",
    "name": "Nombre Usuario",
    "role": "user"
  }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "usuario@ejemplo.com",
  "password": "contraseña123"
}
```

Respuesta:
```json
{
  "message": "Login successful",
  "token": "jwt-token-aqui",
  "user": {
    "id": "user-id",
    "email": "usuario@ejemplo.com",
    "name": "Nombre Usuario",
    "role": "user"
  }
}
```

#### Obtener Perfil
```http
GET /api/auth/profile
Authorization: Bearer <token>
```

### Panel de Administrador (`/api/admin`)

**Nota:** Todos los endpoints de admin requieren autenticación y rol de administrador.

#### Estadísticas del Dashboard
```http
GET /api/admin/dashboard
Authorization: Bearer <admin-token>
```

Respuesta:
```json
{
  "stats": {
    "totalUsers": 10,
    "totalAdmins": 2,
    "totalRegularUsers": 8
  },
  "recentUsers": [...]
}
```

#### Listar Todos los Usuarios
```http
GET /api/admin/users
Authorization: Bearer <admin-token>
```

#### Obtener Usuario por ID
```http
GET /api/admin/users/:id
Authorization: Bearer <admin-token>
```

#### Actualizar Usuario
```http
PUT /api/admin/users/:id
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "Nuevo Nombre",
  "email": "nuevo@email.com",
  "role": "admin"
}
```

#### Eliminar Usuario
```http
DELETE /api/admin/users/:id
Authorization: Bearer <admin-token>
```

## Estructura del Proyecto

```
Club26/
├── src/
│   ├── config/
│   │   └── database.ts          # Configuración de MongoDB
│   ├── controllers/
│   │   ├── authController.ts    # Controladores de autenticación
│   │   └── adminController.ts   # Controladores de admin
│   ├── middleware/
│   │   └── auth.ts              # Middleware de autenticación
│   ├── models/
│   │   └── User.ts              # Modelo de usuario
│   ├── routes/
│   │   ├── authRoutes.ts        # Rutas de autenticación
│   │   └── adminRoutes.ts       # Rutas de admin
│   ├── types/
│   │   └── index.ts             # Tipos de TypeScript
│   ├── utils/
│   │   └── jwt.ts               # Utilidades JWT
│   └── server.ts                # Archivo principal del servidor
├── .env.example                 # Ejemplo de variables de entorno
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Seguridad

- Las contraseñas se hashean con bcrypt antes de guardarlas
- Los tokens JWT tienen expiración configurable
- Validación de datos en todos los endpoints
- Middleware de autorización para rutas protegidas
- Variables sensibles en archivo .env (no incluido en git)

## Crear Usuario Administrador

Para crear el primer usuario administrador, puedes:

1. Registrar un usuario normal
2. Conectarte a MongoDB y actualizar el rol:

```javascript
// En MongoDB shell o Compass
db.users.updateOne(
  { email: "admin@ejemplo.com" },
  { $set: { role: "admin" } }
)
```

O crear un script de seed (puedes agregar esto en un archivo separado):

```typescript
// scripts/createAdmin.ts
import mongoose from 'mongoose';
import User from '../src/models/User';
import dotenv from 'dotenv';

dotenv.config();

const createAdmin = async () => {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/club26');

  const admin = new User({
    email: 'admin@club26.com',
    password: 'admin123',
    name: 'Admin',
    role: 'admin'
  });

  await admin.save();
  console.log('Admin created successfully');
  process.exit(0);
};

createAdmin();
```

## Scripts Disponibles

- `npm run dev` - Iniciar en modo desarrollo con nodemon
- `npm run build` - Compilar TypeScript a JavaScript
- `npm start` - Iniciar servidor en producción

## Tecnologías

- **Node.js** - Runtime de JavaScript
- **Express** - Framework web
- **TypeScript** - Tipado estático
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticación basada en tokens
- **bcryptjs** - Hash de contraseñas
- **express-validator** - Validación de datos

## Licencia

ISC
