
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
      "id": "6aede4d9-ba5e-43ab-97ce-0256826a75c8",
      "title": "Cortacésped Eléctrico",
      "description": "Potencia 1200W, ideal para jardines pequeños.",
      "price": "75.00",
      "state": "pending",
      "createdAt": "2026-03-03T16:53:21.671Z",
      "latitude": -5.98446,
      "longitude": 37.38909,
      "categoryId": 273,
      "categoryName": "Maquinaria de jardín",
      "photos": null
    },
    {
      "id": "7c3489e9-7d7c-4845-b777-65ac52202969",
      "title": "Auriculares Sony Cancelación Ruido",
      "description": "Modelo WH-1000XM4. Calidad de sonido excelente.",
      "price": "180.00",
      "state": "pending",
      "createdAt": "2026-03-03T16:53:21.671Z",
      "latitude": -3.68834,
      "longitude": 40.43355,
      "categoryId": 177,
      "categoryName": "Auriculares",
      "photos": null
    },
    {
      "id": "9659c3be-e1f9-4b63-bc62-888a970add19",
      "title": "Mancuernas Ajustables 20kg",
      "description": "Par de mancuernas con discos intercambiables.",
      "price": "45.00",
      "state": "pending",
      "createdAt": "2026-03-03T16:53:21.671Z",
      "latitude": -0.37628,
      "longitude": 39.46991,
      "categoryId": 59,
      "categoryName": "Otros deportes",
      "photos": null
    },
    {
      "id": "d59d62eb-c3fe-4f62-88e7-ed3a38d87f2c",
      "title": "Zapatillas Nike Air Max",
      "description": "Edición limitada, talla 44. Puestas dos veces.",
      "price": "95.00",
      "state": "pending",
      "createdAt": "2026-03-03T16:53:21.671Z",
      "latitude": -3.68834,
      "longitude": 40.43355,
      "categoryId": 140,
      "categoryName": "Calzado",
      "photos": null
    }
  ]
}

```

### **Obtener anuncio por ID**

* **Ruta:** `GET /listings/:id`
* **Descripción:** Retorna el producto (anuncio) solicitado.
* **Request de ejemplo:** `https://localhost:8443/api/catalog/listings/9659c3be-e1f9-4b63-bc62-888a970add19`
* **Response:**

```json
{
  "status": "success",
  "data": {
    "id": "3e00862b-19a3-437a-9ad2-b482b79f9b43",
    "userId": "2d931510-3970-47ff-8c3b-2c1f62e666a2",
    "title": "Set de 4 Sillas Nórdicas",
    "description": "Madera de haya y polipropileno blanco. Muy cómodas.",
    "price": "120.00",
    "state": "pending",
    "createdAt": "2026-03-09T09:31:25.446Z",
    "longitude": 40.41041086770117,
    "latitude": -3.703892818630257,
    "categoryId": 237,
    "categoryName": "Sillas y taburetes",
    "photos": [
      {
        "path": "/ruta/3361",
        "position": 1
      },
      {
        "path": "/ruta/3362",
        "position": 2
      }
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
  "title": "XXXX TEST 16 XXXX",
  "description": "ESTO ES UNA PRUEBA",
  "price": 73,
  "longitude": 40.43355,
  "latitude": -3.68834,
  "idCategory": 140,
  "photos":[
    {"path": "/vento/1234", "position": 1},
    {"path": "/vento/1235", "position": 2},
    {"path": "/vento/1236", "position": 3}
  ]
}

```

* **Response:**

```json
{
  "status": "success",
  "message": "Listing created successfully",
  "data": {
    "id": "a3ab57a9-b4dd-4460-b13e-af6081a1b9d7",
    "user_id": "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
    "title": "XXXX TEST 16 XXXX",
    "description": "ESTO ES UNA PRUEBA",
    "price": "73.00",
    "state": "pending",
    "created_at": "2026-03-03T18:01:13.721Z",
    "location": "0101000020E61000002497FF907E374440A83AE466B8810DC0",
    "idCategory": 140,
    "photos": [
      { "path": "/vento/1234", "position": 1 },
      { "path": "/vento/1235", "position": 2 },
      { "path": "/vento/1236", "position": 3 }
    ]
  }
}

```

### **Actualizar un anuncio**

* **Ruta:** `PUT /listings/:id`
* **Descripción:** Actualiza el anuncio. Verifica el usuario por JWT.
* **Request:**
* **URL:** `https://localhost:8443/api/catalog/listings/a3ab57a9-b4dd-4460-b13e-af6081a1b9d7`
* **Body:**



```json
{
  "title": "XXX TEST -- MODIFICADO XXX",
  "description": "MODIFICADO",
  "price": 103,
  "state": "pending",
  "longitude": 40.43355,
  "latitude": -3.68834,
  "idCategory": 141,
  "photos":[
    {"path": "/vento/4444", "position": 1},
    {"path": "/vento/5555", "position": 2},
    {"path": "/vento/6666", "position": 3}
  ]
}

```

* **Response:**

```json
{
  "status": "success",
  "message": "Listing updated successfully",
  "data": {
    "id": "a3ab57a9-b4dd-4460-b13e-af6081a1b9d7",
    "user_id": "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
    "title": "XXX TEST -- MODIFICADO XXX",
    "description": "MODIFICADO",
    "price": "103.00",
    "state": "pending",
    "created_at": "2026-03-03T18:01:13.721Z",
    "location": "0101000020E6100000A83AE466B8810DC02497FF907E374440",
    "photos": [
      { "path": "/vento/4444", "position": 1 },
      { "path": "/vento/5555", "position": 2 },
      { "path": "/vento/6666", "position": 3 }
    ],
    "idCategory": 141
  }
}

```

### **borra un anuncio**

* **Ruta:** `DELETE /listings/:id`
* **Descripción:** Borra el anuncio. Verifica el usuario por JWT. Verifica que el anuncio no tiene transacciones pendientes
* **Request:**
* **URL:** `https://localhost:8443/api/catalog/listings/6aede4d9-ba5e-43ab-97ce-0256826a75c8`

* **Response:**

```json
{
  "status": "success",
  "message": "Listing deleted successfully",
  "data": {
    "id": "6aede4d9-ba5e-43ab-97ce-0256826a75c8",
    "user_id": "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
    "title": "Cortacésped Eléctrico",
    "description": "Potencia 1200W, ideal para jardines pequeños.",
    "price": "75.00",
    "state": "cancelled",
    "created_at": "2026-03-09T09:31:25.446Z",
    "location": "0101000020E6100000423D1654F6514440914771E92B4609C0"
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
    "id": "b7ad4191-41f4-4092-aadc-6b12aa0c000d",
    "userId": "7b11d33c-1d0c-4c6e-8e8e-c90a2334f55a",
    "title": "Lámpara de Pie Minimalista",
    "description": "Color negro mate, regulable en intensidad. Como nueva.",
    "price": "35.00",
    "state": "pending",
    "createdAt": "2026-03-03T16:53:21.671Z",
    "latitude": 2.1734,
    "longitude": 41.38506,
    "categoryId": 263,
    "categoryName": "Apliques, lámparas, pantallas y bases",
    "photos": []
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
* **Paginación:** `page` (número de página) – trae 5 anuncios por página.


* **Request de ejemplo 1:** `GET https://localhost:8443/api/catalog/listings/search?categoryId=4&minPrice=10&maxPrice=200&orderBy=price_low_to_high&page=0`
* **Response:**

```json
{
  "status": "success",
  "data": {
    "listings": [
      {
        "id": "8693190f-2aaf-41a4-a6ff-1b05aa92ab7a",
        "userId": "7b11d33c-1d0c-4c6e-8e8e-c90a2334f55a",
        "title": "Vestido de Verano Floral",
        "description": "Vestido ligero, talla S. Ideal para vacaciones.",
        "price": "25.00",
        "state": "pending",
        "createdAt": "2026-03-03T16:53:21.671Z",
        "latitude": -3.7052,
        "logitude": 40.4203,
        "categoryname": "Ropa",
        "photos": null
      },
      {
        "id": "1bb90b48-e80b-4205-a6f6-25088bec0fe8",
        "userId": "5e89669e-5e04-4860-8451-b3b0d2d2a45d",
        "title": "Chaqueta Vaquera Vintage",
        "description": "Chaqueta azul clásica, talla M. Muy buen estado.",
        "price": "45.00",
        "state": "pending",
        "createdAt": "2026-03-03T16:53:21.671Z",
        "latitude": -3.70379,
        "logitude": 40.41678,
        "categoryname": "Ropa",
        "photos": null
      },
      {
        "id": "aa870fef-c8fa-4bf3-8d10-5c76bb6405ce",
        "userId": "2d931510-3970-47ff-8c3b-2c1f62e666a2",
        "title": "Botas de Cuero Talla 42",
        "description": "Botas de cuero marrón hechas a mano. Muy resistentes.",
        "price": "85.00",
        "state": "pending",
        "createdAt": "2026-03-03T16:53:21.671Z",
        "latitude": 2.1734,
        "logitude": 41.38506,
        "categoryname": "Calzado",
        "photos": null
      },
      {
        "id": "d59d62eb-c3fe-4f62-88e7-ed3a38d87f2c",
        "userId": "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
        "title": "Zapatillas Nike Air Max",
        "description": "Edición limitada, talla 44. Puestas dos veces.",
        "price": "95.00",
        "state": "pending",
        "createdAt": "2026-03-03T16:53:21.671Z",
        "latitude": -3.68834,
        "logitude": 40.43355,
        "categoryname": "Calzado",
        "photos": null
      },
      {
        "id": "a3ab57a9-b4dd-4460-b13e-af6081a1b9d7",
        "userId": "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
        "title": "XXX TEST -- MODIFICADO XXX",
        "description": "MODIFICADO",
        "price": "103.00",
        "state": "pending",
        "createdAt": "2026-03-03T18:01:13.721Z",
        "latitude": -3.68834,
        "logitude": 40.43355,
        "categoryname": "Ropa",
        "photos": [
          { "id": 4, "path": "/vento/4444", "postition": 1 },
          { "id": 5, "path": "/vento/5555", "postition": 2 },
          { "id": 6, "path": "/vento/6666", "postition": 3 }
        ]
      }
    ],
    "total_items": [
      { "count": "5" }
    ]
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
        "userId": "5e89669e-5e04-4860-8451-b3b0d2d2a45d",
        "title": "Chaqueta Vaquera Vintage",
        "description": "Chaqueta azul clásica, talla M. Muy buen estado.",
        "price": "45.00",
        "state": "pending",
        "createdAt": "2026-03-09T09:31:25.446Z",
        "latitude": 41.401588306438065,
        "logitude": 2.1766729433545158,
        "categoryname": "Ropa",
        "photos": null
      },
      {
        "id": "aaf36a1b-8711-460d-8949-8b4750c7e4a2",
        "userId": "5e89669e-5e04-4860-8451-b3b0d2d2a45d",
        "title": "iPad Air 4ª Gen",
        "description": "Color verde, 64GB. Incluye cargador original.",
        "price": "350.00",
        "state": "pending",
        "createdAt": "2026-03-09T09:31:25.446Z",
        "latitude": 41.43626531931571,
        "logitude": 2.187738392619786,
        "categoryname": "Tablets",
        "photos": null
      },
      {
        "id": "fc82d7cb-c5a7-4959-b34d-76b672816d3c",
        "userId": "2d931510-3970-47ff-8c3b-2c1f62e666a2",
        "title": "Cámara Digital 24MP",
        "description": "Cámara compacta con zoom óptico 3x.",
        "price": "120.00",
        "state": "pending",
        "createdAt": "2026-03-09T09:31:25.446Z",
        "latitude": 41.386837644805055,
        "logitude": 2.149568094810268,
        "categoryname": "Cámaras",
        "photos": null
      },
      {
        "id": "d59d62eb-c3fe-4f62-88e7-ed3a38d87f2c",
        "userId": "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
        "title": "Zapatillas Nike Air Max",
        "description": "Edición limitada, talla 44. Puestas dos veces.",
        "price": "95.00",
        "state": "pending",
        "createdAt": "2026-03-09T09:31:25.446Z",
        "latitude": 41.43518010325037,
        "logitude": 2.1599023925879486,
        "categoryname": "Calzado",
        "photos": null
      }
    ],
    "total_items": [
      {
        "count": "4"
      }
    ]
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
        "userId": "5e89669e-5e04-4860-8451-b3b0d2d2a45d",
        "title": "Chaqueta Vaquera Vintage",
        "description": "Chaqueta azul clásica, talla M. Muy buen estado.",
        "price": "45.00",
        "state": "pending",
        "createdAt": "2026-03-09T09:31:25.446Z",
        "latitude": 41.401588306438065,
        "logitude": 2.1766729433545158,
        "categoryname": "Ropa",
        "photos": null
      }
    ],
    "total_items": [
      {
        "count": "1"
      }
    ]
  }
}
```
