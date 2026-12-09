# 2. Conteneurs vs machines virtuelles

## Le schéma à connaître

```
      Machines virtuelles                     Conteneurs
┌────────┬────────┬────────┐       ┌────────┬────────┬────────┐
│ App A  │ App B  │ App C  │       │ App A  │ App B  │ App C  │
│ Libs   │ Libs   │ Libs   │       │ Libs   │ Libs   │ Libs   │
│ OS     │ OS     │ OS     │       ├────────┴────────┴────────┤
│ invité │ invité │ invité │       │   Moteur de conteneurs    │
├────────┴────────┴────────┤       │   (Docker, Podman…)       │
│       Hyperviseur         │       ├──────────────────────────┤
├──────────────────────────┤       │   OS hôte (noyau partagé) │
│   Matériel / OS hôte      │       ├──────────────────────────┤
└──────────────────────────┘       │        Matériel           │
                                   └──────────────────────────┘
```

- Une **VM** embarque **un système d'exploitation complet** → lourde (Go), lente à démarrer (minutes).
- Un **conteneur** **partage le noyau** de l'hôte → légère (Mo), démarre en secondes.

---

## Comparaison

| Critère | Machine virtuelle | Conteneur |
|---|---|---|
| Isolation | Forte (OS séparé) | Bonne (processus isolés) |
| Taille | Plusieurs Go | Quelques Mo à quelques centaines de Mo |
| Démarrage | Minutes | Secondes |
| Densité | Quelques VM par serveur | Des dizaines/centaines de conteneurs |
| OS | N'importe lequel | Même famille de noyau que l'hôte |

---

## Comment Linux isole un conteneur ?

Un conteneur n'est **pas** une mini-machine : c'est un **processus Linux normal**, isolé grâce à deux fonctionnalités du noyau :

| Mécanisme | Rôle | Exemple |
|---|---|---|
| **Namespaces** (espaces de noms) | Ce que le processus **voit** | Il voit ses propres processus (PID), son propre réseau, son propre système de fichiers, son propre nom d'hôte. |
| **cgroups** (groupes de contrôle) | Ce que le processus **peut consommer** | Limiter un conteneur à 512 Mo de RAM et 0,5 CPU. |

> 💡 C'est pour ça que sur Windows et macOS, Docker Desktop fait tourner une petite VM Linux en arrière-plan.

---

## ✅ À retenir

- VM = virtualisation **du matériel** ; conteneur = virtualisation **du système d'exploitation**.
- Un conteneur est un **processus isolé** par les **namespaces** et limité par les **cgroups**.
- Les deux peuvent coexister : en pratique, on fait souvent tourner des conteneurs **dans** des VM cloud.

➡️ Suivant : [Cas pratique : le commerce de détail](03-cas-pratique-commerce-de-detail.md)
