# 2. Architecture de Kubernetes

Un **cluster** Kubernetes = un **plan de contrôle** (le cerveau) + des **nœuds de travail** (les muscles).

```
                         kubectl
                            │
┌───────────────────────────▼─────────────────────────────┐
│                  PLAN DE CONTRÔLE                       │
│  ┌──────────────┐  ┌──────┐  ┌───────────┐  ┌─────────┐ │
│  │kube-apiserver│◄►│ etcd │  │ scheduler │  │controller│ │
│  └──────▲───────┘  └──────┘  └───────────┘  │ manager │ │
│         │                                    └─────────┘ │
└─────────┼───────────────────────────────────────────────┘
          │
   ┌──────┴───────────────────────┐
┌──▼───────────────────────┐   ┌──▼───────────────────────┐
│ NŒUD DE TRAVAIL 1        │   │ NŒUD DE TRAVAIL 2        │
│ kubelet · kube-proxy     │   │ kubelet · kube-proxy     │
│ runtime (containerd)     │   │ runtime (containerd)     │
│ ┌─────┐ ┌─────┐          │   │ ┌─────┐ ┌─────┐ ┌─────┐  │
│ │ Pod │ │ Pod │          │   │ │ Pod │ │ Pod │ │ Pod │  │
│ └─────┘ └─────┘          │   │ └─────┘ └─────┘ └─────┘  │
└──────────────────────────┘   └──────────────────────────┘
```

---

## Le plan de contrôle (Control Plane)

Il **décide** et **supervise** l'ensemble du cluster.

| Composant | Rôle |
|---|---|
| **kube-apiserver** | **Point d'entrée unique** du cluster. Toutes les commandes (`kubectl`, composants internes) passent par son API REST. Il valide et enregistre les objets. |
| **etcd** | Base de données **clé-valeur** distribuée. Stocke **tout l'état** du cluster : c'est la source de vérité. |
| **kube-scheduler** | Choisit **sur quel nœud** placer chaque nouveau Pod, selon les ressources disponibles et les contraintes. |
| **kube-controller-manager** | Exécute les **contrôleurs** (ReplicaSet, Job, Node…) qui ramènent l'état réel vers l'état désiré. Ex. : un Pod meurt → il en recrée un. |
| **cloud-controller-manager** *(optionnel)* | Fait le lien avec le fournisseur cloud (load balancers, disques, nœuds). |

---

## Les nœuds de travail (Worker Nodes)

Ce sont les machines (physiques ou virtuelles) qui **exécutent** réellement les applications.

| Composant | Rôle |
|---|---|
| **kubelet** | Agent présent sur **chaque nœud**. Reçoit les instructions de l'API server et s'assure que les Pods prévus tournent et sont en bonne santé. |
| **kube-proxy** | Gère les **règles réseau** du nœud pour que les Services fonctionnent (répartition du trafic vers les bons Pods). |
| **Container runtime** | Le moteur qui exécute les conteneurs : **containerd** ou **CRI-O**. |

---

## Que se passe-t-il quand je fais `kubectl apply` ?

1. `kubectl` envoie le YAML à l'**API server**.
2. L'API server le valide et l'enregistre dans **etcd**.
3. Le **controller manager** voit qu'il manque des Pods → crée des objets Pod.
4. Le **scheduler** voit des Pods sans nœud → leur attribue un nœud.
5. Le **kubelet** du nœud choisi voit le Pod → demande au **runtime** de lancer les conteneurs.
6. **kube-proxy** met à jour les règles réseau pour que le Service atteigne ces Pods.

---

## ✅ À retenir

- **Plan de contrôle** = API server + etcd + scheduler + controller manager.
- **Nœud** = kubelet + kube-proxy + runtime, et les Pods.
- **Tout** passe par l'API server ; **tout** l'état est dans etcd.

➡️ Suivant : [Pods, ReplicaSets, Deployments](03-pods-replicasets-deployments.md)
