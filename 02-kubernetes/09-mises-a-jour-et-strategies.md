# 9. Mises à jour et stratégies de déploiement

## Partie A — Les mises à jour natives d'un Deployment

Un Deployment propose deux stratégies **intégrées** (`spec.strategy.type`) :

| Stratégie | Fonctionnement | Interruption |
|---|---|---|
| **RollingUpdate** *(défaut)* | Remplace les Pods **progressivement**, quelques-uns à la fois | ❌ Aucune |
| **Recreate** | Supprime **tous** les anciens Pods, puis crée les nouveaux | ⚠️ Oui, entre les deux |

```yaml
strategy:
  type: RollingUpdate
  rollingUpdate:
    maxSurge: 1          # au plus 1 Pod en plus du nombre voulu pendant la mise à jour
    maxUnavailable: 0    # aucun Pod indisponible → zéro interruption
```

### Mettre à jour et revenir en arrière

```bash
kubectl set image deployment/hello hello=hello-node:2.0   # nouvelle version
kubectl rollout status deployment/hello                    # suivre la progression
kubectl rollout history deployment/hello                   # historique des révisions
kubectl rollout undo deployment/hello                      # revenir à la version précédente
kubectl rollout undo deployment/hello --to-revision=1      # revenir à une révision précise
kubectl rollout restart deployment/hello                   # recréer les Pods (même version)
kubectl rollout pause deployment/hello                     # mettre en pause
kubectl rollout resume deployment/hello                    # reprendre
```

> **Exemple :** tu passes ton microservice de paiement en v2. Avec RollingUpdate, les Pods sont remplacés un par un : les clients ne voient aucune coupure. Si la v2 bugue → `rollout undo`.

---

## Partie B — Les 6 stratégies de déploiement

Au-delà des deux stratégies natives, il existe des **stratégies avancées** qu'on met en place avec plusieurs Deployments, un Ingress, un service mesh (Istio) ou des outils comme Argo Rollouts.

### 1. Recreate (recréer)

```
v1 v1 v1  ──►  (rien)  ──►  v2 v2 v2
```
- ✅ Simple, remplacement complet.
- ❌ **Temps d'arrêt** entre les versions.

### 2. Rolling Update (progressif)

```
v1 v1 v1  ──►  v2 v1 v1  ──►  v2 v2 v1  ──►  v2 v2 v2
```
- ✅ Pas d'interruption, rollback possible.
- ❌ Rollout/rollback lents ; pas de contrôle sur la répartition du trafic ; v1 et v2 coexistent un moment.

### 3. Blue/Green (bleu/vert)

```
Trafic ──► [Bleu v1]      [Vert v2] (testé à l'écart)
Trafic ──► [Vert v2]      (bascule instantanée)
```
- ✅ Pas d'interruption, **rollback instantané** (on rebascule).
- ❌ **Coûteux** (deux environnements complets), tests rigoureux nécessaires.

### 4. Canary

```
95 % ──► v1
 5 % ──► v2   (puis 25 %, 50 %, 100 % si tout va bien)
```
- ✅ Risque limité à une petite partie des utilisateurs, retour rapide.
- ❌ Déploiement plus lent, besoin de bon monitoring.

### 5. A/B Testing

```
Utilisateurs mobiles / pays X ──► version A
Autres utilisateurs           ──► version B
```
- ✅ Ciblage précis des utilisateurs (par en-tête, cookie, pays…), mesure de l'impact métier.
- ❌ Nécessite un routage intelligent (Istio, Ingress avancé), suivi complexe.

### 6. Shadow (ombre / miroir)

```
Trafic ──► v1 ──► réponse à l'utilisateur
      └──(copie)──► v2 (réponse ignorée)
```
- ✅ Test en conditions **réelles**, **aucun impact** utilisateur.
- ❌ Coûteux, complexe (attention aux effets de bord : paiements en double !).

---

## Comparatif

| Stratégie | Zéro interruption | Trafic réel testé | Ciblage utilisateurs | Coût | Rollback | Complexité |
|---|---|---|---|---|---|---|
| Recreate | ❌ | ❌ | ❌ | Faible | Lent (redéployer) | Faible |
| Rolling | ✅ | ❌ | ❌ | Faible | Progressif | Faible |
| Blue/Green | ✅ | ❌ | ❌ | Élevé | **Instantané** | Moyenne |
| Canary | ✅ | ✅ | ❌ | Moyen | Rapide | Moyenne |
| A/B Testing | ✅ | ✅ | ✅ | Moyen | Rapide | Élevée |
| Shadow | ✅ | ✅ | ❌ | Élevé | Sans objet (aucun impact) | Élevée |

## Comment choisir ?

- Coupure acceptable (dev, batch) → **Recreate**
- Cas général, choix sûr → **Rolling Update**
- Déploiement critique, rollback immédiat → **Blue/Green**
- Réduire le risque d'une nouvelle version → **Canary**
- Tester une fonctionnalité / une interface sur une cible → **A/B Testing**
- Tester la performance sans risque → **Shadow**

---

## ✅ À retenir

- Natif : **RollingUpdate** (défaut) et **Recreate**.
- `kubectl rollout status | history | undo` pour suivre et annuler.
- Stratégies avancées : **Blue/Green, Canary, A/B, Shadow**, souvent avec Istio ou un Ingress avancé.

➡️ Suivant : [Anti-patterns et bonnes pratiques](10-antipatterns-et-bonnes-pratiques.md)
