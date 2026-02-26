FROM node:20-alpine
WORKDIR /app
EXPOSE 5173
CMD ["/bin/sh", "-c", "if [ ! -f /run/secrets/googleapi.txt ]; then echo 'ERROR: Missing /run/secrets/googleapi.txt. Check docker-compose volume mount.'; exit 1; fi; export VITE_GOOGLE_MAPS_API_KEY=\"$(tr -d '\\r\\n' < /run/secrets/googleapi.txt)\"; if [ -z \"$VITE_GOOGLE_MAPS_API_KEY\" ]; then echo 'ERROR: Empty Google Maps API key in /run/secrets/googleapi.txt.'; exit 1; fi; npm install && npm run dev"]