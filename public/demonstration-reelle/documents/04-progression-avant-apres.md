# Avant/après réel — Correction de la palette S25

## Deux états issus du même dépôt

Dépôt : atelier-seance-25-ln-ia. Fichier : src/styles.css.

- Avant : commit `0bf2b15`, palette sombre, color-scheme dark et fond #06111f.
- Après : commit `04fe206`, palette claire, color-scheme light et fond #f7f5ef.
- Motif documenté dans le commit : retrouver la palette claire bleu nuit et or des ateliers LN-IA.

Les deux versions ont été lues avec git show, puis leur diff calculé avec git diff. Aucune version n’a été reconstruite. La présentation conserve les deux blocs de variables CSS et le diff.

[Avant](../preuves/palette-avant.css) · [Après](../preuves/palette-apres.css) · [Diff exact](../preuves/correction-palette.diff) · [Contrôle de lecture](../preuves/avant-apres.json).

## Portée

Le test documentaire vérifie l’existence des deux versions et la différence des variables. Le test actuel de la nouvelle présentation concerne son propre build et ses interactions. Les anciens ateliers ne sont pas recompilés dans cette tâche. Le diff établit le changement du code, sans mesurer un effet sur les apprentissages.

## Démonstration en séance

Ouvrir le diff, retrouver une ligne supprimée et sa nouvelle valeur, expliquer le motif, puis distinguer ce constat de la vérification visuelle de l’application. Faire montrer aux participants une correction réelle de leur propre projet.

## P09 — Un second avant/après, centré sur un comportement PWA

Dépôt : atelier-entrepreneur-ln-ia-v2. Fichier assets/pwa-manager.js. Avant : `2c49fd3204d0f8e0755b8279dd9fa4a57ebb7357`. Après : `12bd928f4920e955ac42a25525da4d683d79e49c`.

Avant, waiting() affichait Appliquer dès qu’un worker attendait. Après, la condition exige aussi un contrôleur actif ; le bouton est explicitement masqué dans le cas contraire. Le changement est retrouvé dans le diff GitHub.

[Diff inclus](../preuves/P09-correctif.diff) · [Recette historique](../preuves/P09-recette-historique.md) · [Comparaison GitHub](https://github.com/elhisse-CLPrepas/atelier-entrepreneur-ln-ia-v2/compare/2c49fd3204d0f8e0755b8279dd9fa4a57ebb7357...12bd928f4920e955ac42a25525da4d683d79e49c).

Le rapport du 2 décembre décrit le correctif et une mise à jour publique dans Edge. Il n’est pas présenté comme rejoué aujourd’hui. Le chargement PWA actuel P08 concerne une autre application et ne remplace pas un rejeu des deux versions de P09.
