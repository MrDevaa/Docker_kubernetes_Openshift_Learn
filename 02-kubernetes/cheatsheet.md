# Cheatsheet — kubectl

> Syntaxe générale : `kubectl <verbe> <type> [nom] [options]`
> Options utiles partout : `-n <namespace>`, `-A` (tous les namespaces), `-o wide|yaml|json`, `-l app=hello` (filtre par label), `-w` (observer en direct).

## Configuration et contexte

| Commande | Description |
|---|---|
| `kubectl version` | Versions du client et du serveur |
| `kubectl cluster-info` | Adresse du plan de contrôle |
| `kubectl config get-clusters` | Clusters définis dans le kubeconfig |
| `kubectl config get-contexts` | Contextes (cluster + utilisateur + namespace) ; `*` = actif |
| `kubectl config use-context <ctx>` | Changer de contexte |
| `kubectl config set-context --current --namespace=<ns>` | Changer le namespace par défaut |

## Lire

| Commande | Description |
|---|---|
| `kubectl get pods` | Liste les Pods du namespace courant |
| `kubectl get pods -o wide` | Avec IP et nœud |
| `kubectl get all` | Pods, Services, Deployments, ReplicaSets… |
| `kubectl get deployments` / `services` / `nodes` | Liste un type de ressource |
| `kubectl get pod <pod> --show-labels` | Affiche les labels |
| `kubectl describe pod <pod>` | Détails complets + **événements** (idéal pour déboguer) |
| `kubectl logs <pod>` | Logs d'un Pod (`-f` pour suivre, `--previous` pour le conteneur précédent) |
| `kubectl explain <type>.<champ>` | Documentation d'un champ YAML |
| `kubectl top pods` / `nodes` | Consommation CPU/mémoire (metrics-server requis) |
| `kubectl get events --sort-by=.lastTimestamp` | Événements récents |

## Créer, modifier, supprimer

| Commande | Description |
|---|---|
| `kubectl apply -f <fichier.yaml>` | **Déclaratif** : crée ou met à jour |
| `kubectl create -f <fichier.yaml>` | **Impératif** : crée (erreur si existe déjà) |
| `kubectl delete -f <fichier.yaml>` | Supprime ce qui est décrit dans le fichier |
| `kubectl delete pod <pod>` | Supprime une ressource |
| `kubectl run <nom> --image=<image>` | Crée un Pod |
| `kubectl create deployment <nom> --image=<image>` | Crée un Deployment |
| `kubectl expose deployment <nom> --port=80 --type=NodePort` | Crée un Service |
| `kubectl label pod <pod> env=dev` | Ajoute un label |
| `kubectl create configmap <nom> --from-literal=K=V` | Crée une ConfigMap |
| `kubectl create secret generic <nom> --from-literal=K=V` | Crée un Secret |
| `kubectl create deployment x --image=nginx --dry-run=client -o yaml` | **Génère** un YAML sans rien créer |

## Interagir

| Commande | Description |
|---|---|
| `kubectl exec -it <pod> -- sh` | Shell dans un conteneur |
| `kubectl port-forward svc/<svc> 8080:80` | Accéder à un Service depuis ta machine |
| `kubectl proxy` | Proxy entre localhost et l'API server (port 8001) |
| `kubectl cp <pod>:/chemin ./local` | Copier des fichiers |

## Mise à l'échelle

| Commande | Description |
|---|---|
| `kubectl scale deployment <nom> --replicas=5` | Scaling manuel |
| `kubectl autoscale deployment <nom> --cpu-percent=50 --min=2 --max=10` | Crée un HPA |
| `kubectl get hpa` | Liste les HPA |

## Mises à jour et rollback

| Commande | Description |
|---|---|
| `kubectl set image deployment/<nom> <conteneur>=<image:tag>` | Change l'image |
| `kubectl rollout status deployment/<nom>` | Suit la progression |
| `kubectl rollout history deployment/<nom>` | Historique des révisions |
| `kubectl rollout undo deployment/<nom>` | Revient à la révision précédente |
| `kubectl rollout undo deployment/<nom> --to-revision=2` | Revient à une révision précise |
| `kubectl rollout restart deployment/<nom>` | Recrée tous les Pods |
| `kubectl rollout pause` / `resume deployment/<nom>` | Pause / reprise |

## Shell utile

```bash
# Envoyer 10 requêtes d'affilée (observer la répartition de charge)
for i in $(seq 10); do curl -s localhost:8080; done
```

## États de Pod à connaître

| État | Signification | Premier réflexe |
|---|---|---|
| `Pending` | Pas encore placé sur un nœud | `describe` : ressources insuffisantes ? PVC non lié ? |
| `ContainerCreating` | Image en téléchargement | Patienter, sinon `describe` |
| `ImagePullBackOff` / `ErrImagePull` | Image introuvable ou accès refusé | Vérifier le nom, le tag, le secret du registre |
| `CrashLoopBackOff` | Le conteneur démarre puis plante en boucle | `logs --previous` |
| `OOMKilled` | Dépassement de la limite mémoire | Augmenter `limits.memory` |
| `Running` | ✅ Tout va bien | — |
