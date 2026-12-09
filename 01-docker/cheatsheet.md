# Cheatsheet — Docker CLI

## Images

| Commande | Description |
|---|---|
| `docker build -t <nom:tag> .` | Construit une image à partir du Dockerfile du dossier courant et la tague |
| `docker images` | Liste les images locales |
| `docker pull <image>` | Télécharge une image depuis un registre |
| `docker push <image>` | Envoie une image vers un registre |
| `docker tag <image> <repo/image:tag>` | Crée un nouveau nom (tag) pour une image |
| `docker rmi <image>` | Supprime une image locale |
| `docker image prune` | Supprime les images inutilisées |
| `docker history <image>` | Affiche les couches d'une image |

## Conteneurs

| Commande | Description |
|---|---|
| `docker run <image>` | Crée et démarre un conteneur |
| `docker run -d -p 8080:80 --name web <image>` | En arrière-plan, port publié, nommé |
| `docker run -it --rm <image> sh` | Shell interactif, supprimé à la sortie |
| `docker ps` | Liste les conteneurs en cours |
| `docker ps -a` | Liste tous les conteneurs (y compris arrêtés) |
| `docker logs -f <conteneur>` | Affiche et suit les logs |
| `docker exec -it <conteneur> sh` | Ouvre un shell dans un conteneur en cours |
| `docker inspect <conteneur>` | Détails complets (JSON) |
| `docker stop <conteneur>` | Arrête un conteneur |
| `docker stop $(docker ps -q)` | Arrête **tous** les conteneurs en cours |
| `docker start <conteneur>` | Redémarre un conteneur arrêté |
| `docker rm <conteneur>` | Supprime un conteneur (alias de `docker container rm`) |
| `docker container prune` | Supprime tous les conteneurs arrêtés |

## Réseaux et volumes

| Commande | Description |
|---|---|
| `docker network ls` | Liste les réseaux |
| `docker network create <nom>` | Crée un réseau |
| `docker volume ls` | Liste les volumes |
| `docker volume create <nom>` | Crée un volume |
| `docker run -v <volume>:/chemin <image>` | Monte un volume |

## Docker Compose

| Commande | Description |
|---|---|
| `docker compose up -d` | Démarre tous les services du `compose.yaml` |
| `docker compose ps` | Liste les services |
| `docker compose logs -f` | Logs de tous les services |
| `docker compose down` | Arrête et supprime les services |

## Système

| Commande | Description |
|---|---|
| `docker --version` | Version de la CLI |
| `docker info` | Informations sur le démon |
| `docker system df` | Espace disque utilisé |
| `docker system prune` | Nettoie tout ce qui est inutilisé |
| `docker login` | Se connecte à un registre |

## IBM Cloud Container Registry (labs du cours)

| Commande | Description |
|---|---|
| `ibmcloud cr login` | Connecte Docker au registre IBM Cloud |
| `ibmcloud cr images` | Liste les images du registre |
| `ibmcloud cr namespaces` | Affiche les namespaces accessibles |
| `ibmcloud cr region-set <region>` | Définit la région cible |
| `ibmcloud target` | Affiche le compte ciblé |
| `ibmcloud version` | Version de la CLI IBM Cloud |

## Commandes shell utiles

| Commande | Description |
|---|---|
| `curl localhost:<port>` | Teste l'application |
| `export MY_NAMESPACE=xxx` | Définit une variable d'environnement |
| `git clone <repo>` | Clone un dépôt Git |
| `ls` | Liste le dossier courant |
| `exit` | Quitte le shell / le conteneur |
