# --- Image de base : précise et légère (jamais "latest" en production) ---
FROM node:20-alpine

# --- Métadonnées de l'image ---
LABEL version="1.0" \
      description="Application Node.js d'exemple"

# --- Variables d'environnement (disponibles au build et à l'exécution) ---
ENV NODE_ENV=production \
    PORT=3000

# --- Répertoire de travail dans l'image ---
WORKDIR /app

# --- 1) Copier d'abord les fichiers de dépendances ---
# Tant que package.json ne change pas, Docker réutilise le cache de la couche "npm install".
COPY package*.json ./
RUN npm install --omit=dev

# --- 2) Puis copier le code (change souvent) ---
COPY . .

# --- Port écouté (documentation : c'est "docker run -p" qui publie réellement) ---
EXPOSE 3000

# --- Vérification de santé (wget est fourni par Alpine) ---
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -qO- http://localhost:3000/ || exit 1

# --- Sécurité : ne pas tourner en root (l'utilisateur "node" existe dans l'image) ---
USER node

# --- Commande lancée au démarrage du conteneur ---
CMD ["node", "app.js"]
