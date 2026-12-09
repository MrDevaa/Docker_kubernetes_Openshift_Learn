# 2. Images et conteneurs

## L'image : un modèle en lecture seule

Une **image** est un fichier **immuable** qui contient le code, les bibliothèques et les dépendances d'une application. Elle sert de modèle pour créer des conteneurs.

### Les couches (layers)

Chaque instruction du Dockerfile qui modifie le système de fichiers (`FROM`, `RUN`, `COPY`, `ADD`) crée une **couche**. Une image est un empilement de couches en lecture seule.

```
┌───────────────────────────┐  ← couche du conteneur (lecture/écriture, éphémère)
├───────────────────────────┤
│ COPY . .                  │  couche 4
│ RUN npm install           │  couche 3
│ COPY package*.json ./     │  couche 2
│ FROM node:20-alpine       │  couche 1 (image de base)
└───────────────────────────┘  ← couches de l'image (lecture seule)
```

**Pourquoi c'est utile ?**
- **Économie d'espace** : deux images basées sur `node:20-alpine` partagent les mêmes couches de base sur le disque.
- **Cache de build** : si une couche n'a pas changé, Docker la réutilise → builds beaucoup plus rapides.

> 💡 Mets les instructions qui changent **rarement** en haut du Dockerfile, et celles qui changent **souvent** (ton code) en bas.

---

## Le nommage des images

```
docker.io / library / ubuntu : 24.04
└───┬───┘   └──┬──┘   └──┬─┘   └─┬─┘
 registre   namespace  dépôt     tag
```

| Partie | Rôle | Par défaut |
|---|---|---|
| **Registre** (hostname) | Où l'image est stockée | `docker.io` (Docker Hub) |
| **Namespace** | Utilisateur ou organisation | `library` (images officielles) |
| **Dépôt** (repository) | Nom de l'image | — |
| **Tag** | Version de l'image | `latest` |

Exemples :
- `nginx` = `docker.io/library/nginx:latest`
- `us.icr.io/mon-namespace/hello-world:1` = image dans IBM Cloud Container Registry

> ⚠️ `latest` ne veut **pas** dire « la plus récente », c'est juste le tag par défaut. En production, utilise toujours un tag précis (`1.4.2`).

---

## Le conteneur : une image en exécution

Un **conteneur** est une instance exécutable d'une image. Docker ajoute une fine **couche en écriture** au-dessus des couches de l'image.

- Les conteneurs sont **isolés** les uns des autres.
- Ils peuvent être connectés à un ou plusieurs **réseaux**.
- ⚠️ Les données écrites dans un conteneur **disparaissent** quand on le supprime → utiliser des **volumes** ([leçon 4](04-reseaux-et-stockage.md)).

### Cycle de vie

```
 docker create      docker start        docker stop        docker rm
 ─────────────► Created ─────────► Running ─────────► Exited ─────────► (supprimé)
                     docker run = create + start
```

### Commandes essentielles

```bash
docker run -d --name web -p 8080:80 nginx   # lancer en arrière-plan, port 8080 de l'hôte → 80 du conteneur
docker ps                                   # conteneurs en cours
docker ps -a                                # tous les conteneurs, y compris arrêtés
docker logs -f web                          # suivre les logs
docker exec -it web sh                      # ouvrir un shell dans le conteneur
docker stop web                             # arrêter
docker rm web                               # supprimer
```

| Option de `docker run` | Signification |
|---|---|
| `-d` | *detached* : en arrière-plan |
| `--name` | Donner un nom au conteneur |
| `-p hôte:conteneur` | Publier un port |
| `-e CLE=valeur` | Définir une variable d'environnement |
| `-v volume:/chemin` | Monter un volume |
| `--rm` | Supprimer le conteneur automatiquement à l'arrêt |
| `-it` | Mode interactif avec terminal |

---

## ✅ À retenir

- Image = **couches en lecture seule**, immuable, identifiée par `registre/namespace/dépôt:tag`.
- Conteneur = image + **couche en écriture éphémère**.
- Données à garder → **volumes**.

➡️ Suivant : [Le Dockerfile](03-dockerfile.md)
