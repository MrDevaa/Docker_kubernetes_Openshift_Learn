# 2. Builds, S2I et ImageStreams

## Qu'est-ce qu'un build ?

> Un **build** est le processus qui transforme des **entrées** (code source, Dockerfile…) en un **objet résultant**, en général une **image de conteneur** exécutable.

Dans OpenShift, le build se fait **dans le cluster** : pas besoin de Docker sur ton poste.

```
 Code (Git) ──► BuildConfig ──► Build (Pod de build) ──► Image ──► ImageStream ──► Deployment
                 (le plan)        (l'instance)          (registre interne)
```

---

## BuildConfig

> Le **BuildConfig** est le **plan** d'un build ; chaque **Build** en est une exécution (comme une classe et ses instances).

Il définit 4 choses :

| Élément | Question | Exemple |
|---|---|---|
| **Source** | D'où vient le code ? | Dépôt Git, Dockerfile inline, binaire |
| **Stratégie** | Comment construire ? | S2I, Docker, Custom |
| **Sortie** (output) | Où va l'image ? | Un tag d'ImageStream |
| **Déclencheurs** (triggers) | Quand reconstruire ? | Webhook, changement d'image, de config → [leçon 3](03-declencheurs-de-build.md) |

Autres champs utiles :
- **`runPolicy`** : `Serial` (un build à la fois, par défaut), `Parallel`, `SerialLatestOnly` (ignore les builds intermédiaires en attente).
- **`postCommit`** : un *hook* lancé après la construction de l'image (ex. exécuter les tests) ; s'il échoue, le build échoue.

📄 [manifests/buildconfig.yaml](manifests/buildconfig.yaml)

---

## Les sources d'entrée

| Type de source | Description |
|---|---|
| **Git** | Le plus courant : URL d'un dépôt, branche, sous-dossier |
| **Dockerfile** | Un Dockerfile écrit directement dans le BuildConfig |
| **Binaire** | Fichiers envoyés depuis ton poste (`oc start-build --from-dir=.`) |
| **Image** | Fichiers copiés depuis une autre image |
| **Secrets / ConfigMaps** | Identifiants ou configuration nécessaires pendant le build |

---

## Les stratégies de build

| Stratégie | Fonctionnement | Quand l'utiliser |
|---|---|---|
| **Source-to-Image (S2I)** | Une **image builder** (Node.js, Python, Java…) récupère ton code, l'installe et produit l'image finale. **Pas besoin de Dockerfile.** | ✅ Le plus simple pour les développeurs |
| **Docker** | Construit à partir d'un **Dockerfile**, comme `docker build` | Tu as déjà un Dockerfile |
| **Custom** | Ta propre **image builder** personnalisée contient toute la logique | Cas très spécifiques ; ⚠️ réservé aux administrateurs (privilèges élevés) |

### S2I en une commande

```bash
oc new-app nodejs~https://github.com/sclorg/nodejs-ex.git --name=demo
#          └─┬──┘ └──────────────────┬───────────────────┘
#     image builder          code source
```

OpenShift crée automatiquement : ImageStream, BuildConfig, Deployment et Service.

---

## ImageStream

> Un **ImageStream** est une **abstraction** qui référence des images de conteneurs dans OpenShift. Il ne contient pas les images : il contient des **pointeurs** vers elles.

```
ImageStream "hello"
├── tag latest ──► image sha256:ab12… (registre interne)
├── tag dev    ──► image sha256:cd34…
└── tag prod   ──► image sha256:ef56…
```

**Pourquoi c'est utile ?**
- On référence `hello:prod` sans connaître l'URL complète du registre.
- Un **tag d'ImageStream** peut pointer vers une image externe (Docker Hub, Quay) **ou** interne.
- Quand un tag change, OpenShift peut **automatiquement** relancer un build ou redéployer (déclencheur de changement d'image).
- Promouvoir une image : `oc tag hello:dev hello:prod`.

📄 [manifests/imagestream.yaml](manifests/imagestream.yaml)

---

## CI/CD avec OpenShift

Le processus CI/CD d'OpenShift **intègre, teste, approuve et déploie** le code automatiquement vers les différents environnements :

```
git push ──► webhook ──► Build ──► tests (postCommit) ──► image dev ──► approbation ──► oc tag prod ──► déploiement prod
```

Outils : **OpenShift Pipelines** (basé sur Tekton), **OpenShift GitOps** (Argo CD), ou Jenkins.

---

## ✅ À retenir

- **Build** = entrées → image. **BuildConfig** = le plan (source + stratégie + sortie + triggers).
- Stratégies : **S2I** (sans Dockerfile), **Docker**, **Custom**.
- **ImageStream** = pointeurs vers des images, avec des tags, qui déclenchent des actions quand ils changent.

➡️ Suivant : [Déclencheurs de build](03-declencheurs-de-build.md)
