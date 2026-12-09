# 1. Pourquoi les conteneurs ?

## Définition

> Un **conteneur** est une unité standard de logiciel qui regroupe le **code** d'une application, son **environnement d'exécution**, ses **outils système**, ses **bibliothèques** et ses **paramètres**.

Autrement dit : tout ce qu'il faut pour que l'application tourne **de la même façon partout**.

---

## Le problème : l'informatique traditionnelle

Avant les conteneurs, on installait les applications directement sur des serveurs (physiques ou virtuels). Cela posait trois problèmes :

| Problème | Conséquence |
|---|---|
| **Isolation difficile** | Deux applications sur le même serveur peuvent se gêner (versions de bibliothèques incompatibles, ressources partagées). |
| **Mauvaise utilisation des serveurs** | On dédie un serveur par application « pour être tranquille » → serveurs sous-utilisés, coûts élevés. |
| **Manque de portabilité** | « Ça marche sur ma machine » mais pas en production, car l'environnement est différent. |

---

## La solution : les avantages des conteneurs

| Avantage | Explication |
|---|---|
| **Portabilité** | La même image tourne sur un portable, un serveur ou le cloud (Linux, Windows, macOS via une VM légère). |
| **Légèreté** | Quelques Mo au lieu de plusieurs Go pour une VM ; démarrage en secondes. |
| **Efficacité** | Plusieurs conteneurs partagent un même serveur → meilleure utilisation des ressources, coûts réduits. |
| **Automatisation** | Déploiements rapides et reproductibles, idéal pour les pipelines **CI/CD**. |
| **Microservices** | Chaque service de l'application peut être emballé, déployé et mis à l'échelle séparément. |

---

## Les limites et défis

- **Sécurité** : tous les conteneurs partagent le noyau de l'hôte. Si le système d'exploitation hôte est compromis, tous les conteneurs le sont.
- **Gestion à grande échelle** : gérer des centaines de conteneurs à la main est impossible → il faut un **orchestrateur** (Kubernetes).
- **Applications monolithiques** : une grosse application existante n'est pas toujours facile à découper ou à conteneuriser.
- **Cas peu adaptés** : applications avec interface graphique riche, ou ayant des exigences de performance/sécurité très particulières.

---

## Les principaux moteurs de conteneurs

| Outil | Particularité |
|---|---|
| **Docker** | Le plus populaire, a démocratisé les conteneurs. |
| **Podman** | Alternative à Docker **sans démon** (*daemonless*) et *rootless* → plus sécurisé. Mêmes commandes que Docker. |
| **containerd / CRI-O** | Runtimes « bas niveau » utilisés par Kubernetes. |
| **LXC** | Conteneurs système Linux (plus proches d'une VM légère). |

> 💡 *Vagrant* est parfois cité dans les cours, mais c'est un outil de gestion de **machines virtuelles**, pas un moteur de conteneurs.

---

## ✅ À retenir

- Un conteneur = application + dépendances, emballées dans une unité standard.
- Il résout les problèmes d'**isolation**, de **coût** et de **portabilité**.
- Il facilite **DevOps**, **CI/CD** et les **microservices**.
- À grande échelle, il faut un orchestrateur → Kubernetes.

➡️ Suivant : [Conteneurs vs machines virtuelles](02-conteneurs-vs-machines-virtuelles.md)
