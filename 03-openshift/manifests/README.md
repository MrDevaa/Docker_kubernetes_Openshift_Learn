# Manifests OpenShift

| Fichier | Objet | Leçon |
|---|---|---|
| [imagestream.yaml](imagestream.yaml) | ImageStream | [2](../02-builds-s2i-imagestreams.md) |
| [buildconfig.yaml](buildconfig.yaml) | BuildConfig (S2I) + Secret de webhook | [2](../02-builds-s2i-imagestreams.md), [3](../03-declencheurs-de-build.md) |
| [route.yaml](route.yaml) | Route | [1](../01-introduction-openshift.md) |

## Utilisation

```bash
oc new-project demo-build
oc apply -f imagestream.yaml -f buildconfig.yaml   # le ConfigChange lance le 1er build
oc logs -f bc/hello                                # suivre le build
oc get istag                                       # l'image hello:latest apparaît

oc create deployment hello --image=hello:latest --port=8080
oc expose deployment hello --port=8080
oc apply -f route.yaml
oc get route hello                                 # URL publique
```

> Ces objets (`BuildConfig`, `ImageStream`, `Route`) n'existent **que dans OpenShift** : `kubectl apply` sur un Kubernetes classique les refusera.
