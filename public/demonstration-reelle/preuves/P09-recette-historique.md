# P09 — Extrait de recette historique du 2 décembre 2026

Source GitHub : https://github.com/elhisse-CLPrepas/atelier-entrepreneur-ln-ia-v2/blob/fbc002d3d1a13c8b2b601b180d398d0ca9a5c468/PREUVE-PAGES-PWA.md

## Recette

| Contexte / contrôle | Attendu | Observé | Statut |
| --- | --- | --- | --- |
| Build local puis Actions | Distribution et tests valides | Build et quatre tests Node réussis | RÉUSSI |
| Tests isolés du worker | Téléchargement complet, activation explicite, échec sans perdre l’ancienne version, ressources hors connexion, nettoyage limité à la portée | Quatre tests de comportement réussis, dont une erreur réseau simulée | RÉUSSI |
| URL publique finale | Fichiers identiques au build | 16 fichiers HTTP 200, SHA-256 conformes | RÉUSSI |
| Archive source | Non publiée | `00-SOURCE-ORIGINALE/LISEZ-MOI.md` : HTTP 404 | RÉUSSI |
| Edge Windows, affichage | Nom et identité LN-IA | Logo, bandeau, titre APP-S2O-LN, bleu marine et or visibles | RÉUSSI |
| Edge Windows, langues | Changement de langue | Accueil FR, EN et AR affiché ; disposition arabe visible | RÉUSSI |
| Edge Windows, préparation du cache | Version et préparation terminée | Version active et message de disponibilité hors connexion affichés | RÉUSSI |
| Edge Windows, mise à jour réelle | Ancienne version jusqu’à action explicite | Recherche depuis `f274379b1011675f`, notification « Nouvelle version téléchargée », action Appliquer, rechargement vers `23f17d5e1fc8cdde` | RÉUSSI |
| Correctif observé | Bouton Appliquer uniquement si une version attend | Bouton initialement trop tôt ; correctif publié, bouton absent après activation finale | RÉUSSI |
| Edge Windows, installation proposée | Détection par le navigateur | Bouton Installer et proposition « Installer APP-S2O-LN » visibles | RÉUSSI |
| Installation réelle sur appareil | Application lancée en fenêtre autonome | Aucune installation système effectuée pendant la recette | NON TESTÉ |
| Hors connexion réel dans le navigateur | Rechargement et navigation sans réseau | Simulation Node réussie ; réseau du poste non coupé | NON TESTÉ |
| Téléphone, petite largeur, clavier et toutes les journées | Parcours complets | Non parcourus pendant cette recette | NON TESTÉ |


Les essais rapportés ci-dessus ne sont pas réexécutés dans la présentation S25.
