# Glossaire — Fondamentaux

| Terme | Définition |
|---|---|
| **Agile** | Approche itérative du développement logiciel qui permet de livrer de la valeur plus vite, par petites étapes. |
| **Architecture client-serveur** | Organisation où les **clients** envoient des requêtes et les **serveurs** fournissent le service. Docker fonctionne ainsi (client CLI ↔ démon). |
| **CI/CD** | *Intégration continue / Livraison (ou déploiement) continue* : chaîne automatisée qui teste, construit et déploie chaque modification du code. |
| **cgroups** | Fonctionnalité du noyau Linux qui **limite** les ressources (CPU, mémoire…) d'un groupe de processus. |
| **Cloud native** | Application conçue pour tirer parti du cloud : conteneurs, microservices, scalabilité automatique. |
| **Conteneur** | Unité standard de logiciel qui regroupe code, runtime, bibliothèques et paramètres pour s'exécuter de façon identique partout. |
| **DevOps** | Pratiques, outils et culture qui rapprochent et automatisent le travail des équipes de développement et d'exploitation. |
| **Immuabilité** | Une image ne se modifie pas : tout changement produit une **nouvelle** image. |
| **LXC (LinuX Containers)** | Technologie de virtualisation au niveau OS qui crée plusieurs environnements Linux isolés sur un même hôte. |
| **Microservices** | Architecture où l'application est découpée en petits services indépendants, faiblement couplés, déployables séparément. |
| **Monolithe** | Application construite comme un seul bloc ; tout est déployé ensemble. |
| **Namespace (Linux)** | Fonctionnalité du noyau qui **isole** ce qu'un processus voit (processus, réseau, fichiers…). Base de l'isolation des conteneurs. |
| **Orchestration** | Automatisation du cycle de vie de nombreux conteneurs : déploiement, mise à l'échelle, réseau, redémarrage. |
| **Sans démon (daemonless)** | Moteur de conteneurs qui ne nécessite pas de processus de fond permanent (ex. Podman). |
| **Serverless (sans serveur)** | Modèle où l'on exécute du code sans gérer de serveurs ; le fournisseur cloud s'occupe de tout. |
| **Virtualisation de serveur** | Découpage d'un serveur physique en plusieurs **machines virtuelles** via un hyperviseur. |
| **Virtualisation du système d'exploitation** | Le noyau gère plusieurs espaces utilisateurs isolés (les conteneurs) sur un même OS. |
