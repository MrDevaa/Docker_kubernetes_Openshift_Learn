# 4. Réseaux et stockage

## Partie A — Les réseaux

Docker utilise des **réseaux** pour **isoler** et **relier** les conteneurs.

### Types de réseaux

| Driver | Description | Usage |
|---|---|---|
| `bridge` | Réseau privé sur l'hôte. **Par défaut.** | Conteneurs sur une même machine |
| `host` | Le conteneur partage la pile réseau de l'hôte (pas d'isolation réseau). `localhost` dans le conteneur = l'hôte. | Performance réseau maximale |
| `none` | Aucun réseau. | Isolation totale |
| `overlay` | Réseau réparti sur plusieurs hôtes. | Docker Swarm |

### Faire communiquer deux conteneurs

Sur un réseau **créé par toi**, les conteneurs se trouvent **par leur nom** (DNS intégré) :

```bash
docker network create mon-reseau
docker run -d --name db  --network mon-reseau -e POSTGRES_PASSWORD=secret postgres:16
docker run -d --name app --network mon-reseau mon-app:1.0
# Dans "app", la base est accessible à l'adresse  db:5432
```

### Exposer un conteneur à l'extérieur

```bash
docker run -p 8080:80 nginx    # port 8080 de l'hôte → port 80 du conteneur
```

---

## Partie B — Le stockage

Par défaut, tout ce qu'un conteneur écrit est **perdu** quand il est supprimé. Pour garder des données :

```
           Hôte                                  Conteneur
┌─────────────────────────┐              ┌───────────────────┐
│ Zone gérée par Docker   │── volume ───►│ /var/lib/postgres │
│ /home/moi/projet        │── bind ─────►│ /app              │
│ Mémoire (RAM)           │── tmpfs ────►│ /tmp/cache        │
└─────────────────────────┘              └───────────────────┘
```

| Type | Où sont les données | Quand l'utiliser |
|---|---|---|
| **Volume** | Dans une zone gérée par Docker | ✅ **Recommandé** pour les données d'application (bases de données…) |
| **Bind mount** (montage de liaison) | Un dossier précis de ta machine | Développement : modifier le code sans reconstruire l'image |
| **tmpfs** | En mémoire, jamais sur disque | Données temporaires ou sensibles |

```bash
# Volume
docker volume create donnees
docker run -d -v donnees:/var/lib/postgresql/data postgres:16

# Bind mount
docker run -d -v "$(pwd)":/app mon-app:dev

# Gérer les volumes
docker volume ls
docker volume inspect donnees
docker volume rm donnees
```

---

## Bonus : Docker Compose

Pour décrire plusieurs conteneurs, réseaux et volumes dans **un seul fichier** :

```yaml
# compose.yaml
services:
  app:
    build: .
    ports:
      - "3000:3000"
    depends_on:
      - db
  db:
    image: postgres:16
    environment:
      POSTGRES_PASSWORD: secret
    volumes:
      - donnees:/var/lib/postgresql/data
volumes:
  donnees:
```

```bash
docker compose up -d     # tout démarrer
docker compose down      # tout arrêter
```

> Compose crée automatiquement un réseau commun : `app` joint la base via `db:5432`.

---

## ✅ À retenir

- **Réseau personnalisé** → les conteneurs se parlent par leur **nom**.
- `-p hôte:conteneur` pour exposer un port vers l'extérieur.
- **Volume** pour les données à garder, **bind mount** pour le développement.

➡️ Suivant : [Registres](05-registres.md)
