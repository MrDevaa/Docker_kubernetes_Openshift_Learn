# Lab 1 — Construire et exécuter ta première image

## Objectifs

- Construire une image à partir d'un Dockerfile
- Lancer, inspecter et arrêter un conteneur
- Pousser l'image dans un registre

**Prérequis :** Docker installé (`docker --version` doit répondre).

---

## Tâche 1 — Construire l'image

```bash
cd 01-docker/exemples/hello-node
docker build -t hello-node:1.0 .
docker images hello-node
```

✔️ Tu dois voir `hello-node` avec le tag `1.0` et sa taille.

---

## Tâche 2 — Lancer le conteneur

```bash
docker run -d --name hello -p 3000:3000 hello-node:1.0
docker ps
curl localhost:3000
```

✔️ Réponse attendue : `Hello depuis un conteneur ! (hôte : <id du conteneur>)`

> Le nom d'hôte affiché est l'identifiant court du conteneur : compare-le avec la colonne `CONTAINER ID` de `docker ps`.

---

## Tâche 3 — Explorer le conteneur

```bash
docker logs hello                 # logs de l'application
docker exec -it hello sh          # entrer dans le conteneur
  whoami                          # → node (pas root !)
  ls /app
  exit
docker inspect hello --format '{{.State.Health.Status}}'   # → healthy (après ~30 s)
```

---

## Tâche 4 — Variable d'environnement

```bash
docker run -d --name hello2 -p 3001:3000 -e MESSAGE="Bonjour" hello-node:1.0
curl localhost:3001
```

✔️ Le message a changé **sans reconstruire l'image** : c'est comme ça qu'on configure une même image pour plusieurs environnements.

---

## Tâche 5 — Pousser l'image (optionnel, compte Docker Hub requis)

```bash
docker login
docker tag hello-node:1.0 <ton-pseudo>/hello-node:1.0
docker push <ton-pseudo>/hello-node:1.0
```

---

## Nettoyage

```bash
docker stop hello hello2
docker rm hello hello2
```

---

## Pour aller plus loin

1. Modifie `app.js`, reconstruis en `1.1` : quelles étapes sont reprises du cache (`CACHED`) ?
2. Inverse les lignes `COPY package*.json` et `COPY . .` dans le Dockerfile, modifie `app.js` et reconstruis : que remarques-tu ?
