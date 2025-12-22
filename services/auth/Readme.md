# 1. Construir la imagen
docker build -t bff-image .

# 2. Correr el contenedor
docker run -p 3001:3001 bff-image