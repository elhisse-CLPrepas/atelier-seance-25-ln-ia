# Atelier S25 · Sélectionner les preuves de sa progression

Challenge 100 Jours · Relance Automne 2026  
Module 07 · Synthèse, portfolio professionnel et présentation finale  
Formateur · Prof. Abderrahman El Hisse · LAB-NUMÉRIQUE-IA

L’atelier du vendredi 18 décembre 2026 aide chaque participant à sélectionner six à dix preuves issues des Modules 01 à 06. Il repart avec une sélection référencée, une matrice compétences–preuves et une fiche Preuve 25 documentant trois preuves représentatives. Une correction avant/après et son test montrent la progression.

## Calendrier de travail

| Séance | Date | Action | Livrable principal |
| --- | --- | --- | --- |
| S25 | Vendredi 18 décembre 2026 | Sélectionner et relier les preuves | Sélection, matrice et fiche Preuve 25 |
| S26 | Lundi 21 décembre 2026 | Assembler le portfolio | Portfolio professionnel V1 |
| S27 | Vendredi 25 décembre 2026 | Répéter et préparer la présélection | Pitch et démonstration de secours |
| S28 | Lundi 28 décembre 2026 | Présenter, évaluer et faire le bilan | Portfolio final et fiche d’évaluation |

Consultez les [dossiers des quatre séances](public/module-07/README.md) pour les supports et les modalités à confirmer.

## Les 11 rubriques du mini-site

1. Accueil
2. Livrables
3. Prérequis
4. Méthode
5. Démonstration
6. Atelier pratique
7. Prompt maître
8. Contrôle qualité
9. Exemple
10. Préparation de S26
11. Ressources

Le mini-site intègre une démonstration fictive, des fiches illustrées, les modèles de travail et une checklist personnelle enregistrée dans votre navigateur.

## Ouvrir dans VS Code

Ouvrez ce dossier et utilisez Node.js 24 LTS, indiqué dans `.nvmrc`.

```bash
npm ci
npm run dev
```

Ouvrez l’URL affichée dans le terminal. Pour reconstruire et contrôler le site avant de le transférer puis visualiser le résultat compilé, lancez ces commandes.

```bash
npm run check
npm run preview
```

Après compilation, la version générée figure dans `dist/`. Pour la consulter avec Python 3 sans installer les dépendances Node, lancez `python -m http.server 4173 --directory dist` dans ce dossier et ouvrez `http://localhost:4173`.

## Déployer sur GitHub Pages

1. Placez les sources de ce dossier à la racine du dépôt destiné à l’atelier.
2. Dans `Settings → Pages → Build and deployment`, sélectionnez `GitHub Actions` comme source.
3. Dans l’onglet `Actions`, lancez le workflow `Publier l’atelier S25 sur GitHub Pages`.
4. Ouvrez l’URL affichée dans le résultat du déploiement.

Le workflow installe les dépendances verrouillées, vérifie TypeScript, construit le site et publie `dist/`. Le chemin relatif des ressources convient à une racine de domaine et à un sous-dossier. La documentation Vite décrit la configuration de Pages. [Guide Vite sur le déploiement statique](https://vite.dev/guide/static-deploy.html#github-pages)

## Déployer sur cPanel

Dans le gestionnaire de fichiers, ouvrez le dossier Web de votre choix, par exemple `public_html/atelier-seance-25-ln-ia/`. Transférez le contenu de `dist/` à cet emplacement, avec ses sous-dossiers. Ouvrez l’URL de ce dossier et vérifiez un téléchargement, la démonstration et la navigation.

## Modifier le pack

| Emplacement | Contenu |
| --- | --- |
| `src/content.ts` | Calendrier et contenu pédagogique du mini-site |
| `src/` | Interface, styles et interactions en TypeScript |
| `public/module-07/` | Supports actualisés des quatre séances, modèles et dossier d’évaluation |
| `public/demo/` | Cas d’école avant/après avec le mini-site corrigé |
| `public/images/` | Logo LN-IA, affiches pédagogiques de référence et visuel de présentation |
| `dist/` | Version prête à héberger |
| `../suite-module-07/` | Sources autonomes des mini-sites de référence S26 et S27, actualisées pour décembre |
| `../suite-module-07/guide-source/` | Guide source du Module 07 actualisé en Word et en PDF |

La séance S28 s’appuie sur le dossier documentaire de la finale. Pour les dates, les supports de décembre font foi. Les mesures et les travaux reproduits dans les exemples historiques de S26 ou S27 illustrent la méthode.

Le logo, les affiches pédagogiques et la démonstration proviennent de l’archive Module 07 fournie par le formateur. Le visuel d’ouverture de S25 a été créé pour ce support. Les licences des polices sont fournies avec le code source.

## Lanceur Windows et VS Code

Double-cliquez sur `Lancer-S25.cmd` pour servir la version `dist/` avec Node.js, sans installation npm. Ouvrez http://127.0.0.1:4173 ? la demande. Arr?tez avec Ctrl+C. Le serveur ?coute uniquement sur cet ordinateur et ne sert que `dist/`.

Dans VS Code : **Terminal ? Ex?cuter la t?che ? S25 : ouvrir localhost** d?marre le serveur puis ouvre le navigateur. Pour afficher le site dans un onglet de l??diteur : d?marrez la t?che **S25 : serveur local**, puis **Simple Browser: Show** dans la palette et saisissez cette URL. F5 avec **S25 : localhost dans VS Code** ouvre Edge en mode d?bogage. Aucun d?marrage automatique ? l?ouverture du dossier. Arr?tez le serveur avec **T?ches : Terminer la t?che**.

Le lanceur affiche le dernier build pr?sent dans `dist/`. Apr?s modification des sources, ex?cutez `npm ci` puis `npm run check`. Pour le d?veloppement avec actualisation automatique : `npm run dev` (URL affich?e par Vite).

Les projets S26 et S27 ainsi que le guide commun sont regroup?s dans `../suite-module-07/`, ? c?t? de cet atelier. `../suite-module-07/seance-28/` est r?serv? ? la suite S28. Les supports des quatre s?ances dans `public/module-07/` restent n?cessaires aux liens et t?l?chargements de S25.

## Publication et suivi Git

Site : https://elhisse-clprepas.github.io/atelier-seance-25-ln-ia/

Dépôt : https://github.com/elhisse-CLPrepas/atelier-seance-25-ln-ia

Le remote `origin` pointe vers ce dépôt. Chaque push sur `main` lance automatiquement le workflow Pages : installation verrouillée, compilation, vérification et déploiement. Le lancement manuel reste disponible dans Actions.

```bash
npm ci
npm run check
git status
git add .
git diff --cached --stat
git commit -m "Actualiser l’atelier S25"
git push origin main
```

`dist/` et `node_modules/` sont générés et exclus de Git. Après un clonage, lancez `npm ci` puis `npm run check` avant le lanceur Windows.


## Harmonisation LN-IA du parcours S25

Le site conserve exactement onze rubriques : Accueil, Livrables, Prérequis, Méthode, Démonstration, Atelier pratique, Prompt maître, Contrôle qualité, Exemple, Préparation de S26 et Ressources. La numérotation, les actions, les résultats attendus et les liens précédent/suivant suivent ce même ordre.

La palette reprend S24 et les ateliers précédents : fond papier ivoire, cartes blanches, texte bleu nuit et accents or. L’accueil et les bandeaux conservent le bleu nuit. Le logo accompagne l’en-tête et le pied de page. L’affiche S25 figure à l’accueil ; les sept affiches distinctes du module sont consultables dans Ressources, agrandissables au clavier et téléchargeables en PNG original. Les huit fichiers fournis comprennent deux exemplaires identiques de l’affiche S26 : un seul est publié. Les noms sources et empreintes SHA-256 figurent dans `public/images/module-07/sources.json`.

Certaines affiches portent les dates d’une édition antérieure. Elles sont conservées comme références graphiques et signalées dans la galerie et dans la fenêtre d’agrandissement. Le calendrier du 18 au 28 décembre 2026 du site fait foi.

`npm run check` vérifie aussi la présence des aperçus et l’intégrité des originaux. Le contrôle navigateur local est consigné dans `rapports/verification-harmonisation.json`.

## Démonstration réelle intégrée

La rubrique [Démonstration](https://elhisse-clprepas.github.io/atelier-seance-25-ln-ia/#demonstration) présente le cas réel du Challenge Automne M01–M07 : dix preuves, dont PWA, correction avant/après et productions Git/GitHub S23.

- Copie complète et autonome dans `public/demonstration-reelle/`, visible dans le cadre intégré et ouvrable dans un onglet.
- [GitHub Pages de la démonstration](https://elhisse-clprepas.github.io/demonstration-challenge-automne-s25/) et [dépôt source](https://github.com/elhisse-CLPrepas/demonstration-challenge-automne-s25).
- Instructions, prompt maître et AGENTS dans `public/pilotage-demonstration/` : lecture, copie et téléchargement dans le support.
- Actualisation explicite : `node scripts/sync-demonstration.mjs [chemin-du-depot-autonome]`, puis `npm run check`. Le dépôt source doit être propre et ses dépendances installées. Le build ordinaire utilise la copie déjà versionnée.
- Provenance : `public/demonstration-reelle/synchronisation.json`. Compte rendu : `rapports/INTEGRATION-DEMONSTRATION-S25.md`.
