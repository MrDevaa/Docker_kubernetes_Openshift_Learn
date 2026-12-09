# 02 — Kubernetes

> **Objectif :** comprendre comment Kubernetes orchestre des conteneurs et savoir déployer, exposer, configurer, mettre à l'échelle et mettre à jour une application.

## Leçons

| # | Leçon | Tu vas apprendre |
|---|---|---|
| 1 | [L'orchestration](01-orchestration.md) | Pourquoi Kubernetes, ses capacités, gestion impérative vs déclarative |
| 2 | [Architecture](02-architecture.md) | Plan de contrôle, nœuds de travail et leurs composants |
| 3 | [Pods, ReplicaSets, Deployments](03-pods-replicasets-deployments.md) | Les objets de base, namespaces et labels |
| 4 | [Services et Ingress](04-services-et-ingress.md) | Exposer une application dans et hors du cluster |
| 5 | [StatefulSet, DaemonSet, Job](05-statefulset-daemonset-job.md) | Les autres types de charges de travail |
| 6 | [ConfigMaps et Secrets](06-configmaps-et-secrets.md) | Configurer une application sans reconstruire l'image |
| 7 | [Stockage persistant](07-stockage-persistant.md) | Volumes, PV, PVC, StorageClass |
| 8 | [Mise à l'échelle](08-mise-a-echelle-autoscaling.md) | Scaling manuel, HPA, VPA, Cluster Autoscaler |
| 9 | [Mises à jour et stratégies](09-mises-a-jour-et-strategies.md) | Rolling update, rollback, blue/green, canary… |
| 10 | [Anti-patterns et bonnes pratiques](10-antipatterns-et-bonnes-pratiques.md) | Les 10 erreurs à éviter en production |

## Pratique

- 📁 [manifests/](manifests/) — un fichier YAML commenté par objet Kubernetes
- 🧪 [Lab 1 — Premiers pas avec kubectl](labs/lab-01-premiers-pas.md)
- 🧪 [Lab 2 — Services, StatefulSet et DaemonSet](labs/lab-02-services-statefulset-daemonset.md)
- 🧪 [Lab 3 — Gérer une application (scaling, mise à jour, config)](labs/lab-03-gerer-une-application.md)

## Références

- 📋 [Cheatsheet kubectl](cheatsheet.md)
- 📖 [Glossaire Kubernetes](glossaire.md)

⬅️ Précédent : [01 — Docker](../01-docker/README.md) · ➡️ Suivant : [03 — OpenShift](../03-openshift/README.md)
