# 4. Services et Ingress

## Le problème

Les Pods naissent et meurent, et leur **IP change** à chaque fois. Comment les autres applications (ou les utilisateurs) peuvent-elles les joindre ?

---

## Service

> Un **Service** fournit une **adresse IP stable** et un **nom DNS** devant un ensemble de Pods (choisis par **label**), et **répartit le trafic** entre eux.

```
                    Service "hello" (10.96.0.15, DNS: hello)
                               │  selector: app=hello
            ┌──────────────────┼──────────────────┐
         Pod app=hello     Pod app=hello     Pod app=hello
```

Depuis un autre Pod du même namespace : `curl http://hello:80`.

### Les types de Service

| Type | Accessible depuis | Usage |
|---|---|---|
| **ClusterIP** *(défaut)* | **L'intérieur** du cluster uniquement | Communication entre microservices |
| **NodePort** | L'extérieur via `<IP-d'un-nœud>:<port 30000-32767>` | Tests, environnements simples |
| **LoadBalancer** | L'extérieur via un load balancer du **fournisseur cloud** | Exposer un service en production sur le cloud |
| **ExternalName** | — | Donne un nom interne à un service **externe** (alias DNS) |

📄 [manifests/04-service.yaml](manifests/04-service.yaml)

```bash
kubectl expose deployment hello --port=80 --target-port=3000 --type=NodePort
kubectl get services
```

---

## Ingress

> Un **Ingress** définit des **règles de routage HTTP/HTTPS** depuis l'extérieur vers plusieurs Services, avec **un seul point d'entrée**.

```
                        Internet
                           │
                    ┌──────▼──────┐
                    │   Ingress   │  boutique.fr
                    └──┬───────┬──┘
           /api        │       │       /
            ┌──────────▼┐     ┌▼──────────┐
            │ Service   │     │ Service   │
            │ api       │     │ frontend  │
            └───────────┘     └───────────┘
```

Il gère : URL par chemin ou par nom d'hôte, **terminaison TLS** (HTTPS), hébergement virtuel. Il ne gère **que HTTP/HTTPS** : pour d'autres protocoles, utilise un Service `NodePort` ou `LoadBalancer`.

📄 [manifests/05-ingress.yaml](manifests/05-ingress.yaml)

### Objet Ingress vs contrôleur Ingress

C'est une confusion fréquente :

| | **Objet Ingress** | **Contrôleur Ingress** |
|---|---|---|
| C'est quoi ? | Un **ensemble de règles** (YAML) | Le **programme** qui applique ces règles (ex. NGINX Ingress, Traefik, HAProxy) |
| Analogie | Le **code de la route** | Le **policier** qui fait respecter le code |
| Démarrage | Créé avec `kubectl apply` | ⚠️ **Doit être installé** dans le cluster : il ne vient pas par défaut |

> Sans contrôleur Ingress, un objet Ingress **ne fait rien**.

> 💡 Le successeur d'Ingress s'appelle **Gateway API** : plus riche, même principe. En OpenShift, l'équivalent historique est la **Route** ([voir OpenShift](../03-openshift/01-introduction-openshift.md)).

---

## ✅ À retenir

- **Service** = IP + DNS stables devant des Pods, choisis par **label**.
- **ClusterIP** (interne), **NodePort** (port sur les nœuds), **LoadBalancer** (cloud), **ExternalName** (alias).
- **Ingress** = routage HTTP(S) ; nécessite un **contrôleur Ingress** installé.

➡️ Suivant : [StatefulSet, DaemonSet, Job](05-statefulset-daemonset-job.md)
