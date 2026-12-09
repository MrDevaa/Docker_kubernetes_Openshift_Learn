# 3. Pods, ReplicaSets et Deployments

## Les objets Kubernetes

Un **objet** Kubernetes décrit un morceau de l'**état désiré** du cluster. Tout objet YAML a la même structure :

```yaml
apiVersion: apps/v1        # version de l'API
kind: Deployment           # type d'objet
metadata:                  # identité : nom, namespace, labels
  name: hello
spec:                      # ce que je VEUX
  ...
# status:                  # ce qui EST (rempli par Kubernetes)
```

> 💡 `kubectl explain deployment.spec` affiche la documentation de n'importe quel champ.

---

## Namespace

Un **namespace** (espace de noms) est un **dossier virtuel** dans le cluster : il isole des groupes de ressources (par équipe, par environnement…).

```bash
kubectl get namespaces
kubectl create namespace dev
kubectl get pods -n dev
```

📄 [manifests/01-namespace.yaml](manifests/01-namespace.yaml)

---

## Labels et sélecteurs

Les **labels** sont des étiquettes `clé: valeur` collées sur les objets. Les **sélecteurs** permettent de retrouver les objets par leurs labels. C'est **la colle** de Kubernetes : c'est comme ça qu'un Service ou un ReplicaSet trouve « ses » Pods.

```bash
kubectl get pods --show-labels
kubectl label pod mon-pod environment=dev
kubectl get pods -l app=hello
```

---

## Pod

> Le **Pod** est la **plus petite unité déployable** de Kubernetes. Il contient **un ou plusieurs conteneurs** qui partagent le même réseau (même IP) et peuvent partager des volumes.

- En général : **1 conteneur = 1 Pod**.
- Plusieurs conteneurs seulement s'ils sont étroitement liés (ex. un *sidecar* qui collecte les logs).
- Un Pod est **éphémère** : s'il meurt, il n'est **pas** recréé tout seul. 👉 On ne crée presque jamais de Pod directement.

📄 [manifests/02-pod.yaml](manifests/02-pod.yaml)

---

## ReplicaSet

> Un **ReplicaSet** garantit qu'un **nombre fixe** de Pods identiques tourne en permanence.

- Tu demandes 3 réplicas, un Pod plante → le ReplicaSet en recrée un.
- Tu en supprimes un à la main → il revient.
- On le crée rarement soi-même : c'est le **Deployment** qui le gère.

---

## Deployment

> Un **Deployment** gère des ReplicaSets et ajoute les **mises à jour progressives** et les **retours en arrière**. C'est l'objet **recommandé pour les applications sans état**.

```
Deployment (hello)
   └── ReplicaSet (hello-7d9c…)   ← un ReplicaSet par version
         ├── Pod hello-7d9c…-abcde
         ├── Pod hello-7d9c…-fghij
         └── Pod hello-7d9c…-klmno
```

📄 [manifests/03-deployment.yaml](manifests/03-deployment.yaml)

```bash
kubectl apply -f manifests/03-deployment.yaml
kubectl get deployments
kubectl get replicasets
kubectl get pods -o wide
```

---

## Résumé des objets principaux

| Objet | Rôle | Leçon |
|---|---|---|
| **Pod** | Un ou plusieurs conteneurs | ici |
| **ReplicaSet** | N copies d'un Pod | ici |
| **Deployment** | ReplicaSets + mises à jour + rollback | ici |
| **Service** | IP stable + répartition de charge | [4](04-services-et-ingress.md) |
| **Ingress** | Routage HTTP/HTTPS externe | [4](04-services-et-ingress.md) |
| **StatefulSet / DaemonSet / Job** | Autres charges de travail | [5](05-statefulset-daemonset-job.md) |
| **ConfigMap / Secret** | Configuration et données sensibles | [6](06-configmaps-et-secrets.md) |
| **PV / PVC** | Stockage persistant | [7](07-stockage-persistant.md) |

---

## ✅ À retenir

- **Pod** = plus petite unité, éphémère.
- **ReplicaSet** = maintient N Pods.
- **Deployment** = ce que tu utilises vraiment (il gère les ReplicaSets).
- Les **labels** relient les objets entre eux.

➡️ Suivant : [Services et Ingress](04-services-et-ingress.md)
