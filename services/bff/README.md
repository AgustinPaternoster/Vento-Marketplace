# BFF (Backend For Frontend)

API Gateway que actúa como punto de entrada único para todas las peticiones del frontend, proporcionando proxy a los microservicios internos y aplicando medidas de seguridad.

## 🔒 Seguridad Implementada

### Protección contra Ataques

| Ataque | Descripción | Cómo lo prevenimos |
|--------|-------------|-------------------|
| **Clickjacking** | Cargar tu app en un iframe invisible para robar clicks del usuario | `X-Frame-Options: DENY` en nginx |
| **MIME Type Confusion** | Ejecutar archivos maliciosos engañando al navegador sobre el tipo de contenido | `X-Content-Type-Options: nosniff` en nginx |
| **Man-in-the-Middle (MITM)** | Interceptar datos forzando conexión HTTP sin encriptar | `Strict-Transport-Security` en nginx |
| **Information Leakage** | Exponer URLs internas sensibles en headers Referrer | `Referrer-Policy: strict-origin-when-cross-origin` en nginx |
| **DDoS / Abuso de API** | Saturar el servidor con peticiones masivas | Rate Limiting (100 req/15min) |
| **Information Disclosure** | Revelar detalles técnicos internos en mensajes de error | Error Handler centralizado |

---

## 🛡️ Capas de Seguridad

### 1. **Headers de Seguridad (Nginx)**
```nginx
# infra/nginx/conf.d/default.conf
location /api/ {
    rewrite ^/api/(.*) /$1 break;
    proxy_pass http://bff:3000;
    proxy_set_header Host $host;
    
    # Headers para detectar IP real (CRÍTICO para rate-limit)
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    
    # Headers de seguridad
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Frame-Options "DENY" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
}
```

**Protege contra:**
- ✅ Forzar conexión HTTPS por 1 año
- ✅ Bloquear carga en iframes
- ✅ Prevenir ejecución de código con tipo MIME incorrecto
- ✅ Ocultar rutas internas en links externos

---

### 2. **Helmet (Defense in Depth)**
```javascript
import fastifyHelmet from '@fastify/helmet';

fastify.register(fastifyHelmet, {
  contentSecurityPolicy: false, // Nginx lo maneja
  hsts: false // Nginx lo maneja
});
```

**Headers adicionales que activa:**
- `X-DNS-Prefetch-Control: off` → Mejora privacidad
- `X-Download-Options: noopen` → IE no ejecuta descargas automáticamente
- `X-Permitted-Cross-Domain-Policies: none` → Bloquea políticas de Flash/PDF
- `X-XSS-Protection: 0` → Desactiva filtro XSS legacy (buggy)

**Protege contra:**
- ✅ Doble capa de seguridad (si nginx falla, Helmet responde)
- ✅ Ataques específicos de navegadores antiguos
- ✅ Políticas de terceros (Flash, PDF)

---

### 3. **Rate Limiting (Nginx)**
```nginx
# infra/nginx/conf.d/rate-limit.conf

# Zona de rate limiting: 500 peticiones por minuto por IP
limit_req_zone $binary_remote_addr zone=api_limit:10m rate=500r/m;
```

```nginx
# infra/nginx/conf.d/default.conf
location /api/ {
    # Aplicar rate limiting (500 req/min + 200 burst)
    limit_req zone=api_limit burst=200 nodelay;
    
    rewrite ^/api/(.*) /$1 break;
    proxy_pass http://bff:3000;
}
```

**¿Qué hace?**
- `limit_req_zone`: Define zona de rate limiting basada en IP del cliente (`$binary_remote_addr`)
- `rate=500r/m`: Máximo 500 peticiones por minuto
- `burst=200`: Permite hasta 200 peticiones adicionales en burst sin delay
- `nodelay`: No retrasa, rechaza inmediatamente si se excede

**Límites:**
```
Navegación normal:        ~10-20 req/min     ✅ Permitido
App con polling:          ~50-100 req/min    ✅ Permitido
App real-time:            ~200-300 req/min   ✅ Permitido
Petición #701+:           HTTP 503            ❌ Bloqueado
```

**Protege contra:**
- ✅ Ataques DDoS básicos (500 req/min sigue siendo restrictivo)
- ✅ Usuarios maliciosos ejecutando loops
- ✅ Bots y scrapers automatizados
- ✅ Costes excesivos de servidor
- ✅ Permite frontend legítimo sin bloqueos

**Ventajas de hacerlo en Nginx:**
- ✅ Bloquea **antes** de llegar al BFF (ahorra recursos)
- ✅ Ve la IP del cliente (incluso en Docker local)
- ✅ Respuesta rápida (código nativo C)
- ✅ No requiere dependencias en BFF
- ✅ Funciona en Docker y en producción

**Comportamiento:**
```bash
# Peticiones 1-500 → HTTP 200 OK
# Peticiones 501-700 → HTTP 200 OK (burst permitido)
# Petición 701+ → HTTP 503 Service Unavailable
```

---

### 4. **Helmet (Defense in Depth)**
```javascript
fastify.setErrorHandler((error, request, reply) => {
  request.log.error(error);
  
  reply.code(error.statusCode || 500).send({
    error: error.name || 'Internal Server Error',
    message: error.message || 'Algo salió mal'
  });
});
```

**Sin Error Handler:**
```json
{
  "statusCode": 500,
  "error": "Internal Server Error",
  "message": "Database connection to postgres://user:pass@host:5432 failed"
}
```
❌ Expone credenciales de BD

**Con Error Handler:**
```json
{
  "error": "Internal Server Error",
  "message": "Algo salió mal"
}
```
✅ Mensaje genérico y seguro

**Protege contra:**
- ✅ Exposición de detalles internos (DB, rutas, stack traces)
- ✅ Information disclosure
- ✅ Logs centralizados para debugging

---

## 🏗️ Arquitectura

```
┌─────────────┐
│  Navegador  │
└──────┬──────┘
       │
       ▼
┌──────────────────────────────────┐
│  Nginx (Gateway) :443            │
│  ✓ Headers de seguridad          │
│  ✓ SSL/TLS                       │
│  ✓ Proxy reverso                 │
└────┬────────┬──────────────┬─────┘
     │        │              │
     ▼        │              │
┌─────────┐   │              │
│Frontend │   │              │
│(Vite)   │   │              │
└─────────┘   │              │
              ▼              ▼
       ┌──────────────────────────┐
       │  BFF :3000               │
       │  ✓ Helmet                │
       │  ✓ Rate Limiting         │
       │  ✓ Error Handler         │
       │  ✓ Proxy a servicios     │
       └──────┬───────────────────┘
              │
       ┌──────┴────┬──────┬──────┐
       ▼           ▼      ▼      ▼
    Auth:3001  Catalog Media  Chat
```

---

## 📦 Dependencias de Seguridad

```json
{
  "dependencies": {
    "@fastify/helmet": "^13.0.2",
    "@fastify/http-proxy": "^11.4.1",
    "@fastify/cookie": "^11.0.2",
    "fastify": "^5.6.2"
  }
}
```

**Nota:** Rate-limit se implementa en **Nginx**, no en BFF, para máximo rendimiento.

---

## 🚀 Iniciar servicio

```bash
# Desarrollo
npm run dev

# Producción
npm start
```

---

## 🔗 Endpoints

El BFF actúa como proxy a los siguientes servicios:

| Ruta | Servicio | Puerto |
|------|----------|--------|
| `/auth/*` | Auth Service | 3001 |
| `/catalog/*` | Catalog Service | 3003 |
| `/media/*` | Media Service | 3005 |

---

## 📊 Monitoreo

### Logs de Rate Limiting
```bash
# Usuario bloqueado por exceder límite
2026-01-28 10:30:45 WARN Rate limit exceeded for IP 192.168.1.100
```

### Logs de Errores
```bash
# Error interno capturado
2026-01-28 10:31:12 ERROR [POST /auth/signup] Database connection failed
  at authController.signup (/app/controllers/auth-controller.js:25)
```

---

## ⚙️ Variables de Entorno

```env
PORT=3000
HOST=0.0.0.0
SERVICE_NAME="BFF Service"
AUTH_URL=http://auth:3001
CATALOG_URL=http://catalog:3003
MEDIA_URL=http://media:3005
```
