# Lab 2 — Services, labels, StatefulSet et DaemonSet

## Objectifs

- Créer et exposer un Deployment nginx
- Manipuler les labels
- Déployer un StatefulSet et un DaemonSet

---

## Tâche 1 — Créer un Service avec nginx

> **nginx** est un serveur web open source très performant, aussi utilisé comme reverse proxy, load balancer et cache HTTP.

```bash
kubectl create deployment my-deployment1 --image=nginx:1.27
kubectl expose deployment my-deployment1 --port=80 --type=NodePort --name=my-service1
kubectl get services
```

✔️ La colonne `PORT(S)` affiche par exemple `80:31234/TCP` : 31234 est le **NodePort**.

```bash
minikube service my-service1 --url     # avec minikube : donne l'URL à ouvrir
```

---

## Tâche 2 — Gérer les Pods et les labels

```bash
kubectl get pods
kubectl get pod <pod-name> --show-labels
kubectl label pod <pod-name> environment=deployment
kubectl get pod <pod-name> --show-labels       # le nouveau label apparaît
kubectl get pods -l environment=deployment     # filtrer par label

kubectl run my-test-pod --image=nginx:1.27 --restart=Never
kubectl logs my-test-pod
```

---

## Tâche 3 — StatefulSet

```bash
kubectl create namespace demo
kubectl apply -f ../manifests/09-statefulset.yaml
kubectl get statefulsets -n demo
kubectl get pods -n demo -w        # web-0, puis web-1, puis web-2 : dans l'ordre !
kubectl get pvc -n demo            # un volume par Pod : www-web-0, www-web-1, www-web-2
```

**Identité stable :**

```bash
kubectl delete pod web-1 -n demo
kubectl get pods -n demo           # web-1 revient avec le MÊME nom et le MÊME volume
```

---

## Tâche 4 — DaemonSet

```bash
kubectl apply -f ../manifests/10-daemonset.yaml
kubectl get daemonsets -n demo
kubectl get pods -n demo -o wide -l name=node-agent   # un Pod par nœud
kubectl logs -n demo -l name=node-agent
```

---

## Nettoyage

```bash
kubectl delete deployment my-deployment1
kubectl delete service my-service1
kubectl delete pod my-test-pod
kubectl delete namespace demo
```

## Conclusion

Tu as exposé un Deployment avec un Service, manipulé des labels, déployé un **StatefulSet** (identité et stockage stables) et un **DaemonSet** (un Pod par nœud).
