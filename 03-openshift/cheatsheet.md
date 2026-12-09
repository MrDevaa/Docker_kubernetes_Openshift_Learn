# Cheatsheet — OpenShift CLI (`oc`)

> `oc` accepte **toutes** les commandes `kubectl` (`oc get pods`, `oc apply -f`, `oc logs`…). Voici celles qui sont propres à OpenShift.

## Connexion et projets

| Commande | Description |
|---|---|
| `oc version` | Versions du client et du serveur |
| `oc login <url> --token=<token>` | Se connecter (le token se copie depuis la console web) |
| `oc whoami` | Utilisateur connecté |
| `oc whoami --show-console` | URL de la console web |
| `oc new-project <nom>` | Créer un projet |
| `oc project <nom>` | Changer de projet |
| `oc project` | Afficher le projet courant |
| `oc projects` | Lister les projets |
| `oc status` | Vue d'ensemble du projet |

## Déployer

| Commande | Description |
|---|---|
| `oc new-app <image>` | Déployer une image existante |
| `oc new-app <builder>~<url-git>` | Construire avec S2I et déployer (ex. `nodejs~https://…`) |
| `oc new-app <url-git> --strategy=docker` | Construire avec le Dockerfile du dépôt |
| `oc expose service <svc>` | Créer une **Route** |
| `oc get routes` | Lister les Routes (URL publiques) |

## Builds et images

| Commande | Description |
|---|---|
| `oc get bc` | Lister les BuildConfigs |
| `oc start-build <bc> --follow` | Lancer un build et suivre les logs |
| `oc start-build <bc> --from-dir=.` | Build à partir des fichiers locaux (source binaire) |
| `oc get builds` | Lister les builds |
| `oc logs -f bc/<bc>` | Logs du dernier build |
| `oc cancel-build <build>` | Annuler un build |
| `oc describe bc/<bc>` | Détails, dont les **URL de webhook** |
| `oc get is` | Lister les ImageStreams |
| `oc get istag` | Lister les tags d'ImageStream |
| `oc tag <src> <is:tag>` | Pointer un tag vers une image (promotion dev → prod) |
| `oc import-image <is:tag> --from=<image> --confirm` | Importer une image externe dans un ImageStream |

## Lire et gérer (identiques à kubectl)

| Commande | Description |
|---|---|
| `oc get <ressource>` | Afficher des ressources |
| `oc describe <ressource> <nom>` | Détails |
| `oc logs -f <pod>` | Logs |
| `oc rsh <pod>` | Shell dans un Pod |
| `oc scale deployment/<nom> --replicas=3` | Mise à l'échelle |
| `oc rollout undo deployment/<nom>` | Rollback |
| `oc delete all -l app=<nom>` | Supprimer tout ce qui porte un label |

## Administration

| Commande | Description |
|---|---|
| `oc adm policy add-role-to-user <role> <user>` | Donner un rôle à un utilisateur |
| `oc get nodes` | Lister les nœuds |
| `oc adm top pods` | Consommation des Pods |
| `oc get csv -n openshift-operators` | Opérateurs installés (ClusterServiceVersions) |
