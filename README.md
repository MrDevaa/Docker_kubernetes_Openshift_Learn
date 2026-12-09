# Apprendre Docker, Kubernetes et OpenShift

Notes de cours structurées pour apprendre les conteneurs **pas à pas** : de « c'est quoi un conteneur ? » jusqu'au déploiement sur OpenShift.

Chaque section suit le même format :

| Fichier | Rôle |
|---|---|
| `README.md` | Sommaire de la section et objectifs |
| `01-…md`, `02-…md`, … | Les leçons, **à lire dans l'ordre** |
| `cheatsheet.md` | Les commandes à garder sous la main |
| `glossaire.md` | Les définitions des termes de la section |
| `exemples/` ou `manifests/` | Des fichiers réels (Dockerfile, YAML) commentés |
| `labs/` | Des exercices pratiques guidés |

---

## Parcours d'apprentissage

```
 00 Fondamentaux  ──►  01 Docker  ──►  02 Kubernetes  ──►  03 OpenShift
 (pourquoi ?)         (1 conteneur)    (des centaines)     (version entreprise)
```

### [00 — Fondamentaux des conteneurs](00-fondamentaux/README.md)
Pourquoi les conteneurs existent, ce qu'ils résolvent, et en quoi ils diffèrent des machines virtuelles.

### [01 — Docker](01-docker/README.md)
Construire une image avec un Dockerfile, lancer des conteneurs, gérer réseaux, volumes et registres.

### [02 — Kubernetes](02-kubernetes/README.md)
Orchestrer des conteneurs : architecture, Pods, Deployments, Services, Ingress, configuration, stockage, mise à l'échelle, stratégies de déploiement et bonnes pratiques.

### [03 — OpenShift](03-openshift/README.md)
La plateforme Kubernetes de Red Hat : builds S2I, ImageStreams, déclencheurs, opérateurs et service mesh Istio.

---

## Structure du dépôt

```
.
├── 00-fondamentaux/
│   ├── 01-pourquoi-les-conteneurs.md
│   ├── 02-conteneurs-vs-machines-virtuelles.md
│   ├── 03-cas-pratique-commerce-de-detail.md
│   └── glossaire.md
├── 01-docker/
│   ├── 01-introduction-docker.md
│   ├── 02-images-et-conteneurs.md
│   ├── 03-dockerfile.md
│   ├── 04-reseaux-et-stockage.md
│   ├── 05-registres.md
│   ├── cheatsheet.md · glossaire.md
│   ├── exemples/hello-node/        ← application Node.js + Dockerfile
│   └── labs/
├── 02-kubernetes/
│   ├── 01-orchestration.md … 10-antipatterns-et-bonnes-pratiques.md
│   ├── cheatsheet.md · glossaire.md
│   ├── manifests/                  ← un fichier YAML par objet
│   └── labs/
└── 03-openshift/
    ├── 01-introduction-openshift.md … 05-istio-service-mesh.md
    ├── cheatsheet.md · glossaire.md
    ├── manifests/
    └── labs/
```

---

## Conseils pour apprendre

1. **Lis la leçon, puis tape les commandes toi-même.** Ne copie-colle pas tout : c'est en tapant qu'on retient.
2. **Environnement local gratuit :**
   - Docker : [Docker Desktop](https://www.docker.com/products/docker-desktop/) ou [Podman](https://podman.io/)
   - Kubernetes : [minikube](https://minikube.sigs.k8s.io/), [kind](https://kind.sigs.k8s.io/) ou le Kubernetes intégré à Docker Desktop
   - OpenShift : [OpenShift Local (CRC)](https://developers.redhat.com/products/openshift-local/overview) ou le [Developer Sandbox](https://developers.redhat.com/developer-sandbox) gratuit
3. **Utilise `--help`** : `docker run --help`, `kubectl explain pod.spec`, `oc new-app --help`.
4. **Documentation officielle :** [docs.docker.com](https://docs.docker.com) · [kubernetes.io/fr/docs](https://kubernetes.io/fr/docs/) · [docs.openshift.com](https://docs.openshift.com)
