# 8. Mise à l'échelle et autoscaling

## Le ReplicaSet : la base du scaling

Un ReplicaSet compare en permanence l'**état réel** (nombre de Pods qui tournent) à l'**état désiré** (`replicas`) et crée ou supprime des Pods pour les faire correspondre.

> **Exemple :** ton service panier doit avoir 5 instances pendant les heures de pointe. Un Pod plante → le ReplicaSet en relance un immédiatement.

---

## Scaling manuel

```bash
kubectl scale deployment hello --replicas=5
kubectl get pods
```

---

## Les 3 types d'autoscaling

```
  HPA : plus de Pods          VPA : Pods plus gros         CA : plus de nœuds
  ┌─┐      ┌─┐┌─┐┌─┐          ┌─┐       ┌───┐              [N1]     [N1][N2]
  └─┘  ──► └─┘└─┘└─┘          └─┘  ──►  │   │                   ──►
                                        └───┘
```

| Autoscaler | Ce qu'il ajuste | Exemple |
|---|---|---|
| **HPA** — Horizontal Pod Autoscaler | Le **nombre** de Pods | Ton API reçoit 1 000 requêtes/s → Kubernetes passe de 2 à 8 Pods |
| **VPA** — Vertical Pod Autoscaler | Les **ressources** (CPU/RAM) de chaque Pod | Ton service de traitement d'images manque de mémoire → ses Pods reçoivent plus de RAM |
| **CA** — Cluster Autoscaler | Le **nombre de nœuds** du cluster | Plus de place pour de nouveaux Pods → un nœud est ajouté (GKE, EKS, AKS…) |

> Les trois se complètent : le HPA crée des Pods ; s'il n'y a plus de place, le CA ajoute des nœuds.

---

## Mettre en place un HPA

**Prérequis :**
1. Le **metrics-server** doit être installé dans le cluster (`kubectl top pods` doit fonctionner).
2. Les conteneurs doivent déclarer des **requests** CPU (le HPA calcule un pourcentage de ces requests).

```bash
kubectl autoscale deployment hello --cpu-percent=50 --min=2 --max=10
kubectl get hpa
kubectl get hpa -w        # observer en direct
```

📄 [manifests/12-hpa.yaml](manifests/12-hpa.yaml)

---

## Requests et limits

Indispensable pour le scheduler, le HPA et la stabilité du cluster :

```yaml
resources:
  requests:          # ce qui est RÉSERVÉ (utilisé par le scheduler et le HPA)
    cpu: 100m        # 0,1 CPU
    memory: 128Mi
  limits:            # le MAXIMUM autorisé
    cpu: 500m
    memory: 256Mi    # dépassement → le conteneur est tué (OOMKilled)
```

---

## ✅ À retenir

- **ReplicaSet** maintient le nombre de Pods ; `kubectl scale` le change à la main.
- **HPA** = + de Pods · **VPA** = Pods + gros · **CA** = + de nœuds.
- Le HPA a besoin du **metrics-server** et de **requests** CPU.

➡️ Suivant : [Mises à jour et stratégies](09-mises-a-jour-et-strategies.md)
