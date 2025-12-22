FROM node:20-alpine

WORKDIR /app

# Crear carpeta de uploads y asignar permisos al usuario 'node' (seguridad)
RUN mkdir -p /uploads && chown -R node:node /uploads

COPY package*.json ./
RUN npm install

COPY . .

# Puerto interno de Media
EXPOSE 3003

# Cambiamos al usuario node para ejecutar (buena práctica, opcional)
USER node

CMD ["npm", "run", "dev"]