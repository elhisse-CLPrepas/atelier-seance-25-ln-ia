# Intégration de la démonstration réelle dans S25

18 décembre 2026 · Demande du pilote : présence effective, lien GitHub Pages et trois fichiers de pilotage.

La rubrique Démonstration du support complet remplace le cas fictif par le cas réel M01–M07. Le build autonome 1.1.0 est copié dans `public/demonstration-reelle/` avec base relative. Un cadre intégré permet de l’explorer dans le support ; un lien ouvre cette même copie en grand et un autre ouvre la Pages autonome.

Les trois fichiers de `public/pilotage-demonstration/` sont lisibles intégralement, copiables et téléchargeables. Cette édition consolidée reprend le mandat validé et élimine les anciennes restrictions devenues contradictoires. Les fichiers historiques du pack initial restent conservés.

La copie est versionnée ; le build S25 ne dépend pas du dépôt imbriqué. Pour une actualisation volontaire : `node scripts/sync-demonstration.mjs [chemin-du-depot-autonome]`, puis `npm run check`. Le manifeste de synchronisation identifie le commit exact et les empreintes. La recette de contrôle est consignée après exécution.

## Contrôles exécutés avant publication

- `npm run check` : TypeScript, build Vite, ressources, calendrier et sept affiches conformes ; trente-cinq fichiers de démonstration vérifiés par SHA-256, dix preuves et trois documents présents.
- `node scripts/recette-integration.mjs` : 29 contrôles réussis dans Chromium isolé. Onze rubriques, quatorze vues intégrées, dix preuves, ouverture de P08/P09/P10, avant/après, algorithme, trois documents lisibles/copieurs/téléchargés, projection, bureau et mobile sans débordement. Aucune exception JavaScript ni ressource en erreur.
- Inspection de la capture bureau effectuée. Résultats structurés : `recette-integration-local.json`. Limite : mobile simulé, aucun appareil physique ni lecteur écran testé.
- Les modifications préexistantes des affiches S28, de leur manifeste et de `src/posters.ts` sont conservées et exclues du commit d’intégration.

La vérification publique est exécutée après le déploiement et enregistrée séparément.

## Publication vérifiée

- Commit de déploiement : `11a3017a079c337a7437f9bbccdcbb4b287c087dbaaedd585bf0956b12e15ebd`.
- [Workflow GitHub Pages réussi](https://github.com/elhisse-CLPrepas/atelier-seance-25-ln-ia/actions/runs/50363440338).
- [Support S25, rubrique Démonstration](https://elhisse-clprepas.github.io/atelier-seance-25-ln-ia/#demonstration).
- [Copie intégrée en grand](https://elhisse-clprepas.github.io/atelier-seance-25-ln-ia/demonstration-reelle/).
- Recette publique : **29/29 contrôles réussis**, même périmètre que la recette locale ; aucune exception JavaScript ni ressource en erreur. Résultats : `recette-integration-public.json`.
- La validation pédagogique et l’assemblage du portfolio individuel restent les prochaines actions en S26.
