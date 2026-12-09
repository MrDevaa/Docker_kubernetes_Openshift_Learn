# 1. Introduction à Docker

## Définition

> **Docker** est une plateforme ouverte pour **développer, expédier et exécuter** des applications sous forme de conteneurs.

Docker s'appuie sur les fonctionnalités du noyau Linux (**namespaces** et **cgroups**, voir [00-fondamentaux](../00-fondamentaux/02-conteneurs-vs-machines-virtuelles.md)) pour créer des environnements isolés.

---

## L'architecture Docker

Docker suit une architecture **client-serveur** :

```
┌──────────────┐   API REST   ┌─────────────────────────────┐   pull/push   ┌──────────────┐
│ Client Docker│ ───────────► │        Hôte Docker          │ ◄───────────► │   Registre   │
│ (docker CLI) │              │  ┌───────────────────────┐  │               │ (Docker Hub, │
│              │              │  │ Démon Docker (dockerd) │  │               │  privé…)     │
│ docker build │              │  └───────────────────────┘  │               └──────────────┘
│ docker run   │              │  Images · Conteneurs        │
│ docker pull  │              │  Réseaux · Volumes          │
└──────────────┘              └─────────────────────────────┘
```

| Composant | Rôle |
|---|---|
| **Client Docker** (`docker`) | L'outil en ligne de commande que tu utilises. Il envoie tes commandes au démon via l'**API Docker**. Peut parler à un démon local ou distant. |
| **Démon Docker** (`dockerd`) | Le « moteur » qui tourne en arrière-plan sur l'**hôte**. Il crée et gère les objets Docker. |
| **Registre** | Le « magasin » d'images (ex. **Docker Hub**). On y **pousse** (`push`) et on y **tire** (`pull`) des images. |

---

## Les objets Docker

| Objet | Description | Leçon |
|---|---|---|
| **Dockerfile** | Fichier texte avec les instructions pour construire une image | [03](03-dockerfile.md) |
| **Image** | Modèle **en lecture seule** qui sert à créer des conteneurs | [02](02-images-et-conteneurs.md) |
| **Conteneur** | Instance **en cours d'exécution** d'une image | [02](02-images-et-conteneurs.md) |
| **Réseau** | Isole et relie la communication entre conteneurs | [04](04-reseaux-et-stockage.md) |
| **Volume** | Conserve les données au-delà de la vie d'un conteneur | [04](04-reseaux-et-stockage.md) |
| **Plugins** | Extensions (ex. stockage externe, réseau) | — |

> 🧠 **Analogie :** le **Dockerfile** est la recette, l'**image** est le gâteau surgelé, le **conteneur** est le gâteau servi à table. On peut servir plusieurs parts (conteneurs) à partir du même gâteau (image).

---

## Le flux de travail de base

```
Dockerfile ──docker build──► Image ──docker run──► Conteneur
                               │
                               └──docker push──► Registre ──docker pull──► autre machine
```

| Commande | Action |
|---|---|
| `docker build` | Crée une image à partir d'un Dockerfile |
| `docker images` | Liste les images locales |
| `docker run` | Crée et démarre un conteneur à partir d'une image |
| `docker push` | Envoie une image vers un registre |
| `docker pull` | Récupère une image depuis un registre |

---

## Avantages et limites

**✅ Avantages**
- Déploiements rapides, cohérents et reproductibles.
- Images légères et réutilisables (couches partagées).
- Automatisation → moins d'erreurs, maintenance simplifiée.
- S'intègre naturellement aux pratiques **Agile** et **CI/CD**.
- Portabilité entre plateformes (poste de dev, serveurs, cloud).

**⚠️ Limites**
- Moins adapté aux applications avec une **interface graphique riche**.
- Les applications **monolithiques** en tirent moins de bénéfices.
- Les besoins de **sécurité** ou de **performance** extrêmes demandent une configuration soignée (le noyau est partagé).

---

## ✅ À retenir

- Docker = **client** (`docker`) + **démon** (`dockerd`) + **registre**.
- Dockerfile → **build** → image → **run** → conteneur.
- Les images se partagent via un registre avec **push** / **pull**.

➡️ Suivant : [Images et conteneurs](02-images-et-conteneurs.md)
