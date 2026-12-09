# 6. ConfigMaps et Secrets

## Le principe

Une même image doit pouvoir tourner en **dev**, **test** et **prod**. On ne met donc **jamais** la configuration dans l'image : on la **fournit au démarrage**.

```
        Image (identique partout)
                 +
  ConfigMap / Secret (différent par environnement)
                 =
        Pod configuré pour cet environnement
```

---

## ConfigMap

> Stocke des données de configuration **non sensibles** sous forme de paires **clé-valeur** (ou de fichiers entiers).

Exemples : `APP_ENV=production`, URL d'une API, fichier `config.json`.

```bash
kubectl create configmap app-config --from-literal=APP_ENV=production --from-literal=LOG_LEVEL=info
kubectl create configmap app-files --from-file=config.json
kubectl get configmap app-config -o yaml
```

📄 [manifests/06-configmap.yaml](manifests/06-configmap.yaml)

---

## Secret

> Stocke des données **sensibles** : mots de passe, tokens, clés API, certificats.

```bash
kubectl create secret generic db-secret --from-literal=DB_PASSWORD='S3cret!'
kubectl get secret db-secret -o yaml
```

📄 [manifests/07-secret.yaml](manifests/07-secret.yaml)

> ⚠️ **Important :** par défaut, un Secret est seulement **encodé en base64**, **pas chiffré**. N'importe qui ayant accès en lecture peut le décoder (`echo ... | base64 -d`). En production :
> - limite l'accès avec le **RBAC** ;
> - active le **chiffrement au repos** d'etcd ;
> - ou utilise un coffre-fort externe (**HashiCorp Vault**, External Secrets, Sealed Secrets).
> - **Ne commite jamais** un Secret en clair dans Git.

---

## Utiliser une ConfigMap ou un Secret dans un Pod

Deux façons :

| Méthode | Quand |
|---|---|
| **Variables d'environnement** (`env`, `envFrom`) | Quelques valeurs simples |
| **Volume monté** (fichiers) | Fichiers de configuration, certificats ; mis à jour automatiquement si la ConfigMap change |

```yaml
containers:
  - name: app
    image: hello-node:1.0
    envFrom:
      - configMapRef:
          name: app-config          # toutes les clés deviennent des variables
    env:
      - name: DB_PASSWORD
        valueFrom:
          secretKeyRef:
            name: db-secret
            key: DB_PASSWORD
    volumeMounts:
      - name: config
        mountPath: /etc/app         # les clés deviennent des fichiers
volumes:
  - name: config
    configMap:
      name: app-files
```

---

## Liaison de service (Service Binding)

> La **liaison de service** connecte une application à un **service externe** (base de données managée, API cloud…) en **injectant automatiquement** ses identifiants dans les Pods, généralement via un Secret.

Exemple du cours : lier le service IBM Cloud **Tone Analyzer** à une application ; ses identifiants sont stockés dans un Secret et lus par le code. Avantage : pas d'identifiants en dur, et ils sont fournis de façon sécurisée à chaque redéploiement.

---

## ✅ À retenir

- **ConfigMap** = configuration non sensible · **Secret** = données sensibles.
- Injection par **variables d'environnement** ou par **volume**.
- Un Secret n'est **pas chiffré** par défaut : protège-le.

➡️ Suivant : [Stockage persistant](07-stockage-persistant.md)
