# Verificación del build de producción en un entorno Linux limpio.
# No es para desarrollo: `npm run dev` se sigue ejecutando nativo en Windows
# (el hot-reload dentro de un contenedor es notablemente más lento).
#
# Uso:  npm run build:docker
#
# Ese script hace `docker build` + `docker cp` y deja el resultado en
# ./out-docker. No lances `docker build --output ...` a mano: esa opción
# necesita BuildKit y falla con el builder clásico.

FROM node:20-slim

WORKDIR /app

# .npmrc lleva legacy-peer-deps=true, necesario para que `npm ci` resuelva
# los peer deps con React 19. Debe copiarse antes de instalar.
COPY package.json package-lock.json .npmrc ./
RUN npm ci

COPY . .

# clean -> next build -> fix-paths.js -> minify-html.js -> prepare-for-plesk.js
# Deja los artefactos en /app/out y /app/DEPLOYMENT_INSTRUCTIONS.txt.
RUN npm run build:plesk
