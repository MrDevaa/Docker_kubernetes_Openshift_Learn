# Glossaire — Kubernetes

## Architecture

| Terme | Définition |
|---|---|
| **API Kubernetes** | Interface RESTful par laquelle passent toutes les interactions avec le cluster. |
| **API server** (`kube-apiserver`) | Point d'entrée du cluster : valide et configure les objets, expose l'API. |
| **Boucle de contrôle** | Boucle sans fin qui observe l'état et le corrige (comme un thermostat). |
| **Cloud Controller Manager** | Composant du plan de contrôle qui contient la logique propre au fournisseur cloud. |
| **Cluster** | Ensemble de nœuds qui exécutent des applications conteneurisées ; au moins un nœud de travail. |
| **Container runtime** | Logiciel qui exécute les conteneurs (containerd, CRI-O). |
| **Contrôleur** | Boucle de contrôle qui ramène l'état réel vers l'état désiré. |
| **Controller Manager** | Exécute les contrôleurs du cluster (réplication, nœuds, Jobs, comptes…). |
| **etcd** | Base clé-valeur distribuée qui stocke tout l'état du cluster (source de vérité). |
| **kube-proxy** | Proxy réseau sur chaque nœud ; maintient les règles réseau des Services. |
| **kube-scheduler** | Choisit le nœud de chaque nouveau Pod. |
| **kubectl** | Outil en ligne de commande pour interagir avec l'API Kubernetes. |
| **kubelet** | Agent sur chaque nœud qui s'assure que les conteneurs décrits dans les PodSpecs tournent et sont sains. |
| **Nœud** (node) | Machine physique ou virtuelle qui exécute des Pods. |
| **Plan de contrôle** (control plane) | Couche qui expose l'API et prend les décisions pour le cluster. |
| **Plan de données / de travail** | Les nœuds qui fournissent CPU, mémoire, stockage et réseau aux conteneurs. |

## Objets et charges de travail

| Terme | Définition |
|---|---|
| **CronJob** | Lance des Jobs selon un planning cron. |
| **DaemonSet** | Garantit une copie d'un Pod sur chaque nœud (ou un ensemble de nœuds). |
| **Deployment** | Gère des ReplicaSets, les mises à jour progressives et les rollbacks. Recommandé pour les applications sans état. |
| **Ingress** | Objet API qui gère l'accès HTTP/HTTPS externe aux Services. |
| **Contrôleur Ingress** | Programme (NGINX, Traefik…) qui applique les règles des objets Ingress. Doit être installé. |
| **Job** | Tâche ponctuelle exécutée jusqu'à sa réussite. |
| **Label** (étiquette) | Paire clé-valeur attachée à un objet pour l'identifier. |
| **Namespace** | Isole des groupes de ressources dans un même cluster. |
| **Objet Kubernetes** | Entité persistante qui représente une partie de l'état du cluster. |
| **Pod** | Plus petite unité déployable : un ou plusieurs conteneurs partageant réseau et volumes. |
| **ReplicaSet** | Maintient un nombre défini de réplicas d'un Pod. |
| **Sélecteur de labels** | Filtre des objets selon leurs labels. |
| **Service** | Expose un ensemble de Pods via une IP et un nom DNS stables (ClusterIP, NodePort, LoadBalancer, ExternalName). |
| **StatefulSet** | Gère des Pods avec identité, ordre et stockage stables (applications avec état). |
| **Workload** (charge de travail) | Application qui tourne sur Kubernetes. |

## Configuration et stockage

| Terme | Définition |
|---|---|
| **ConfigMap** | Stocke des données non sensibles en clé-valeur, consommées en variables d'environnement, arguments ou fichiers. |
| **Liaison de service** (Service Binding) | Connecte une application à un service externe en injectant automatiquement ses identifiants. |
| **PersistentVolume (PV)** | Morceau de stockage du cluster, indépendant du cycle de vie des Pods. |
| **PersistentVolumeClaim (PVC)** | Demande de stockage faite par une application, liée à un PV. |
| **Secret** | Stocke des données sensibles (mots de passe, tokens, clés SSH). Encodé en base64, non chiffré par défaut. |
| **StorageClass** | Type de stockage qui permet de créer des PV automatiquement. |
| **Volume** | Répertoire accessible aux conteneurs d'un Pod. |
| **Montage de volume** (volume mount) | Emplacement où un volume apparaît dans un conteneur. |
| **Plugin de volume** | Pilote qui intègre un système de stockage (aujourd'hui via CSI). |

## Gestion et fonctionnement

| Terme | Définition |
|---|---|
| **Auto-réparation** (self-healing) | Redémarre, remplace ou replanifie les conteneurs en échec. |
| **Bin packing automatique** | Placement des conteneurs pour optimiser l'utilisation des ressources. |
| **Cluster Autoscaler (CA)** | Ajuste le nombre de nœuds du cluster. |
| **Découverte de service** | Trouver un service par son nom DNS ou son IP. |
| **Éviction** | Arrêt d'un ou plusieurs Pods sur un nœud (manque de ressources, maintenance). |
| **Gestion déclarative** | On décrit l'état souhaité ; Kubernetes s'y conforme (`kubectl apply`). |
| **Gestion impérative** | On donne les commandes une par une (`kubectl run`, `create`). |
| **Horizontal Pod Autoscaler (HPA)** | Ajuste le nombre de Pods selon le CPU ou d'autres métriques. |
| **Préemption** | Suppression de Pods de faible priorité pour placer des Pods prioritaires. |
| **Répartition de charge** | Distribution du trafic entre plusieurs Pods. |
| **Rolling update** | Mise à jour progressive des Pods, sans interruption, avec rollback possible. |
| **Sonde** (probe) | Vérification de santé : `liveness`, `readiness`, `startup`. |
| **Vertical Pod Autoscaler (VPA)** | Ajuste le CPU et la mémoire des Pods. |

## Autres orchestrateurs

| Terme | Définition |
|---|---|
| **Docker Swarm** | Orchestrateur intégré à l'écosystème Docker. |
| **Marathon** | Framework Apache Mesos pour orchestrer des conteneurs. |
| **Nomad** | Orchestrateur de HashiCorp pour tout type de charge de travail. |
