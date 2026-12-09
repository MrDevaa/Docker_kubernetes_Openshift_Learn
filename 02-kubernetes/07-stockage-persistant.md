# 7. Stockage persistant

## Le problème

Le système de fichiers d'un conteneur est **éphémère** : si le Pod redémarre, tout ce qu'il a écrit est perdu. Pour une base de données, c'est inacceptable.

---

## Les notions

| Notion | Définition | Analogie |
|---|---|---|
| **Volume** | Répertoire accessible par les conteneurs d'un Pod. Sa durée de vie dépend de son type (`emptyDir` meurt avec le Pod). | Une clé USB branchée au Pod |
| **Montage de volume** (volumeMount) | Endroit où le volume apparaît dans le conteneur. | Le port USB utilisé |
| **PersistentVolume (PV)** | Un morceau de **stockage réel** du cluster (disque cloud, NFS…), qui vit **indépendamment** des Pods. | Un disque disponible dans l'entrepôt |
| **PersistentVolumeClaim (PVC)** | Une **demande** de stockage faite par l'application (« je veux 1 Go en lecture/écriture »). | Un bon de commande |
| **StorageClass** | Décrit un **type** de stockage (SSD, standard…) et permet de créer les PV **automatiquement**. | Le catalogue de l'entrepôt |
| **Plugin de volume** (CSI) | Pilote qui permet à Kubernetes d'utiliser un système de stockage donné. | Le livreur |

---

## Comment ça s'enchaîne

```
 Pod ──utilise──► PVC ──est lié à──► PV ──correspond à──► Disque réel
                   │                  ▲
                   └── StorageClass ──┘  (provisionnement dynamique :
                                          le PV est créé automatiquement)
```

1. Le développeur crée un **PVC** (« 1 Gi, ReadWriteOnce »).
2. Kubernetes trouve un **PV** qui correspond, ou en crée un via la **StorageClass**.
3. Le Pod référence le **PVC** dans ses volumes.
4. Si le Pod est recréé, il retrouve **les mêmes données**.

📄 [manifests/08-pvc.yaml](manifests/08-pvc.yaml)

---

## Modes d'accès

| Mode | Signification |
|---|---|
| `ReadWriteOnce` (RWO) | Lecture/écriture par **un seul nœud** — le plus courant |
| `ReadOnlyMany` (ROX) | Lecture seule par plusieurs nœuds |
| `ReadWriteMany` (RWX) | Lecture/écriture par plusieurs nœuds (NFS, CephFS…) |
| `ReadWriteOncePod` (RWOP) | Lecture/écriture par **un seul Pod** |

```bash
kubectl get storageclass
kubectl get pv
kubectl get pvc
```

---

## ✅ À retenir

- **PV** = le stockage · **PVC** = la demande · **StorageClass** = création automatique.
- Le Pod ne parle qu'au **PVC**.
- Pour les applications avec état, combine **StatefulSet + volumeClaimTemplates** ([leçon 5](05-statefulset-daemonset-job.md)).

➡️ Suivant : [Mise à l'échelle](08-mise-a-echelle-autoscaling.md)
