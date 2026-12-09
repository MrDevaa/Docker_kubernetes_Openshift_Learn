# Lab 3 — Gérer une application : scaling, mise à jour, configuration

## Objectifs

- Mettre à l'échelle manuellement et automatiquement
- Faire une mise à jour progressive puis un rollback
- Modifier la configuration sans reconstruire l'image

**Prérequis :** les manifests de base appliqués :

```bash
kubectl apply -f ../manifests/01-namespace.yaml -f ../manifests/06-configmap.yaml \
              -f ../manifests/07-secret.yaml -f ../manifests/03-deployment.yaml \
              -f ../manifests/04-service.yaml
kubectl config set-context --current --namespace=demo
```

---

## Tâche 1 — Scaling manuel

```bash
kubectl scale deployment hello --replicas=5
kubectl get pods
kubectl scale deployment hello --replicas=3
```

---

## Tâche 2 — Autoscaling (HPA)

```bash
minikube addons enable metrics-server     # si minikube
kubectl apply -f ../manifests/12-hpa.yaml
kubectl get hpa -w
```

Dans un autre terminal, génère de la charge :

```bash
kubectl run load --rm -it --image=busybox:1.36 --restart=Never -- \
  sh -c "while true; do wget -qO- http://hello >/dev/null; done"
```

✔️ La colonne `REPLICAS` augmente. Arrête la charge (`Ctrl+C`) : après quelques minutes, elle redescend.

---

## Tâche 3 — Mise à jour progressive et rollback

Construis une version 2 :

```bash
cd ../../01-docker/exemples/hello-node
# Modifie le texte par défaut dans app.js, puis :
docker build -t hello-node:2.0 .
minikube image load hello-node:2.0
cd -
```

Mets à jour :

```bash
kubectl set image deployment/hello hello=hello-node:2.0
kubectl rollout status deployment/hello
kubectl rollout history deployment/hello
```

Simule une mauvaise version :

```bash
kubectl set image deployment/hello hello=hello-node:9.9   # n'existe pas
kubectl get pods        # ImagePullBackOff… mais les anciens Pods tournent toujours (maxUnavailable: 0)
kubectl rollout undo deployment/hello
kubectl rollout status deployment/hello
```

✔️ Grâce à `maxUnavailable: 0`, le service n'a **jamais** été interrompu.

---

## Tâche 4 — Changer la configuration

```bash
kubectl create configmap hello-config --from-literal=MESSAGE="Configuration mise à jour" \
  --dry-run=client -o yaml | kubectl apply -f -
kubectl rollout restart deployment/hello    # les variables d'env sont lues au démarrage
kubectl port-forward svc/hello 8080:80 &
curl localhost:8080
```

✔️ Le message a changé, **sans reconstruire l'image**.

---

## Nettoyage

```bash
kubectl config set-context --current --namespace=default
kubectl delete namespace demo
```
