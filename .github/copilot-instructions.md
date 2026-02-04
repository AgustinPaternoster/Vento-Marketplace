# Vento - C2C Marketplace Microservices Project

## Project Language Standard
**English is the ONLY official language** for all technical content:
- Code (variables, functions, classes)
- Comments and documentation
- Commit messages
- Database schema
- File and folder names

**Exception**: User-facing content (UI text, error messages to users) may be in Spanish.

## Architecture Overview

This is a **microservices-based C2C marketplace** with the following service boundaries:

- **gateway** (nginx): HTTPS reverse proxy with rate limiting, security headers, and routing
- **bff** (port 3000): Backend-for-Frontend using `@fastify/http-proxy` to orchestrate microservices
- **auth** (internal): User authentication with JWT cookies and bcrypt password hashing
- **catalog** (internal): Product listings with PostGIS geolocation support
- **chat** (port 3004): WebSocket service for real-time messaging (Socket.IO)
- **media** (internal): File upload/storage service (max 2MB images: .jpg, .png, .webp)
- **frontend**: React + TypeScript + Vite application
- **postgres**: Single PostGIS container hosting 3 logical databases (`auth_db`, `catalog_db`, `chat_db`)

**Critical**: Microservices are NOT exposed externally. All traffic flows: `Client → Nginx → BFF → Microservices`

## Development Workflow

### Build & Run
```bash
make build    # Build Docker images
make up       # Start all services (https://localhost)
make down     # Stop services
make fclean   # Complete cleanup (volumes, images, containers)
make re       # Full rebuild (fclean + build + up)
make logs     # View real-time logs
```

### Service Development
Each service has hot-reload via volume mounts (`./services/*/src:/app`):
- Modify code in `services/*/src/` and changes reflect immediately
- Run commands inside containers: `docker exec -it tr_<service> sh`
- Check individual service: `npm run dev` (uses `node --watch`)

### Database Migrations
- Auto-run on service startup via `db-migrations.js`
- Migration files: `services/{auth,catalog,chat}/src/migrations/*.sql`
- Executed alphabetically (prefix with `01-`, `02-`, etc.)
- Uses retry logic (5 attempts, 3s delay) to wait for Postgres readiness

Example from [services/auth/src/db-migrations.js](services/auth/src/db-migrations.js):
```javascript
const files = (await readdir(dirpath)).sort();
for (const file of files) {
  const sqlstatment = await readFile(join(dirpath, file), 'utf8');
  await client.query(sqlstatment);
}
```

## Code Conventions & Style Guide

### Naming Conventions
- **Variables & Functions**: camelCase (e.g., `basePrice`, `calculateShipping()`)
- **Classes & Components**: PascalCase (e.g., `SellerProfile`, `ProductGrid`)
- **Global Constants**: UPPER_SNAKE_CASE (e.g., `MAX_STOCK_LIMIT`, `API_ENDPOINT`)
- **Files (logic/JS)**: kebab-case (e.g., `user-controller.js`, `auth-middleware.js`)
- **Components (React)**: PascalCase matching component name (e.g., `ProductCard.tsx`, `Navbar.tsx`)
- **CSS files**: kebab-case (e.g., `main-layout.css`)
- **Folders**: lowercase, plural, descriptive (e.g., `components/`, `services/`, `utils/`)

### JavaScript Style
- **Variables**: Use `const` for values that don't change; `let` only when necessary. `var` is PROHIBITED.
- **Functions**: Prefer arrow functions for modern, clean syntax
- **Semicolons**: MANDATORY at end of every statement
- **Comments**: 
  - Single-line: `// Brief explanation of non-obvious technical decision`
  - Block comments: Only for very complex business logic
  - TODOs: `// TODO: (Name-Responsible) Description of pending task`

### Database Naming (PostgreSQL)
- **Style**: snake_case for ALL database elements (tables, columns, indexes)
- **Tables**: Plural, English (e.g., `users`, `products`, `transactions`)
- **Junction tables**: Combine both table names (e.g., `products_tags`)
- **Primary key**: Always `id` (UUID or Serial)
- **Foreign keys**: `{singular_table}_id` (e.g., `user_id`, `product_id`)
- **Booleans**: Use prefixes `is_`, `has_`, `can_` (e.g., `is_active`, `has_stock`)
- **General columns**: Descriptive snake_case (e.g., `first_name`, `phone_number`)

### API Response Format
All API responses MUST follow this structure:
```javascript
// Success
{ "status": "success", "data": { ... } }

// Error
{ "status": "error", "message": "Clear error description", "code": 400 }
```

### JWT Authentication Pattern
All protected endpoints use JWT cookies (not Bearer tokens):
```javascript
// Set cookie in auth service
reply.setCookie('token', token, {
  path: '/',
  httpOnly: true,  // Prevents XSS
  secure: true,    // HTTPS only
  sameSite: 'lax'  // CSRF protection
});

// Verify in other services (catalog, chat)
await request.jwtVerify();
const { id, email } = request.user;
```

JWT config is **identical across services** - see [services/auth/src/index.js#L18-L27](services/auth/src/index.js#L18-L27)

### PostGIS Geolocation
Store coordinates as `geography(Point, 4326)` using longitude-first order:
```javascript
// Creating point (lng, lat)
ST_SetSRID(ST_Point($5, $6), 4326)  // $5=longitude, $6=latitude

// Distance queries (catalog service)
ST_DWithin(location, ST_SetSRID(ST_Point($1, $2), 4326)::geography, $3)
```

Example: [services/auth/src/controllers/auth-controller.js#L21-L24](services/auth/src/controllers/auth-controller.js#L21-L24)

### Error Handling
Two patterns in use:

**Auth service**: Direct status codes in catch blocks
```javascript
if (err.code === '23505') {
  return reply.code(409).send({ message: 'El email ya está registrado' });
}
```

**Catalog service**: Custom `AppError` class + switch statements
```javascript
switch (error.code) {
  case "FST_JWT_NO_AUTHORIZATION_IN_COOKIE":
    reply.code(401).send({ status: "error", message: "Unauthorized" });
}
```

See [services/catalog/src/utils/app-errors.js](services/catalog/src/utils/app-errors.js) and [services/catalog/src/controllers/listing-controllers.js#L43-L55](services/catalog/src/controllers/listing-controllers.js#L43-L55)

### BFF Proxy Pattern
BFF routes are simple proxies using `@fastify/http-proxy`:
```javascript
fastify.register(import('@fastify/http-proxy'), {
  upstream: process.env.AUTH_URL,  // e.g., http://auth:3001
  prefix: '/',
  rewritePrefix: ''
});
```

Frontend calls `/api/auth/signup` → Nginx routes to BFF → BFF proxies to auth service

## Git Workflow & Branch Strategy

### Branch Naming
- **main**: Protected branch with stable production code (Tech Lead only)
- **develop**: Integration branch where all features merge before main
- **feature/**: New features (e.g., `feature/user-auth`, `feature/product-listing`)
- **fix/**: Bug fixes (e.g., `fix/login-bug`)
- **docs/**: Documentation changes (e.g., `docs/update-readme`)

### Commit Messages (Conventional Commits)
**Golden Rule**: One commit = One logical unit of work

Format: `<type>: brief description in lowercase`

Types:
- `feat`: New functionality (e.g., `feat: add product upload for sellers`)
- `fix`: Bug correction (e.g., `fix: header responsive issue`)
- `docs`: Documentation changes (e.g., `docs: update contributing guide`)
- `refactor`: Code changes without adding features or fixing bugs (e.g., `refactor: simplify price calculation logic`)

**Exception - WIP commits**: When continuing work on another computer or needing help:
```bash
git commit -m "WIP: product upload form (halfway through styling)"
# Clean up or complete with proper commit when finished
```

See [commitlint.config.js](../commitlint.config.js) for enforcement.

## Media Upload Constraints

### Image Specifications
- **Allowed formats**: `.jpg`, `.png`, `.webp` only
- **Max size**: 2MB per image
- **Server naming**: Auto-renamed with unique ID (e.g., `prod_550e8400.webp`)
- **Purpose**: Product photos for marketplace listings

## Security Configurations

### Rate Limiting (Nginx)
Configured at [infra/nginx/conf.d/rate-limit.conf](infra/nginx/conf.d/rate-limit.conf):
- Zone: `limit_req_zone $binary_remote_addr zone=api_limit:10m rate=500r/m`
- Applied: `limit_req zone=api_limit burst=200 nodelay`

### Security Headers (Nginx)
See [infra/nginx/conf.d/default.conf#L24-L27](infra/nginx/conf.d/default.conf#L24-L27):
```nginx
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header X-Frame-Options "DENY" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
```

### Password Security
Use bcrypt with 10 rounds (never store plaintext):
```javascript
const hashedPassword = await bcrypt.hash(password, 10);
const match = await bcrypt.compare(password, user.password);
```

## Environment Configuration

Services use environment variables from `docker-compose.yml`:
- Database URLs follow pattern: `postgres://${USER}:${PASS}@postgres:5432/${DB_NAME}`
- JWT_SECRET is shared across auth/catalog services for token verification
- Frontend uses `VITE_API_URL=https://localhost/api` and `VITE_WS_URL=wss://localhost/chat`

## Migration TODOs (Code Cleanup Needed)

The following inconsistencies with engineering standards exist in the current codebase and should be addressed:

### 1. **Comments in Spanish → English**
Current code has Spanish comments that violate language standards:
```javascript
// ❌ BAD: Spanish comment
// Usamos una pausa de seguridad para evitar condiciones de carrera

// ✅ GOOD: English comment
// Using safety pause to avoid race conditions
```

**Files to review**: All `.js` files in `services/*/src/`

### 2. **API Response Format Inconsistency**
Some endpoints don't follow the standard `{status, data}` / `{status, message, code}` format:

**Auth service** ([services/auth/src/controllers/auth-controller.js](services/auth/src/controllers/auth-controller.js)):
```javascript
// ❌ Current (inconsistent)
reply.code(201).send({ message: 'Bienvenido', user: userResponse });

// ✅ Should be
reply.code(201).send({ status: 'success', data: { message: 'Bienvenido', user: userResponse } });
```

**Catalog service** already follows this pattern correctly - use as reference.

### 3. **Internal Technical Messages in Spanish**
While user-facing error messages may be in Spanish, internal technical logs/errors should be English:
```javascript
// ❌ BAD
throw new Error("Could not connect to the database after multiple attempts.");  // OK
console.log(`connection failed (Attempt ${currentRetries}/${maxRetries})`);      // OK

// But variable names, function names must be English everywhere
```

### 4. **Verify Naming Conventions**
Check that all new code follows:
- Functions/variables: `camelCase`
- Classes/Components: `PascalCase`
- Constants: `UPPER_SNAKE_CASE`
- DB columns: `snake_case`

## Common Pitfalls

1. **PostGIS Coordinate Order**: Always use (longitude, latitude) not (lat, lng)
2. **JWT Secret Sync**: Must be identical in auth and any service calling `jwtVerify()`
3. **Database Initialization**: Postgres creates 3 DBs via [infra/postgres/init_dbs.sh](infra/postgres/init_dbs.sh) - don't create manually
4. **Port Exposure**: Only gateway (443) and postgres (5432, temp) are exposed - microservices communicate internally
5. **Migration Failures**: Check `db-migrations.js` retry logic - may need to increase wait time if Postgres is slow
