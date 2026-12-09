# Lab 1 — Premiers pas avec kubectl

## Objectifs

- Utiliser la CLI `kubectl`
- Créer un Pod de trois façons : commande impérative, configuration impérative, configuration déclarative
- Observer un ReplicaSet recréer un Pod supprimé
- Observer la répartition de charge d'un Service

**Prérequis :** un cluster (minikube, kind ou Docker Desktop) et l'image `hello-node:1.0` chargée dans le cluster (voir [manifests/README.md](../manifests/README.md)).

> 💡 Dans le lab original du cours (IBM Skills Network), l'image est poussée dans `us.icr.io/$MY_NAMESPACE/hello-world:1`. Ici on utilise une image locale.

---

## Tâche 1 — Vérifier l'environnement

```bash
kubectl version
kubectl config get-clusters      # clusters connus
kubectl config get-contexts      # contexte = cluster + utilisateur + namespace
kubectl get pods                 # probablement vide
```

---

## Tâche 2 — Pod avec une commande impérative

```bash
kubectl run hello-world --image=hello-node:1.0 --image-pull-policy=IfNotPresent
kubectl get pods
kubectl describe pod hello-world     # lis la section "Events" en bas
kubectl delete pod hello-world
```

---

## Tâche 3 — Pod avec une configuration impérative

```bash
kubectl create namespace demo
kubectl create -f ../manifests/02-pod.yaml
kubectl get pods -n demo
kubectl create -f ../manifests/02-pod.yaml    # ❌ erreur : AlreadyExists
kubectl delete pod hello-pod -n demo
```

> `create` est **impératif** : il échoue si l'objet existe déjà.

---

## Tâche 4 — Deployment avec une configuration déclarative

```bash
kubectl apply -f ../manifests/06-configmap.yaml
kubectl apply -f ../manifests/07-secret.yaml
kubectl apply -f ../manifests/03-deployment.yaml
kubectl get deployments -n demo
kubectl get pods -n demo          # 3 Pods
```

**Auto-réparation :** supprime un Pod et observe.

```bash
kubectl delete pod <nom-d-un-pod> -n demo && kubectl get pods -n demo
```

✔️ Un nouveau Pod apparaît aussitôt : le ReplicaSet maintient 3 réplicas.

Relance `kubectl apply -f ../manifests/03-deployment.yaml` : ✔️ `unchanged`. C'est **idempotent**.

---

## Tâche 5 — Répartition de charge

```bash
kubectl apply -f ../manifests/04-service.yaml
kubectl get services -n demo
```

Dans un **second terminal** :

```bash
kubectl proxy
```

Dans le premier :

```bash
for i in $(seq 10); do
  curl -s localhost:8001/api/v1/namespaces/demo/services/hello/proxy/
done
```

✔️ Le nom d'hôte change selon les réponses : le Service répartit les requêtes entre les 3 Pods.

> ℹ️ Les connexions qui passent par `kubectl proxy` peuvent être réutilisées : si tu vois toujours le même Pod, relance la boucle ou essaie `kubectl port-forward`.

---

## Nettoyage

```bash
kubectl delete namespace demo     # supprime tout ce qu'il contient
# Ctrl+C dans le terminal du proxy
```
