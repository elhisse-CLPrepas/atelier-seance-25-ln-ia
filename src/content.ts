import type { CalendarEntry, Section } from './types';

export const calendar: CalendarEntry[] = [
  {
    code: 'S25',
    date: 'Vendredi 18 décembre 2026',
    title: 'Sélectionner les preuves',
    summary: 'Inventorier les productions et documenter une progression.',
    isCurrent: true,
  },
  {
    code: 'S26',
    date: 'Lundi 21 décembre 2026',
    title: 'Assembler le portfolio V1',
    summary: 'Relier les preuves à votre activité et vérifier leurs accès.',
  },
  {
    code: 'S27',
    date: 'Vendredi 25 décembre 2026',
    title: 'Préparer le pitch',
    summary: 'Répéter la démonstration et présélectionner jusqu’à quatre finalistes.',
  },
  {
    code: 'S28',
    date: 'Lundi 28 décembre 2026',
    title: 'Séance finale',
    summary: 'Présenter le portfolio, répondre au jury et recevoir un retour.',
  },
];

export const sections: Section[] = [
  {
    id: 'accueil',
    nav: 'Accueil',
    title: 'Sélectionner les preuves de votre progression',
    intro: 'Reprenez vos productions des Modules 01 à 06. Retenez celles qui démontrent vos compétences, vos corrections et l’utilité de votre travail pour un destinataire précis.',
    blocks: [
      {
        type: 'cards',
        items: [
          { title: 'Vérifiable', text: 'Vous ouvrez le fichier et montrez un résultat réellement observé.' },
          { title: 'Explicable', text: 'Vous décrivez votre contribution, l’aide de l’IA et votre contrôle.' },
          { title: 'Pertinente', text: 'La preuve démontre une compétence utile à votre activité et parle à votre destinataire.' },
        ],
      },
    ],
  },
  {
    id: 'livrables',
    nav: 'Livrables',
    title: 'Trois fichiers à remettre',
    intro: 'Retenez de six à dix preuves et documentez au moins un avant/après. Référencez les productions en place avec des chemins ou liens vérifiés.',
    blocks: [
      {
        type: 'cards',
        items: [
          {
            title: 'Sélection des preuves',
            tag: '07-portfolio/selection-preuves-portfolio-v1.md',
            text: 'Identifiez les éléments retenus, leur utilité et le résultat observé. Justifiez les retraits.',
            href: './module-07/03-MODELES/modele-selection-preuves-portfolio-v1-a-valider.md',
          },
          {
            title: 'Matrice compétences–preuves',
            tag: '07-portfolio/matrice-competences-preuves-v1.md',
            text: 'Reliez chaque compétence démontrée à sa preuve principale. Indiquez le niveau d’autonomie et le fait qui le justifie.',
            href: './module-07/03-MODELES/modele-matrice-competences-preuves-v1-a-valider.md',
          },
          {
            title: 'Preuve 25',
            tag: 'preuve-25-selection-preuves.md',
            text: 'Décrivez trois preuves représentatives, la correction avant/après, les contrôles et l’action prioritaire.',
            href: './module-07/01-SEANCES/S25/preuve-25.md',
          },
        ],
      },
      {
        type: 'note',
        title: 'Une correction observable',
        text: 'Dans votre sélection ou dans la Preuve 25, indiquez l’état initial, votre correction, le test réalisé, le résultat et la limite restante.',
      },
    ],
  },
  {
    id: 'prerequis',
    nav: 'Prérequis',
    title: 'Préparer votre dossier',
    intro: 'Utilisez votre dossier de travail et les productions que vous pouvez ouvrir et expliquer. Un dossier local suffit.',
    blocks: [
      {
        type: 'list',
        title: 'À réunir avant l’atelier',
        items: [
          'Un accès aux productions existantes des Modules 01 à 06.',
          'Une production du Module 05. Par exemple, un mini-site, une PWA, une démonstration ou un test documenté.',
          'Une trace du Module 06. Par exemple, un README, une arborescence, un workflow ou une trace Git locale.',
          'Deux états d’une production et le contrôle associé à la correction.',
          'La fiche candidat et les modèles de travail.',
        ],
      },
      {
        type: 'note',
        title: 'En cas de fichier manquant',
        text: 'Signalez le chemin à vérifier, classez l’élément « à renforcer » et choisissez une preuve accessible pour avancer.',
      },
    ],
  },
  {
    id: 'methode',
    nav: 'Méthode',
    title: 'De la production à la preuve',
    intro: 'Appliquez les sept étapes des fiches S25, du cadrage de votre activité à la décision humaine.',
    blocks: [
      {
        type: 'steps',
        items: [
          { title: 'Comprendre une preuve', text: 'Nommez la production, la compétence observable et le résultat que vous pouvez montrer.' },
          { title: 'Cadrer votre activité', text: 'Formulez votre activité, le besoin traité, le destinataire du portfolio et l’action attendue après lecture.' },
          { title: 'Inventorier les productions', text: 'Relevez par module le nom du fichier, son chemin, son état, son utilité et les risques de partage.' },
          { title: 'Sélectionner les preuves', text: 'Testez l’accès, la compréhension et la confidentialité. Retenez, renforcez ou écartez chaque élément en donnant une raison.' },
          { title: 'Construire la matrice', text: 'Associez une preuve principale à chaque compétence couverte. Justifiez le niveau assisté, guidé ou autonome par une action que vous pouvez montrer.' },
          { title: 'Montrer l’avant/après', text: 'Présentez l’état initial, votre correction, le test et le résultat. Indiquez la limite du contrôle.' },
          { title: 'Contrôler et renseigner la Preuve 25', text: 'Ouvrez les fichiers clés, expliquez trois preuves, vérifiez la sécurité et consignez la décision.' },
        ],
      },
      {
        type: 'note',
        title: 'Une question pour départager deux preuves',
        text: 'Laquelle pouvez-vous ouvrir devant votre destinataire et expliquer, fichier et résultat à l’appui, en trente secondes ?',
      },
    ],
  },
  {
    id: 'demonstration',
    nav: 'Démonstration',
    title: 'Du premier tri à la sélection finale',
    intro: 'En dix minutes, comparez dix éléments pour une petite structure locale qui a besoin de supports numériques clairs, testés et organisés. Le cas ci-dessous est fictif.',
    blocks: [
      {
        type: 'steps',
        items: [
          { tag: '0–3 min', title: 'Vérifier la recevabilité', text: 'Ouvrez les éléments, vérifiez que le candidat les comprend, retirez de la présentation les données sensibles et signalez tout résultat à confirmer.' },
          { tag: '3–7 min', title: 'Noter et comparer', text: 'Donnez de 0 à 2 points sur chacun des cinq critères. Comparez la capture finale au mini-site testable. Retenez le mini-site comme preuve principale.' },
          { tag: '7–10 min', title: 'Vérifier la couverture', text: 'Justifiez les six preuves retenues, la présence de M05 et M06 ainsi que les quatre éléments à écarter ou à renforcer.' },
        ],
      },
      {
        type: 'table',
        title: 'Grille appliquée au cas de démonstration',
        headers: ['Élément inventorié', 'Score / 10', 'Décision et motif'],
        rows: [
          ['M01 · Cadrage du besoin', '8', 'Retenir. Il précise le contexte.'],
          ['M02 · Prompt générique seul', '4', 'Écarter comme preuve autonome. Le résultat reste à relier.'],
          ['M03 · V1, V2 et contrôle', '9', 'Retenir. La progression est vérifiable.'],
          ['M04 · Message anonymisé', '8', 'Retenir. Il montre l’adaptation au public.'],
          ['M04 · Message avec numéro privé', 'Non noté', 'Renforcer. Préparer une copie sans donnée privée.'],
          ['M05 · Mini-site testé', '10', 'Retenir. Il présente une production vérifiable.'],
          ['M05 · Capture finale seule', '5', 'Écarter comme preuve autonome. Elle répète le mini-site.'],
          ['M06 · README de déploiement', '9', 'Retenir. Il montre une méthode reproductible.'],
          ['M06 · Checklist de sécurité', '8', 'Retenir. Elle montre un contrôle distinct.'],
          ['M06 · Archive ZIP non testée', 'Non noté', 'Renforcer. Ouvrir et vérifier l’archive.'],
        ],
      },
      {
        type: 'note',
        title: 'Barème sur 10',
        text: 'Notez la pertinence, la vérifiabilité, l’explicabilité, l’apport distinct et l’usage professionnel. De 8 à 10, envisagez de retenir. De 5 à 7, envisagez de renforcer. De 0 à 4, envisagez d’écarter. Justifiez la décision finale, notamment en cas de doublon.',
      },
    ],
  },
  {
    id: 'atelier',
    nav: 'Atelier pratique',
    title: 'Construire votre sélection',
    intro: 'Prévoyez 90 à 120 minutes. Le déroulé ci-dessous propose une conduite sur 120 minutes, démonstration comprise.',
    blocks: [
      {
        type: 'table',
        title: 'Déroulé de l’atelier',
        headers: ['Temps écoulé', 'Étape', 'Résultat à montrer'],
        rows: [
          ['0–15 min', 'Comprendre la règle et observer la démonstration de 10 min', 'Une production reliée à un résultat vérifiable.'],
          ['15–30 min', 'Cadrer le portfolio', 'Une phrase sur l’activité, le besoin et le destinataire.'],
          ['30–50 min', 'Inventorier', 'Une liste par module, avec les chemins utiles.'],
          ['50–75 min', 'Comparer et sélectionner', 'Six à dix preuves retenues avec une justification.'],
          ['75–95 min', 'Construire la matrice', 'Une preuve principale par compétence démontrée.'],
          ['95–110 min', 'Expliquer un avant/après', 'Une correction et son test documentés.'],
          ['110–120 min', 'Contrôler et décider', 'La Preuve 25 renseignée et une action prioritaire.'],
        ],
      },
      {
        type: 'list',
        title: 'Première mise en activité',
        ordered: true,
        items: [
          'Écrivez votre activité en une phrase. Nommez votre destinataire et ce qu’il doit comprendre ou décider.',
          'Ouvrez une production du Module 05 et une trace du Module 06. Vérifiez leur chemin.',
          'Pour chacune, écrivez une compétence et un résultat observable. Entourez le point à vérifier.',
        ],
      },
    ],
  },
  {
    id: 'prompt-maitre',
    nav: 'Prompt maître',
    title: 'Utiliser l’IA pour classer et comparer',
    intro: 'Commencez par le mode A pour inventorier. Passez au mode B après avoir vérifié les fichiers et anonymisé les informations transmises.',
    blocks: [
      {
        type: 'code',
        title: 'Instruction prête à copier',
        text: `Aide-moi à inventorier mes productions réelles des Modules 01 à 06. Demande d’abord mon activité, mon destinataire et l’action attendue.

Mode A — classe chaque production de ma liste anonymisée par module, compétence possible, utilité professionnelle et accès à vérifier. Signale les doublons probables et les informations manquantes. Arrête-toi pour ma vérification humaine.

Mode B — après confirmation de l’inventaire, propose de six à dix preuves distinctes, dont une production M05, une trace M06 et un avant/après. Pour chaque preuve, distingue ma contribution, le rôle de l’IA, le contrôle humain, le résultat à vérifier et la limite.

Utilise uniquement les informations que je fournis. Si un fait manque, pose une question ou indique « à confirmer ». Laisse-moi décider des preuves retenues.

Voici mon inventaire anonymisé [à compléter].`,
      },
      {
        type: 'links',
        items: [
          { title: 'Prompts candidats S25', text: 'Six consignes pour inventorier, sélectionner, construire la matrice, décrire la progression, adapter et auditer.', href: './module-07/01-SEANCES/S25/prompts-candidats.md' },
        ],
      },
    ],
  },
  {
    id: 'controle',
    nav: 'Contrôle qualité',
    title: 'Vérifier le dossier avant S26',
    intro: 'Cochez un point après avoir effectué le contrôle. Le suivi dans le navigateur reste une aide à la relecture. Consignez la décision humaine dans la Preuve 25.',
    blocks: [
      {
        type: 'checklist',
        title: 'Points à contrôler',
        items: [
          { id: 'positionnement', text: 'L’activité, le besoin, le destinataire et l’action attendue sont formulés.' },
          { id: 'inventaire', text: 'Les productions des Modules 01 à 06 sont inventoriées.' },
          { id: 'selection', text: 'La sélection contient de six à dix preuves distinctes et accessibles.' },
          { id: 'modules', text: 'Une production M05 et une trace M06 figurent dans la sélection.' },
          { id: 'matrice', text: 'La matrice relie chaque compétence démontrée à une preuve principale.' },
          { id: 'progression', text: 'L’avant/après cite une correction, un test et un résultat observable.' },
          { id: 'explication', text: 'Je peux expliquer trois preuves représentatives, le rôle de l’IA et mon contrôle.' },
          { id: 'confidentialite', text: 'J’ai vérifié les accès, retiré les données sensibles des copies de présentation et vérifié les droits de partage.' },
          { id: 'decision', text: 'La Preuve 25 indique la décision et l’action prioritaire.' },
        ],
      },
      {
        type: 'details',
        title: 'Statuts de travail',
        items: [
          { title: 'À compléter', text: 'Une preuve manque, un accès échoue ou un risque reste à traiter. Donnez une correction prioritaire et refaites le contrôle concerné.' },
          { title: 'Sélection équilibrée', text: 'Les preuves couvrent plusieurs compétences utiles. Terminez la vérification des accès et la documentation avant l’assemblage.' },
          { title: 'Prêt pour la séance 26', text: 'La sélection, la matrice et l’avant/après sont disponibles et expliqués. Le formateur confirme la préparation au passage en S26. La validation du portfolio intervient dans la suite du parcours.' },
        ],
      },
    ],
  },
  {
    id: 'exemple',
    nav: 'Exemple',
    title: 'Montrer une correction testable',
    intro: 'Cas pédagogique fictif. Le mini-site Atelier Horizon doit permettre aux visiteurs de repérer le bouton « Demander une information » et d’accéder à la section de contact.',
    blocks: [
      {
        type: 'cards',
        items: [
          { title: 'Avant', text: 'Le bouton présente un contraste faible. La capture permet de constater le défaut visuel. Il faut ouvrir le site pour tester la destination.' },
          { title: 'Correction', text: 'Le candidat améliore le contraste et relie le bouton à la section de contact. L’IA peut proposer une correction CSS et suggérer des cas de test.' },
          { title: 'Après', text: 'Le bouton est lisible, accessible au clavier et mène à la section de contact. Ouvrez la page corrigée pour reproduire le contrôle.' },
        ],
      },
      {
        type: 'note',
        title: 'Compétence et limite',
        text: 'Le test montre que le lien rejoint sa destination dans la copie de démonstration. Consignez le navigateur et la situation vérifiés. L’usage du site par son public demande une mesure distincte.',
      },
      {
        type: 'links',
        title: 'Traces de la démonstration',
        items: [
          { title: 'A · État initial', text: 'Repérer le défaut de contraste sur la capture.', href: './demo/01-capture-etat-initial.webp' },
          { title: 'B · Page corrigée', text: 'Tester le bouton, sa destination et l’accès au clavier.', href: './demo/02-mini-site-corrige/index.html' },
          { title: 'C · Fiche de preuve', text: 'Relier les deux traces, la correction et le résultat observé.', href: './demo/03-fiche-preuve-correction-bouton.html' },
        ],
      },
    ],
  },
  {
    id: 'preparation-s26',
    nav: 'Préparation de S26',
    title: 'Passer de la sélection au portfolio',
    intro: 'Pour le lundi 21 décembre 2026, apportez votre sélection confirmée, votre matrice, votre avant/après et les chemins vérifiés vers vos productions.',
    blocks: [
      {
        type: 'list',
        title: 'À préparer pour lundi',
        items: [
          'Choisissez une preuve principale à présenter dès l’introduction.',
          'Relisez votre phrase sur l’activité, le besoin et le destinataire.',
          'Gardez les fichiers à leur emplacement et préparez les références pour l’index du portfolio.',
          'Notez la limite du dossier et la correction prioritaire encore ouverte.',
        ],
      },
      {
        type: 'links',
        title: 'Supports des prochaines séances',
        items: [
          { title: 'S26 · Portfolio V1', text: 'Assembler le portfolio et vérifier les références.', href: './module-07/01-SEANCES/S26/README.md' },
          { title: 'S27 · Pitch et présélection', text: 'Préparer un pitch de trois à cinq minutes et une démonstration courte.', href: './module-07/01-SEANCES/S27/README.md' },
          { title: 'S28 · Séance finale', text: 'Préparer la présentation finale et les questions du jury.', href: './module-07/01-SEANCES/S28/README.md' },
        ],
      },
    ],
  },
  {
    id: 'ressources',
    nav: 'Ressources',
    title: 'Télécharger les supports de la séance',
    intro: 'Ouvrez les ressources utiles à votre rôle. Les modèles Markdown s’éditent directement dans VS Code.',
    blocks: [
      {
        type: 'links',
        items: [
          { title: 'Fiche candidat', text: 'Positionnement, inventaire et exercices de sélection.', href: './module-07/01-SEANCES/S25/fiche-candidat.md' },
          { title: 'Support formateur', text: 'Objectifs, déroulé et consignes d’animation.', href: './module-07/01-SEANCES/S25/support-formateur.md' },
          { title: 'Checklist S25', text: 'Contrôler les fichiers, la progression et la confidentialité.', href: './module-07/01-SEANCES/S25/checklist-controle.md' },
          { title: 'Modèle Preuve 25', text: 'Documenter trois preuves représentatives et la décision de séance.', href: './module-07/01-SEANCES/S25/preuve-25.md' },
          { title: 'Dossier Module 07', text: 'Accéder au parcours, aux guides, aux modèles et à l’évaluation.', href: './module-07/README.md' },
          { title: 'Programme-cadre', text: 'Consulter le calendrier et les critères de la finale.', href: './module-07/programme-cadre.md' },
          { title: 'Affiche de présentation S25', text: 'Retrouver le visuel pédagogique de la séance.', href: './images/s25-affiche.webp' },
        ],
      },
      {
        type: 'links',
        title: 'Affiches des sept fiches',
        items: [
          { title: 'Comprendre une preuve', text: 'Identifier une compétence et un résultat.', href: './images/fiche-01.webp' },
          { title: 'Cadrer votre activité', text: 'Définir le destinataire et son besoin.', href: './images/fiche-02.webp' },
          { title: 'Inventorier', text: 'Relever les productions et vérifier leurs accès.', href: './images/fiche-03.webp' },
          { title: 'Sélectionner', text: 'Comparer et justifier les décisions.', href: './images/fiche-04.webp' },
          { title: 'Construire la matrice', text: 'Associer les compétences aux preuves.', href: './images/fiche-05.webp' },
          { title: 'Montrer l’avant/après', text: 'Documenter une correction et son test.', href: './images/fiche-06.webp' },
          { title: 'Contrôler', text: 'Constituer la Preuve 25.', href: './images/fiche-07.webp' },
        ],
      },
    ],
  },
];
