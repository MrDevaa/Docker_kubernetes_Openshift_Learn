# Lab 1 — Déployer une application avec `oc`

## Objectifs

- Se connecter à OpenShift et créer un projet
- Déployer une application **depuis le code source** avec S2I
- Exposer l'application avec une Route
- Relancer un build, mettre à l'échelle, revenir en arrière

**Prérequis :** un accès OpenShift ([Developer Sandbox](https://developers.redhat.com/developer-sandbox) gratuit, ou OpenShift Local) et la CLI `oc`.

---

## Tâche 1 — Connexion

Dans la console web : menu utilisateur → **Copy login command** → copie la commande.

```bash
oc login --token=<token> --server=<url>
oc whoami
oc version
```

---

## Tâche 2 — Créer un projet

```bash
oc new-project lab-s2i          # sur le Sandbox, utilise le projet déjà fourni : oc project <ton-projet>
oc project
```

---

## Tâche 3 — Déployer depuis Git avec S2I

```bash
oc new-app nodejs~https://github.com/sclorg/nodejs-ex.git --name=hello
```

Observe ce qui a été créé :

```bash
oc get bc,is,deployment,svc
oc logs -f bc/hello              # suivre le build S2I
oc get pods                      # hello-1-build (Completed) puis hello-xxxxx (Running)
```

✔️ OpenShift a créé un **BuildConfig**, un **ImageStream**, un **Deployment** et un **Service**, sans Dockerfile.

---

## Tâche 4 — Exposer avec une Route

```bash
oc expose service hello
oc get route hello
curl http://$(oc get route hello -o jsonpath='{.spec.host}')
```

Ouvre aussi l'URL dans ton navigateur, et regarde la vue **Topologie** de la console Développeur.

---

## Tâche 5 — Relancer un build

```bash
oc start-build hello --follow
oc get builds                    # hello-1, hello-2
oc describe bc/hello | grep -A1 -i webhook    # URL de webhook à coller dans GitHub
```

---

## Tâche 6 — Mise à l'échelle et rollback

```bash
oc scale deployment/hello --replicas=3
oc get pods
oc rollout history deployment/hello
oc rollout undo deployment/hello
```

---

## Nettoyage

```bash
oc delete all -l app=hello
oc delete project lab-s2i        # si tu l'as créé
```

## Pour aller plus loin

- Fork le dépôt `nodejs-ex`, configure le **webhook GitHub** avec l'URL de l'étape 5, pousse un commit et observe le build se lancer tout seul.
- Applique les fichiers de [manifests/](../manifests/) pour faire la même chose de façon **déclarative**.
