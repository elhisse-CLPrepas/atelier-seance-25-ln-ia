# Audit du dossier S25

## R?sultat

Le dossier de travail est r?serv? au mini-site S25. Les 158 fichiers de la suite (18 019 290 octets avant d?placement) ont ?t? d?plac?s sans ?crasement dans `../suite-module-07/`. S26 et S27 restent des projets autonomes ; le guide commun les accompagne. Un dossier `seance-28/` a ?t? cr?? avec un README de r?servation.

## Constats

- Projet S25 : Vite, TypeScript, sources dans `src/`, ressources dans `public/`, build fourni dans `dist/`.
- Aucun d?p?t Git d?tect? dans ce dossier ou ses parents : pas de suivi des modifications ni de commit r?alis?.
- Aucun `node_modules` local pr?sent lors de l?audit. Node v24.12.0 et npm 11.6.2 disponibles.
- Les supports S26 ? S28 dans `public/module-07/` sont requis par le contr?le du build et les t?l?chargements S25. Ils sont conserv?s, ainsi que leur copie compil?e dans `dist/`.
- Le serveur Vite ?coutait sur `0.0.0.0` ; le script dev ?coute maintenant sur `127.0.0.1`.
- Les projets S26 et S27 ont leurs propres d?pendances : aucune installation ni modification interne effectu?e.

## Livrables

- `Lancer-S25.cmd` : lancement Windows depuis le dossier du script, contr?le de pr?sence de Node, erreurs visibles.
- `scripts/serve-local.mjs` : serveur sans d?pendance, port fixe 4173, acc?s limit? au build et ? la boucle locale, refus des travers?es de dossiers et des m?thodes autres que GET/HEAD.
- `.vscode/tasks.json` : d?marrage et ouverture ? la demande, aucune ex?cution automatique.
- `.vscode/launch.json` : d?bogage Edge via F5.
- `README.md` : utilisation et nouveaux emplacements.

## V?rifications observ?es

- Syntaxe JavaScript du serveur : valide.
- Configuration JSON : valide.
- `node scripts/verify-build.mjs` : r?ussi (ressources obligatoires, dates et chemins relatifs).
- HTTP : accueil et support Markdown 200 ; fichier source inaccessible 404 ; travers?e encod?e refus?e 403 ; URL mal form?e 400 ; POST refus? 405.

## Limites

La compilation compl?te et le contr?le TypeScript n?ont pas ?t? ex?cut?s : les d?pendances ne sont pas install?es. Le build existant a ?t? v?rifi? sans r?g?n?ration. Aucune revue visuelle, v?rification exhaustive des contenus p?dagogiques ou analyse de vuln?rabilit?s des d?pendances n?a ?t? r?alis?e. Les interactions graphiques de VS Code et le double-clic Windows restent ? essayer par l?utilisateur ; le serveur a ?t? test? directement avec Node, puis arr?t?. Apr?s modification des sources, lancer `npm ci` puis `npm run check` pour actualiser le build servi.
