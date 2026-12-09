# 3. Cas pratique : le commerce de détail

> Un exemple concret pour voir **à quoi servent** les conteneurs et Kubernetes dans une vraie entreprise. Les termes techniques sont expliqués dans les sections suivantes : reviens sur cette page à la fin du parcours, tout sera clair.

## Les problèmes d'un site e-commerce

| Problème | Exemple |
|---|---|
| **Scalabilité** | Le site ralentit ou tombe pendant le Black Friday. |
| **Déploiements lents** | Une nouvelle fonctionnalité met des semaines à arriver en production, avec des interruptions. |
| **Ressources mal utilisées** | Serveurs surdimensionnés toute l'année pour tenir 3 jours de pic → gaspillage. |
| **Reprise après sinistre** | Une panne de datacenter = site hors ligne et ventes perdues. |

---

## Les solutions

| Besoin | Solution | Voir |
|---|---|---|
| Découper l'application | **Microservices** (panier, paiement, catalogue…) chacun dans son conteneur | [Docker](../01-docker/README.md) |
| Gérer tous ces conteneurs | **Kubernetes** orchestre déploiement, redémarrage, réseau | [Kubernetes](../02-kubernetes/README.md) |
| Tenir les pics de charge | **Autoscaling** (HPA, Cluster Autoscaler) + répartition de charge | [Mise à l'échelle](../02-kubernetes/08-mise-a-echelle-autoscaling.md) |
| Livrer vite et sans coupure | **CI/CD** (Jenkins, GitLab CI, Tekton) + déploiement **blue/green** ou **canary** | [Stratégies](../02-kubernetes/09-mises-a-jour-et-strategies.md) |
| Surveiller | **Prometheus** + **Grafana** | — |
| Survivre aux pannes | Clusters **multi-régions** + sauvegardes (**Velero**) | — |

---

## Résultats

- 🔼 **Performance** : les pics de trafic sont absorbés automatiquement.
- ⚡ **Rapidité** : les mises à jour passent de plusieurs semaines à quelques minutes.
- 💰 **Coûts** : on ne paie que les ressources réellement utilisées.
- 🛡️ **Résilience** : une panne n'arrête plus tout le site.

---

## ✅ À retenir

Conteneurs + Kubernetes = **scalabilité, rapidité de livraison, économies et résilience**. C'est pour ça que toutes les grandes entreprises les adoptent.

➡️ Section suivante : [01 — Docker](../01-docker/README.md)
