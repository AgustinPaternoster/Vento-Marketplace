# Auth Service

Microservicio de autenticación y gestión de usuarios. Maneja registro, login, logout, recuperación de perfil, actualización de datos y eliminación de cuentas.

## 🔐 Funcionalidades

| Endpoint | Método | Descripción | Protegido |
|----------|--------|-------------|-----------|
| `/signup` | POST | Registrar nuevo usuario | ❌ No |
| `/signin` | POST | Iniciar sesión | ❌ No |
| `/logout` | POST | Cerrar sesión | ⚠️ Recomendado |
| `/user/:id` | GET | Obtener perfil del usuario | ❌ No (público) |
| `/user/:id` | PUT | Actualizar perfil | ✅ Sí (JWT) |
| `/user/:id` | DELETE | Eliminar cuenta | ✅ Sí (JWT) |

---

## 🔒 Seguridad Implementada

### Protección contra Ataques

| Ataque | Descripción | Cómo lo prevenimos |
|--------|-------------|-------------------|
| **Fuerza Bruta** | Intentar múltiples contraseñas | Hashing bcrypt con 10 rondas |
| **Password Storage** | Contraseñas en texto plano | bcrypt con salt automático |
| **SQL Injection** | Inyectar SQL malicioso | Prepared statements (placeholders) |
| **Unauthorized Access** | Acceso a recursos de otros usuarios | Validación de JWT en PUT/DELETE |
| **Session Hijacking** | Robar sesión JWT | JWT firmado + HttpOnly cookie |
| **Duplicate Email** | Registrar mismo email dos veces | Constraint UNIQUE en BD |
| **Invalid Data** | Datos inválidos en BD | JSON Schema validation |

---

## 🛡️ Capas de Seguridad

### 1. **Hash de Contraseñas (Bcrypt)**
```javascript
import bcrypt from 'bcrypt';

// Registro
const hashedPassword = await bcrypt.hash(password, 10);

// Login
const match = await bcrypt.compare(password, user.password);
```

**¿Qué hace?**
- `bcrypt.hash(password, 10)` → Genera hash con 10 rondas de salt
- `bcrypt.compare()` → Compara contraseña con hash de forma segura

**¿Por qué es necesario?**
- ✅ Las contraseñas nunca se almacenan en texto plano
- ✅ Imposible recuperar contraseña original desde el hash
- ✅ Protege contra ataques de diccionario (lento intencionalmente)
- ✅ Si la BD se filtra, las contraseñas siguen seguras

**Costo computacional:**
```
10 rondas = ~1 segundo por hash (protección contra fuerza bruta)
```

---

### 2. **JWT (JSON Web Tokens)**
```javascript
const token = jwt.sign({ 
  id: user.id, 
  email: user.email 
}, JWT_SECRET);

// Cookie segura
reply.setCookie('token', token, {
  path: '/',
  httpOnly: true,   // ✅ No accesible desde JavaScript
  secure: true,     // ✅ Solo HTTPS
  sameSite: 'lax'   // ✅ Protege contra CSRF
});
```

**¿Qué hace?**
- Firma digitalmente los datos del usuario
- Se envía en cookie segura (no accesible desde JS)
- Otros servicios pueden validar la firma sin BD

**Protege contra:**
- ✅ Session hijacking (JWT no se puede modificar sin la clave secreta)
- ✅ XSS (HttpOnly = JavaScript no puede acceder)
- ✅ CSRF (SameSite=Lax bloquea peticiones cross-origin)

---

### 3. **Validación de Esquemas**
```javascript
export const signupSchema = {
  body: {
    type: 'object',
    required: ['email', 'password', 'name', 'lastNames', 'lat', 'lng'],
    properties: {
      email: { type: 'string', format: 'email' },
      password: { type: 'string', minLength: 8 },
      name: { type: 'string', minLength: 2 },
      lat: { type: 'number', minimum: -90, maximum: 90 },
      lng: { type: 'number', minimum: -180, maximum: 180 }
    }
  }
};
```

**¿Qué hace?**
- Valida tipo de datos (string, number, etc.)
- Valida formato (email válido)
- Valida rango (lat/lng dentro de límites)
- Rechaza campos extra

**Protege contra:**
- ✅ Datos inválidos que pueden quebrar la aplicación
- ✅ Inyección indirecta (datos no esperados)
- ✅ Geolocalización inválida (fuera del mundo)

---

### 4. **Prepared Statements (SQL)**
```javascript
// ✅ SEGURO - Usa placeholders
await pg.query(
  'INSERT INTO users (name, email, password) VALUES ($1, $2, $3)',
  [name, email, hashedPassword]
);

// ❌ INSEGURO - Interpolación directa
await pg.query(
  `INSERT INTO users VALUES ('${name}', '${email}')`
);
```

**¿Por qué es necesario?**
- ✅ Separa datos de código SQL
- ✅ Imposible inyectar SQL malicioso
- ✅ Los valores se escapan automáticamente

---

### 5. **Autorización (JWT Verification)**
```javascript
// Proteger rutas
updateUser: async (request, reply) => {
  const { id } = request.params;
  
  // Verificar JWT
  await request.jwtVerify();
  
  // Verificar que el usuario solo pueda modificar su propio perfil
  if (request.user.id !== id) {
    return reply.code(403).send({ 
      message: 'No tienes permiso' 
    });
  }
  
  // Actualizar...
}
```

**Protege contra:**
- ✅ Usuario A no puede modificar perfil de Usuario B
- ✅ Usuario no autenticado no puede ejecutar PUT/DELETE
- ✅ Token expirado o inválido es rechazado

---

### 6. **Constraints en BD**
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(355) NOT NULL UNIQUE,  -- ✅ UNIQUE
    password VARCHAR(255) NOT NULL,
    location GEOMETRY(POINT) NOT NULL,
    is_active BOOLEAN DEFAULT true
);
```

**¿Qué hace?**
- `UNIQUE` en email → No se puede registrar mismo email dos veces
- `NOT NULL` → Campos requeridos
- `DEFAULT` → Valores seguros por defecto

---

## 📊 Estructura de Datos

### Tabla `users`
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    last_names VARCHAR(355) NOT NULL,
    email VARCHAR(355) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    has_marketing_consent BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    has_accepted_terms BOOLEAN DEFAULT true,
    avatar_url VARCHAR(355),
    cover_photo_url VARCHAR(355),
    location GEOMETRY(POINT) NOT NULL,
    terms_accepted_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);
```

**Campos importantes:**
- `id` → UUID generado automáticamente
- `email` → UNIQUE, no puede haber duplicados
- `password` → Siempre hasheado con bcrypt
- `location` → PostGIS POINT para geolocalización
- `is_active` → Soft delete (sin eliminar de BD)

---

## 🚀 Endpoints

### POST `/signup` - Registrar Usuario
```bash
curl -X POST https://localhost/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123",
    "name": "Juan",
    "lastNames": "Pérez López",
    "lat": -33.4569,
    "lng": -70.6482
  }'
```

**Response (201):**
```json
{
  "message": "Bienvenido",
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "user@example.com",
    "name": "Juan",
    "lastNames": "Pérez López"
  }
}
```

**Validaciones:**
- Email válido
- Password mínimo 8 caracteres
- Email no duplicado
- Lat/Lng válidos

---

### POST `/signin` - Iniciar Sesión
```bash
curl -X POST https://localhost/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123"
  }'
```

**Response (200):**
```json
{
  "message": "Login exitoso",
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "user@example.com",
    "name": "Juan",
    "lastNames": "Pérez López"
  }
}
```

**Cookie JWT:**
```
Set-Cookie: token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...; HttpOnly; Secure; SameSite=Lax
```

---

### GET `/user/:id` - Obtener Perfil
```bash
# Público (sin autenticación)
curl https://localhost/api/auth/user/550e8400-e29b-41d4-a716-446655440000
```

**Response (200):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "Juan",
  "lastNames": "Pérez López",
  "avatarUrl": null,
  "isPublicView": true
}
```

**Con autenticación (si es propietario):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "Juan",
  "lastNames": "Pérez López",
  "email": "user@example.com",
  "avatarUrl": null,
  "coordinates": {
    "lat": -33.4569,
    "lng": -70.6482
  },
  "isOwnerView": true
}
```

---

### PUT `/user/:id` - Actualizar Perfil
```bash
curl -X PUT https://localhost/api/auth/user/550e8400-e29b-41d4-a716-446655440000 \
  -H "Content-Type: application/json" \
  -H "Cookie: token=..." \
  -d '{
    "name": "Juan Carlos",
    "lastNames": "Pérez López Rodríguez",
    "lat": -33.4500,
    "lng": -70.6500
  }'
```

**Response (200):**
```json
{
  "message": "Perfil actualizado",
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Juan Carlos",
    "lastNames": "Pérez López Rodríguez",
    "email": "user@example.com"
  }
}
```

**Validaciones:**
- JWT válido y no expirado
- Usuario autenticado es propietario del perfil
- Datos válidos según schema

---

### DELETE `/user/:id` - Eliminar Cuenta
```bash
curl -X DELETE https://localhost/api/auth/user/550e8400-e29b-41d4-a716-446655440000 \
  -H "Cookie: token=..."
```

**Response (200):**
```json
{
  "message": "Cuenta eliminada exitosamente"
}
```

**Validaciones:**
- JWT válido
- Usuario autenticado es propietario de la cuenta

---

## 📦 Dependencias

```json
{
  "dependencies": {
    "@fastify/jwt": "^10.0.0",
    "@fastify/postgres": "^6.0.2",
    "@fastify/cookie": "^11.0.2",
    "bcrypt": "^6.0.0",
    "fastify": "^5.6.2",
    "pg": "^8.17.1"
  }
}
```

---

## 🗄️ Migraciones

### 01-create-users-table.sql
Crea tabla `users` con campos de usuario, geolocalización y metadata.

### 02-setup-initial-data.sql
Inserta usuarios de prueba (contraseñas hasheadas con bcrypt).

Las migraciones se ejecutan automáticamente al iniciar el servicio.

---

## ⚙️ Variables de Entorno

```env
PORT=3001                    # Puerto del servicio
HOST=0.0.0.0                # Host (0.0.0.0 = escucha en todas las interfaces)
JWT_SECRET=tu-secreto-muy-seguro  # Clave para firmar JWT
SERVICE_NAME="Auth Service"
DATABASE_URL=postgres://user:password@postgres:5432/auth_db
```

**JWT_SECRET:**
- Debe ser único y seguro
- Mínimo 32 caracteres
- Genera con: `openssl rand -base64 32`

---

## 🚀 Iniciar Servicio

```bash
# Desarrollo
npm run dev

# Producción
npm start
```

---

## 🔐 Checklist de Seguridad

- ✅ Contraseñas hasheadas con bcrypt
- ✅ JWT en cookie HttpOnly + Secure + SameSite
- ✅ Validación de esquemas en todos los endpoints
- ✅ Prepared statements contra SQL injection
- ✅ Autorización por JWT en endpoints sensibles
- ✅ UNIQUE constraint en email
- ✅ Geolocalización validada
- ✅ Errores genéricos (no expone detalles internos)

---

## 📊 Diagrama de Flujo

```
┌──────────────────┐
│    Frontend      │
└────────┬─────────┘
         │
    POST /signup
         │
         ▼
┌──────────────────────┐
│  Auth Service        │
│  1. Validar schema   │
│  2. Hash password    │
│  3. Insertar en BD   │
│  4. Generar JWT      │
│  5. Set cookie       │
└──────────────────────┘
         │
         ▼
┌──────────────────────┐
│  PostgreSQL + PostGIS│
│  - Usuarios          │
│  - Geolocalización   │
└──────────────────────┘
```

---

## 🐛 Debugging

Ver logs del servicio:
```bash
docker compose logs -f auth
```

Revisar contraseña hasheada:
```bash
SELECT id, email, password FROM users LIMIT 1;
```

Verificar JWT:
```bash
# Decodificar JWT en jwt.io o:
curl -s https://localhost/api/auth/user/ID | jq '.'
```
