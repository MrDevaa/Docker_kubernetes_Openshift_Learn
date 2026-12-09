# Manifests Kubernetes

Un fichier par objet, commenté ligne par ligne. Ils forment une petite application complète autour de l'image `hello-node` (voir [01-docker/exemples/hello-node](../../01-docker/exemples/hello-node/)).

| Fichier | Objet | Leçon |
|---|---|---|
| [01-namespace.yaml](01-namespace.yaml) | Namespace | [3](../03-pods-replicasets-deployments.md) |
| [02-pod.yaml](02-pod.yaml) | Pod | [3](../03-pods-replicasets-deployments.md) |
| [03-deployment.yaml](03-deployment.yaml) | Deployment (+ sondes, ressources, config) | [3](../03-pods-replicasets-deployments.md) |
| [04-service.yaml](04-service.yaml) | Service | [4](../04-services-et-ingress.md) |
| [05-ingress.yaml](05-ingress.yaml) | Ingress | [4](../04-services-et-ingress.md) |
| [06-configmap.yaml](06-configmap.yaml) | ConfigMap | [6](../06-configmaps-et-secrets.md) |
| [07-secret.yaml](07-secret.yaml) | Secret | [6](../06-configmaps-et-secrets.md) |
| [08-pvc.yaml](08-pvc.yaml) | PersistentVolumeClaim | [7](../07-stockage-persistant.md) |
| [09-statefulset.yaml](09-statefulset.yaml) | StatefulSet + Service headless | [5](../05-statefulset-daemonset-job.md) |
| [10-daemonset.yaml](10-daemonset.yaml) | DaemonSet | [5](../05-statefulset-daemonset-job.md) |
| [11-job-cronjob.yaml](11-job-cronjob.yaml) | Job et CronJob | [5](../05-statefulset-daemonset-job.md) |
| [12-hpa.yaml](12-hpa.yaml) | HorizontalPodAutoscaler | [8](../08-mise-a-echelle-autoscaling.md) |

## Utilisation

```bash
# Rendre l'image locale disponible dans le cluster
docker build -t hello-node:1.0 ../../01-docker/exemples/hello-node
minikube image load hello-node:1.0        # avec minikube
# kind load docker-image hello-node:1.0   # avec kind
# (Docker Desktop : rien à faire, l'image est déjà visible)

# Tout appliquer, dans l'ordre des numéros
kubectl apply -f .

# Vérifier
kubectl get all -n demo

# Tout supprimer
kubectl delete -f .
```
