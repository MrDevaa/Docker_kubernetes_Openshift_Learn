# 10. Anti-patterns et bonnes pratiques

Un **anti-pattern** est une pratique qui semble efficace au début mais cause des problèmes plus tard. Voici les 10 plus courants dans Kubernetes.

| # | ❌ Anti-pattern | ✅ Bonne pratique |
|---|---|---|
| 1 | Configuration **dans l'image** | Image générique + ConfigMap/Secret |
| 2 | Un seul pipeline pour infra **et** application | Deux pipelines séparés |
| 3 | Dépendre d'un **ordre de démarrage** | Applications tolérantes aux dépendances absentes |
| 4 | Pas de **limites** CPU/mémoire | `requests` et `limits` sur chaque conteneur |
| 5 | Tag **`latest`** en production | Tags précis et immuables |
| 6 | Prod et non-prod dans le **même cluster** | Au moins deux clusters |
| 7 | Modifs à la main (`kubectl edit/patch`) | Tout passe par **Git** (GitOps) |
| 8 | Pas de **sondes de santé** | `livenessProbe` + `readinessProbe` |
| 9 | Secrets **dans les conteneurs** | Gestion centralisée (Vault…) |
| 10 | Pods « nus », plusieurs processus par conteneur | Contrôleurs (Deployment…) + 1 processus par conteneur |

---

## 1. Ne pas intégrer la configuration dans l'image

**Problème :** une image qui contient des IP, mots de passe ou URL d'un environnement doit être **reconstruite** pour chaque environnement → l'image en prod n'est plus celle qui a été testée.
**Signes :** IP codées en dur, mots de passe, préfixes `dev-`/`prod-` dans l'image.
**Solution :** **une seule image**, promue de dev à prod ; la config arrive via [ConfigMaps et Secrets](06-configmaps-et-secrets.md).

## 2. Séparer déploiement d'infrastructure et d'application

**Problème :** avec l'*Infrastructure as Code* dans le même pipeline que l'application, chaque petit changement de code relance toute l'infrastructure → perte de temps et de ressources.
**Solution :** un pipeline **infrastructure** et un pipeline **application**, distincts.

## 3. Ne pas dépendre d'un ordre de démarrage

**Problème :** dans Kubernetes, tout démarre **en même temps**. Si l'application plante parce que la base n'est pas encore prête, les Pods entrent en `CrashLoopBackOff`.
**Solution :** prévoir l'échec — réessais avec délai, `readinessProbe`, éventuellement des `initContainers` qui attendent la dépendance.

## 4. Définir des limites de CPU et de mémoire

**Problème :** sans limites, une seule application peut **monopoliser** un nœud et faire tomber les autres.
**Solution :** des `requests` et `limits` pour chaque conteneur, ajustés en observant l'application sous différentes charges ([leçon 8](08-mise-a-echelle-autoscaling.md)).

## 5. Ne pas utiliser le tag `latest` en production

**Problème :** `latest` peut pointer vers une image différente à chaque `pull` → Pods incohérents, plantages imprévus, impossible de savoir quelle version tourne.
**Solution :** tags précis et significatifs (`1.4.2`, `2026-12-08-a1b2c3`), images **immuables**, données stockées **à l'extérieur** du conteneur.

## 6. Séparer production et non-production

**Problème :** un seul cluster pour tout → risques de sécurité (permissions par défaut), ressources non isolées par namespace (CRD, nœuds…).
**Solution :** **au moins deux clusters** : un pour la production, un pour le reste.

## 7. Éviter les déploiements ad hoc (`kubectl edit` / `patch`)

**Problème :** des modifications manuelles font **diverger** les environnements (*configuration drift*) ; plus personne ne sait ce qui tourne vraiment.
**Solution :** **tous** les changements passent par des **commits Git** → historique complet, retour arrière facile, environnements recréables (approche **GitOps** avec Argo CD ou Flux).

## 8. Mettre en place des sondes de santé

**Problème :** sans sondes, Kubernetes envoie du trafic à des Pods pas prêts ou bloqués. À l'inverse, des sondes trop lourdes peuvent surcharger le cluster.
**Solution :** sondes **simples et rapides** :

| Sonde | Question posée | Si échec |
|---|---|---|
| `readinessProbe` | « Es-tu prêt à recevoir du trafic ? » | Retiré du Service (plus de trafic) |
| `livenessProbe` | « Es-tu toujours vivant ? » | Conteneur **redémarré** |
| `startupProbe` | « As-tu fini de démarrer ? » | Laisse le temps aux applis lentes à démarrer |

Exemple dans [manifests/03-deployment.yaml](manifests/03-deployment.yaml).

## 9. Gérer les secrets correctement

**Problème :** secrets intégrés dans les images, ou méthodes différentes selon les équipes → fuites et complexité.
**Solution :** **une** stratégie cohérente (ex. **HashiCorp Vault**), identique dans tous les environnements ; secrets injectés **à l'exécution**.

## 10. Utiliser des contrôleurs, un processus par conteneur

**Problème :** un Pod créé directement n'est **pas recréé** s'il meurt ou si son nœud tombe. Plusieurs processus dans un conteneur rendent la supervision impossible.
**Solution :** toujours passer par un **Deployment** (avec plusieurs réplicas), **StatefulSet** ou **Job** ; **un processus par conteneur**, plusieurs conteneurs par Pod si nécessaire (sidecar).

---

## ✅ À retenir

Image unique + config externe · limites de ressources · tags précis · sondes de santé · Git comme source de vérité · secrets bien gérés · toujours un contrôleur.

➡️ Pratique : [Labs Kubernetes](labs/) · Section suivante : [03 — OpenShift](../03-openshift/README.md)
