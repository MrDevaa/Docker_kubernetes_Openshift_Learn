# 1. Introduction à Red Hat OpenShift

## Définition

> **Red Hat OpenShift** est une plateforme de conteneurs **Kubernetes prête pour l'entreprise**, conçue pour le **cloud hybride**. C'est Kubernetes + des outils pour les développeurs, la sécurité et l'exploitation, le tout supporté par Red Hat.

```
┌──────────────────────────────────────────────────────┐
│                     OpenShift                        │
│  Console web · oc · Builds/S2I · Routes · Pipelines  │
│  Sécurité renforcée · Monitoring · OperatorHub       │
│  ┌────────────────────────────────────────────────┐  │
│  │                 Kubernetes                     │  │
│  └────────────────────────────────────────────────┘  │
│        Red Hat Enterprise Linux CoreOS (RHCOS)       │
└──────────────────────────────────────────────────────┘
```

Tout ce que tu as appris sur Kubernetes **reste valable** : `oc` accepte les mêmes commandes que `kubectl`.

---

## Ce qu'OpenShift ajoute

| Domaine | Apport |
|---|---|
| **Expérience développeur** | Console web conviviale (vue Développeur / Administrateur), `oc new-app` pour déployer depuis du code ou une image |
| **Builds intégrés** | **Source-to-Image (S2I)**, BuildConfig, ImageStreams → [leçon 2](02-builds-s2i-imagestreams.md) |
| **CI/CD** | **OpenShift Pipelines** (Tekton) et **OpenShift GitOps** (Argo CD) ; historiquement Jenkins intégré |
| **Exposition** | **Routes** : exposer une application en HTTP(S) en une commande |
| **Sécurité** | Stricte par défaut : les conteneurs ne tournent **pas en root** (*Security Context Constraints*), RBAC, scan d'images, politiques |
| **Exploitation** | Monitoring (Prometheus/Grafana), logs, mises à jour du cluster « over the air », **OperatorHub** |
| **Registre interne** | Un registre d'images intégré au cluster |

---

## OpenShift vs Kubernetes

| | Kubernetes | OpenShift |
|---|---|---|
| Nature | Projet open source (CNCF) | Produit d'entreprise Red Hat (version communautaire : **OKD**) |
| Console web | Dashboard basique, optionnel | Console complète et intuitive |
| CLI | `kubectl` | `oc` (= `kubectl` + commandes en plus : `login`, `new-app`, `start-build`…) |
| CI/CD | À intégrer soi-même | Pipelines et GitOps intégrés |
| Exposition HTTP | Ingress (contrôleur à installer) | **Routes** prêtes à l'emploi |
| Sécurité par défaut | Permissive | Stricte (pas de root) |
| Mises à jour | Manuelles | Automatisées (OTA) |
| Installation | Très flexible | Plus encadrée (OS RHCOS imposé pour le plan de contrôle) |

---

## Deux notions propres à OpenShift

### Project

Un **Project** est un **namespace Kubernetes** avec des annotations et des droits en plus. Dans OpenShift, on travaille toujours dans un projet.

```bash
oc new-project mon-projet
oc project mon-projet         # changer de projet
```

### Route

Une **Route** expose un Service à l'extérieur du cluster avec un nom d'hôte, comme un Ingress, mais **sans rien installer** (le routeur HAProxy est fourni).

```bash
oc expose service hello       # crée une Route
oc get routes                 # affiche l'URL publique
```

📄 [manifests/route.yaml](manifests/route.yaml)

---

## Architecture

- Tourne sur un cluster **Kubernetes** ; l'état est stocké dans **etcd**.
- Nœuds basés sur **Red Hat Enterprise Linux CoreOS**.
- Architecture en microservices exposant des **API REST**.
- Fonctionne sur site, sur les clouds publics (ROSA sur AWS, ARO sur Azure…) ou en hybride.

---

## Pour essayer

- [Developer Sandbox](https://developers.redhat.com/developer-sandbox) : un cluster OpenShift gratuit dans le cloud
- [OpenShift Local (CRC)](https://developers.redhat.com/products/openshift-local/overview) : sur ta machine
- [Télécharger la CLI `oc`](https://mirror.openshift.com/pub/openshift-v4/clients/oc/)
- [Documentation officielle](https://docs.openshift.com/)

---

## ✅ À retenir

- OpenShift = **Kubernetes + outils d'entreprise** (builds, routes, CI/CD, sécurité, console).
- `oc` ⊃ `kubectl`.
- **Project** = namespace enrichi · **Route** = exposition HTTP intégrée.

➡️ Suivant : [Builds, S2I et ImageStreams](02-builds-s2i-imagestreams.md)
