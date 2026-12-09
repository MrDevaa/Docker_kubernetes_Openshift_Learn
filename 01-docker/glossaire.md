# Glossaire — Docker

| Terme | Définition |
|---|---|
| **Bind mount** (montage de liaison) | Monte un dossier précis de l'hôte dans un conteneur. |
| **Build** | Construction d'une image à partir d'un Dockerfile (`docker build`). |
| **Client Docker** | La CLI `docker`. Envoie les commandes au démon via l'API Docker ; peut parler à plusieurs démons. |
| **Conteneur** | Instance exécutable d'une image, isolée, avec une couche en écriture éphémère. |
| **Contexte de build** | Dossier envoyé au démon lors du build (le `.` de `docker build .`). |
| **Couche** (layer) | Étape en lecture seule d'une image, créée par `FROM`, `RUN`, `COPY`, `ADD`. Partagée entre images. |
| **Démon Docker** (`dockerd`) | Processus en arrière-plan qui crée et gère images, conteneurs, réseaux et volumes. |
| **Dépôt** (repository) | Ensemble des versions (tags) d'une même image dans un registre. |
| **Docker** | Plateforme ouverte pour développer, expédier et exécuter des applications en conteneurs. |
| **Docker Compose** | Outil pour définir et lancer plusieurs conteneurs avec un fichier YAML. |
| **Docker Hub** | Registre public par défaut de Docker. |
| **Dockerfile** | Fichier texte contenant les instructions pour construire une image. |
| **`.dockerignore`** | Liste des fichiers exclus du contexte de build. |
| **Hôte Docker** | Machine sur laquelle tourne le démon Docker. Peut être distante (API exposée sur un port). |
| **Image** | Modèle immuable, en lecture seule, contenant tout ce qu'il faut pour lancer un conteneur. |
| **Multi-stage build** | Dockerfile à plusieurs `FROM` : on construit dans une image, on ne garde que le résultat dans l'image finale. |
| **Plugins Docker** | Extensions (stockage, réseau…) pour connecter Docker à des plateformes externes. |
| **Registre** | Service qui stocke et distribue des images (public ou privé). |
| **Registre privé** | Registre dont l'accès est restreint aux utilisateurs autorisés (ex. IBM Cloud Container Registry). |
| **Réseau Docker** | Isole et relie la communication entre conteneurs (`bridge`, `host`, `none`, `overlay`). |
| **REST API** | Interface HTTP utilisée par le client Docker pour parler au démon. |
| **Tag** | Étiquette qui identifie une version d'une image (`nginx:1.27`). Par défaut : `latest`. |
| **Volume** | Stockage géré par Docker qui persiste après la suppression du conteneur. |
