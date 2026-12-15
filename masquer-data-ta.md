# Masquer les attributs `data-ta` en production

## La demande

Des attributs `data-TA` sont présents dans le build d'une application, sur tous les environnements. On souhaite qu'ils n'apparaissent pas en production.

Contraintes :

- Le build est **le même** hors prod et en prod : pas de solution via la configuration Vite ou Rollup.
- Les URL hors prod contiennent toutes `-rec`, `-nreg` ou `-hml` selon l'environnement.
- La solution doit rester légère (par exemple un script au démarrage de l'application).

> Hypothèse : les « data-TA » sont des attributs HTML `data-ta="..."` utilisés par les tests automatisés.

## Détecter l'environnement

La détection se fait à l'exécution, à partir du `hostname` :

```ts
// env.ts
const { hostname } = window.location;

export const isHorsProd =
  /-(rec|nreg|hml)(\.|$)/.test(hostname) || hostname === 'localhost';
```

Tout ce qui n'est pas reconnu est traité comme de la prod : en cas d'URL imprévue, les attributs sont masqués plutôt qu'exposés.

## Solution 1 : ne pas générer les attributs (recommandée)

Si les attributs sont posés dans le code React de l'application, mieux vaut ne jamais les créer en prod :

```tsx
import { isHorsProd } from './env';

export const ta = (id: string) => (isHorsProd ? { 'data-ta': id } : {});

// Utilisation
<button {...ta('valider')}>Valider</button>
```

| Avantages | Inconvénients |
|---|---|
| Coût à l'exécution quasi nul | Il faut remplacer les `data-ta="..."` existants |
| Rien à surveiller dans le DOM | Ne couvre pas les attributs posés par une librairie tierce |

## Solution 2 : nettoyer le DOM avec un script

Utile si l'on ne veut pas modifier les composants, ou si les attributs viennent d'une librairie. Une seule passe au démarrage ne suffit pas avec une SPA, car React ajoute des éléments en continu : il faut un `MutationObserver`.

```ts
// strip-ta.ts, à importer en premier dans main.tsx
import { isHorsProd } from './env';

const ATTR = 'data-ta';

const strip = (root: Element) => {
  root.removeAttribute(ATTR);
  root.querySelectorAll(`[${ATTR}]`).forEach((el) => el.removeAttribute(ATTR));
};

if (!isHorsProd) {
  strip(document.documentElement);

  new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'attributes') {
        (m.target as Element).removeAttribute(ATTR);
      } else {
        m.addedNodes.forEach((node) => node instanceof Element && strip(node));
      }
    }
  }).observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: [ATTR],
  });
}
```

| Avantages | Inconvénients |
|---|---|
| Aucun composant à modifier | Traitement permanent en prod (léger, à mesurer sur de très grosses listes rafraîchies sans arrêt) |
| Couvre aussi les librairies tierces | Ne voit ni le Shadow DOM ni les iframes |

## Points à vérifier avant de choisir

- **Ce n'est pas une protection.** Les valeurs restent lisibles dans le bundle JS. Si les `data-ta` révèlent quelque chose de sensible, aucune des deux solutions ne règle le problème.
- **Quel est le besoin réel ?** Ces attributs sont généralement inoffensifs. En dehors d'une exigence d'audit ou de propreté du DOM, le gain est faible.
- **Tests en prod :** des smoke tests qui s'appuient sur ces attributs casseraient.
- **Forme des URL :** la regex attend le suffixe dans le nom de domaine (`monapp-rec.domaine.fr`). S'il est dans le chemin, il faut l'adapter.
