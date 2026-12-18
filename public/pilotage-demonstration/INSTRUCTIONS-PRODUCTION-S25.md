# Instructions de production — Démonstration réelle S25

Version intégrée 1.1 · 18 décembre 2026 · Challenge 100 Jours LN-IA, Relance Automne.

## Mandat et sujet

Le pilote a validé la démonstration du cas réel du Challenge Automne, son dépôt dédié, sa publication GitHub Pages et son intégration dans la présentation complète S25. Le sujet est la progression des réalisations du dispositif, Modules 01 à 07 ; aucune réussite individuelle ni entreprise fictive n’est attribuée à un participant.

Sources locales : `D:\ATELIERS-Challenge-100-AUTOMNE`. Les ateliers sources sont consultés en lecture. Présentation autonome : dépôt `elhisse-CLPrepas/demonstration-challenge-automne-s25`. Présentation complète : dépôt `elhisse-CLPrepas/atelier-seance-25-ln-ia`.

## Les trois fichiers de pilotage

Lire les présentes instructions, [le prompt maître](PROMPT-MAITRE-PRODUCTION-S25.md) et [AGENTS.md](AGENTS.md). Cette édition intégrée réunit le mandat validé et remplace les anciennes consignes de démonstration fictive et d’absence de publication pour ce travail autorisé.

## Production et preuves

1. Reprendre le diagnostic et l’inventaire, couvrir M01 à M07 et consigner les exclusions.
2. Ouvrir les sources avant sélection ; conserver provenance, version Git, localisateur, extrait, empreinte et limites.
3. Maintenir dix preuves P01–P10 cohérentes avec la sélection et la matrice, dont M05 et M06.
4. Montrer les preuves réelles P08 (PWA), P09 (correction avant/après du bouton de mise à jour) et P10 (productions et synchronisation Git/GitHub S23).
5. Pour chaque avant/après, citer les deux commits et le fichier corrigé. Distinguer test actuel et recette historique. Une installation PWA sur un appareil ne se déduit pas du seul manifeste.
6. Assembler Preuve 25 et portfolio V1 pour S26 ; la validation pédagogique relève du formateur.
7. Tenir le rapport qualité et le journal ; corriger les écarts puis vérifier à nouveau les points concernés.

## Livrables consultables dans la démonstration

Dix documents : diagnostic, inventaire, sélection, matrice, progression avant/après, Preuve 25, portfolio V1, rapport qualité, journal de suivi, conducteur de séance et réponses. Les copies des preuves et leur manifeste accompagnent ces documents. Préserver les archives historiques et les contributions humaines.

## Intégration et publication

La démonstration autonome conserve sa propre Pages. L’atelier S25 contient également une copie compilée à chemins relatifs : elle fonctionne sans charger la Pages distante dans le cadre intégré.

Depuis la racine de l’atelier, avec le dépôt autonome propre et ses dépendances installées :

```text
node scripts/sync-demonstration.mjs
npm run check
```

Le script synchronise le build public et écrit `demonstration-reelle/synchronisation.json` avec dépôt, version, commit et empreintes. Le build ordinaire de S25 utilise la copie versionnée ; il ne requiert pas de cloner le dépôt autonome.

Contrôler navigation, cadre intégré, liens externes, documents lisibles et téléchargeables, mobile et projection. Versionner uniquement les fichiers du travail demandé, préserver les modifications préexistantes, publier par le workflow GitHub Pages puis vérifier l’URL publique.

Calendrier : S25 le 18, S26 le 21, S27 le 25, S28 le 28 décembre 2026.
