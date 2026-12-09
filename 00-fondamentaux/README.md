# 00 — Fondamentaux des conteneurs

> **Objectif :** comprendre *pourquoi* les conteneurs existent avant d'apprendre *comment* les utiliser.

## Leçons

| # | Leçon | Tu vas apprendre |
|---|---|---|
| 1 | [Pourquoi les conteneurs ?](01-pourquoi-les-conteneurs.md) | Les problèmes de l'informatique traditionnelle, les avantages et les limites des conteneurs |
| 2 | [Conteneurs vs machines virtuelles](02-conteneurs-vs-machines-virtuelles.md) | La différence technique (noyau partagé, namespaces, cgroups) |
| 3 | [Cas pratique : le commerce de détail](03-cas-pratique-commerce-de-detail.md) | Un exemple concret de transformation grâce à Kubernetes |

📖 [Glossaire](glossaire.md)

## Ce qu'il faut retenir

- Un **conteneur** emballe une application **et tout ce dont elle a besoin** pour tourner.
- Il est **léger, portable et rapide** à démarrer, car il partage le noyau de l'hôte.
- Quand on a beaucoup de conteneurs, il faut un **orchestrateur** : c'est le rôle de Kubernetes.

➡️ Section suivante : [01 — Docker](../01-docker/README.md)
