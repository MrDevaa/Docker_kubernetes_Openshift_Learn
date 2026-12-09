# 3. Le Dockerfile

> Un **Dockerfile** est un fichier texte qui contient, dans l'ordre, toutes les instructions pour construire une image. Docker le lit de haut en bas avec `docker build`.

## Exemple complet

Fichier réel disponible ici : [exemples/hello-node/Dockerfile](exemples/hello-node/Dockerfile)

```dockerfile
# 1. Image de base
FROM node:20-alpine

# 2. Métadonnées
LABEL version="1.0" \
      description="Application Node.js d'exemple"

# 3. Variables d'environnement
ENV NODE_ENV=production \
    PORT=3000

# 4. Répertoire de travail
WORKDIR /app

# 5. Dépendances d'abord (profite du cache)
COPY package*.json ./
RUN npm install --omit=dev

# 6. Puis le code
COPY . .

# 7. Port documenté
EXPOSE 3000

# 8. Vérification de santé
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -qO- http://localhost:3000/ || exit 1

# 9. Utilisateur non-root
USER node

# 10. Commande de démarrage
CMD ["node", "app.js"]
```

---

## Les instructions une par une

| Instruction | Rôle | Exemple |
|---|---|---|
| `FROM` | **Toujours en premier.** Définit l'image de base. | `FROM node:20-alpine` |
| `LABEL` | Ajoute des métadonnées (version, auteur…). | `LABEL maintainer="moi"` |
| `ENV` | Définit des variables d'environnement, disponibles au build **et** à l'exécution. | `ENV PORT=3000` |
| `ARG` | Variable disponible **uniquement au build** (`docker build --build-arg`). | `ARG VERSION=1.0` |
| `WORKDIR` | Répertoire courant pour les instructions suivantes (créé s'il n'existe pas). | `WORKDIR /app` |
| `COPY` | Copie des fichiers de ta machine vers l'image. | `COPY . .` |
| `ADD` | Comme `COPY`, mais sait aussi extraire des archives `.tar` et télécharger des URL. | `ADD app.tar.gz /app` |
| `RUN` | Exécute une commande **pendant le build** (crée une couche). | `RUN npm install` |
| `EXPOSE` | **Documente** le port écouté. Ne publie rien : c'est `-p` qui publie. | `EXPOSE 3000` |
| `HEALTHCHECK` | Commande que Docker lance régulièrement pour savoir si le conteneur est en bonne santé. | voir ci-dessus |
| `USER` | Utilisateur qui exécute les instructions suivantes et le conteneur. | `USER node` |
| `CMD` | Commande **par défaut** au démarrage du conteneur (remplaçable par `docker run image autre-commande`). | `CMD ["node", "app.js"]` |
| `ENTRYPOINT` | Commande **principale** du conteneur ; `CMD` lui fournit alors les arguments par défaut. | `ENTRYPOINT ["python"]` |

### Les pièges classiques

- **`COPY` vs `ADD`** → utilise `COPY` par défaut ; `ADD` seulement pour extraire une archive.
- **`RUN` vs `CMD`** → `RUN` s'exécute au **build**, `CMD` au **démarrage** du conteneur.
- **`CMD` vs `ENTRYPOINT`** → avec `ENTRYPOINT ["python"]` et `CMD ["app.py"]`, le conteneur lance `python app.py` ; `docker run image test.py` lance `python test.py`.
- **Forme JSON** → préfère `CMD ["node", "app.js"]` à `CMD node app.js` (le processus reçoit correctement les signaux d'arrêt).

---

## Le fichier `.dockerignore`

Comme `.gitignore`, il exclut des fichiers du contexte de build (plus rapide, plus sûr) :

```
node_modules
.git
*.log
.env
```

---

## Bonnes pratiques

1. **Image de base précise et légère** : `node:20-alpine` plutôt que `node:latest`.
2. **Ordre des couches** : dépendances avant le code, pour profiter du cache.
3. **Ne jamais mettre de secrets** (mots de passe, clés API) dans un Dockerfile.
4. **Utilisateur non-root** avec `USER`.
5. **Un seul processus par conteneur.**
6. **Multi-stage build** pour les langages compilés : on compile dans une première image, on copie seulement le binaire dans une image finale minuscule.

```dockerfile
FROM golang:1.22 AS build
WORKDIR /src
COPY . .
RUN go build -o /app

FROM gcr.io/distroless/base
COPY --from=build /app /app
CMD ["/app"]
```

---

## Construire et lancer

```bash
docker build -t hello-node:1.0 .          # le "." est le contexte de build
docker run -d -p 3000:3000 hello-node:1.0
curl localhost:3000
```

---

## ✅ À retenir

- `FROM` en premier, `CMD` pour démarrer.
- `RUN` = au build ; `CMD` / `ENTRYPOINT` = au démarrage.
- Ordonner les couches pour le cache, pas de secrets, utilisateur non-root.

➡️ Suivant : [Réseaux et stockage](04-reseaux-et-stockage.md)
