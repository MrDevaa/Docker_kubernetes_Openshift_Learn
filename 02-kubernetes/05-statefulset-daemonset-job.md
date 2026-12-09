# 5. StatefulSet, DaemonSet, Job et CronJob

Le Deployment couvre les applications **sans état** (stateless). Pour les autres cas, Kubernetes propose d'autres **contrôleurs de charge de travail**.

## Quel objet choisir ?

| Besoin | Objet |
|---|---|
| Application web / API sans état | **Deployment** |
| Base de données, application avec état | **StatefulSet** |
| Un Pod sur **chaque** nœud (logs, monitoring) | **DaemonSet** |
| Une tâche qui doit **se terminer** | **Job** |
| Une tâche **planifiée** (cron) | **CronJob** |

---

## StatefulSet

> Gère des Pods qui ont besoin d'une **identité stable** et d'un **stockage persistant propre**.

| Deployment | StatefulSet |
|---|---|
| Pods interchangeables, noms aléatoires (`web-7d9c-abcde`) | Noms **stables et ordonnés** (`db-0`, `db-1`, `db-2`) |
| Stockage partagé ou aucun | **Un volume par Pod** (`volumeClaimTemplates`) qui le suit s'il est recréé |
| Démarrage en parallèle | Démarrage et arrêt **dans l'ordre** |

Exemples : PostgreSQL, MongoDB, Kafka, Elasticsearch.

📄 [manifests/09-statefulset.yaml](manifests/09-statefulset.yaml)

---

## DaemonSet

> Garantit qu'**une copie** d'un Pod tourne sur **chaque nœud** (ou sur certains nœuds). Quand un nœud est ajouté, le Pod y est déployé automatiquement.

Exemples : collecteur de logs (Fluentd), agent de monitoring (node-exporter), plugin réseau.

📄 [manifests/10-daemonset.yaml](manifests/10-daemonset.yaml)

---

## Job

> Crée un ou plusieurs Pods et s'assure qu'ils **se terminent avec succès**. En cas d'échec, le Job **réessaie** (jusqu'à `backoffLimit`).

Exemples : migration de base de données, traitement par lots, génération de rapport.

## CronJob

> Lance un **Job selon un planning** (syntaxe cron).

```
┌───────── minute (0-59)
│ ┌─────── heure (0-23)
│ │ ┌───── jour du mois (1-31)
│ │ │ ┌─── mois (1-12)
│ │ │ │ ┌─ jour de la semaine (0-6, 0 = dimanche)
0 2 * * *   → tous les jours à 2h00
```

📄 [manifests/11-job-cronjob.yaml](manifests/11-job-cronjob.yaml)

---

## ✅ À retenir

- **Deployment** : sans état · **StatefulSet** : avec état (identité + stockage stables).
- **DaemonSet** : un Pod par nœud.
- **Job** : tâche ponctuelle · **CronJob** : tâche planifiée.

➡️ Suivant : [ConfigMaps et Secrets](06-configmaps-et-secrets.md)
