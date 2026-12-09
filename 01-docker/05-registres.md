# 5. Les registres d'images

## Définitions

| Terme | Définition |
|---|---|
| **Registre** | Service qui **stocke et distribue** des images (ex. Docker Hub). |
| **Dépôt** (repository) | Ensemble des versions d'une même image dans un registre (ex. `nginx`). |
| **Tag** | Étiquette qui distingue les versions dans un dépôt (ex. `1.27`, `alpine`). |

```
Registre (docker.io)
└── Dépôt : nginx
    ├── tag 1.27
    ├── tag 1.27-alpine
    └── tag latest
```

---

## Où sont les images ?

1. **Sur ta machine** : après `docker build` ou `docker pull` → visibles avec `docker images`.
2. **Dans un registre** : après `docker push` → accessibles depuis n'importe quelle machine autorisée.

---

## Registres publics et privés

| Type | Exemples | Pourquoi |
|---|---|---|
| **Public** | Docker Hub, Quay.io, GitHub Container Registry (ghcr.io) | Images officielles et open source |
| **Privé** | IBM Cloud Container Registry, Amazon ECR, Azure ACR, Google Artifact Registry, Harbor | **Sécurité et contrôle** : seuls les utilisateurs autorisés y accèdent |

---

## Pousser une image : étape par étape

```bash
# 1. Se connecter au registre
docker login                              # Docker Hub
# docker login quay.io                    # autre registre

# 2. Donner à l'image un nom qui contient le registre et ton namespace
docker tag hello-node:1.0 monpseudo/hello-node:1.0

# 3. Pousser
docker push monpseudo/hello-node:1.0

# 4. Sur une autre machine
docker pull monpseudo/hello-node:1.0
```

> 💡 `docker tag` ne copie rien : il crée juste un **nouveau nom** qui pointe vers la même image.

---

## Exemple : IBM Cloud Container Registry (utilisé dans les labs du cours)

```bash
ibmcloud cr login                      # connecte Docker au registre IBM
ibmcloud cr namespaces                 # liste tes namespaces
export MY_NAMESPACE=sn-labs-$USERNAME
docker build -t us.icr.io/$MY_NAMESPACE/hello-world:1 .
docker push us.icr.io/$MY_NAMESPACE/hello-world:1
ibmcloud cr images                     # vérifie que l'image est bien là
```

---

## ✅ À retenir

- Registre → dépôts → tags.
- `tag` pour nommer, `push` pour envoyer, `pull` pour récupérer.
- Registre **privé** pour les images d'entreprise.

➡️ Pratique : [Lab 1 — Construire et exécuter](labs/lab-01-construire-et-executer.md) · Section suivante : [02 — Kubernetes](../02-kubernetes/README.md)
