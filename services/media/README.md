# Media Service

Microservicio de gestión de archivos multimedia. Maneja la carga, validación, conversión y almacenamiento de imágenes de productos en el marketplace.

## 📁 Funcionalidades

| Endpoint | Método | Descripción | Validaciones |
|----------|--------|-------------|--------------|
| `/` | GET | Health check del servicio | ❌ Ninguna |
| `/upload` | POST | Subir imágenes de productos | ✅ Formato, Tamaño, Cantidad |

---

## 🔒 Seguridad y Validaciones

### Protección contra Ataques

| Ataque | Descripción | Cómo lo prevenimos |
|--------|-------------|-------------------|
| **File Upload Bomb** | Subir archivos enormes para saturar disco/memoria | Límite de 2MB por archivo |
| **Malicious File Execution** | Subir scripts disfrazados como imágenes | Validación estricta de MIME types |
| **Directory Traversal** | Manipular nombres de archivo para acceder a rutas sensibles | UUID aleatorio para nombres de archivo |
| **Storage Exhaustion** | Llenar el disco con archivos basura | Límite de 8 archivos por request |
| **Image Bombs** | Imágenes maliciosas que explotan al procesarse | Sharp detecta y rechaza imágenes corruptas |

---

## 🛡️ Capas de Seguridad

### 1. **Validación de Formato de Archivo**
```javascript
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

function isValidFileType(mimetype) {
  return ALLOWED_MIME_TYPES.includes(mimetype);
}
```

**¿Qué hace?**
- Valida el MIME type del archivo (no la extensión del nombre)
- Rechaza cualquier archivo que no sea imagen
- Previene ejecución de scripts `.php`, `.exe`, `.sh` disfrazados

**¿Por qué es necesario?**
- ✅ Solo acepta formatos de imagen válidos
- ✅ Previene subida de archivos ejecutables
- ✅ Protege contra ataques de inyección de código

---

### 2. **Límites de Tamaño y Cantidad**
```javascript
fastify.register(multipart, {
  limits: {
    fileSize: 2 * 1024 * 1024,  // 2MB máximo por archivo
    files: 8                     // Máximo 8 archivos por request
  }
});
```

**¿Qué hace?**
- Límite de **2MB por archivo** (estándar del proyecto)
- Máximo **8 archivos por request** (productos con múltiples fotos)
- Rechaza automáticamente archivos que excedan el límite

**Protege contra:**
- ✅ Ataques DoS por archivos grandes
- ✅ Saturación de disco
- ✅ Consumo excesivo de memoria
- ✅ Tiempos de respuesta lentos

**Error automático:**
```javascript
if (error.code === 'FST_REQ_FILE_TOO_LARGE') {
  return reply.code(413).send({
    status: 'error',
    message: 'File too large. Maximum size: 2MB',
    code: 413
  });
}
```

---

### 3. **Nombres de Archivo Únicos (UUID)**
```javascript
function generateUniqueFilename() {
  const uuid = crypto.randomUUID();
  return `img_${uuid}.webp`;
}
```

**¿Qué hace?**
- Genera nombre aleatorio usando UUID v4 (128 bits de entropía)
- Ignora completamente el nombre original del archivo
- Formato: `img_a1b2c3d4-e5f6-7890-abcd-ef1234567890.webp`

**Protege contra:**
- ✅ Directory Traversal (`../../etc/passwd`)
- ✅ Colisiones de nombres (dos archivos con mismo nombre)
- ✅ Inyección de comandos en nombres de archivo
- ✅ Caracteres especiales que rompen el sistema de archivos

**Ejemplo:**
```
Usuario sube: ../../../../etc/passwd
Sistema guarda: img_a1b2c3d4-e5f6-7890-abcd-ef1234567890.webp
```

---

## 🖼️ Procesamiento de Imágenes con Sharp

### Conversión Automática a WebP

**¿Por qué WebP?**
- 📦 **30-40% más ligero** que JPEG con la misma calidad visual
- 🚀 **Carga más rápida** en el frontend
- 🎯 **Formato uniforme** (todas las imágenes en el mismo formato)
- ✅ **Soporte universal** en navegadores modernos

### Implementación

```javascript
const buffer = await file.toBuffer();

await sharp(buffer)
  .webp({ quality: 80 })
  .toFile(filepath);
```

**¿Qué hace cada paso?**

1. **`file.toBuffer()`**
   - Convierte el stream del archivo a buffer en memoria
   - Necesario porque Sharp requiere el archivo completo para optimizar
   - Aceptable con archivos de máximo 2MB

2. **`sharp(buffer)`**
   - Detecta automáticamente el formato de entrada (JPEG, PNG, WebP)
   - Crea un pipeline de procesamiento de imagen
   - Maneja errores si la imagen está corrupta

3. **`.webp({ quality: 80 })`**
   - Convierte a formato WebP
   - `quality: 80` es el **balance óptimo** calidad/tamaño
   - Casi indistinguible visualmente del original

4. **`.toFile(filepath)`**
   - Guarda el resultado en el sistema de archivos
   - Ruta: `/uploads/img_<uuid>.webp`

### Calidad de Compresión

| Quality | Tamaño | Calidad Visual | Uso Recomendado |
|---------|--------|----------------|-----------------|
| 100 | 100% (sin pérdida) | Perfecta | Fotos profesionales |
| **80** | **~35% del original** | **Excelente** | **✅ Productos (RECOMENDADO)** |
| 60 | ~20% del original | Aceptable | Miniaturas pequeñas |
| 40 | ~15% del original | Pobre | ❌ No recomendado |

**Ejemplo real:**
```
Imagen original JPEG: 1.8 MB
Convertida a WebP (80%): 0.6 MB
Ahorro: 66% 🎉
Diferencia visual: Imperceptible
```

---

## 📂 Almacenamiento en Docker Volume

### Volumen Persistente

```yaml
# docker-compose.yml
volumes:
  - media_hdd:/uploads
```

**¿Qué hace?**
- Crea un volumen persistente de Docker llamado `media_hdd`
- Se monta en `/uploads` dentro del contenedor
- **Los archivos persisten** incluso si el contenedor se elimina

**Ventajas:**
- ✅ Datos sobreviven a `docker-compose down`
- ✅ Fácil de respaldar (`docker cp`)
- ✅ Separado del código (código en bind mount, datos en volumen)

### Estructura de Archivos

```
/uploads/
├── img_550e8400-e29b-41d4-a716-446655440000.webp
├── img_6ba7b810-9dad-11d1-80b4-00c04fd430c8.webp
├── img_7c9e6679-7425-40de-944b-e07fc1f90ae7.webp
└── ...
```

**Limpieza:**
```bash
# Borrar volumen (CUIDADO: elimina todas las imágenes)
docker volume rm vento_media_hdd
```

---

## 🔄 Flujo de Upload (Arquitectura)

### Interacción con otros servicios

```
Frontend (multipart/form-data)
    ↓
Nginx (HTTPS)
    ↓
BFF (Orchestrator)
    ↓ 
    ├─→ Media Service (/upload)
    │   ├─ Validar formato
    │   ├─ Validar tamaño
    │   ├─ Convertir a WebP
    │   ├─ Guardar en /uploads
    │   └─ Retornar: ['img_123.webp', 'img_456.webp']
    │
    └─→ Catalog Service (/listings)
        └─ Guardar en DB: listing_id + image_ids
```

### Request desde Frontend

```javascript
// Frontend: Subir producto con imágenes
const formData = new FormData();
formData.append('files', imageFile1);
formData.append('files', imageFile2);
formData.append('data', JSON.stringify({
  title: 'iPhone 13',
  price: 500,
  description: '...'
}));

await fetch('/api/catalog/listings', {
  method: 'POST',
  body: formData
});
```

### Respuesta del Media Service

```json
{
  "status": "success",
  "data": {
    "files": [
      "img_550e8400-e29b-41d4-a716-446655440000.webp",
      "img_6ba7b810-9dad-11d1-80b4-00c04fd430c8.webp"
    ]
  }
}
```

---

## 📊 Endpoint: `/upload`

### Request

**Método:** `POST`

**Content-Type:** `multipart/form-data`

**Campo:** `files` (puede ser múltiple)

**Ejemplo cURL:**
```bash
curl -X POST http://media:3003/upload \
  -F "files=@producto1.jpg" \
  -F "files=@producto2.png"
```

### Response (Success)

```json
{
  "status": "success",
  "data": {
    "files": [
      "img_a1b2c3d4-e5f6-7890-abcd-ef1234567890.webp",
      "img_f1e2d3c4-b5a6-9870-1234-567890abcdef.webp"
    ]
  }
}
```

### Response (Errores)

**400 - Formato inválido:**
```json
{
  "status": "error",
  "message": "Invalid file format: application/pdf. Allowed: image/jpeg, image/png, image/webp",
  "code": 400
}
```

**400 - Sin archivos:**
```json
{
  "status": "error",
  "message": "No files uploaded",
  "code": 400
}
```

**413 - Archivo muy grande:**
```json
{
  "status": "error",
  "message": "File too large. Maximum size: 2MB",
  "code": 413
}
```

**500 - Error interno:**
```json
{
  "status": "error",
  "message": "Internal server error",
  "code": 500
}
```

---

## 🧪 Testing

### Verificar servicio activo

```bash
# Desde el host
docker exec tr_media curl -s http://localhost:3003/ | jq

# Response esperada:
{
  "status": "success",
  "data": {
    "service": "Media Service",
    "uploadDir": "/uploads",
    "allowedFormats": ["image/jpeg", "image/png", "image/webp"],
    "maxSize": "2MB"
  }
}
```

### Subir imagen de prueba (desde el contenedor)

```bash
# Crear imagen de prueba
docker exec tr_media sh -c "echo 'test' > /tmp/test.jpg"

# Intentar subir (fallará porque no es una imagen real)
docker exec tr_media curl -X POST http://localhost:3003/upload \
  -F "files=@/tmp/test.jpg"
```

### Ver archivos subidos

```bash
# Listar archivos en el volumen
docker exec tr_media ls -lh /uploads

# Ver tamaño del volumen
docker exec tr_media du -sh /uploads
```

---

## 🔧 Variables de Entorno

| Variable | Valor por defecto | Descripción |
|----------|-------------------|-------------|
| `SERVICE_NAME` | `Media Service` | Nombre del servicio (para logs) |
| `PORT` | `3003` | Puerto donde escucha el servicio |
| `HOST` | `0.0.0.0` | Host (0.0.0.0 para aceptar conexiones externas) |
| `UPLOAD_DIR` | `/uploads` | Directorio donde se guardan las imágenes |

---

## 📦 Dependencias

```json
{
  "fastify": "^5.6.2",           // Web framework
  "@fastify/multipart": "^9.0.1", // Manejo de archivos multipart
  "sharp": "^0.33.5"              // Procesamiento de imágenes
}
```

### ¿Por qué Sharp?

- ⚡ **10-20x más rápido** que ImageMagick o GraphicsMagick
- 🎯 **API simple** y orientada a promesas
- 🔒 **Seguro** (detecta imágenes corruptas)
- 📦 **Menor consumo de memoria** (streaming internamente)
- 🌟 **Ampliamente usado** (30M+ descargas/mes en npm)

**Alternativas descartadas:**
- ❌ ImageMagick: Lento, requiere binario externo
- ❌ Jimp: Solo JavaScript (muy lento)
- ❌ GraphicsMagick: Configuración compleja

---

## 🚨 Errores Comunes

### 1. "Cannot find module 'sharp'"

**Causa:** Sharp no instalado o error de compilación nativa

**Solución:**
```bash
docker exec tr_media sh -c "cd /app && npm install sharp"
docker restart tr_media
```

### 2. "EACCES: permission denied, open '/uploads/...'"

**Causa:** Permisos incorrectos en el volumen

**Solución:**
```bash
docker exec -u root tr_media chmod -R 777 /uploads
```

### 3. "Input buffer contains unsupported image format"

**Causa:** Archivo corrupto o no es una imagen real

**Verificación:**
```bash
# Ver tipo MIME real del archivo
file --mime-type imagen.jpg
```

---

## 📚 Recursos

- [Sharp Documentation](https://sharp.pixelplumbing.com/)
- [WebP Format Guide](https://developers.google.com/speed/webp)
- [Fastify Multipart Plugin](https://github.com/fastify/fastify-multipart)
- [Docker Volumes](https://docs.docker.com/storage/volumes/)

---

## 🔄 Próximas Mejoras

- [ ] Endpoint `/delete/:filename` para borrar imágenes
- [ ] Generación automática de thumbnails (100x100px)
- [ ] Soporte para múltiples tamaños (small, medium, large)
- [ ] Cleanup job para eliminar imágenes huérfanas
- [ ] CDN integration para servir imágenes
