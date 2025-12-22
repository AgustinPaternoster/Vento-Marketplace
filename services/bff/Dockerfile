FROM node:20-alpine

WORKDIR /app

# Copy package.json
COPY package*.json ./

# Depedencies
RUN npm install

COPY . .

EXPOSE 3000

# Command progress (hot reload)
CMD ["npm", "run", "dev"]