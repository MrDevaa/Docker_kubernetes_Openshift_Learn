# 03 — OpenShift

> **Objectif :** comprendre ce qu'OpenShift ajoute à Kubernetes (builds, ImageStreams, Routes, sécurité, opérateurs) et découvrir le service mesh Istio.

## Leçons

| # | Leçon | Tu vas apprendre |
|---|---|---|
| 1 | [Introduction à OpenShift](01-introduction-openshift.md) | Ce qu'est OpenShift, ses différences avec Kubernetes, Projects et Routes |
| 2 | [Builds, S2I et ImageStreams](02-builds-s2i-imagestreams.md) | Comment OpenShift transforme ton code en image |
| 3 | [Déclencheurs de build](03-declencheurs-de-build.md) | Webhook, changement d'image, changement de configuration |
| 4 | [Opérateurs et CRD](04-operateurs-et-crd.md) | Étendre Kubernetes et automatiser les tâches d'exploitation |
| 5 | [Istio et le service mesh](05-istio-service-mesh.md) | Gérer, sécuriser et observer le trafic entre microservices |

## Pratique

- 📁 [manifests/](manifests/) — ImageStream, BuildConfig et Route commentés
- 🧪 [Lab 1 — Déployer une application avec `oc`](labs/lab-01-deployer-avec-oc.md)

## Références

- 📋 [Cheatsheet `oc`](cheatsheet.md)
- 📖 [Glossaire OpenShift et Istio](glossaire.md)

⬅️ Précédent : [02 — Kubernetes](../02-kubernetes/README.md)
