# 1. L'orchestration de conteneurs

## Le problème

Docker sait lancer **un** conteneur. Mais en production, on en a des dizaines ou des centaines, sur plusieurs machines. Il faut alors :

- les **répartir** sur les serveurs disponibles ;
- les **redémarrer** automatiquement s'ils plantent ;
- les **mettre à l'échelle** selon la charge ;
- les **mettre à jour** sans coupure ;
- les **relier** entre eux et les **exposer** aux utilisateurs.

➡️ C'est le rôle de l'**orchestration** : automatiser tout le **cycle de vie** des conteneurs.

---

## Kubernetes (K8s)

> **Kubernetes** est une plateforme **open source** d'orchestration de conteneurs, créée par Google et maintenue par la CNCF. C'est aujourd'hui le standard du marché.

- Automatise le **déploiement**, la **mise à l'échelle** et la **gestion** des applications conteneurisées.
- Supporte tous types de charges : sans état, avec état, batch.
- Fonctionne partout : sur site, cloud public, hybride.

> 🔧 Kubernetes **ne remplace pas** Docker : il **orchestre** des conteneurs. Les images construites avec Docker fonctionnent dans Kubernetes (format standard **OCI**). Depuis la version 1.24, Kubernetes exécute les conteneurs via **containerd** ou **CRI-O** plutôt que via le démon Docker.

Autres orchestrateurs : **Docker Swarm** (simple, intégré à Docker), **Nomad** (HashiCorp), **Marathon** (Apache Mesos).

---

## Ce que Kubernetes sait faire

| Capacité | Explication |
|---|---|
| **Déploiements et rollbacks automatisés** | Déploie une nouvelle version progressivement et revient en arrière si besoin. |
| **Auto-réparation** (self-healing) | Redémarre ou remplace les conteneurs qui échouent. |
| **Mise à l'échelle horizontale** | Ajoute ou retire des Pods selon la charge. |
| **Découverte de services et répartition de charge** | Chaque service a un nom DNS et une IP stable ; le trafic est réparti entre les Pods. |
| **Orchestration du stockage** | Monte automatiquement le stockage choisi (local, cloud, réseau). |
| **Gestion des secrets et de la configuration** | Sépare la configuration et les données sensibles de l'image. |
| **Bin packing automatique** | Place les conteneurs sur les nœuds pour utiliser au mieux les ressources. |
| **Exécution par lots** (batch) | Gère les tâches ponctuelles et planifiées. |
| **Extensibilité** | On peut ajouter ses propres types de ressources (CRD, opérateurs — voir [OpenShift](../03-openshift/04-operateurs-et-crd.md)). |

---

## Impératif vs déclaratif

C'est **le** concept clé de Kubernetes.

| | Impératif | Déclaratif |
|---|---|---|
| Idée | « **Fais** ceci » | « **Voici** l'état que je veux » |
| Exemple | `kubectl run nginx --image=nginx` | `kubectl apply -f deployment.yaml` |
| Avantage | Rapide pour tester | Reproductible, versionnable dans Git |
| Usage | Apprentissage, dépannage | ✅ **Production** |

Avec l'approche déclarative, Kubernetes compare en permanence l'**état réel** à l'**état désiré** et corrige les écarts : c'est la **boucle de contrôle** (comme un thermostat qui maintient la température).

```
   État désiré (YAML)  ──►  Contrôleur compare  ──►  Agit si différent
          ▲                                               │
          └──────────────── observe l'état réel ◄─────────┘
```

---

## ✅ À retenir

- Orchestration = automatiser le cycle de vie de **nombreux** conteneurs.
- Kubernetes : auto-réparation, scaling, découverte de services, rollbacks…
- On **décrit l'état désiré** en YAML ; Kubernetes s'occupe d'y arriver et d'y rester.

➡️ Suivant : [Architecture](02-architecture.md)
