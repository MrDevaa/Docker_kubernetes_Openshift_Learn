# 5. Istio et le service mesh

## Qu'est-ce qu'un service mesh ?

> Un **service mesh** (maillage de services) est une **couche d'infrastructure** qui gère la **communication entre microservices** pour la rendre **fiable**, **sécurisée** et **observable**.

Sans service mesh, chaque microservice doit coder lui-même les réessais, le chiffrement, les métriques… Avec un service mesh, tout cela est **centralisé** et **sans modifier le code**.

---

## Istio

> **Istio** est le service mesh open source le plus utilisé, principalement avec Kubernetes. Dans OpenShift, il est proposé sous le nom **OpenShift Service Mesh**.

### Architecture : plan de contrôle et plan de données

```
                 ┌────────────────────────────┐
                 │  Plan de contrôle : istiod │  configure les proxys
                 └─────────────┬──────────────┘
          ┌────────────────────┼────────────────────┐
  ┌───────▼───────┐    ┌───────▼───────┐    ┌───────▼───────┐
  │ Pod UI        │    │ Pod Commandes │    │ Pod Stock     │
  │ app ◄► Envoy  │◄──►│ app ◄► Envoy  │◄──►│ app ◄► Envoy  │
  └───────────────┘    └───────────────┘    └───────────────┘
                  Plan de données (proxys Envoy en "sidecar")
```

| Plan | Rôle |
|---|---|
| **Plan de données** | Un proxy **Envoy** est injecté à côté de chaque microservice (*sidecar*). Il **intercepte tout le trafic** entrant et sortant. |
| **Plan de contrôle** (`istiod`) | **Programme et met à jour** dynamiquement les proxys selon les règles définies. |

> 💡 Les anciennes versions d'Istio avaient plusieurs composants (Pilot, Mixer, Citadel, Galley). Depuis Istio 1.5, ils sont réunis dans **istiod**. Un mode sans sidecar (*ambient mode*) existe aussi désormais.

---

## Les 4 fonctions d'Istio

### 1. Connexion — gestion du trafic
- **Canary** : envoyer 5 % du trafic vers la v2, puis 50 %, puis 100 %.
- **A/B testing** : router selon l'utilisateur (en-tête, cookie…).
- **Réessais** (*retries*) : rejouer automatiquement une requête échouée.
- **Disjoncteur** (*circuit breaking*) : couper les appels vers un service défaillant pour éviter que l'erreur se **propage** à toute l'application.
- Délais d'expiration, répartition de charge.

### 2. Sécurité
- **mTLS** (TLS mutuel) : le trafic entre services est **chiffré** et chaque service **prouve son identité** → protège des attaques de **l'homme du milieu** (MitM : un attaquant intercepte des messages entre deux parties qui croient communiquer directement).
- **Autorisation** : le service A peut appeler B, mais pas C.

### 3. Application des politiques (*enforcement*)
- Contrôle d'accès, limites de débit, quotas, appliqués à **toute la flotte** de services.

### 4. Observabilité
- Traçage des appels, carte des flux entre services (Kiali), métriques (Prometheus/Grafana).

---

## Les 4 « signaux d'or » de la surveillance

| Signal | Question |
|---|---|
| **Latence** | Combien de temps pour répondre ? |
| **Trafic** | Combien de requêtes ? |
| **Erreurs** | Quel taux d'échecs ? |
| **Saturation** | À quel point le système est-il chargé (CPU, mémoire) ? |

Istio fournit ces métriques **pour chaque service**, sans instrumenter le code.

---

## Exemple : canary avec Istio

```yaml
apiVersion: networking.istio.io/v1
kind: VirtualService
metadata:
  name: commandes
spec:
  hosts: [commandes]
  http:
    - route:
        - destination: { host: commandes, subset: v1 }
          weight: 95
        - destination: { host: commandes, subset: v2 }
          weight: 5
```

On augmente progressivement le poids de `v2` si les métriques sont bonnes.

---

## Avantages et défis

| ✅ Avantages | ❌ Défis |
|---|---|
| Déploiements progressifs (canary, A/B) | Complexité technique |
| Sécurité (mTLS) sans toucher au code | Surcoût réseau et ressources (un proxy par Pod) |
| Visibilité complète du trafic | Courbe d'apprentissage importante |

---

## ✅ À retenir

- Service mesh = couche qui gère la communication **entre** microservices.
- Istio : **plan de données** (proxys Envoy) + **plan de contrôle** (istiod).
- 4 fonctions : **connexion, sécurité, politiques, observabilité**.
- 4 signaux d'or : **latence, trafic, erreurs, saturation**.

➡️ Pratique : [Lab 1 — Déployer avec `oc`](labs/lab-01-deployer-avec-oc.md)
