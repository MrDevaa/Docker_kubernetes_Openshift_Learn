# 4. Opérateurs et CRD

## Le problème

Kubernetes sait gérer des Pods et des Deployments. Mais pour une **base de données**, il faut aussi savoir faire des sauvegardes, des mises à jour de schéma, des bascules en cas de panne… Ce savoir-faire est d'habitude dans la tête d'un **administrateur humain**.

> Un **opérateur** met ce savoir-faire **dans du code** qui tourne dans le cluster.

| Opérateur humain | Opérateur logiciel |
|---|---|
| Un administrateur système | Un programme qui tourne dans un Pod |
| Connaît les procédures et les applique à la main | Applique ces procédures automatiquement |
| Intervient de temps en temps | Surveille et agit **en continu** |

---

## Les deux briques : CRD + contrôleur

### CRD — Custom Resource Definition

> Une **CRD** ajoute un **nouveau type de ressource** à l'API Kubernetes.

Après avoir installé une CRD `PostgresCluster`, on peut écrire :

```yaml
apiVersion: example.com/v1
kind: PostgresCluster          # un type qui n'existait pas avant !
metadata:
  name: ma-base
spec:
  version: 16
  replicas: 3
  backup:
    schedule: "0 2 * * *"
```

…et le manipuler comme n'importe quelle ressource : `kubectl get postgresclusters`. La CRD décrit le **« quoi »**.

### Contrôleur personnalisé

> Un **contrôleur personnalisé** surveille ces ressources et **réconcilie** l'état réel avec l'état désiré. C'est le **« comment »**.

Exemple : il voit `replicas: 3` → crée un StatefulSet, des Services, des Secrets, planifie les sauvegardes…

### Le modèle opérateur

```
Opérateur = CRD (API déclarative) + Contrôleur personnalisé (logique métier)
```

```
 Tu écris : PostgresCluster "ma-base"
                     │
                     ▼
 ┌────────────────────────────────────┐
 │ Opérateur (Pod)                    │   boucle de réconciliation :
 │  observe ─► compare ─► agit        │   état désiré vs état réel
 └───────────────┬────────────────────┘
                 ▼
   StatefulSet · Services · Secrets · CronJob de sauvegarde
```

---

## Opérateur vs Service Broker

| Fonction | Service Broker | Opérateur |
|---|---|---|
| Installer / provisionner un service | ✅ | ✅ |
| Tâches du « jour 2 » (mise à jour, scaling, sauvegarde) | ❌ | ✅ |
| Surveillance continue | ❌ | ✅ |

Un broker fait un travail **ponctuel** ; un opérateur gère **tout le cycle de vie**.

---

## L'Operator Framework

| Outil | Rôle |
|---|---|
| **Operator SDK** | Créer des opérateurs avec **Go**, **Ansible** ou **Helm**, sans maîtriser toute l'API Kubernetes |
| **OLM** — Operator Lifecycle Manager | Installe, met à jour et gère les droits des opérateurs dans le cluster |
| **OperatorHub** | Catalogue pour trouver et installer des opérateurs (intégré à la console OpenShift ; public : [operatorhub.io](https://operatorhub.io)) |
| **Operator Registry** | Stocke les métadonnées des opérateurs (paquets, canaux de mise à jour) |

```
OperatorHub (trouver) ──► OLM (installer, mettre à jour) ──► Opérateur (gérer l'application)
```

---

## Le modèle de maturité des opérateurs

Il mesure le niveau d'automatisation, en 5 niveaux :

| Niveau | Nom | L'opérateur sait… |
|---|---|---|
| 1 | **Basic Install** | Installer l'application automatiquement |
| 2 | **Seamless Upgrades** | Mettre à jour l'application et lui-même |
| 3 | **Full Lifecycle** | Sauvegarder, restaurer, gérer les pannes |
| 4 | **Deep Insights** | Exposer métriques, alertes, logs |
| 5 | **Auto Pilot** | S'ajuster seul : scaling, réglages, correction automatique |

---

## ✅ À retenir

- **CRD** = nouveau type de ressource (le « quoi ») · **Contrôleur** = la logique (le « comment »).
- **Opérateur** = CRD + contrôleur = un administrateur automatisé.
- **OperatorHub** pour trouver, **OLM** pour gérer, **Operator SDK** pour créer.

➡️ Suivant : [Istio et le service mesh](05-istio-service-mesh.md)
