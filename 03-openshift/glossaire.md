# Glossaire — OpenShift et Istio

## OpenShift

| Terme | Définition |
|---|---|
| **OpenShift** | Plateforme Kubernetes d'entreprise de Red Hat, pour le cloud hybride. Version communautaire : OKD. |
| **`oc`** | CLI d'OpenShift ; inclut toutes les commandes `kubectl` et en ajoute. |
| **Project** | Namespace Kubernetes enrichi (annotations, droits). |
| **Route** | Objet OpenShift qui expose un Service à l'extérieur via un nom d'hôte. |
| **Processus CI/CD d'OpenShift** | Intègre, teste, approuve et déploie automatiquement le code vers différents environnements. |
| **SCC** (Security Context Constraints) | Règles qui contrôlent ce que les Pods ont le droit de faire (par défaut : pas de root). |

## Builds

| Terme | Définition |
|---|---|
| **Build** | Processus qui transforme des entrées en un objet résultant (en général une image). |
| **BuildConfig** | Plan d'un build : source, stratégie, sortie et déclencheurs. Le build en est l'instance. |
| **Changement de configuration** (ConfigChange) | Déclencheur qui lance un build à la création d'un BuildConfig. |
| **Changement d'image** (ImageChange) | Déclencheur qui relance un build quand une nouvelle image (souvent l'image de base) est disponible. |
| **Image builder personnalisée** | Image qui contient la logique pour transformer des entrées en résultat (stratégie Custom). |
| **ImageStream** | Abstraction qui référence des images de conteneurs dans OpenShift. |
| **Tag d'ImageStream** | Pointe vers une image précise dans un ImageStream. |
| **postCommit** | Hook optionnel exécuté après la construction de l'image (ex. tests). |
| **runPolicy** | Mode d'exécution des builds : `Serial`, `Parallel` ou `SerialLatestOnly`. |
| **Source-to-Image (S2I)** | Construit une image en injectant le code source dans une image builder, sans Dockerfile. |
| **Stratégie de build** | Méthode de construction : Source (S2I), Docker ou Custom. |
| **Stratégie Custom** | Build avec une image builder sur mesure ; réservée aux administrateurs. |
| **Type de source** | Origine des entrées : Git, Dockerfile, binaire, image. |
| **Webhook** | Déclencheur activé par une requête HTTP d'un système externe (ex. push GitHub). |

## Opérateurs

| Terme | Définition |
|---|---|
| **CRD** (Custom Resource Definition) | Ajoute un nouveau type de ressource à l'API Kubernetes. |
| **Contrôleur personnalisé** | Réconcilie l'état réel des ressources personnalisées avec leur état désiré. |
| **Modèle opérateur** | Association d'un contrôleur et de ressources personnalisées. |
| **Opérateur** | Programme qui automatise les tâches d'exploitation d'une application en étendant l'API Kubernetes. |
| **Opérateur humain** | Personne qui comprend le système, déploie, détecte et corrige les problèmes. |
| **Opérateur logiciel** | Code qui automatise les tâches d'un opérateur humain. |
| **Operator Framework** | Ensemble d'outils pour créer, tester et maintenir des opérateurs. |
| **Operator SDK** | Outils pour créer des opérateurs avec Go, Ansible ou Helm. |
| **OLM** (Operator Lifecycle Manager) | Gère l'installation, les mises à jour et les droits des opérateurs. |
| **OperatorHub** | Catalogue pour trouver et installer des opérateurs. |
| **Operator Registry** | Stocke les métadonnées des opérateurs (paquets, canaux). |
| **Modèle de maturité des opérateurs** | 5 niveaux : Basic Install → Seamless Upgrades → Full Lifecycle → Deep Insights → Auto Pilot. |
| **Service Broker** | Provisionne un service de façon ponctuelle, sans gérer son cycle de vie. |

## Istio et service mesh

| Terme | Définition |
|---|---|
| **Attaque de l'homme du milieu** (MitM) | Un attaquant intercepte les messages entre deux parties qui pensent communiquer directement. |
| **Canary** | Déploiement progressif d'une nouvelle version à une petite partie des utilisateurs. |
| **Disjoncteur** (circuit breaking) | Coupe les appels vers un service défaillant pour éviter la propagation des erreurs. |
| **Envoy** | Proxy réseau placé à côté de chaque service pour intercepter et gérer le trafic. |
| **istiod** | Plan de contrôle d'Istio. |
| **Istio** | Service mesh pour le routage, la sécurité, l'observabilité et les politiques entre services. |
| **mTLS** | TLS mutuel : chiffrement et authentification des deux côtés d'une connexion. |
| **Observabilité** | Capacité à voir les flux, tracer les appels et lire les métriques (latence, erreurs…). |
| **Application des politiques** (enforcement) | Istio applique des règles (accès, quotas, débits) à toute la flotte de services. |
| **Plan de contrôle** (Istio) | Programme et met à jour dynamiquement les proxys selon la configuration voulue. |
| **Plan de données** (Istio) | Les proxys qui gèrent réellement le trafic entre services. |
| **Réessais** (retries) | Rejouer automatiquement une requête échouée. |
| **Service mesh** | Couche qui gère la sécurité, le routage et l'observabilité de la communication entre services. |
| **Sidecar** | Conteneur auxiliaire placé dans le même Pod que l'application (ex. Envoy). |
| **Tests A/B** | Comparer deux versions sur des groupes d'utilisateurs pour savoir laquelle fonctionne le mieux. |
