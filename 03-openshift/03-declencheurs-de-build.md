# 3. Les déclencheurs de build

## Le principe

> Un **déclencheur de build** (*build trigger*) lance **automatiquement** un build quand un événement précis se produit.

Pourquoi ?
- ⚡ Construire et déployer plus vite.
- 🧑‍💻 Moins d'interventions manuelles → moins d'erreurs.
- 🔄 Application toujours à jour : code, images de base et configuration.

Il en existe **trois types** :

| Déclencheur | Se déclenche quand… | Sert à… |
|---|---|---|
| **Webhook** | Un événement arrive d'un système externe (push Git…) | Reconstruire à chaque modification du **code** |
| **Changement d'image** | Une nouvelle version de l'**image de base** est disponible | Intégrer les **correctifs de sécurité** automatiquement |
| **Changement de configuration** | Un **BuildConfig** est créé | Lancer le **premier build** automatiquement |

---

## 1. Déclencheur Webhook

OpenShift expose une **URL** qui écoute les requêtes **HTTP POST**. Le dépôt Git appelle cette URL à chaque événement.

```
Développeur ──git push──► GitHub ──POST──► Webhook OpenShift ──► nouveau Build ──► redéploiement
```

**Caractéristiques :**
- Types supportés : **GitHub**, **GitLab**, **Bitbucket** et **Generic** (pour n'importe quel outil capable d'envoyer une requête HTTP).
- Événements : commit poussé, pull request fusionnée, tag créé…
- L'URL contient un **secret** pour que seul ton dépôt puisse déclencher des builds.

```bash
oc describe bc/hello          # affiche les URL des webhooks
```

---

## 2. Déclencheur de changement d'image

OpenShift **surveille un tag d'ImageStream** (souvent l'image de base). Quand il pointe vers une nouvelle image, un build est lancé.

```
Nouvelle image node:20 publiée ──► tag ImageStream mis à jour ──► Build automatique ──► app reconstruite
```

**Caractéristiques :**
- Gestion **automatique des dépendances** : l'application est reconstruite sur la dernière image de base.
- **Sécurité** : une faille corrigée dans l'image de base est intégrée sans action manuelle.

---

## 3. Déclencheur de changement de configuration

Lance automatiquement un build **dès qu'un BuildConfig est créé**.

```
oc apply -f buildconfig.yaml ──► BuildConfig créé ──► premier Build automatique
```

**Caractéristiques :**
- Le premier build se lance **tout seul** : pas besoin de `oc start-build`.
- Combiné aux deux autres déclencheurs, la chaîne est entièrement automatique de la création à chaque mise à jour.

> ⚠️ Certains supports de cours disent qu'il réagit aussi à la *modification* d'un BuildConfig. La documentation officielle d'OpenShift indique qu'il se déclenche **à la création**. Après une modification, lance `oc start-build`.

---

## Configuration dans un BuildConfig

```yaml
spec:
  triggers:
    - type: GitHub
      github:
        secretReference:
          name: webhook-secret
    - type: Generic
      generic:
        secretReference:
          name: webhook-secret
    - type: ImageChange          # surveille l'image builder de la stratégie
      imageChange: {}
    - type: ConfigChange
```

📄 Exemple complet : [manifests/buildconfig.yaml](manifests/buildconfig.yaml)

Lancer un build à la main reste possible :

```bash
oc start-build hello --follow
```

---

## ✅ À retenir

- **Webhook** → le **code** change.
- **ImageChange** → l'**image de base** change.
- **ConfigChange** → le **BuildConfig** est créé.
- Résultat : application toujours à jour, sans action manuelle.

➡️ Suivant : [Opérateurs et CRD](04-operateurs-et-crd.md)
