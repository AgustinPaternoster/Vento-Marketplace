
# DOCUMENTACIÓN DE API: CATEGORÍAS Y ANUNCIOS (LISTINGS)

## 1. CATEGORÍAS

### **Obtener categorías principales**

* **Ruta:** `GET /categories`
* **Descripción:** Retorna todas las categorías madres y la cantidad de artículos publicados por categoría.
* **Response:**

```json
{
  "status": "success",
  "data": [
    { "name": "Bicicletas", "count": 1 },
    { "name": "Cine, libros y música", "count": 0 },
    { "name": "Coches", "count": 0 },
    { "name": "Coleccionismo", "count": 0 },
    { "name": "Construcción y reformas", "count": 0 },
    { "name": "Deporte y ocio", "count": 4 },
    { "name": "Electrodomésticos", "count": 1 },
    { "name": "Empleo", "count": 0 },
    { "name": "Hogar y jardín", "count": 4 },
    { "name": "Industria y agricultura", "count": 0 },
    { "name": "Moda y accesorios", "count": 4 },
    { "name": "Motor y accesorios", "count": 0 },
    { "name": "Motos", "count": 0 },
    { "name": "Niños y bebés", "count": 0 },
    { "name": "Otros", "count": 0 },
    { "name": "Servicios", "count": 0 },
    { "name": "Tecnología y electrónica", "count": 6 }
  ]
}

```

### **Obtener árbol de categorías**

* **Ruta:** `GET /categories/tree`
* **Descripción:** Retorna todo el árbol de categorías y la cantidad de anuncios por cada categoría y subcategoría.
* **Response:**

```json
{
  "id": 4,
  "name": "Moda y accesorios",
  "count": 4,
  "path": "Moda y accesorios",
  "subcategories": [
    {
      "id": 38,
      "name": "Mujer",
      "count": 3,
      "path": "Moda y accesorios>Mujer",
      "subcategories": [
        { "id": 138, "name": "Calzado", "count": 1, "path": "Moda y accesorios>Mujer>Calzado", "subcategories": [] },
        { "id": 139, "name": "Ropa", "count": 2, "path": "Moda y accesorios>Mujer>Ropa", "subcategories": [] }
      ]
    },
    {
      "id": 39,
      "name": "Hombre",
      "count": 1,
      "path": "Moda y accesorios>Hombre",
      "subcategories": [
        { "id": 140, "name": "Calzado", "count": 1, "path": "Moda y accesorios>Hombre>Calzado", "subcategories": [] },
        { "id": 141, "name": "Ropa", "count": 0, "path": "Moda y accesorios>Hombre>Ropa", "subcategories": [] }
      ]
    },
    {
      "id": 40,
      "name": "Accesorios",
      "count": 0,
      "path": "Moda y accesorios>Accesorios",
      "subcategories": [
        { "id": 142, "name": "Accesorios para el cabello", "count": 0, "path": "Moda y accesorios>Accesorios>Accesorios para el cabello", "subcategories": [] },
        { "id": 143, "name": "Bolsos y mochilas", "count": 0, "path": "Moda y accesorios>Accesorios>Bolsos y mochilas", "subcategories": [] },
        { "id": 144, "name": "Bufandas y chales", "count": 0, "path": "Moda y accesorios>Accesorios>Bufandas y chales", "subcategories": [] },
        { "id": 145, "name": "Cinturones", "count": 0, "path": "Moda y accesorios>Accesorios>Cinturones", "subcategories": [] },
        { "id": 146, "name": "Corbatas y pañuelos", "count": 0, "path": "Moda y accesorios>Accesorios>Corbatas y pañuelos", "subcategories": [] },
        { "id": 147, "name": "Gafas de sol", "count": 0, "path": "Moda y accesorios>Accesorios>Gafas de sol", "subcategories": [] },
        { "id": 148, "name": "Guantes", "count": 0, "path": "Moda y accesorios>Accesorios>Guantes", "subcategories": [] },
        { "id": 149, "name": "Paraguas", "count": 0, "path": "Moda y accesorios>Accesorios>Paraguas", "subcategories": [] },
        { "id": 150, "name": "Relojes", "count": 0, "path": "Moda y accesorios>Accesorios>Relojes", "subcategories": [] },
        { "id": 151, "name": "Sombreros y gorras", "count": 0, "path": "Moda y accesorios>Accesorios>Sombreros y gorras", "subcategories": [] },
        { "id": 152, "name": "Otros accesorios", "count": 0, "path": "Moda y accesorios>Accesorios>Otros accesorios", "subcategories": [] }
      ]
    },
    {
      "id": 41,
      "name": "Joyería",
      "count": 0,
      "path": "Moda y accesorios>Joyería",
      "subcategories": [
        { "id": 153, "name": "Anillos", "count": 0, "path": "Moda y accesorios>Joyería>Anillos", "subcategories": [] },
        { "id": 154, "name": "Broches", "count": 0, "path": "Moda y accesorios>Joyería>Broches", "subcategories": [] },
        { "id": 155, "name": "Cadenas", "count": 0, "path": "Moda y accesorios>Joyería>Cadenas", "subcategories": [] },
        { "id": 156, "name": "Colgantes", "count": 0, "path": "Moda y accesorios>Joyería>Colgantes", "subcategories": [] },
        { "id": 157, "name": "Collares", "count": 0, "path": "Moda y accesorios>Joyería>Collares", "subcategories": [] },
        { "id": 158, "name": "Conjuntos de joyas", "count": 0, "path": "Moda y accesorios>Joyería>Conjuntos de joyas", "subcategories": [] },
        { "id": 159, "name": "Cuentas", "count": 0, "path": "Moda y accesorios>Joyería>Cuentas", "subcategories": [] },
        { "id": 160, "name": "Gemelos", "count": 0, "path": "Moda y accesorios>Joyería>Gemelos", "subcategories": [] },
        { "id": 161, "name": "Joyeros", "count": 0, "path": "Moda y accesorios>Joyería>Joyeros", "subcategories": [] },
        { "id": 162, "name": "Pendientes", "count": 0, "path": "Moda y accesorios>Joyería>Pendientes", "subcategories": [] },
        { "id": 163, "name": "Piercings", "count": 0, "path": "Moda y accesorios>Joyería>Piercings", "subcategories": [] },
        { "id": 164, "name": "Pulseras", "count": 0, "path": "Moda y accesorios>Joyería>Pulseras", "subcategories": [] },
        { "id": 165, "name": "Tobilleras", "count": 0, "path": "Moda y accesorios>Joyería>Tobilleras", "subcategories": [] },
        { "id": 166, "name": "Otras joyas", "count": 0, "path": "Moda y accesorios>Joyería>Otras joyas", "subcategories": [] }
      ]
    },
    {
      "id": 42,
      "name": "Belleza",
      "count": 0,
      "path": "Moda y accesorios>Belleza",
      "subcategories": [
        { "id": 167, "name": "Colonia", "count": 0, "path": "Moda y accesorios>Belleza>Colonia", "subcategories": [] },
        { "id": 168, "name": "Cuidado personal", "count": 0, "path": "Moda y accesorios>Belleza>Cuidado personal", "subcategories": [] },
        { "id": 169, "name": "Maquillaje", "count": 0, "path": "Moda y accesorios>Belleza>Maquillaje", "subcategories": [] },
        { "id": 170, "name": "Perfume", "count": 0, "path": "Moda y accesorios>Belleza>Perfume", "subcategories": [] },
        { "id": 171, "name": "Utensilios y accesorios", "count": 0, "path": "Moda y accesorios>Belleza>Utensilios y accesorios", "subcategories": [] },
        { "id": 172, "name": "Otros productos de belleza", "count": 0, "path": "Moda y accesorios>Belleza>Otros productos de belleza", "subcategories": [] }
      ]
    }
  ]
}

```

---

## 2. LISTINGS (ANUNCIOS)

### **Obtener mis anuncios**

* **Ruta:** `GET /listings/mine`
* **Descripción:** Retorna todos los productos (anuncios) de un usuario. Verifica el usuario mediante el JWT.
* **Response:**

```json
{
  "status": "success",
  "data": [
    {
      "id": "7c3489e9-7d7c-4845-b777-65ac52202969",
      "title": "Auriculares Sony Cancelación Ruido",
      "description": "Modelo WH-1000XM4. Calidad de sonido excelente.",
      "price": "180.00",
      "state": "pending",
      "createdAt": "2026-03-11T16:09:29.512Z",
      "latitude": 2.0135336789640146,
      "longitude": 41.574132465197714,
      "categoryId": 177,
      "categoryName": "Auriculares",
      "photos": [
        { "photoId": 13, "path": "e42f9b8a-1122-4a33-8b44-c55d66e77f88.webp", "position": 1 },
        { "photoId": 14, "path": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d.webp", "position": 2 },
        { "photoId": 15, "path": "f9e8d7c6-b5a4-4321-9087-654321fedcba.webp", "position": 3 }
      ]
    },
    {
      "id": "d59d62eb-c3fe-4f62-88e7-ed3a38d87f2c",
      "title": "Zapatillas Nike Air Max",
      "description": "Edición limitada, talla 44. Puestas dos veces.",
      "price": "95.00",
      "state": "pending",
      "createdAt": "2026-03-11T16:09:29.512Z",
      "latitude": 2.1599023925879486,
      "longitude": 41.43518010325037,
      "categoryId": 140,
      "categoryName": "Calzado",
      "photos": [
        { "photoId": 28, "path": "7d8c9b0a-1e2f-3a4b-5c6d-7e8f9a0b1c2d.webp", "position": 1 },
        { "photoId": 29, "path": "2b3c4d5e-6f7a-8b9c-0d1e-2f3a4b5c6d7e.webp", "position": 2 },
        { "photoId": 30, "path": "a1f2e3d4-c5b6-7890-1a2b-3c4d5e6f7a8b.webp", "position": 3 }
      ]
    }
  ]
}
```

### **Obtener mis compras**

* **Ruta:** `GET /listings/mine/bought`
* **Descripción:** Retorna todos los productos (anuncios) comprados de un usuario. Verifica el usuario mediante el JWT.
* **Response:**

```json
{
  "status": "success",
  "data": [
    {
      "listingId": "1bb90b48-e80b-4205-a6f6-25088bec0fe8",
      "buyerId": "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
      "title": "Chaqueta Vaquera Vintage",
      "listinPrice": 45,
      "transactionPrice": 100,
      "listingDate": "2026-03-14T17:26:53.015Z",
      "transactionDate": "2026-03-15T11:02:40.922Z",
      "photos": [
        { "photoId": 1, "path": "a2d4e1b2-3c4d-4e5f-8a9b-0c1d2e3f4g5h.webp", "position": 1},
        { "photoId": 2, "path": "f8e7d6c5-b4a3-4210-9182-73645a5b4c3d.webp", "position": 2},
        { "photoId": 3, "path": "bc9a8b7c-6d5e-4f3a-bc2d-1e0f9a8b7c6d.webp", "position": 3}
      ]
    },
    {
      "listingId": "5a529f8f-6138-4825-ade0-07b69d7e9f8d",
      "buyerId": "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
      "title": "Bicicleta de Montaña Rockrider",
      "listinPrice": 150,
      "transactionPrice": 100,
      "listingDate": "2026-03-14T17:26:53.015Z",
      "transactionDate": "2026-03-15T11:02:58.894Z",
      "photos": [
        { "photoId": 31, "path": "e22d99bc-1a2b-4c3d-8e5f-6a7b8c9d0e1f.webp", "position": 1 },
        { "photoId": 32, "path": "f33e00cd-2b3c-4d4e-9f6g-7b8c9d0e1f2a.webp", "position": 2},
        { "photoId": 33, "path": "a44f11de-3c4d-5e5f-0g7h-8c9d0e1f2a3b.webp", "position": 3}
      ]
    }
  ]
}
```

### **Obtener mis Ventas**

* **Ruta:** `GET /listings/mine/sold`
* **Descripción:** Retorna todos los productos (anuncios) vendidos de un usuario. Verifica el usuario mediante el JWT.
* **Response:**

```json
{
  "status": "success",
  "data": [
    {
      "listingId": "7c3489e9-7d7c-4845-b777-65ac52202969",
      "sellerId": "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
      "title": "Auriculares Sony Cancelación Ruido",
      "listinPrice": 180,
      "transactionPrice": 100,
      "listingDate": "2026-03-14T17:26:53.015Z",
      "transactionDate": "2026-03-15T10:49:02.390Z",
      "photos": [
        {"photoId": 13, "path": "e42f9b8a-1122-4a33-8b44-c55d66e77f88.webp", "position": 1},
        {"photoId": 14, "path": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d.webp", "position": 2},
        {"photoId": 15, "path": "f9e8d7c6-b5a4-4321-9087-654321fedcba.webp", "position": 3 }
      ]
    },
    {
      "listingId": "6aede4d9-ba5e-43ab-97ce-0256826a75c8",
      "sellerId": "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
      "title": "Cortacésped Eléctrico",
      "listinPrice": 75,
      "transactionPrice": 100,
      "listingDate": "2026-03-14T17:26:53.015Z",
      "transactionDate": "2026-03-15T10:56:11.965Z",
      "photos": [
        {"photoId": 58, "path": "c7a3d4e5-1b2c-468d-1d9e-0f2a3b4c5d6e.webp", "position": 1},
        {"photoId": 59, "path": "d8b4e5f6-2c3d-479e-2e0f-1a3b4c5d6e7f.webp", "position": 2},
        {"photoId": 60, "path": "e9c5f6a7-3d4e-480f-3f1a-2b4c5d6e7f8a.webp", "position": 3 }
      ]
    }
  ]
}
```

### **Obtener anuncio por ID**

* **Ruta:** `GET /listings/:id`
* **Descripción:** Retorna el producto (anuncio) solicitado.
* **Request de ejemplo:** `https://localhost:8443/api/catalog/listings/3e00862b-19a3-437a-9ad2-b482b79f9b43`
* **Response:**

```json
{
  "status": "success",
  "data": {
    "id": "3e00862b-19a3-437a-9ad2-b482b79f9b43",
    "title": "Set de 4 Sillas Nórdicas",
    "description": "Madera de haya y polipropileno blanco. Muy cómodas.",
    "state": "pending",
    "price": 120,
    "createdAt": "2026-03-11T16:09:29.512Z",
    "latitude": -3.703892818630257,
    "longitude": 40.41041086770117,
    "categoryId": 237,
    "categoryName": "Sillas y taburetes",
    "photos": [
      { "photoId": 40, "path": "1c1188ed-0d1e-2f2a-7n4o-5d6e7f8a9b0c.webp", "position": 1 },
      { "photoId": 41, "path": "2d2299fe-1e2f-3a3b-8o5p-6e7f8a9b0c1d.webp", "position": 2 },
      { "photoId": 42, "path": "3e3300af-2f3a-4b4c-9p6q-7f8a9b0c1d2e.webp", "position": 3 }
    ]
  }
}
```

### **Crear un anuncio**

* **Ruta:** `POST /listings`
* **Descripción:** Crea un anuncio. Chequea el usuario por JWT. Retorna los datos del artículo creado.
* **Request:**
* **URL:** `https://localhost:8443/api/catalog/listings`
* **Headers:** `Content-Type: application/json`, `Cookie: token=...`
* **Body:**



```json
{   
    "title": "Testing new article",
    "description": "this is a test for new article creation",
    "price": 73,
    "longitude": 41.43355,
    "latitude": -3.68834,
    "idCategory": 140,
    "photos":[
      {"path": "47e1f2b3-a5c6-4b7d-8e9f-0a1b2c3d4e5f.webp", "position": 1},
      {"path": "bc8a7d6e-5f4b-4a3d-9c2b-1a0e9d8c7b6a.webp", "position": 2},
      {"path": "f5e4d3c2-b1a0-4987-8675-43210fedcba9.webp", "position": 3}
      ]
}
```

* **Response:**

```json
{
  "status": "success",
  "message": "Listing created successfully",
  "data": {
    "id": "fe302a7e-79b6-433f-872a-f51f605537a4",
    "user_id": "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
    "title": "Testing new article",
    "price": 73,
    "state": "pending",
    "created_at": "2026-03-12T08:00:27.169Z",
    "latitude": -3.68834,
    "longitude": 41.43355,
    "idCategory": 140,
    "photos": [
      {"path": "47e1f2b3-a5c6-4b7d-8e9f-0a1b2c3d4e5f.webp", "position": 1},
      {"path": "bc8a7d6e-5f4b-4a3d-9c2b-1a0e9d8c7b6a.webp","position": 2},
      {"path": "f5e4d3c2-b1a0-4987-8675-43210fedcba9.webp","position": 3}
    ]
  }
}
```

### **Actualizar un anuncio**

* **Ruta:** `PUT /listings/:id`
* **Descripción:** Actualiza el anuncio. Verifica el usuario por JWT.
* **Request:**
* **URL:** `https://localhost:8443/api/catalog/listings/fe302a7e-79b6-433f-872a-f51f605537a4`
* **Body:**



```json
{   
    "title": "Updating new article",
    "description": "this is a test for update article",
    "price": 100,
    "longitude": 41.43355,
    "latitude": -3.68834,
    "idCategory": 140,
    "photos":[{"path": "47e1f2b3-a5c6-4b7d-8e9f-0a1b2c3d4e5f.webp", "position": 1},
            {"path": "bc8a7d6e-5f4b-4a3d-9c2b-1a0e9d8c7b6a.webp", "position": 2},
                {"path": "f5e4d3c2-b1a0-4987-8675-43210fedcba9.webp", "position": 3}]
}
```

* **Response:**

```json
{
  "status": "success",
  "message": "Listing updated successfully",
  "data": {
    "id": "fe302a7e-79b6-433f-872a-f51f605537a4",
    "user_id": "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
    "title": "Updating new article",
    "price": 100,
    "state": "pending",
    "created_at": "2026-03-12T08:00:27.169Z",
    "latitude": -3.68834,
    "longitude": 41.43355,
    "idCategory": 140,
    "photos": [
      {"path": "47e1f2b3-a5c6-4b7d-8e9f-0a1b2c3d4e5f.webp","position": 1},
      { "path": "bc8a7d6e-5f4b-4a3d-9c2b-1a0e9d8c7b6a.webp","position": 2},
      {"path": "f5e4d3c2-b1a0-4987-8675-43210fedcba9.webp","position": 3}
    ]
  }
}
```

### **borra un anuncio**

* **Ruta:** `DELETE /listings/:id`
* **Descripción:** Borra el anuncio. Verifica el usuario por JWT. Verifica que el anuncio no tiene transacciones pendientes
* **Request:**
* **URL:** `https://localhost:8443/api/catalog/listings/fe302a7e-79b6-433f-872a-f51f605537a4`

* **Response:**

```json
{
  "status": "success",
  "message": "Listing deleted successfully",
  "data": {
    "id": "fe302a7e-79b6-433f-872a-f51f605537a4",
    "user_id": "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
    "title": "Updating new article",
    "price": 100,
    "state": "cancelled",
    "created_at": "2026-03-12T08:00:27.169Z"
  }
}
```

### **Rerserva un anuncio**

* **Ruta:** `PATCH /listings/:id/reserve`
* **Descripción:** Cambia el estado del anunciono de pendiente -> reserved y de reserved -> pending 
* **Request:**
* **URL:** `https://localhost:8443/api/catalog/listings/9659c3be-e1f9-4b63-bc62-888a970add19/reserve`

* **Response:**

```json
{
  "status": "success",
  "message": "Listing update state successfully",
  "data": {
    "id": "9659c3be-e1f9-4b63-bc62-888a970add19",
    "user_id": "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
    "state": "pending"
  }
}
```


### **Obtener anuncio aleatorio**

* **Ruta:** `GET /listings/random`
* **Descripción:** Retorna un anuncio al azar.
* **Response:**

```json
{
  "status": "success",
  "data": {
    "id": "fc82d7cb-c5a7-4959-b34d-76b672816d3c",
    "title": "Cámara Digital 24MP",
    "description": "Cámara compacta con zoom óptico 3x.",
    "state": "pending",
    "price": 120,
    "createdAt": "2026-03-11T16:09:29.512Z",
    "latitude": 41.386837644805055,
    "longitude": 2.149568094810268,
    "categoryId": 183,
    "categoryName": "Cámaras",
    "photos": [
      { "photoId": 25, "path": "b9c8d7e6-f5a4-3210-b1c2-d3e4f5a6b7c8.webp", "position": 1 },
      { "photoId": 26, "path": "0a1b2c3d-4e5f-6789-abcd-ef0123456789.webp", "position": 2 },
      { "photoId": 27, "path": "5f4e3d2c-1b0a-9876-5432-10fedcba9876.webp", "position": 3 }
    ]
  }
}
```

### **Buscar anuncios**

* **Ruta:** `GET /listings/search`
* **Descripción:** Buscar anuncios en la base de datos. Las variables se pasan por query string. 
* **Variables (Filtros):**
* `categoryId`: ID de categoría.
* `minPrice`: Precio mínimo.
* `maxPrice`: Precio máximo.
* `timeFilter`: `today` (hoy), `lastWeek` (última semana), `lastMonth` (último mes).
* `lng`: longitud de la ubicacion.
* `lat`: latitud de la ubicacion.
* `radius`: radio en Km desde el pulto de origen lat & lng.
* `keywords`: palabras clave para busqueda
* `orderBy`: `price_low_to_high`, `price_high_to_low`, `newest`, `closest`(el valor por default es closest. Si el usuario no brinda lat & lng se toma Madrid como ubicacion)
* **Paginación:** `page` (número de página) – trae 9 anuncios por página.


* **Request de ejemplo 1:** `GET https://localhost:8443/api/catalog/listings/search?categoryId=4&minPrice=10&maxPrice=200&orderBy=price_low_to_high&page=0`
* **Response:**

```json
{
  "status": "success",
  "data": {
    "listings": [
      {
        "id": "8693190f-2aaf-41a4-a6ff-1b05aa92ab7a",
        "title": "Vestido de Verano Floral",
        "description": "Vestido ligero, talla S. Ideal para vacaciones.",
        "state": "pending",
        "price": 25,
        "createdAt": "2026-03-11T16:09:29.512Z",
        "latitude": 1.1873925445942384,
        "longitude": 41.10865808229092,
        "categoryId": 139,
        "categoryName": "Ropa",
        "photos": [
          { "photoId": 19, "path": "c0ffee11-bb22-3344-5566-778899aabbcc.webp", "position": 1 },
          { "photoId": 20, "path": "f0f0f0f0-e1e1-d2d2-c3c3-b4b4a5a59696.webp", "position": 2 },
          { "photoId": 21, "path": "8a7b6c5d-4e3f-2g1h-0i9j-8k7l6m5n4o3p.webp", "position": 3 }
        ]
      },
      {
        "id": "1bb90b48-e80b-4205-a6f6-25088bec0fe8",
        "title": "Chaqueta Vaquera Vintage",
        "description": "Chaqueta azul clásica, talla M. Muy buen estado.",
        "state": "pending",
        "price": 45,
        "createdAt": "2026-03-11T16:09:29.512Z",
        "latitude": 2.1766729433545158,
        "longitude": 41.401588306438065,
        "categoryId": 139,
        "categoryName": "Ropa",
        "photos": [
          { "photoId": 1, "path": "a2d4e1b2-3c4d-4e5f-8a9b-0c1d2e3f4g5h.webp", "position": 1 },
          { "photoId": 2, "path": "f8e7d6c5-b4a3-4210-9182-73645a5b4c3d.webp", "position": 2 },
          { "photoId": 3, "path": "bc9a8b7c-6d5e-4f3a-bc2d-1e0f9a8b7c6d.webp", "position": 3 }
        ]
      },
      {
        "id": "75200a86-c09e-45b0-89e5-c6282160fab6",
        "title": "Testing new article 3",
        "description": "this is a test for new article creation",
        "state": "pending",
        "price": 73,
        "createdAt": "2026-03-11T18:05:58.938Z",
        "latitude": -3.68834,
        "longitude": 41.43355,
        "categoryId": 140,
        "categoryName": "Calzado",
        "photos": [
          { "photoId": 4435, "path": "47e1f2b3-a5c6-4b7d-8e9f-0a1b2c3d4e5f.webp", "position": 1 },
          { "photoId": 4436, "path": "bc8a7d6e-5f4b-4a3d-9c2b-1a0e9d8c7b6a.webp", "position": 2 },
          { "photoId": 4437, "path": "f5e4d3c2-b1a0-4987-8675-43210fedcba9.webp", "position": 3 }
        ]
      },
      {
        "id": "405fdd01-4494-4942-884c-ed4ca1e3cb16",
        "title": "Testing new article 2",
        "description": "this is a test for new article creation",
        "state": "pending",
        "price": 73,
        "createdAt": "2026-03-11T17:28:13.205Z",
        "latitude": -3.68834,
        "longitude": 41.43355,
        "categoryId": 140,
        "categoryName": "Calzado",
        "photos": [
          { "photoId": 2053, "path": "47e1f2b3-a5c6-4b7d-8e9f-0a1b2c3d4e5f.webp", "position": 1 },
          { "photoId": 2054, "path": "bc8a7d6e-5f4b-4a3d-9c2b-1a0e9d8c7b6a.webp", "position": 2 },
          { "photoId": 2055, "path": "f5e4d3c2-b1a0-4987-8675-43210fedcba9.webp", "position": 3 }
        ]
      },
      {
        "id": "d2bf714a-424c-4161-a8e4-2c9d4572d65f",
        "title": "Updating new article 3",
        "description": "this is a test for new article creation",
        "state": "pending",
        "price": 73,
        "createdAt": "2026-03-11T17:37:13.683Z",
        "latitude": -3.68834,
        "longitude": 41.43355,
        "categoryId": 140,
        "categoryName": "Calzado",
        "photos": [
          { "photoId": 4498, "path": "47e1f2b3-a5c6-4b7d-8e9f-0a1b2c3d4e5f.webp", "position": 1 },
          { "photoId": 4499, "path": "bc8a7d6e-5f4b-4a3d-9c2b-1a0e9d8c7b6a.webp", "position": 2 },
          { "photoId": 4500, "path": "f5e4d3c2-b1a0-4987-8675-43210fedcba9.webp", "position": 3 }
        ]
      },
      {
        "id": "ca0fa678-e4ab-430f-9070-bae0ae038c35",
        "title": "Updating new article",
        "description": "this is a test for new article creation",
        "state": "pending",
        "price": 73,
        "createdAt": "2026-03-11T16:40:12.240Z",
        "latitude": -3.68834,
        "longitude": 41.43355,
        "categoryId": 140,
        "categoryName": "Calzado",
        "photos": [
          { "photoId": 1690, "path": "47e1f2b3-a5c6-4b7d-8e9f-0a1b2c3d4e5f.webp", "position": 1 },
          { "photoId": 1691, "path": "bc8a7d6e-5f4b-4a3d-9c2b-1a0e9d8c7b6a.webp", "position": 2 },
          { "photoId": 1692, "path": "f5e4d3c2-b1a0-4987-8675-43210fedcba9.webp", "position": 3 }
        ]
      },
      {
        "id": "06dc2f7c-5740-438c-9dc6-0fff2adb6751",
        "title": "Testing new article",
        "description": "this is a test for new article creation",
        "state": "pending",
        "price": 73,
        "createdAt": "2026-03-12T07:49:49.505Z",
        "latitude": -3.68834,
        "longitude": 41.43355,
        "categoryId": 140,
        "categoryName": "Calzado",
        "photos": [
          { "photoId": 4624, "path": "47e1f2b3-a5c6-4b7d-8e9f-0a1b2c3d4e5f.webp", "position": 1 },
          { "photoId": 4625, "path": "bc8a7d6e-5f4b-4a3d-9c2b-1a0e9d8c7b6a.webp", "position": 2 },
          { "photoId": 4626, "path": "f5e4d3c2-b1a0-4987-8675-43210fedcba9.webp", "position": 3 }
        ]
      },
      {
        "id": "bbbfe63d-db55-49ce-aa26-2d995e6c6425",
        "title": "Testing new article 3",
        "description": "this is a test for new article creation",
        "state": "pending",
        "price": 73,
        "createdAt": "2026-03-12T07:48:42.316Z",
        "latitude": -3.68834,
        "longitude": 41.43355,
        "categoryId": 140,
        "categoryName": "Calzado",
        "photos": [
          { "photoId": 4621, "path": "47e1f2b3-a5c6-4b7d-8e9f-0a1b2c3d4e5f.webp", "position": 1 },
          { "photoId": 4622, "path": "bc8a7d6e-5f4b-4a3d-9c2b-1a0e9d8c7b6a.webp", "position": 2 },
          { "photoId": 4623, "path": "f5e4d3c2-b1a0-4987-8675-43210fedcba9.webp", "position": 3 }
        ]
      },
      {
        "id": "aa870fef-c8fa-4bf3-8d10-5c76bb6405ce",
        "title": "Botas de Cuero Talla 42",
        "description": "Botas de cuero marrón hechas a mano. Muy resistentes.",        "state": "pending",
        "price": 85,
        "createdAt": "2026-03-11T16:09:29.512Z",
        "latitude": 2.0066872057074163,
        "longitude": 41.30781978276308,
        "categoryId": 138,
        "categoryName": "Calzado",
        "photos": [
          { "photoId": 10, "path": "12345678-abcd-4321-bcde-0987654321fe.webp", "position": 1 },
          { "photoId": 11, "path": "deadbeef-face-4caf-babe-0123456789ab.webp", "position": 2 },
          { "photoId": 12, "path": "c0ffee11-2233-4455-6677-8899aabbccdd.webp", "position": 3 }
        ]
      }
    ],
    "total_items": [{ "count": "11" }]
  }
}
```

* **Request de ejemplo Geo:** `GET https://localhost:8443/api/catalog/listings/search?orderBy=closest&lng=41.40585011883422&lat=2.176816980184876&radius=5`
* **Response:**

```json
{
  "status": "success",
  "data": {
    "listings": [
      {
        "id": "1bb90b48-e80b-4205-a6f6-25088bec0fe8",
        "title": "Chaqueta Vaquera Vintage",
        "description": "Chaqueta azul clásica, talla M. Muy buen estado.",
        "state": "pending",
        "price": 45,
        "createdAt": "2026-03-11T16:09:29.512Z",
        "latitude": 2.1766729433545158,
        "longitude": 41.401588306438065,
        "categoryId": 139,
        "categoryName": "Ropa",
        "photos": [
          { "photoId": 1, "path": "a2d4e1b2-3c4d-4e5f-8a9b-0c1d2e3f4g5h.webp", "position": 1 },
          { "photoId": 2, "path": "f8e7d6c5-b4a3-4210-9182-73645a5b4c3d.webp", "position": 2 },
          { "photoId": 3, "path": "bc9a8b7c-6d5e-4f3a-bc2d-1e0f9a8b7c6d.webp", "position": 3 }
        ]
      },
      {
        "id": "aaf36a1b-8711-460d-8949-8b4750c7e4a2",
        "title": "iPad Air 4ª Gen",
        "description": "Color verde, 64GB. Incluye cargador original.",
        "state": "pending",
        "price": 350,
        "createdAt": "2026-03-11T16:09:29.512Z",
        "latitude": 2.187738392619786,
        "longitude": 41.43626531931571,
        "categoryId": 198,
        "categoryName": "Tablets",
        "photos": [
          { "photoId": 16, "path": "3d4e5f6a-7b8c-49d0-ae1f-2a3b4c5d6e7f.webp", "position": 1 },
          { "photoId": 17, "path": "bc0d1e2f-3a4b-5c6d-7e8f-9a0b1c2d3e4f.webp", "position": 2 },
          { "photoId": 18, "path": "deadbeef-1234-5678-9abc-def012345678.webp", "position": 3 }
        ]
      },
      {
        "id": "fc82d7cb-c5a7-4959-b34d-76b672816d3c",
        "title": "Cámara Digital 24MP",
        "description": "Cámara compacta con zoom óptico 3x.",
        "state": "pending",
        "price": 120,
        "createdAt": "2026-03-11T16:09:29.512Z",
        "latitude": 2.149568094810268,
        "longitude": 41.386837644805055,
        "categoryId": 183,
        "categoryName": "Cámaras",
        "photos": [
          { "photoId": 25, "path": "b9c8d7e6-f5a4-3210-b1c2-d3e4f5a6b7c8.webp", "position": 1 },
          { "photoId": 26, "path": "0a1b2c3d-4e5f-6789-abcd-ef0123456789.webp", "position": 2 },
          { "photoId": 27, "path": "5f4e3d2c-1b0a-9876-5432-10fedcba9876.webp", "position": 3 }
        ]
      },
      {
        "id": "d59d62eb-c3fe-4f62-88e7-ed3a38d87f2c",
        "title": "Zapatillas Nike Air Max",
        "description": "Edición limitada, talla 44. Puestas dos veces.",
        "state": "pending",
        "price": 95,
        "createdAt": "2026-03-11T16:09:29.512Z",
        "latitude": 2.1599023925879486,
        "longitude": 41.43518010325037,
        "categoryId": 140,
        "categoryName": "Calzado",
        "photos": [
          { "photoId": 28, "path": "7d8c9b0a-1e2f-3a4b-5c6d-7e8f9a0b1c2d.webp", "position": 1 },
          { "photoId": 29, "path": "2b3c4d5e-6f7a-8b9c-0d1e-2f3a4b5c6d7e.webp", "position": 2 },
          { "photoId": 30, "path": "a1f2e3d4-c5b6-7890-1a2b-3c4d5e6f7a8b.webp", "position": 3 }
        ]
      }
    ],
    "total_items": [{ "count": "4" }]
  }
}
```

* **Request de ejemplo Keywords:** `GET https://localhost:8443/api/catalog/listings/search?keywords=chaqueta+azul&orderBy=newest`
* **Response:**
```json
{
  "status": "success",
  "data": {
    "listings": [
      {
        "id": "1bb90b48-e80b-4205-a6f6-25088bec0fe8",
        "title": "Chaqueta Vaquera Vintage",
        "description": "Chaqueta azul clásica, talla M. Muy buen estado.",
        "state": "pending",
        "price": 45,
        "createdAt": "2026-03-11T16:09:29.512Z",
        "latitude": 2.1766729433545158,
        "longitude": 41.401588306438065,
        "categoryId": 139,
        "categoryName": "Ropa",
        "photos": [
          { "photoId": 1, "path": "a2d4e1b2-3c4d-4e5f-8a9b-0c1d2e3f4g5h.webp", "position": 1 },
          { "photoId": 2, "path": "f8e7d6c5-b4a3-4210-9182-73645a5b4c3d.webp", "position": 2 },
          { "photoId": 3, "path": "bc9a8b7c-6d5e-4f3a-bc2d-1e0f9a8b7c6d.webp", "position": 3 }
        ]
      }
    ],
    "total_items": [
      { "count": "1" }
    ]
  }
}
```


## 3. TRANSACTIONS

### **Crear una transaccion**

* **Ruta:** `POST /transactions`
* **Descripción:** Crea la transaccion para un anuncio. Chequea el usuario por JWT.Retorna los datos del artículo creado.
* **Request:**
* **URL:** `https://localhost:8443/api/catalog/transactions`
* **Headers:** `Content-Type: application/json`, `Cookie: token=...`
* **Body:**

```json
{
    "listingId": "5a529f8f-6138-4825-ade0-07b69d7e9f8d",
    "sellerId": "5e89669e-5e04-4860-8451-b3b0d2d2a45d",
    "buyerId": "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
    "price": 100   
}
```

* **Response:**

```json
{
  "status": "success",
  "message": "Transaction created successfully",
  "data": {
    "listing": "5a529f8f-6138-4825-ade0-07b69d7e9f8d",
    "user": "5e89669e-5e04-4860-8451-b3b0d2d2a45d"
  }
}
```

