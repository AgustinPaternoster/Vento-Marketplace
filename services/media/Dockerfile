FROM node:20-alpine

WORKDIR /app

# Crear carpeta de uploads y asignar permisos al usuario 'node' (seguridad)
RUN mkdir -p /uploads && chown -R node:node /uploads

# Puerto interno de Media
EXPOSE 3003

CMD npm install && npm run dev