# Usamos una imagen ligera de Node (versión compatible con Vite)
FROM node:20-alpine

# Establecemos el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiamos primero los archivos de dependencias (para aprovechar la caché de Docker)
COPY package*.json ./

# Instalamos las dependencias
RUN npm install

# Copiamos el resto del código fuente
COPY . .

# Exponemos el puerto por defecto de Vite
EXPOSE 5173

# Ejecutamos el servidor de desarrollo.
# IMPORTANTE: "--host" es necesario para que el contenedor sea accesible desde fuera
CMD ["npm", "run", "dev", "--", "--host"]