(()=>{
const agents={
      tri:{name:'Le trieur',icon:'list-filter',detail:'Repère les informations utiles, les demandes et ce qui manque.'},
      red:{name:'Le rédacteur',icon:'pencil',detail:'Transforme les éléments retenus en un brouillon adapté au destinataire.'},
      rel:{name:'Le relecteur',icon:'check-check',detail:'Vérifie la cohérence, signale les incertitudes et prépare la validation humaine.'},
      plan:{name:'Le coordinateur',icon:'route',detail:'Découpe le travail, distribue les tâches et attend les dépendances.'},
      rech:{name:'Le chercheur',icon:'search',detail:'Rassemble les sources disponibles et distingue les faits des hypothèses.'},
      design:{name:'Le concepteur',icon:'panels-top-left',detail:'Prépare la structure, les interactions ou les règles à implémenter.'},
      code:{name:'Le développeur',icon:'code',detail:'Implémente une fonction à partir de la conception et corrige les défauts signalés.'},
      test:{name:'Le testeur',icon:'flask-conical',detail:'Teste des cas normaux et des cas limites ; un test réussi reste limité à ce qui a été vérifié.'},
      lecture:{name:'Le lecteur PDF',icon:'scan-text',kind:'Moteur local',detail:'Extrait le texte natif ou reconnaît les caractères des pages scannées. Ce poste représente un moteur, pas un agent IA conversationnel.'},
      export:{name:'L’assembleur',icon:'package',kind:'Outil local',detail:'Assemble une sortie et vérifie sa structure ; cela ne garantit pas sa fidélité visuelle.'},
      art:{name:'L’artiste 3D',icon:'box',detail:'Prépare les modèles, les animations et leur intégration dans la scène.'},
      arch:{name:'L’architecte',icon:'network',detail:'Définit les interfaces, les dépendances et les choix de structure avant que les équipes construisent.'},
      data:{name:'L’ingénieur données',icon:'database',detail:'Nettoie les données, conserve leur provenance et prépare des index reproductibles.'},
      perf:{name:'Le spécialiste performance',icon:'gauge',detail:'Étudie le temps de calcul, les allocations mémoire et les limites des appareils ; mesure avant d’optimiser.'},
      ops:{name:'Le responsable livraison',icon:'rocket',detail:'Prépare une version, ses contrôles, son suivi et un retour arrière ; la décision de publier reste humaine.'},
      security:{name:'L’auditeur sécurité',icon:'shield-check',detail:'Vérifie les accès, la séparation des données et les comportements face aux contenus non fiables.'},
      eval:{name:'L’évaluateur',icon:'clipboard-check',detail:'Prépare des questions et des résultats attendus, compare les variantes et repère les régressions.'}
    };
    const stage=(name,actors,output,seconds,effort,resource,human=false)=>({name,actors,output,seconds,effort,resource,human});
const guides=[
      {id:'publication',level:0,name:'D’une note à une publication',shape:'Une chaîne courte',input:'Une idée de départ : regrouper ses petites tâches pour limiter les interruptions. Ajouter un exemple concret.',steps:[
        stage('Trier',['tri'],'Idée retenue : regrouper les tâches similaires. Exemple : répondre aux messages dans un créneau dédié.',12,12,'Un appel IA illustratif.'),
        stage('Rédiger',['red'],'Les petites tâches fragmentent la journée. Essayez de les regrouper : un créneau pour les messages, un autre pour les démarches.',24,24,'Un appel IA illustratif.'),
        stage('Relire',['rel'],'Pour limiter les interruptions, regroupez les tâches similaires dans un créneau dédié. À adapter aux urgences de votre activité.',12,12,'Un appel IA illustratif ; contenu à valider.')],fix:'Version raccourcie : regroupez les petites tâches similaires, en gardant une exception pour les urgences.',result:'Publication prête'},
      {id:'reponse',revision:2,level:0,name:'Des notes à une checklist vérifiable',shape:'Extraire → structurer avec un outil → vérifier',input:'Notes fictives : commander les affiches mardi ; Sam réserve la salle ; prévoir des badges, sans responsable ni date précisés.',steps:[
        stage('Extraire les actions',['tri'],'Trois actions repérées : commander les affiches ; réserver la salle ; préparer les badges. Les informations absentes restent vides.',12,12,'Un appel IA illustratif pour extraire les actions.'),
        stage('Créer la checklist',['export'],'Trois lignes structurées : affiches — mardi — responsable à préciser ; salle — Sam — date à préciser ; badges — informations à préciser.',4,4,'Un outil de mise en forme locale ; aucun appel au modèle à cette étape.'),
        stage('Vérifier sans inventer',['rel'],'La checklist conserve les trois actions. Les dates et responsables manquants sont signalés, sans engagement inventé.',12,12,'Un appel IA illustratif ; validation humaine avant utilisation.')],fix:'Correction : laisser le responsable des affiches à préciser. Sam est responsable de la salle uniquement.',result:'Checklist prête à compléter'},
      {id:'reunion',level:1,name:'D’une réunion à un plan d’action',shape:'Répartition → travail parallèle → synthèse',input:'Notes fictives : préparer une démo vendredi. Lina vérifie les chiffres. La page d’accueil est à revoir ; personne n’est encore désigné.',steps:[
        stage('Découper',['plan'],'Séparer les décisions, les tâches et les points qui demandent une confirmation.',15,15,'Un appel IA illustratif.'),
        stage('Analyser en parallèle',['tri','rech'],'Décision : démo vendredi. Action : chiffres à vérifier par Lina. Point manquant : responsable de la page d’accueil.',25,45,'Deux appels IA illustratifs ; les deux postes partagent les notes.'),
        stage('Assembler',['red'],'Plan : Lina vérifie les chiffres ; la page d’accueil reste à attribuer ; l’horaire de la démo est à préciser.',22,22,'Un appel IA illustratif.'),
        stage('Confirmer',['rel','plan'],'Les informations absentes restent indiquées « à confirmer ». Le plan peut être validé sans inventer d’engagement.',18,30,'Deux appels IA illustratifs ; validation humaine ensuite.')],fix:'Correction : distinguer « avant vendredi » et « vendredi ». L’échéance précise des chiffres reste à confirmer.',result:'Plan d’action prêt'},
      {id:'comparatif',level:1,name:'Comparer des solutions avant de choisir',shape:'Sources → analyses parallèles → arbitrage',input:'Choisir un outil de prise de notes avec trois critères : export, accès hors ligne et coût. Les données de cet exemple sont fictives.',steps:[
        stage('Cadrer',['plan'],'Critères retenus : récupérer ses données, travailler sans réseau et connaître les frais récurrents.',18,18,'Un appel IA illustratif.'),
        stage('Rassembler',['rech'],'Fiches fictives : A exporte en Markdown, B exporte en PDF ; le fonctionnement hors ligne et les prix restent à vérifier.',30,30,'Consultation de documents représentée, sans recherche réelle.'),
        stage('Comparer en parallèle',['tri','red'],'Analyse fonctionnelle : A facilite la réutilisation du texte. Analyse du budget : aucune conclusion sans tarifs confirmés.',28,48,'Deux analyses IA illustratives.'),
        stage('Contrôler',['rel'],'Recommandation conditionnelle : A si l’export est prioritaire ; vérifier hors ligne et tarifs avant de choisir.',16,16,'Un appel IA illustratif ; décision humaine.')],fix:'Le comparatif précise désormais la date de vérification à renseigner pour chaque tarif.',result:'Comparatif prêt à discuter'},
      {id:'calque',level:2,name:'Calque · du PDF au Word',shape:'Branchement texte / scan → contrôle → export',source:'calque',revision:2,input:'Exemple fictif : un PDF de douze pages, quatre avec du texte natif et huit scannées. Aucun document réel n’est chargé.',steps:[
        stage('Vérifier l’entrée',['plan'],'Vérifier le format, le nombre de pages et la taille. Une entrée invalide serait refusée avant conversion.',5,5,'Lecture du fichier dans le navigateur ; limites documentées : 50 Mo, 150 pages.'),
        stage('Choisir la lecture',['tri'],'Quatre pages : extraction du texte natif. Huit pages : reconnaissance de caractères. Les chemins convergent vers un texte par page.',4,4,'Rendu PDF et détection des pages ; mémoire du navigateur.'),
        stage('Lire les pages',['lecture'],'Les quatre pages de texte sont extraites ; les huit scans sont reconnus. Les mots incertains sont signalés pour relecture.',280,280,'PDF.js et Tesseract locaux ; calcul processeur et mémoire ; aucun appel à une IA distante.'),
        stage('Assembler et contrôler',['export','rel'],'Un Word est assemblé ; sa structure est vérifiée. La comparaison signale les mots incertains et la mise en page simplifiée.',12,20,'Assemblage Word et contrôle de structure. Les personnages représentent ici des fonctions du logiciel.'),
        stage('Relire les incertitudes',['rel'],'À vérifier par une personne : mot incertain, contenu manquant éventuel et présentation. Les tableaux complexes ne sont pas reconstruits.',20,20,'Temps humain simulé ; la structure valide ne garantit pas la fidélité.',true)],fix:'Le mot incertain est corrigé après comparaison avec l’original ; le Word doit être réassemblé et contrôlé.',result:'Sortie Word simulée prête'},
      {id:'coachos',level:2,name:'CoachOS · créer une fonction d’éditeur',shape:'Conception parallèle → intégration → tests → retour',source:'coachOS-dashboard',input:'Scénario pédagogique : ajouter une interaction au terrain tactile tout en préservant les systèmes sauvegardés et la présentation animée.',steps:[
        stage('Cadrer',['plan','rech'],'Relire la spécification et les formats existants. Définir ce que le geste doit changer et les données qu’il doit préserver.',35,60,'Documentation, sources et exemples de systèmes.'),
        stage('Concevoir en parallèle',['design','test'],'Conception : geste explicite sur le terrain. Cas de test : tactile, souris, annulation et conservation des anciens systèmes.',40,70,'Deux postes travaillent sur le même contrat ; outils de conception et de test.'),
        stage('Implémenter',['code'],'Interaction reliée à l’état du système ; sauvegarde locale et annulation à préserver. Une animation ne doit pas inventer de déplacement.',70,70,'React, TypeScript, stockage IndexedDB ; build local représenté.'),
        stage('Vérifier en parallèle',['test','rel'],'Vérifications : logique, formats sauvegardés et parcours Chromium. Les essais Safari et iPhone réels restent distincts.',45,80,'Tests unitaires et navigateur ; deux tâches parallèles.'),
        stage('Préparer la revue',['plan'],'Une version est prête à être revue ; publication manuelle après décision. Cette scène ne modifie ni ne publie le projet.',15,15,'Bilan de tests et aperçu ; aucune publication réelle.')],fix:'Cas illustratif : un geste annule mal le dernier tracé. Le développeur corrige, puis le testeur rejoue le cas et les vérifications liées.',result:'Fonction simulée prête pour revue'},
      {id:'eclipse',level:3,revision:2,name:'Les Royaumes de l’Éclipse · produire une évolution complète',shape:'Architecture → quatre métiers en parallèle → intégration → performance → recette',source:'royaumes-eclipse',requires:'Savoir décomposer un projet, lire un bilan de tests et distinguer calcul CPU, GPU et mémoire.',input:'Scénario expert inspiré du jeu : préparer une évolution jouable sur PC et téléphone. Il faut coordonner règles, modèles 3D, animations, sauvegarde et performance. Cette organisation est pédagogique, pas un historique réel du projet.',steps:[
        stage('Cadrer l’évolution',['plan','rech'],'Définir les objectifs, les appareils cibles et les critères d’acceptation. Distinguer le périmètre livré des idées futures.',60,100,'Conception et documentation ; deux rôles rapprochent les contraintes.'),
        stage('Dessiner les dépendances',['arch','code','perf'],'Fixer les interfaces entre campagne, combat, animation et reprise locale. Identifier les charges à mesurer sur téléphone avant de choisir des optimisations.',100,240,'Architecture, code existant et hypothèses de profilage ; trois postes en parallèle.'),
        stage('Valider le périmètre',['plan'],'Décision humaine : confirmer une tranche réalisable avant les travaux coûteux. Une idée hors périmètre retourne au carnet de conception.',45,45,'Premier point d’arbitrage humain ; aucun travail externe lancé.',true),
        stage('Construire en parallèle',['design','art','code','test'],'Quatre chantiers : règles et lisibilité ; modèles et animations ; logique de jeu ; scénarios de tests. Chacun respecte les interfaces communes.',300,980,'Blender, Three.js, sources et préparation des tests ; quatre contributions simultanées.'),
        stage('Intégrer les livrables',['arch','code','art'],'Relier modèles, contacts de combat et états de progression. Une incompatibilité d’interface bloque l’intégration et doit être corrigée avant les tests globaux.',180,450,'Reconstruction des ressources et du site ; calcul, modèles et mémoire de travail.'),
        stage('Tester et profiler',['test','perf','rel'],'Vérifier progression, reprise et commandes pendant que les performances sont étudiées. Séparer les observations Chromium des essais sur appareils réels.',240,620,'Tests navigateur, captures, temps de trame et allocations ; CPU, GPU et mémoire à mesurer réellement.'),
        stage('Corriger et vérifier',['code','art','test','perf'],'Cas fictif : un impact précède le contact et une allocation se répète. Recaler le contact, traiter l’allocation, puis reprendre les essais concernés et la non-régression.',180,580,'Quatre postes ; nouvelle construction, tests et profilage ciblé.'),
        stage('Jouer sur les appareils cibles',['plan','design'],'Recette humaine : vérifier sensations, lisibilité et fluidité sur PC et téléphone réel. Un échec renvoie à l’intégration ; les tests automatisés seuls ne suffisent pas.',120,200,'Temps humain et matériel de test ; deuxième point de décision.',true),
        stage('Préparer une version réversible',['ops','test','rel'],'Préparer une version identifiable, les preuves de test et le retour à la version précédente. La simulation ne publie rien ; la livraison réelle reste une décision explicite.',90,210,'Artefact de version, contrôle de publication et procédure de retour arrière.')],fix:'Retour expert : corriger le contact de l’arme, reconstruire les ressources et refaire les essais combat, reprise et performance avant décision.',result:'Évolution complète simulée prête pour décision'},
      {id:'documentaire',level:3,name:'Un assistant documentaire fiable à grande échelle',shape:'Accès → ingestion → index → recherche → évaluation → déploiement contrôlé',requires:'Comprendre les droits d’accès, les données, la recherche documentaire et les limites des modèles de langage.',input:'Projet expert fictif : concevoir un assistant pour un fonds documentaire volumineux et des équipes aux droits différents. Il doit citer ses sources, gérer les mises à jour et s’abstenir quand les preuves manquent. Aucun document ni service réel n’est utilisé.',steps:[
        stage('Cadrer l’usage et les limites',['plan','rech','security'],'Définir les utilisateurs, les sources autorisées, les réponses attendues et les cas où l’assistant doit s’abstenir.',90,220,'Trois rôles ; inventaire des besoins, des documents et des règles d’accès.'),
        stage('Concevoir le système et les essais',['arch','data','eval','perf'],'Définir ingestion, index, filtres d’accès et jeu d’évaluation. Planifier les essais de charge et le suivi des coûts avant d’ajouter des modèles plus lourds.',180,560,'Quatre rôles ; architecture, schémas, données d’essai et hypothèses de capacité.'),
        stage('Valider les accès et le périmètre',['plan','security'],'Décision humaine : confirmer qui peut consulter quelles sources et quelles données peuvent être traitées. Les informations non autorisées restent hors du système.',60,100,'Premier point humain ; validation des accès et du périmètre.',true),
        stage('Préparer le corpus',['data','lecture','rech'],'Extraire le texte, repérer les doublons et conserver version, source et droits sur chaque fragment. Les pages illisibles vont dans une file de vérification.',300,760,'Extraction PDF, OCR, stockage et mémoire ; lots de documents représentés, sans fichiers réels.'),
        stage('Indexer et préparer le service',['data','code','ops'],'Construire l’index de recherche et le service avec filtres d’accès. Définir invalidation et réindexation pour éviter de répondre à partir d’une ancienne version.',360,900,'Index textuel/vectoriel, calcul d’embeddings, stockage et service de recherche ; appels éventuels à prévoir dans un vrai projet.'),
        stage('Produire une réponse traçable',['code','rech','rel'],'Retrouver des passages autorisés, construire une réponse et relier chaque affirmation à ses preuves. Sans preuve suffisante, demander une précision ou s’abstenir.',180,460,'Recherche, contexte et génération ; volume de texte et appels au modèle à suivre en production.'),
        stage('Évaluer quatre dimensions',['eval','security','test','perf'],'Quatre évaluations en parallèle : citations et exactitude ; séparation des accès et contenus hostiles ; non-régression ; latence, charge, mémoire et coût observé.',420,1380,'Jeu d’évaluation, tests d’accès et de charge, journaux ; mesures nécessaires, aucun score ni coût réel inventé.'),
        stage('Corriger et réévaluer',['arch','data','code','eval','security'],'Cas fictif : une ancienne source est citée. Corriger versionnement et invalidation, reconstruire l’index concerné et reprendre les tests de pertinence et d’accès.',300,1120,'Cinq rôles ; réindexation partielle et nouvelle campagne de vérification.'),
        stage('Décider du pilote',['plan','eval','security'],'Décision humaine : examiner les échecs restants et les preuves, puis accepter un pilote limité ou demander des corrections. Aucune moyenne ne remplace le contrôle des cas critiques.',120,280,'Deuxième point humain ; bilan d’évaluation et critères d’acceptation.',true),
        stage('Préparer le suivi et le retour arrière',['ops','perf','test'],'Préparer suivi de qualité, consommation, erreurs et mises à jour des sources. Définir les seuils d’arrêt et le retour à une version connue ; aucune infrastructure n’est déployée ici.',150,380,'Versionnement des index, supervision et tests après mise à jour ; exploitation continue à prévoir.')],fix:'Retour expert : invalider les fragments périmés, reconstruire l’index concerné et vérifier à nouveau citations et droits avant le pilote.',result:'Architecture et pilote simulés prêts pour revue'}
    ];

const englishAgents={
  tri:{name:'Sorter',detail:'Finds the useful information and points out what is missing.'},
  red:{name:'Writer',detail:'Turns the selected information into a clear first draft.'},
  rel:{name:'Reviewer',detail:'Checks the result, flags uncertainty and prepares it for a person to approve.'},
  plan:{name:'Coordinator',detail:'Breaks the work into tasks and makes sure each team has what it needs.'},
  rech:{name:'Researcher',detail:'Finds available evidence and separates facts from assumptions.'},
  design:{name:'Designer',detail:'Defines how the experience should work before it is built.'},
  code:{name:'Developer',detail:'Builds the feature and fixes problems found during checks.'},
  test:{name:'Tester',detail:'Checks normal situations and edge cases. A passing test only covers what was tested.'},
  lecture:{name:'Document reader',kind:'Local software',detail:'Extracts text from a PDF or reads scanned pages with OCR. This is a software tool, not a conversational AI agent.'},
  export:{name:'Assembler',kind:'Local software',detail:'Creates the output file and checks its structure. A valid file can still need visual review.'},
  art:{name:'3D artist',detail:'Creates models and animations and helps integrate them into the scene.'},
  arch:{name:'Architect',detail:'Defines how the parts of the system connect and depend on one another.'},
  data:{name:'Data engineer',detail:'Cleans the data, preserves its source and builds repeatable search indexes.'},
  perf:{name:'Performance specialist',detail:'Measures processing time and memory use before choosing optimizations.'},
  ops:{name:'Release lead',detail:'Prepares a version, monitoring and a way to go back. A person decides whether to publish.'},
  security:{name:'Security reviewer',detail:'Checks access rights, data separation and responses to untrusted content.'},
  eval:{name:'Evaluator',detail:'Uses questions with expected answers to compare results and detect regressions.'}
};
const enStep=(name,output,resource)=>({name,output,resource});
const englishGuides={
  publication:{title:'An idea → a post',name:'Turn a note into a post',shape:'Sort → write → review',input:'Starting idea: group small tasks together to reduce interruptions. Add a practical example.',fix:'Shorter version: group similar small tasks, while leaving room for urgent work.',result:'Post ready',steps:[
    enStep('Sort the ideas','Keep one idea: group similar tasks. Example: set aside a specific time to answer messages.','One illustrative AI request.'),
    enStep('Write a draft','Small tasks can break up your day. Try grouping them: one time slot for messages, another for routine admin.','One illustrative AI request.'),
    enStep('Review the post','To reduce interruptions, group similar tasks into a dedicated time slot. Adapt this to urgent needs in your work.','One illustrative AI request, followed by your approval.')
  ]},
  reponse:{title:'Notes → a checklist',name:'Turn notes into a verifiable checklist',shape:'Extract → format with a tool → verify',input:'Fictional notes: order posters on Tuesday; Sam books the room; prepare badges, with no owner or date specified.',fix:'Correction: the poster owner remains unassigned. Sam is responsible for the room only.',result:'Checklist ready to complete',steps:[
    enStep('Extract the actions','Three actions: order posters; book the room; prepare badges. Missing details stay empty.','One illustrative AI request to extract actions.'),
    enStep('Create the checklist','Three structured rows: posters — Tuesday — owner missing; room — Sam — date missing; badges — details missing.','Local formatting software; no model request in this step.'),
    enStep('Verify without inventing','The checklist keeps all three actions and flags missing dates and owners without inventing commitments.','One illustrative AI request; human approval before use.')
  ]},
  reunion:{title:'A meeting → an action plan',name:'Turn meeting notes into an action plan',shape:'Split the work → analyze together → combine',input:'Fictional notes: prepare a demo for Friday. Lina will check the figures. The home page needs work, but no one has been assigned to it.',fix:'Correction: distinguish “before Friday” from “on Friday”. The exact deadline for the figures still needs confirmation.',result:'Action plan ready',steps:[
    enStep('Split the notes','Separate decisions, tasks and questions that still need an answer.','One illustrative AI request.'),
    enStep('Analyze in parallel','Decision: a demo on Friday. Task: Lina checks the figures. Missing information: who owns the home-page update?','Two illustrative AI requests working from the same notes.'),
    enStep('Combine the findings','Plan: Lina checks the figures; the home page needs an owner; the time of the demo needs confirmation.','One illustrative AI request.'),
    enStep('Check the plan','Missing details stay marked “to confirm”. The plan does not invent deadlines or commitments.','Two illustrative AI requests, followed by human approval.')
  ]},
  comparatif:{title:'Compare before choosing',name:'Compare solutions before making a choice',shape:'Gather evidence → compare in parallel → decide',input:'Choose a note-taking tool using three criteria: export, offline access and cost. The information in this example is fictional.',fix:'The comparison now includes a field for the date on which each price was checked.',result:'Comparison ready to discuss',steps:[
    enStep('Set the criteria','Priorities: keep access to your own data, work without a connection and understand recurring fees.','One illustrative AI request.'),
    enStep('Gather information','Fictional examples: A exports Markdown; B exports PDF. Offline support and current prices still need checking.','Document review is represented, without a real search.'),
    enStep('Compare in parallel','Feature review: A makes text easier to reuse. Budget review: no conclusion is possible until the prices are confirmed.','Two illustrative AI analyses.'),
    enStep('Check the recommendation','Conditional recommendation: choose A if text export is the priority. Check offline support and pricing first.','One illustrative AI request. A person makes the choice.')
  ]},
  calque:{title:'Calque · read and convert',name:'Calque: from PDF to Word',shape:'Text or scan → checks → export',input:'Fictional PDF: twelve pages, four containing text and eight scanned. No real document is loaded.',fix:'Compare an uncertain word with the original, correct it, then rebuild and check the Word file.',result:'Simulated Word file ready',steps:[
    enStep('Check the file','Check the file type, page count and size. Reject invalid input before conversion.','Local browser processing. Documented limits: 50 MB and 150 pages.'),
    enStep('Choose how to read it','Extract text from four pages. Use OCR to read the eight scans. Both paths produce text for each page.','PDF rendering and page detection use browser memory.'),
    enStep('Read the pages','Text is extracted from four pages and recognized in eight scans. Uncertain words are marked for review.','Local PDF.js and Tesseract processing; CPU and memory, with no remote AI request.'),
    enStep('Build and check the file','Create a Word file and check its structure. The comparison view shows uncertain words and simplified formatting.','Local file creation and structural checks. These characters represent software functions.'),
    enStep('Review uncertain results','A person checks uncertain words, possible omissions and presentation. Complex tables are not reconstructed.','Simulated human review time. A valid file structure does not guarantee visual fidelity.')
  ]},
  coachos:{title:'CoachOS · improve the editor',name:'CoachOS: build an editor feature',shape:'Design in parallel → integrate → test → review',input:'Learning scenario: add an interaction to the basketball court while preserving saved plays and animated presentations.',fix:'Illustrative issue: undo removes the wrong drawing. The developer fixes it, then the tester repeats the affected checks.',result:'Simulated feature ready for review',steps:[
    enStep('Define the change','Review the specification and saved formats. Define what the gesture changes and what must stay intact.','Project documentation, source code and example plays.'),
    enStep('Design and plan tests','Design an explicit court gesture. Prepare touch, mouse, undo and older-file test cases.','Two roles work from the same interface agreement.'),
    enStep('Build the feature','Connect the interaction to the play state while keeping local saves and undo. Do not invent movements during animation.','React, TypeScript, IndexedDB and a represented local build.'),
    enStep('Check in parallel','Check logic, saved formats and Chromium user journeys. Real Safari and iPhone tests are still separate.','Unit and browser tests, with two roles working in parallel.'),
    enStep('Prepare the review','A version is ready for review. Publishing remains a separate decision. This scene does not modify or publish the real project.','Test summary and preview; no real deployment.')
  ]},
  eclipse:{title:'A 3D game · from idea to release',name:'Les Royaumes de l’Éclipse: a complete game update',shape:'Architecture → parallel work → integration → performance → human playtest',requires:'Understand project planning, test results and the difference between CPU, GPU and memory.',input:'Expert scenario inspired by the game: prepare a playable PC and phone update. Coordinate rules, 3D models, animation, saved progress and performance. This is a learning scenario, not the project’s actual history.',fix:'Expert review: fix weapon contact, rebuild assets and repeat combat, saved-progress and performance tests before deciding.',result:'Simulated game update ready for a decision',steps:[
    enStep('Define the update','Agree on goals, target devices and acceptance criteria. Separate the current release from future ideas.','Design documents and two roles combining the constraints.'),
    enStep('Map dependencies','Agree on the connections between campaign, combat, animation and saved progress. Identify what must be measured on a phone.','Architecture, existing code and a performance-measurement plan; three roles in parallel.'),
    enStep('Approve the scope','A person confirms a realistic slice of work before costly production starts. Out-of-scope ideas return to the design backlog.','First human decision. No external work is launched.'),
    enStep('Build in parallel','Four workstreams: rules and readability; models and animation; game logic; and test scenarios. All follow the agreed interfaces.','Blender, Three.js, code and test preparation; four simultaneous contributions.'),
    enStep('Integrate the work','Connect models, combat contact and progress state. An incompatible interface must be fixed before full-system testing.','Asset and site builds use processing power and working memory.'),
    enStep('Test and measure','Check progress, saved games and controls while measuring performance. Keep browser observations separate from real-device results.','Browser tests, screenshots, frame times and memory allocations. Real CPU/GPU measurements are still required.'),
    enStep('Fix and retest','Fictional issues: an impact happens too early and memory is allocated repeatedly. Fix them, then repeat targeted and regression tests.','Four roles, a new build and focused tests and measurements.'),
    enStep('Play on target devices','A person checks feel, readability and smoothness on a PC and a real phone. Failed checks return to integration.','Human review and physical devices; the second decision point.'),
    enStep('Prepare a reversible release','Prepare an identifiable version, test evidence and a rollback plan. The simulation publishes nothing.','Release artifact, publication checks and rollback procedure.')
  ]},
  documentaire:{title:'A large-scale document assistant',name:'Build a reliable large-scale document assistant',shape:'Access → documents → search → evaluation → controlled release',requires:'Understand access rights, data, document search and the limits of language models.',input:'Fictional expert project: an assistant for a large document collection used by teams with different permissions. It must cite sources, handle updates and decline when evidence is missing. No real documents or services are used.',fix:'Expert review: invalidate outdated passages, rebuild the affected index and recheck citations and permissions before the pilot.',result:'Simulated architecture and pilot ready for review',steps:[
    enStep('Define use and boundaries','Agree on users, allowed sources, expected answers and situations in which the assistant must decline.','Three roles review needs, documents and access rules.'),
    enStep('Design the system and tests','Plan document processing, search indexes, access filters and evaluation questions. Plan load and cost measurements before adding larger models.','Four roles: architecture, data structures, test data and capacity assumptions.'),
    enStep('Approve access and scope','A person confirms who may read which sources and what data can be processed. Unauthorized information stays out of the system.','First human checkpoint: access and scope approval.'),
    enStep('Prepare the documents','Extract text, remove duplicates and keep the source, version and permissions of each passage. Unreadable pages need review.','Extraction, OCR, storage and memory are represented; no real files are processed.'),
    enStep('Build search and the service','Build the search index and service with access filters. Plan how changed documents are removed and indexed again.','Text/vector indexes, embeddings, storage and a search service. Real deployments may need model requests.'),
    enStep('Produce an evidence-based answer','Find permitted passages, draft an answer and link claims to evidence. Ask for clarification or decline when evidence is insufficient.','Search, context and generation. A real service would track text volume and model requests.'),
    enStep('Evaluate four dimensions','Check citations and accuracy; access separation and hostile content; regressions; and speed, load, memory and observed cost.','Evaluation questions, access/load tests and logs. No real scores or costs are invented.'),
    enStep('Fix and evaluate again','Fictional issue: a reply cites an old source. Fix version handling, rebuild the affected index and repeat relevance and access tests.','Five roles, partial reindexing and another evaluation round.'),
    enStep('Decide on a pilot','A person reviews remaining failures and evidence, then approves a limited pilot or requests changes. An average score cannot replace critical-case checks.','Second human checkpoint: evaluation results and acceptance criteria.'),
    enStep('Plan monitoring and rollback','Plan quality, usage, errors and document updates. Define stop conditions and how to restore a known version. No infrastructure is deployed here.','Versioned indexes, monitoring and tests after updates; ongoing operations still need planning.')
  ]}
};

// Each guide teaches a different mechanism, rather than a larger version of one chain.
const learningFR={
 publication:{lesson:'Passer le relais',focus:'Une idée devient un brouillon, puis un texte relu. Chaque rôle transforme le même contenu.',deliverable:'Un post court à valider',patternLabel:'Chaîne de 3 rôles',tasks:[['Garder l’idée utile'],['Écrire le brouillon'],['Nuancer et vérifier']]},
 reponse:{lesson:'Distinguer agent et outil',focus:'L’agent interprète les notes. L’outil met les actions en tableau. Le contrôle repère les informations manquantes.',deliverable:'Une checklist, sans dates inventées',patternLabel:'Agent → outil → contrôle',tasks:[['Extraire les actions'],['Structurer les lignes'],['Repérer les champs manquants']]},
 reunion:{lesson:'Partager, puis réunir',focus:'Deux analyses des mêmes notes avancent en parallèle. Le plan final doit réunir leurs résultats.',deliverable:'Des actions, responsables et points ouverts',patternLabel:'Répartition et synthèse',tasks:[['Répartir l’analyse'],['Extraire les engagements','Repérer les incertitudes'],['Réunir les deux analyses'],['Contrôler les faits','Vérifier les dépendances']]},
 comparatif:{lesson:'Choisir à partir de preuves',focus:'Séparer ce qui est connu de ce qui reste à vérifier. Une recommandation dépend des critères, pas d’un classement magique.',deliverable:'Un choix conditionnel et ses preuves',patternLabel:'Recherche et arbitrage',tasks:[['Définir les critères'],['Rassembler les fiches'],['Comparer les fonctions','Expliquer les compromis'],['Vérifier chaque affirmation']]},
 calque:{lesson:'Choisir un chemin de traitement',focus:'Texte natif et scan demandent des outils différents. Les sorties se rejoignent avant le contrôle humain.',deliverable:'Un Word et ses incertitudes signalées',patternLabel:'Branche texte / OCR',tasks:[['Contrôler le fichier'],['Orienter les pages'],['Extraire ou reconnaître'],['Assembler le Word','Signaler les écarts'],['Relire les mots incertains']]},
 coachos:{lesson:'Construire et tester une évolution',focus:'Conception et tests partagent le même contrat. L’implémentation est vérifiée avant la revue.',deliverable:'Une interaction tactile prête pour revue',patternLabel:'Conception, intégration et tests',tasks:[['Cadrer le besoin','Lire les formats existants'],['Définir le geste','Préparer les cas limites'],['Implémenter le geste'],['Tester les interactions','Vérifier les anciens systèmes'],['Préparer la revue']]},
 eclipse:{lesson:'Coordonner une production',focus:'Quatre métiers produisent des livrables interdépendants. Intégration, mesures et recette conditionnent la livraison.',deliverable:'Une évolution de jeu testée, à décider',patternLabel:'Production et dépendances',tasks:[['Définir le périmètre','Rassembler les contraintes'],['Fixer les interfaces','Examiner le code','Préparer les mesures'],['Représenter l’arbitrage humain'],['Définir les règles','Produire les modèles','Coder les mécaniques','Préparer les essais'],['Vérifier les interfaces','Relier les systèmes','Intégrer les animations'],['Tester les parcours','Mesurer les temps de trame','Vérifier les résultats'],['Corriger la logique','Recaler le contact','Rejouer les tests','Vérifier les allocations'],['Représenter la recette','Vérifier la lisibilité'],['Préparer la version','Vérifier la construction','Vérifier les preuves']]},
 documentaire:{lesson:'Gérer qualité, accès et exploitation',focus:'Un résultat plausible ne suffit pas : sources, autorisations, fraîcheur et charge doivent aussi être vérifiées.',deliverable:'Un pilote limité avec critères d’arrêt',patternLabel:'Données, évaluations et gouvernance',tasks:[['Définir les usages','Inventorier les sources','Définir les accès'],['Concevoir les interfaces','Définir les données','Préparer l’évaluation','Planifier la capacité'],['Représenter la décision','Vérifier le périmètre autorisé'],['Nettoyer les fragments','Extraire le texte','Conserver la provenance'],['Construire l’index','Créer le service','Préparer le versionnement'],['Assembler la réponse','Retrouver les preuves','Contrôler les citations'],['Évaluer l’exactitude','Tester l’isolation des accès','Tester la non-régression','Mesurer la charge'],['Corriger les dépendances','Invalider les fragments','Corriger le service','Réévaluer les réponses','Revérifier les droits'],['Représenter la décision','Présenter les échecs','Contrôler les cas critiques'],['Préparer la supervision','Définir les seuils','Tester le retour arrière']]}
};
const learningEN={
 publication:{lesson:'Pass work between roles',focus:'An idea becomes a draft, then a reviewed text. Each role transforms the same content.',deliverable:'A short post for approval',patternLabel:'A chain of 3 roles',tasks:[['Keep the useful idea'],['Write the draft'],['Check and qualify']]},
 reponse:{lesson:'Tell agents and tools apart',focus:'An agent interprets the notes. Software formats the actions. A review flags missing information.',deliverable:'A checklist without invented dates',patternLabel:'Agent → tool → review',tasks:[['Extract the actions'],['Structure the rows'],['Find missing fields']]},
 reunion:{lesson:'Split work, then combine it',focus:'Two analyses of the same notes run in parallel. The final plan must combine both results.',deliverable:'Actions, owners and open questions',patternLabel:'Parallel work and synthesis',tasks:[['Divide the analysis'],['Extract commitments','Find uncertainties'],['Combine both analyses'],['Check the facts','Check dependencies']]},
 comparatif:{lesson:'Choose using evidence',focus:'Separate known facts from open questions. A recommendation depends on criteria, not a magic ranking.',deliverable:'A conditional choice with evidence',patternLabel:'Research and trade-offs',tasks:[['Define the criteria'],['Gather the factsheets'],['Compare features','Explain trade-offs'],['Verify each claim']]},
 calque:{lesson:'Choose a processing path',focus:'Native text and scans need different tools. Their outputs meet before a person reviews them.',deliverable:'A Word file with uncertainties flagged',patternLabel:'Text / OCR branch',tasks:[['Check the file'],['Route the pages'],['Extract or recognize'],['Build the Word file','Flag differences'],['Review uncertain words']]},
 coachos:{lesson:'Build and test a change',focus:'Design and tests share an agreement. Check the implementation before the review.',deliverable:'A touch interaction ready for review',patternLabel:'Design, integration and tests',tasks:[['Define the need','Read existing formats'],['Design the gesture','Prepare edge cases'],['Build the gesture'],['Test interactions','Check older plays'],['Prepare the review']]},
 eclipse:{lesson:'Coordinate a production',focus:'Four disciplines produce interdependent work. Integration, measurements and playtesting determine release readiness.',deliverable:'A tested game update for a decision',patternLabel:'Production and dependencies',tasks:[['Define the scope','Gather constraints'],['Agree on interfaces','Review the code','Plan measurements'],['Represent human approval'],['Define the rules','Create models','Build mechanics','Prepare tests'],['Check interfaces','Connect systems','Integrate animation'],['Test journeys','Measure frame times','Review results'],['Fix the logic','Align contact','Repeat tests','Check allocations'],['Represent playtesting','Check readability'],['Prepare the version','Check the build','Review the evidence']]},
 documentaire:{lesson:'Manage quality, access and operations',focus:'A plausible answer is not enough: sources, permissions, freshness and load also need checks.',deliverable:'A limited pilot with stop criteria',patternLabel:'Data, evaluation and governance',tasks:[['Define use cases','Inventory sources','Define access'],['Design interfaces','Define data','Prepare evaluation','Plan capacity'],['Represent approval','Check permitted scope'],['Clean passages','Extract text','Keep provenance'],['Build the index','Build the service','Prepare versioning'],['Assemble the answer','Retrieve evidence','Check citations'],['Evaluate accuracy','Test access isolation','Test regressions','Measure load'],['Fix dependencies','Invalidate passages','Fix the service','Evaluate answers again','Recheck permissions'],['Represent approval','Present failures','Check critical cases'],['Prepare monitoring','Define thresholds','Test rollback']]}
};


const frenchTitles={publication:'Une idée → un post',reponse:'Des notes → une checklist',reunion:'Une réunion → un plan',comparatif:'Choisir un outil, preuves à l’appui',calque:'Calque · lire et convertir',coachos:'CoachOS · faire évoluer l’éditeur',eclipse:'Un jeu 3D · de l’idée à la livraison',documentaire:'Un assistant documentaire à grande échelle'};
const frUI={
  missionLabel:'À observer',deliverableLabel:'À l’arrivée',learningLabel:'Ce que tu apprends',nowLabel:'En cours',routeKey:'Passage du travail',followAction:'Suivre l’action',overview:'Vue d’ensemble',teamLabel:'Les rôles de ce parcours',outputShort:'Résultat attendu',agentLegend:'Agent',toolLegend:'Outil local',humanLegend:'Décision humaine représentée',motionNote:'Mouvements réduits selon le réglage de votre appareil.',
  agentOne:'1 agent représenté',toolOne:'1 outil prévu',toolRoleOne:'1 rôle logiciel',modelRequests:'Requêtes au modèle prévues',
  enterFullscreen:'Plein écran',exitFullscreen:'Quitter le plein écran',inventoryTitle:'Équipe, outils et ressources de cette étape',resourceDisclaimer:'Inventaire pédagogique simulé. Aucun agent ni outil réel n’est lancé. Les consommations matérielles et les coûts ne sont pas mesurés.',agentCount:'{n} agents représentés',toolCount:'{n} outils prévus',toolRoleCount:'{n} rôles logiciels',workQuantity:'Travail prévu (secondes)',pageQuantity:'Pages à lire',ocrQuantity:'Pages à reconnaître par OCR',textQuantity:'Pages de texte à extraire',hardwareLabel:'Types de ressources à prévoir : ',hardwareUnknown:'Quantités CPU/GPU, mémoire et coûts : non mesurés.',humanRequired:'Validation humaine nécessaire',
  typeNames:{editorial:'Agent rédactionnel',quality:'Agent de contrôle',coordination:'Agent coordinateur',research:'Agent de recherche',design:'Agent de conception',engineering:'Agent technique',delivery:'Agent de livraison',tool:'Outil logiciel local'},
  toolNames:{checklist:'Checklist · mise en forme locale',model:'Modèle de langage · simulé',file:'Lecture de fichier · locale',pdf:'PDF.js · lecture PDF',ocr:'Tesseract · reconnaissance de caractères',word:'Assemblage Word',validation:'Contrôle de structure',comparison:'Comparaison des pages',docs:'Documentation',design:'Conception',test:'Tests',react:'React · interface',storage:'Stockage local',browser:'Navigateur de test',build:'Construction du site',code:'Éditeur de code',profiling:'Mesures de performance',blender:'Blender · création 3D',three:'Three.js · rendu 3D',devices:'Appareils de test',index:'Index de recherche',access:'Contrôles d’accès',monitoring:'Supervision'},hardwareNames:{cpu:'Processeur (CPU)',gpu:'Puce graphique (GPU)',memory:'Mémoire'},

  inputLabel:'Ce qui arrive',outputExpected:'Ce que cette étape doit produire',outputReady:'Ce qui a changé',showDetails:'Comprendre les détails',hideDetails:'Revenir à la scène',

  pageTitle:'Processarium — Les idées prennent vie',brandTagline:'LES IDÉES PRENNENT VIE',home:'Processarium, accueil',demo:'Démonstration interactive',collection:'Ma collection',explore:'CHOISIR UN GUIDE',headline:'De l’idée au concret.',intro:'Comprends comment une idée devient un résultat, en suivant le travail de chaque rôle.',
  levels:['1 · Simple','2 · Intermédiaire','3 · Avancé','4 · Expert'],levelLabels:['NIVEAU 1 · SIMPLE','NIVEAU 2 · INTERMÉDIAIRE','NIVEAU 3 · AVANCÉ','NIVEAU 4 · EXPERT'],
  subtitles:['Suivre une chaîne courte et distinguer un agent d’un outil.','Plusieurs rôles se partagent le travail et réunissent leurs résultats.','Un projet technique : choisir un chemin, construire et vérifier.','Une grande équipe coordonne conception, calculs, tests et décisions.'],
  defaults:['aucun prérequis. Une idée ou quelques notes suffisent.','savoir formuler une demande et relire un résultat.','comprendre un livrable technique et ses vérifications.','connaître la conception, les tests et les limites des outils.'],
  guidePicker:'Choisir un guide',catalogFoot:'Un guide terminé, une équipe dans ta collection.',guidesAvailable:'Guides disponibles',simulation:'Simulation du processus',rolesLabel:'Inspecter les rôles',stepsLabel:'Étapes du processus',inspector:'Ce que le processus produit',canvasLabel:'Atelier miniature. Le dossier passe entre les rôles. Les boutons sous la carte permettent de les inspecter.',
  beforeStart:'Lance la lecture et suis le dossier. Les postes éclairés montrent qui travaille.',play:'Lecture',pause:'Pause',playAria:'Lancer la lecture continue',pauseAria:'Mettre la lecture en pause',next:'Étape suivante',replay:'Rejouer',speed:'Vitesse',zoomIn:'Zoomer',zoomOut:'Dézoomer',center:'Centrer',mapControls:'Vue de l’atelier',current:'Poste courant',contributed:'A contribué',parallel:'{n} postes en parallèle',rolesSteps:'{roles} rôles · {steps} étapes',guideInfo:'{steps} étapes · {roles} rôles',completed:'terminé',
  start:'Commencer',finished:'Guide terminé ✓',collected:'Ajouté à la collection',humanGate:'À toi de décider',humanAction:'Valider cette étape',humanExplain:'Le parcours attend ton accord. Lis le résultat, puis valide pour continuer.',finalExplain:'Le résultat est prêt. Tu peux demander une correction ou terminer le guide.',finishGuide:'Terminer le guide',correct:'↶ Demander une correction',applyFix:'Appliquer la correction',verifyAgain:'Vérifier à nouveau',correctionPending:'Retour au poste de travail',correctionApplied:'Correction appliquée',correctionChecked:'Nouvelle vérification terminée',
  transferring:'Le dossier passe aux rôles suivants',working:'Les rôles travaillent sur le dossier',resultPhase:'Le résultat est prêt à être transmis',paused:'Lecture en pause',ready:'Prêt à démarrer',teamDone:'L’équipe a terminé',phaseLabels:{transfer:'Transmission',work:'Travail',result:'Résultat'},stepOf:'Étape {step} sur {total}',stepsDone:'{step}/{total} étapes',who:'Qui travaille ?',sameTime:'Ces rôles travaillent en parallèle.',nextUp:'À suivre',
  documentHeading:'LE RÉSULTAT À CETTE ÉTAPE',initialRequest:'La demande de départ',outputLabel:'{name} · résultat',backRequested:'Correction demandée',readMore:'Voir le résultat complet',resourceHeading:'Ce que ça mobilise',simulated:'SIMULÉ',scenarioPlan:'PLAN DU SCÉNARIO',peak:'Postes simultanés au maximum',plannedWork:'Travail total prévu',elapsed:'Temps écoulé dans le scénario',effort:'Temps de travail additionné',human:'Interventions humaines',parallelNote:'Le temps de travail additionne les contributions des rôles, même lorsqu’ils travaillent en même temps.',simulatedNote:'Les durées sont fictives : elles ne mesurent pas le temps réel de l’animation.',beforeRequirements:'Pour se lancer : ',roleKind:'Rôle illustratif',
  pdfLabel:'Dans les 12 pages de démonstration',pdfMixed:'Texte + pages scannées',pdfText:'Texte natif uniquement',pdfScan:'Pages scannées uniquement',pdfTextInput:'PDF fictif : douze pages de texte directement lisible.',pdfScanInput:'PDF fictif : douze pages scannées.',pdfTextPath:'Les douze pages contiennent du texte : on peut l’extraire directement, sans OCR.',pdfScanPath:'Les douze pages sont scannées : un outil doit reconnaître les caractères sur chaque image.',pdfTextResult:'Le texte des douze pages est extrait directement.',pdfScanResult:'Le texte est reconnu dans les douze scans ; les mots incertains sont signalés.',pdfTextResource:'Lecture locale avec PDF.js, sans OCR ni appel à une IA distante.',pdfScanResource:'Lecture locale avec PDF.js et Tesseract ; utilisation du processeur et de la mémoire.',
  about:'À SAVOIR',sourceReal:'Inspiré du projet documenté. Les équipes, incidents et durées sont une mise en scène pédagogique. Aucun changement n’est exécuté sur le projet.',sourceFiction:'Exemple fictif pour apprendre une méthode. Aucun agent IA n’est exécuté et aucun message n’est envoyé.',sourceLink:'Lire la documentation ↗',footer:'Un petit monde pour comprendre le travail.',footerNote:'Une simulation, sans action sur tes projets',collectionEyebrow:'LES RÔLES RENCONTRÉS',collectionTitle:'Ta collection',close:'Fermer ×',collectionSummary:'{done}/{total} guides terminés · {met}/{roles} personnages rencontrés',discover:'À découvrir →',completeStatus:'Terminé ✓',storage:'Collection enregistrée dans ce navigateur, sans compte ni synchronisation.',storageUnavailable:'L’enregistrement est indisponible. La collection reste dans cet onglet seulement.',
  glossaryTitle:'Les mots utiles',glossary:[{word:'OCR',meaning:'Un outil lit les caractères d’une image ou d’un document scanné.'},{word:'CPU / GPU',meaning:'Le processeur et la puce graphique effectuent les calculs. La mémoire garde les données en cours de traitement.'},{word:'Index / embeddings',meaning:'Des représentations des documents aident un moteur de recherche à retrouver les passages utiles.'},{word:'Non-régression',meaning:'On vérifie qu’une modification ne casse pas ce qui fonctionnait déjà.'}],
  languages:'Langue',moreLanguages:'Autres langues',languageDialogTitle:'Générer une traduction',languageIntro:'Le français et l’anglais sont les versions de référence. Les autres langues sont générées automatiquement et peuvent contenir des erreurs.',languageTarget:'Langue souhaitée ou code de langue',languagePlaceholder:'Ex. : es, de, ar, ja…',generate:'Générer',cancel:'Annuler',translationPreparing:'Préparation de la traduction…',translationProgress:'Traduction : {done}/{total} textes',translationDownloading:'Téléchargement du modèle par le navigateur…',translationUnavailable:'Ce navigateur ne propose pas la traduction locale. Garde le français ou l’anglais, ou utilise la commande « Traduire la page » de ton navigateur.',translationUnsupported:'Cette langue n’est pas prise en charge par le moteur de ce navigateur. Les versions FR et EN restent disponibles.',translationInvalid:'Saisis un code de langue valide, par exemple es, de, ar ou ja.',translationFailed:'La traduction n’a pas abouti. La langue précédente reste active. Tu peux réessayer ou choisir FR/EN.',translationCancelled:'Traduction annulée. La langue précédente reste active.',translationLocal:'La traduction utilise le moteur du navigateur. Il peut télécharger un modèle ; aucun service de traduction tiers n’est intégré au site.',automaticWarning:'Traduction automatique — des erreurs sont possibles. FR et EN restent les versions de référence.',primaryLanguages:'Versions de référence',
};
const enUI={
  missionLabel:'Watch for this',deliverableLabel:'At the finish',learningLabel:'What you learn',nowLabel:'In progress',routeKey:'Work handoff',followAction:'Follow the action',overview:'Overview',teamLabel:'The roles in this guide',outputShort:'Expected result',agentLegend:'Agent',toolLegend:'Local tool',humanLegend:'Represented human decision',motionNote:'Reduced motion follows your device setting.',
  agentOne:'1 represented agent',toolOne:'1 planned tool',toolRoleOne:'1 software role',modelRequests:'Planned model requests',
  enterFullscreen:'Full screen',exitFullscreen:'Exit full screen',inventoryTitle:'This step’s team, tools and resources',resourceDisclaimer:'Simulated learning inventory. No real agent or tool is run. Hardware consumption and costs are not measured.',agentCount:'{n} represented agents',toolCount:'{n} planned tools',toolRoleCount:'{n} software roles',workQuantity:'Planned work (seconds)',pageQuantity:'Pages to read',ocrQuantity:'Pages requiring OCR',textQuantity:'Text pages to extract',hardwareLabel:'Resource types to plan for: ',hardwareUnknown:'CPU/GPU usage, memory amounts and costs: not measured.',humanRequired:'Human approval required',
  typeNames:{editorial:'Writing agent',quality:'Review agent',coordination:'Coordinator agent',research:'Research agent',design:'Design agent',engineering:'Engineering agent',delivery:'Release agent',tool:'Local software tool'},
  toolNames:{checklist:'Checklist · local formatting',model:'Language model · simulated',file:'Local file reader',pdf:'PDF.js · PDF reading',ocr:'Tesseract · character recognition',word:'Word assembly',validation:'Structure validation',comparison:'Page comparison',docs:'Documentation',design:'Design',test:'Tests',react:'React · interface',storage:'Local storage',browser:'Test browser',build:'Site build',code:'Code editor',profiling:'Performance measurement',blender:'Blender · 3D creation',three:'Three.js · 3D rendering',devices:'Test devices',index:'Search index',access:'Access checks',monitoring:'Monitoring'},hardwareNames:{cpu:'Processor (CPU)',gpu:'Graphics processor (GPU)',memory:'Memory'},

  inputLabel:'What comes in',outputExpected:'What this step will produce',outputReady:'What changed',showDetails:'Explore the details',hideDetails:'Back to the scene',

  pageTitle:'Processarium — See ideas take shape',brandTagline:'SEE IDEAS TAKE SHAPE',home:'Processarium home',demo:'Interactive demonstration',collection:'My collection',explore:'CHOOSE A GUIDE',headline:'From idea to outcome.',intro:'Follow each role to understand how an idea becomes a concrete result.',
  levels:['1 · Simple','2 · Intermediate','3 · Advanced','4 · Expert'],levelLabels:['LEVEL 1 · SIMPLE','LEVEL 2 · INTERMEDIATE','LEVEL 3 · ADVANCED','LEVEL 4 · EXPERT'],subtitles:['Follow a short chain and tell agents and tools apart.','Several roles share the work and bring their findings together.','A technical project: choose a path, build and check.','A larger team coordinates design, processing, tests and decisions.'],defaults:['no prior knowledge needed. Start with an idea or a few notes.','be able to explain a request and review a result.','understand a technical deliverable and its checks.','be familiar with design, testing and tool limitations.'],
  guidePicker:'Choose a guide',catalogFoot:'Finish a guide to add its team to your collection.',guidesAvailable:'Available guides',simulation:'Process simulation',rolesLabel:'Inspect the roles',stepsLabel:'Process steps',inspector:'What the process produces',canvasLabel:'Miniature workshop. A file passes between roles. Use the buttons below the scene to inspect each role.',
  beforeStart:'Press Play and follow the people carrying the file. Highlighted workshops show who is working.',play:'Play',pause:'Pause',playAria:'Start continuous playback',pauseAria:'Pause playback',next:'Next step',replay:'Replay',speed:'Speed',zoomIn:'Zoom in',zoomOut:'Zoom out',center:'Center',mapControls:'Workshop view',current:'Current workshop',contributed:'Has contributed',parallel:'{n} roles in parallel',rolesSteps:'{roles} roles · {steps} steps',guideInfo:'{steps} steps · {roles} roles',completed:'completed',
  start:'Start',finished:'Guide completed ✓',collected:'Added to your collection',humanGate:'Your decision',humanAction:'Approve this step',humanExplain:'The process is waiting for you. Read the result, then approve it to continue.',finalExplain:'The result is ready. Request a correction or finish the guide.',finishGuide:'Finish the guide',correct:'↶ Request a correction',applyFix:'Apply the correction',verifyAgain:'Check again',correctionPending:'Back to the workshop',correctionApplied:'Correction applied',correctionChecked:'New checks completed',
  transferring:'The file passes to the next roles',working:'The roles are working on the file',resultPhase:'The result is ready to pass on',paused:'Playback paused',ready:'Ready to start',teamDone:'The team has finished',phaseLabels:{transfer:'Transfer',work:'Work',result:'Result'},stepOf:'Step {step} of {total}',stepsDone:'{step}/{total} steps',who:'Who is working?',sameTime:'These roles are working in parallel.',nextUp:'Coming next',
  documentHeading:'THE RESULT AT THIS STEP',initialRequest:'The starting request',outputLabel:'{name} · result',backRequested:'Correction requested',readMore:'Read the complete result',resourceHeading:'What it takes',simulated:'SIMULATED',scenarioPlan:'SCENARIO PLAN',peak:'Maximum simultaneous roles',plannedWork:'Planned total work',elapsed:'Elapsed scenario time',effort:'Combined work time',human:'Human interventions',parallelNote:'Combined work time adds each role’s contribution, including work done at the same time.',simulatedNote:'Times are fictional. They do not measure the real duration of the animation.',beforeRequirements:'Before you start: ',roleKind:'Illustrative role',
  pdfLabel:'Inside the 12-page example',pdfMixed:'Text and scanned pages',pdfText:'Text only',pdfScan:'Scans only',pdfTextInput:'Fictional PDF: twelve pages of directly readable text.',pdfScanInput:'Fictional PDF: twelve scanned pages.',pdfTextPath:'All twelve pages contain text that can be extracted directly, without OCR.',pdfScanPath:'All twelve pages are scans. A tool must recognize the characters in each image.',pdfTextResult:'Text is extracted directly from the twelve pages.',pdfScanResult:'Text is recognized in twelve scans, with uncertain words highlighted.',pdfTextResource:'Local reading with PDF.js, without OCR or remote AI requests.',pdfScanResource:'Local PDF.js and Tesseract processing uses the CPU and memory.',
  about:'GOOD TO KNOW',sourceReal:'Inspired by the documented project. Teams, incidents and durations are a learning scenario. No changes are made to the real project.',sourceFiction:'A fictional example for learning a method. No AI agent is run and no message is sent.',sourceLink:'Read the documentation ↗',footer:'A small world for understanding work.',footerNote:'A simulation that does not change your projects',collectionEyebrow:'THE ROLES YOU HAVE MET',collectionTitle:'Your collection',close:'Close ×',collectionSummary:'{done}/{total} guides completed · {met}/{roles} characters met',discover:'Discover →',completeStatus:'Completed ✓',storage:'Your collection is saved in this browser, without an account or synchronization.',storageUnavailable:'Saving is unavailable. Your collection stays in this tab only.',
  glossaryTitle:'Useful words',glossary:[{word:'OCR',meaning:'Software reads the characters in an image or scanned document.'},{word:'CPU / GPU',meaning:'The processor and graphics chip perform calculations. Memory holds data being processed.'},{word:'Index / embeddings',meaning:'Representations of documents help a search engine find useful passages.'},{word:'Regression testing',meaning:'Checks that a change has not broken something that used to work.'}],
  languages:'Language',moreLanguages:'Other languages',languageDialogTitle:'Generate a translation',languageIntro:'French and English are the reference versions. Other languages are generated automatically and may contain errors.',languageTarget:'Language or language code',languagePlaceholder:'For example: es, de, ar, ja…',generate:'Generate',cancel:'Cancel',translationPreparing:'Preparing the translation…',translationProgress:'Translating: {done}/{total} texts',translationDownloading:'The browser is downloading a language model…',translationUnavailable:'This browser does not provide local translation. Keep French or English, or use your browser’s “Translate page” command.',translationUnsupported:'This language is not supported by this browser’s translation engine. French and English remain available.',translationInvalid:'Enter a valid language code, such as es, de, ar or ja.',translationFailed:'Translation did not finish. Your previous language remains active. Try again or choose FR/EN.',translationCancelled:'Translation cancelled. Your previous language remains active.',translationLocal:'Translation uses the browser’s engine, which may download a model. This site does not integrate a third-party translation service.',automaticWarning:'Automatic translation — errors are possible. French and English remain the reference versions.',primaryLanguages:'Reference versions',
};

function primaryPack(locale){
  const en=locale==='en',learning=en?learningEN:learningFR;
  return {locale:en?'en':'fr',automatic:false,ui:en?enUI:frUI,agents:en?Object.fromEntries(Object.entries(agents).map(([id,a])=>[id,{...a,...englishAgents[id]}])):agents,guides:guides.map(g=>{const {tasks,...lesson}=learning[g.id];return {...g,...(en?englishGuides[g.id]:{title:frenchTitles[g.id]}),...lesson,steps:g.steps.map((s,i)=>({...s,...(en?englishGuides[g.id].steps[i]:{}),tasks:tasks[i]}))};})};
}
function message(ui,key,values={}){return String(ui[key]??key).replace(/\{(\w+)\}/g,(match,name)=>values[name]??match);}

function translationEntries(pack){
  const entries=[];
  const visit=(value,path)=>{if(typeof value==='string')entries.push({path,value});else if(value&&typeof value==='object')for(const [key,item] of Object.entries(value))visit(item,[...path,key]);};
  visit(pack.ui,['ui']);
  for(const [id,a] of Object.entries(pack.agents))for(const key of ['name','detail','kind'])if(a[key])visit(a[key],['agents',id,key]);
  pack.guides.forEach((g,i)=>{for(const key of ['name','title','shape','input','requires','fix','result','lesson','focus','deliverable','patternLabel'])if(g[key])visit(g[key],['guides',i,key]);g.steps.forEach((s,j)=>{for(const key of ['name','output','resource','tasks'])visit(s[key],['guides',i,'steps',j,key]);});});
  return entries;
}
async function generateLanguage(target,{signal,onProgress=()=>{},onDownload=()=>{}}={}){
  let locale;
  try{locale=Intl.getCanonicalLocales(target.trim())[0];if(!locale||!/^[a-z]{2,3}(-[a-z0-9]{2,8})*$/i.test(locale))throw Error();const display=new Intl.DisplayNames(['en'],{type:'language'}).of(locale);if(display===locale)throw Error();}catch{throw Error('invalid');}
  if(['fr','en'].includes(locale))return primaryPack(locale);
  if(typeof globalThis.Translator?.availability!=='function')throw Error('unavailable');
  const options={sourceLanguage:'en',targetLanguage:locale};
  const available=await Translator.availability(options);
  if(available==='unavailable')throw Error('unsupported');
  signal?.throwIfAborted();
  const pack=structuredClone(primaryPack('en'));pack.locale=locale;pack.automatic=true;
  const translator=await Translator.create({...options,signal,monitor(m){m.addEventListener('downloadprogress',onDownload);}});
  try{
    const entries=translationEntries(pack);let finished=0;
    // Sequential requests are compatible with browser engines that queue model access.
    for(const entry of entries){
      signal?.throwIfAborted();
      // Protect interpolation placeholders from translation.
      const placeholders=[];const source=entry.value.replace(/\{\w+\}/g,p=>{placeholders.push(p);return `ZXQ${placeholders.length-1}QXZ`;});
      let result=await translator.translate(source,{signal});
      if(typeof result!=='string'||!result.trim())throw Error('failed');
      result=result.replace(/ZXQ\s*(\d+)\s*QXZ/gi,(_,n)=>placeholders[Number(n)]??'');
      if(placeholders.some(p=>!result.includes(p)))throw Error('failed');
      let obj=pack;for(const key of entry.path.slice(0,-1))obj=obj[key];obj[entry.path.at(-1)]=result;
      onProgress(++finished,entries.length);
    }
    return pack;
  }finally{translator.destroy?.();}
}

// Scenario inventory, not runtime instrumentation or measured hardware usage.
const roleTypes={tri:'editorial',red:'editorial',rel:'quality',plan:'coordination',rech:'research',design:'design',code:'engineering',test:'quality',lecture:'tool',export:'tool',art:'design',arch:'coordination',data:'engineering',perf:'engineering',ops:'delivery',security:'quality',eval:'quality'};
const inventories={
  calque:[['file'],['pdf'],['pdf','ocr'],['word','validation'],['comparison']],
  reponse:[['model'],['checklist'],['model']],
  coachos:[['docs'],['design','test'],['react','storage'],['test','browser'],['build']],
  eclipse:[['docs'],['code','profiling'],['docs'],['blender','three','test'],['blender','three','build'],['browser','profiling'],['code','blender','test','profiling'],['devices'],['build','test']],
  documentaire:[['docs'],['index','test','profiling'],['access'],['pdf','ocr','storage'],['index','model','storage'],['index','model'],['test','access','profiling'],['index','code','test'],['docs'],['monitoring','test']]
};
function resourceProfile(g,index,{input='mixed',actors=null}={}){
  const step=g.steps[Math.min(index,g.steps.length-1)],ids=actors??step.actors;
  let tools=inventories[g.id]?.[Math.min(index,g.steps.length-1)]??['model'];
  if(g.id==='calque'&&index===2&&input==='text')tools=['pdf'];
  const hardware=new Set();
  if(g.level>=2){hardware.add('cpu');hardware.add('memory');}
  if(g.id==='eclipse'&&tools.some(x=>['blender','three','profiling','devices'].includes(x)))hardware.add('gpu');
  const quantities=g.id==='calque'&&index===2?{pages:12,ocrPages:input==='text'?0:input==='scan'?12:8,textPages:input==='text'?12:input==='scan'?0:4}:null;
  const calls={publication:[1,1,1],reponse:[1,0,1],reunion:[1,2,1,2],comparatif:[1,0,2,1]};
  const modelRequests=g.id==='calque'?0:calls[g.id]?.[Math.min(index,g.steps.length-1)]??null;
  return {modelRequests,agents:ids.filter(id=>roleTypes[id]!=='tool').length,toolRoles:ids.filter(id=>roleTypes[id]==='tool').length,tools:[...new Set(tools)],hardware:[...hardware],workSeconds:step.effort,quantities,human:!!step.human};
}

class SceneFullscreen{
  constructor(element,button,labels){
    this.element=element;this.button=button;this.labels=labels;this.previousFocus=null;this.scroll=0;
    button.addEventListener('click',()=>this.toggle());
    document.addEventListener('fullscreenchange',()=>this.sync());
    document.addEventListener('keydown',e=>{
      if(!this.active)return;
      if(e.key==='Escape'){e.preventDefault();void this.exit();}
      if(e.key==='Tab'&&!document.fullscreenElement){
        const items=[...element.querySelectorAll('button,select,a[href],input,summary')].filter(el=>!el.disabled&&el.getClientRects().length);
        const first=items[0],last=items.at(-1);if(!first)return;
        if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
        else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
      }
    });
    this.sync();
  }
  get active(){return this.element.classList.contains('scene-fullscreen');}
  sync(){
    if(this.native&&!document.fullscreenElement){this.native=false;this.restore();}
    const label=this.active?this.labels().exitFullscreen:this.labels().enterFullscreen;
    this.button.textContent=label;this.button.setAttribute('aria-label',label);this.button.setAttribute('aria-pressed',String(this.active));
  }
  async toggle(){if(this.active){await this.exit();return;}this.previousFocus=document.activeElement;this.scroll=window.scrollY;this.element.classList.add('scene-fullscreen');document.body.classList.add('fullscreen-open');this.sync();
    if(this.element.requestFullscreen&&document.fullscreenEnabled){try{await this.element.requestFullscreen();this.native=!!document.fullscreenElement;}catch{/* The same keyboard-accessible expanded view remains usable. */}}
    this.button.focus();
  }
  restore(){this.element.classList.remove('scene-fullscreen');document.body.classList.remove('fullscreen-open');this.sync();window.scrollTo(0,this.scroll);if(this.previousFocus?.isConnected)this.previousFocus.focus();}
  async exit(){if(document.fullscreenElement===this.element){try{await document.exitFullscreen();}catch{}}
    this.native=false;this.restore();
  }
}

const palette = {
  tri: ['#9eae7c','#e0e7ca'], red: ['#b68d64','#f2debc'], rel: ['#879e9b','#d2e1da'],
  plan: ['#5c8b78','#c6dac4'], rech: ['#899d7e','#d9e4cd'], design: ['#9b96af','#e5dfee'],
  code: ['#6f9b9b','#cce3dc'], test: ['#c19b59','#f3e5bb'], lecture: ['#809db1','#d7e4e9'],
  export: ['#b79873','#eadac5'], art: ['#a490ac','#e5d7e9'],
  arch:['#718795','#d3dfe3'],data:['#78998a','#d1e2d8'],perf:['#ba9a63','#eddfc1'],
  ops:['#8e9381','#dce2d1'],security:['#8c8da7','#dddceb'],eval:['#a79278','#e5ddca']
};
const roleVisuals={tri:'▤',red:'✎',rel:'✓',plan:'⑂',rech:'⌕',design:'▱',code:'{}',test:'☑',lecture:'▥',export:'▣',art:'◇',arch:'⌘',data:'≋',perf:'↗',ops:'⇧',security:'⬡',eval:'≔'};
const roleColors=Object.fromEntries(Object.entries(palette).map(([id,colors])=>[id,colors[0]]));
const lots = [[-3,-3],[0,-3],[3,-3],[-3,0],[0,0],[3,0],[0,3]];
const iso = (u,v) => ({ x:(u-v)*39,y:(u+v)*20 });
const lerp=(a,b,t)=>a+(b-a)*t;
function groundRoute(from,to){
  if(Math.hypot(from.u-to.u,from.v-to.v)<.001){const path=[{...from}];path.distances=[];path.distance=0;return path;}
  const a={u:from.u+.55,v:from.v+.65},b={u:to.u+.55,v:to.v+.65};
  const corners=[from,a,{u:a.u,v:b.v},b,to].filter((p,i,all)=>!i||Math.hypot(p.u-all[i-1].u,p.v-all[i-1].v)>.001);
  const result=[{...from}];
  for(let i=1;i<corners.length-1;i++){
    const prev=corners[i-1],p=corners[i],next=corners[i+1],d1=Math.hypot(p.u-prev.u,p.v-prev.v),d2=Math.hypot(next.u-p.u,next.v-p.v);
    const radius=Math.min(.4,d1/3,d2/3);
    const before={u:p.u+(prev.u-p.u)*radius/d1,v:p.v+(prev.v-p.v)*radius/d1},after={u:p.u+(next.u-p.u)*radius/d2,v:p.v+(next.v-p.v)*radius/d2};
    result.push(before);
    for(let j=1;j<=8;j++){const t=j/8;result.push({u:(1-t)**2*before.u+2*(1-t)*t*p.u+t*t*after.u,v:(1-t)**2*before.v+2*(1-t)*t*p.v+t*t*after.v});}
  }
  result.push({...to});
  result.distances=result.slice(1).map((p,i)=>Math.hypot(p.u-result[i].u,p.v-result[i].v));
  result.distance=result.distances.reduce((a,b)=>a+b,0);
  return result;
}
// A continuous, rounded route in world coordinates. Endpoints never reset a person.
function routePoint(points,progress){
  const segments=points.distances;
  let distance=progress*points.distance;
  for(let i=0;i<segments.length;i++){
    if(distance<=segments[i]||i===segments.length-1){const t=segments[i]?distance/segments[i]:1,a=points[i],b=points[i+1];return {u:lerp(a.u,b.u,t),v:lerp(a.v,b.v,t)};}
    distance-=segments[i];
  }
  return {...points.at(-1)};
}
function deliveryRoute(from,targets){
  const points=[{...from}];
  for(const target of targets){points.push(...groundRoute(points.at(-1),target).slice(1));}
  points.distances=points.slice(1).map((p,i)=>Math.hypot(p.u-points[i].u,p.v-points[i].v));points.distance=points.distances.reduce((a,b)=>a+b,0);return points;
}

class World {
  constructor(canvas, names, onSelect) {
    this.canvas=canvas; this.ctx=canvas.getContext('2d'); this.names=names; this.onSelect=onSelect;
    this.roles=[];this.selected='';this.active=[];this.done=new Set();this.people=[];this.edges=[];this.follow=false;this.camera={x:0,y:0};
    this.zoom=1;this.targetZoom=1;this.pan={x:0,y:0};this.time=0;this.visible=true;this.speed=1;this.lastFrame=0;this.handoff={u:-4,v:3};this.onProgress=()=>{};this.paused=true;
    this.reduced=matchMedia('(prefers-reduced-motion: reduce)');
    this.resizeObserver=new ResizeObserver(()=>this.resize());this.resizeObserver.observe(canvas);
    this.observer=new IntersectionObserver(entries=>{this.visible=entries[0].isIntersecting;});this.observer.observe(canvas);
    canvas.addEventListener('pointerdown',e=>{this.drag={x:e.clientX,y:e.clientY,ox:this.pan.x,oy:this.pan.y,moved:false};canvas.setPointerCapture(e.pointerId);});
    canvas.addEventListener('pointermove',e=>{if(!this.drag)return;const dx=e.clientX-this.drag.x,dy=e.clientY-this.drag.y;if(Math.hypot(dx,dy)>5)this.drag.moved=true;if(this.drag.moved){this.setFollow(false);this.pan.x=this.drag.ox+dx;this.pan.y=this.drag.oy+dy;}});
    canvas.addEventListener('pointerup',e=>{if(this.drag&&!this.drag.moved){const box=canvas.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top;let near=null,distance=Infinity;for(const role of this.roles){const lot=this.getLot(role),point=this.screen(lot[0],lot[1]);const d=Math.hypot(point.x-x,point.y-y-26*this.scale);if(d<distance){distance=d;near=role;}}if(distance<65*this.scale&&near)this.onSelect(near);}this.drag=null;});
    canvas.addEventListener('pointercancel',()=>{this.drag=null;});
    this.animate=this.animate.bind(this);this.resize();requestAnimationFrame(this.animate);
  }
  resize(){const box=this.canvas.getBoundingClientRect();this.width=box.width;this.height=box.height;const dpr=Math.min(devicePixelRatio||1,2);this.canvas.width=Math.round(box.width*dpr);this.canvas.height=Math.round(box.height*dpr);this.dpr=dpr;this.radius=this.roles.length>7?6.6:this.roles.length===3?4.3:5.2;this.baseScale=Math.max(.08,Math.min((box.width-24)/(this.radius*156+9),(box.height-36)/(this.radius*80+70)));if(this.ctx)this.draw();}
  screen(u,v){const p=iso(u,v);return {x:this.width/2+this.pan.x+this.camera.x+p.x*this.scale,y:this.height*.55+this.pan.y+this.camera.y+p.y*this.scale};}
  get scale(){return this.baseScale*this.zoom;}
  getLot(id){return this.placements?.[id]||[0,0];}
  setView(roles,selected,active,done,reset=false){
    if(reset||roles.join()!==this.roles.join()){
      this.roles=roles;this.placements={};const expanded=Array.from({length:roles.length},(_,i)=>[-4.5+(i%4)*3,-3+Math.floor(i/4)*3]);const sparse=roles.length===3?[[-2.8,1.4],[0,0],[2.8,-1.4]]:roles.length>7?expanded:lots;
      roles.forEach((id,i)=>this.placements[id]=sparse[i]);
      this.people=roles.map((id,i)=>{const [u,v]=this.getLot(id);return {id,u:u+.9,v:v+.8,phase:i*1.7};});
      this.zoom=1;this.pan={x:0,y:0};this.camera={x:0,y:0};this.setFollow(false);
      this.targetZoom=1;this.handoff=roles.length>7?{u:-6,v:5}:{u:-4.2,v:3.8};this.inbox=new Set();
      this.resize();
    }
    this.selected=selected;this.active=active;this.done=new Set(done);
    if(this.ctx)this.draw();
  }
  setFlow(steps,index){this.stepIndex=index;this.edges=[];steps.slice(0,-1).forEach((step,i)=>{for(const from of step.actors)for(const to of steps[i+1].actors)if(from!==to)this.edges.push({from,to,stage:i});});}
  setFollow(value){this.follow=value;this.onFollow?.(value);}
  changeZoom(delta){this.setFollow(false);this.targetZoom=Math.max(.65,Math.min(2.8,this.targetZoom+delta));}
  center(){this.setFollow(false);this.targetZoom=1;this.pan={x:0,y:0};}
  stopTravel(){if(this.travel){const resolve=this.travel.resolve;this.travel=null;this.people.forEach(p=>{p.walking=false;p.package=false;p.working=false;});resolve(false);}}
  pauseTravel(){this.paused=true;if(this.travel)this.travel.pausedAt=true;}
  resumeTravel(){this.paused=false;if(this.travel)this.travel.pausedAt=false;}
  travelTo(ids,{automatic=false,recipients=[]}={}){
    this.stopTravel();
    this.paused=false;
    const moving=this.people.filter(p=>ids.includes(p.id));
    const source={...this.handoff};
    const routes=moving.map((person,i)=>{
      const [u,v]=this.getLot(person.id),home={u:u+.9,v:v+.8},from={u:person.u,v:person.v};
      const receiving=recipients.filter((_,j)=>j%moving.length===i);
      if(!receiving.length&&recipients.length)receiving.push(recipients[i%recipients.length]);
      const destinations=receiving.map(id=>{const [u,v]=this.getLot(id);return {u:u+.9,v:v+.8};});
      const target=destinations.at(-1)||home,origin=this.inbox?.has(person.id)?home:source;
      const collect=groundRoute(from,origin),deliver=groundRoute(origin,home),outgoing=deliveryRoute(home,destinations);
      const total=collect.distance+deliver.distance+outgoing.distance+6;
      return {person,source:origin,home,from,target,collect,deliver,outgoing,workStart:(collect.distance+deliver.distance)/total,workEnd:(collect.distance+deliver.distance+6)/total,pickup:collect.distance/total,total};
    });
    for(const person of this.people){
      if(ids.includes(person.id)){person.returning=null;continue;}
      const [u,v]=this.getLot(person.id),home={u:u+.9,v:v+.8};
      const path=groundRoute(person,home);person.returning=path.distance>.05?{path,progress:0}:null;
    }
    if(this.reduced.matches&&!automatic){routes.forEach(r=>Object.assign(r.person,r.target));this.handoff={...(routes.at(-1)?.target||source)};this.inbox=new Set(recipients);return Promise.resolve(true);}
    const routeDuration=Math.max(6000,...routes.map(r=>(r.total-6)*260+2000));
    return new Promise(resolve=>{this.travel={routes,recipients,resolve,elapsed:0,progress:0,phase:'transfer',pausedAt:false,duration:this.reduced.matches?1800:routeDuration};});
  }
  animate(now){
    const dt=this.lastFrame?Math.min(50,Math.max(0,now-this.lastFrame)):0;this.lastFrame=now;
    if(!this.paused)this.time+=dt*this.speed;
    this.zoom=this.reduced.matches?this.targetZoom:lerp(this.zoom,this.targetZoom,1-Math.exp(-dt/(this.follow?450:140)));
    if(this.travel&&!this.travel.pausedAt){
      const t=this.travel;t.elapsed+=dt*this.speed;t.progress=Math.min(1,t.elapsed/t.duration);
      const workStart=Math.max(...t.routes.map(r=>r.workStart)),workEnd=Math.max(...t.routes.map(r=>r.workEnd));
      t.phase=t.progress<workStart?'transfer':t.progress<workEnd?'work':'result';
      for(const r of t.routes){
        let pos;
        if(t.progress<r.workStart){
          const distance=t.progress*r.total;
          pos=distance<r.collect.distance?routePoint(r.collect,distance/Math.max(.001,r.collect.distance)):routePoint(r.deliver,(distance-r.collect.distance)/Math.max(.001,r.deliver.distance));
        }else if(t.progress<r.workEnd){pos=r.home;}
        else{pos=routePoint(r.outgoing,(t.progress-r.workEnd)/Math.max(.001,1-r.workEnd));}
        const delta=iso(pos.u-r.person.u,pos.v-r.person.v);
        if(Math.abs(delta.x)>.001)r.person.facing=delta.x>0?1:-1;
        r.person.walking=Math.hypot(pos.u-r.person.u,pos.v-r.person.v)>.0001;
        if(!this.reduced.matches)Object.assign(r.person,pos);
        r.packet={u:r.person.u,v:r.person.v};
        r.person.package=t.progress>=r.pickup;r.person.working=t.progress>=r.workStart&&t.progress<r.workEnd;
      }
      for(const person of this.people){
        const trip=person.returning;if(!trip||this.reduced.matches)continue;
        trip.progress=Math.min(1,trip.progress+dt*this.speed*.0028/trip.path.distance);
        const pos=routePoint(trip.path,trip.progress),dx=iso(pos.u-person.u,pos.v-person.v).x;
        if(Math.abs(dx)>.001)person.facing=dx>0?1:-1;
        Object.assign(person,pos);person.walking=trip.progress<1;person.package=false;person.working=false;
        if(trip.progress>=1)person.returning=null;
      }
      this.onProgress(t.progress,t.phase);
      if(t.progress>=1){for(const r of t.routes){Object.assign(r.person,r.target);r.person.walking=false;r.person.package=false;r.person.working=false;}this.handoff={...t.routes.at(-1)?.target||this.handoff};this.inbox=new Set(t.recipients);this.travel=null;t.resolve(true);}
    }
    if(this.follow&&this.active.length){
      const points=this.active.flatMap(id=>{const person=this.people.find(p=>p.id===id),[u,v]=this.getLot(id),home=iso(u,v),p=person?iso(person.u,person.v):home;return [{x:home.x-64,y:home.y-128},{x:home.x+64,y:home.y+45},{x:p.x-25,y:p.y-45},{x:p.x+25,y:p.y+15}];});
      const xs=points.map(p=>p.x),ys=points.map(p=>p.y),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
      const fit=Math.min((this.width-30)/Math.max(220,Math.max(...xs)-Math.min(...xs)),(this.height-30)/Math.max(180,Math.max(...ys)-Math.min(...ys)));
      this.targetZoom=Math.max(1,Math.min(2.8,fit/this.baseScale));
      const ease=this.reduced.matches?1:1-Math.exp(-dt/450);
      this.camera.x=lerp(this.camera.x,-cx*this.scale,ease);this.camera.y=lerp(this.camera.y,-cy*this.scale+(this.height/2-this.height*.55),ease);
    }
    if(!this.follow){const ease=this.reduced.matches?1:1-Math.exp(-dt/300);this.camera.x=lerp(this.camera.x,0,ease);this.camera.y=lerp(this.camera.y,0,ease);}
    if(this.visible&&this.ctx)this.draw();
    requestAnimationFrame(this.animate);
  }
  poly(points,fill,stroke){const c=this.ctx;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=.7;c.stroke();}}
  line(points,color,width=1){const c=this.ctx;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke();}
  ellipse(x,y,rx,ry,color){const c=this.ctx;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=color;c.fill();}
  tile(u,v,fill,size=.5){const points=[iso(u-size,v-size),iso(u+size,v-size),iso(u+size,v+size),iso(u-size,v+size)];this.poly(points.map(p=>[p.x,p.y]),fill);}
  draw(){
    const c=this.ctx,w=this.width,h=this.height,s=this.scale;if(w<40||h<100)return;c.setTransform(this.dpr,0,0,this.dpr,0,0);c.clearRect(0,0,w,h);
    c.translate(w/2+this.pan.x+this.camera.x,h*.55+this.pan.y+this.camera.y);c.scale(s,s);
    const radius=this.radius,edge=Math.floor(radius),corners=[iso(-radius,-radius),iso(radius,-radius),iso(radius,radius),iso(-radius,radius)];
    this.ellipse(5,58,radius*65,radius*30,'#203c2810');
    this.poly(corners.map(p=>[p.x,p.y+16]),'#bdcdbb');
    this.poly(corners.map(p=>[p.x,p.y]),'#e4eddd','#d0decb');
    for(let u=-edge;u<=edge;u++)for(let v=-edge;v<=edge;v++){
      if(Math.abs(u)===edge||Math.abs(v)===edge)this.tile(u,v,'#e9e8d4',.39);
      else if((u*13+v*7)%5===0)this.tile(u,v,'#d8e6d1',.49);
      if(u===0||v===0)this.tile(u,v,'#ede9d7',.49);
    }
    // The movement corridors sit between lots rather than running through buildings.
    const streetsU=new Set(this.roles.map(id=>this.getLot(id)[0]+1.45)),streetsV=new Set(this.roles.map(id=>this.getLot(id)[1]+1.45));
    for(const u of streetsU){const a=iso(u,-edge+.7),b=iso(u,edge-.7);this.line([[a.x,a.y],[b.x,b.y]],'#eae7d4',15);}
    for(const v of streetsV){const a=iso(-edge+.7,v),b=iso(edge-.7,v);this.line([[a.x,a.y],[b.x,b.y]],'#eae7d4',15);}
    // Each workshop has its own paved approach to the shared paths.
    for(const id of this.roles){const [u,v]=this.getLot(id);for(let x=Math.min(0,u);x<=Math.max(0,u);x++)this.tile(x,v+1,'#eae7d4',.32);}
    this.flow();
    if(this.travel&&!this.reduced.matches){
      for(const r of this.travel.routes){
        if(!r.person.walking)continue;
        const path=this.travel.progress<r.pickup?r.collect:this.travel.progress<r.workStart?r.deliver:r.outgoing;
        this.ctx.setLineDash([3,6]);this.line(path.map(p=>{const v=iso(p.u,p.v);return[v.x,v.y];}),'#b6935640',1);this.ctx.setLineDash([]);
      }
    }
    const trees=this.roles.length>7?[[-6,-5],[2,-5],[-6,4],[6,4]]:this.roles.length===3?[[-3.4,-2.8],[.8,-3.4],[3.3,2.7],[-2.8,3.4]]:[[-4,-4],[2,-4],[-4,3],[4,3]];
    const objects=trees.map(([u,v],i)=>({depth:u+v,draw:()=>this.tree(u,v,i)}));
    for(const id of this.roles){const [u,v]=this.getLot(id);objects.push({depth:u+v,draw:()=>this.building(id,u,v)});}
    for(const person of this.people)objects.push({depth:person.u+person.v+.1,draw:()=>this.person(person)});
    objects.sort((a,b)=>a.depth-b.depth).forEach(o=>o.draw());
    const labeled=this.width<510?new Set([this.selected,this.active[0]]):this.roles.length>7?new Set([this.selected,...this.active.slice(0,3)]):new Set(this.roles);
    for(const id of this.roles){const [u,v]=this.getLot(id),p=iso(u,v);if(!labeled.has(id))continue;this.label(this.names[id],p.x,p.y-112,this.active.includes(id));}
    c.setTransform(this.dpr,0,0,this.dpr,0,0);

  }
  tree(u,v,index){const p=iso(u,v),c=this.ctx;this.ellipse(p.x+3,p.y+4,14,6,'#7b91672a');c.fillStyle='#aa9b77';c.fillRect(p.x-2,p.y-22,4,25);this.ellipse(p.x,p.y-30,14,19,index%2?'#97b18b':'#a8be90');this.ellipse(p.x-5,p.y-34,8,12,index%2?'#a5bf96':'#b7caa2');}
  flow(){
    const c=this.ctx,seen=new Set();
    for(const edge of [...this.edges].sort((a,b)=>Math.abs(a.stage-this.stepIndex)-Math.abs(b.stage-this.stepIndex))){
      if(this.roles.length>5&&edge.stage!==this.stepIndex&&edge.stage!==this.stepIndex-1)continue;
      const key=edge.from+':'+edge.to;if(seen.has(key))continue;seen.add(key);
      const a=this.getLot(edge.from),b=this.getLot(edge.to),path=groundRoute({u:a[0]+1.45,v:a[1]+1.45},{u:b[0]+1.45,v:b[1]+1.45});
      const current=edge.stage===this.stepIndex,done=edge.stage<this.stepIndex;
      this.line(path.map(p=>{const q=iso(p.u,p.v);return[q.x,q.y];}),current?'#b68b4d80':done?'#5c8c7c75':'#7d9c8b40',current?2.5:1.6);
      const tip=routePoint(path,.8),prior=routePoint(path,.76),t=iso(tip.u,tip.v),f=iso(prior.u,prior.v),angle=Math.atan2(t.y-f.y,t.x-f.x),size=Math.min(9,4/this.scale);
      this.poly([[t.x,t.y],[t.x-Math.cos(angle-.6)*size,t.y-Math.sin(angle-.6)*size],[t.x-Math.cos(angle+.6)*size,t.y-Math.sin(angle+.6)*size]],current?'#ae8143':'#70958280');
      if(this.travel&&!this.paused&&!this.reduced.matches&&((current&&this.travel.phase==='result')||(edge.stage===this.stepIndex-1&&this.travel.phase==='transfer'))){const moving=routePoint(path,(this.time/1800)%1),q=iso(moving.u,moving.v);this.ellipse(q.x,q.y,3/this.scale,2/this.scale,'#bc873c');}
    }
  }
  building(id,u,v){
    const {x,y}=iso(u,v),c=this.ctx,[color,light]=palette[id]||palette.plan,active=this.active.includes(id),selected=this.selected===id,working=this.people.find(p=>p.id===id)?.working;
    this.ellipse(x+6,y+16,57,23,'#264e3514');
    this.poly([[x-50,y],[x,y+25],[x+50,y],[x,y-25]],active?'#e7d8b7':selected?'#c9ddcd':'#d0decb');
    this.poly([[x-50,y-4],[x,y+21],[x+50,y-4],[x,y-29]],'#fffdf2','#b9cebb');
    if(active){c.save();c.setLineDash([5,4]);this.poly([[x-54,y-4],[x,y+24],[x+54,y-4],[x,y-32]],null,'#b17f35');c.restore();}
    // Open workstations: the silhouette and equipment identify the job.
    const table=()=>{
      this.line([[x-30,y-8],[x-30,y+7]],'#8f9f88',4);this.line([[x+29,y-8],[x+29,y+7]],'#8f9f88',4);
      this.poly([[x-39,y-18],[x,y+1],[x+39,y-18],[x,y-37]],light,color);
      this.poly([[x-39,y-18],[x,y+1],[x,y+7],[x-39,y-12]],color);
    };
    const screen=(xx,yy,w=35,h=25)=>{c.fillStyle='#324f49';c.beginPath();c.roundRect(xx-w/2,yy-h,w,h,4);c.fill();c.fillStyle='#d5e6d9';c.fillRect(xx-w/2+3,yy-h+3,w-6,h-6);this.line([[xx,yy],[xx,yy+7]],'#6c8c7e',3);};
    const progress=working?this.reduced.matches?1:(Math.sin(this.time/380)+1)/2:0;
    if(id==='lecture'||id==='export'){
      this.poly([[x-29,y-7],[x+5,y+10],[x+5,y-46],[x-29,y-63]],color);
      this.poly([[x+5,y+10],[x+35,y-5],[x+35,y-61],[x+5,y-46]],light);
      this.poly([[x-29,y-63],[x+5,y-46],[x+35,y-61],[x+1,y-78]],'#f7fbef',color);
      if(id==='lecture'){
        this.poly([[x-21,y-48],[x-2,y-39],[x-2,y-19],[x-21,y-28]],'#f5f0d7');
        const sy=y-42+progress*13;this.line([[x-23,sy],[x,sy+11]],'#be914a',3);
        this.line([[x+12,y-34],[x+27,y-42]],'#759f91',2);
      }else{
        this.poly([[x-21,y-14],[x+1,y-3],[x+1,y+3],[x-21,y-8]],'#2f4d45');
        this.poly([[x-17,y-14-progress*5],[x+1,y-5-progress*5],[x+1,y+10],[x-17,y+1]],'#fff8dc','#b5b79e');
      }
    }else if(id==='data'||id==='ops'||id==='security'){
      this.poly([[x-28,y-7],[x,y+7],[x,y-57],[x-28,y-71]],color);this.poly([[x,y+7],[x+28,y-7],[x+28,y-71],[x,y-57]],light);this.poly([[x-28,y-71],[x,y-57],[x+28,y-71],[x,y-85]],'#fafcf2');
      if(id==='data'){for(let i=0;i<4;i++){this.line([[x+6,y-48+i*12],[x+21,y-55+i*12]],'#698b7b',4);this.ellipse(x+23,y-53+i*12,2,2,working&&i===Math.floor(progress*3)?'#d4a454':'#91bda3');}}
      else if(id==='security'){this.poly([[x-18,y-53],[x-4,y-46],[x-4,y-25],[x-13,y-17],[x-23,y-33],[x-23,y-48]],'#f6e5ad');this.line([[x-20,y-37],[x-15,y-30],[x-8,y-38]],color,2);}
      else{this.line([[x-20,y-30],[x-8,y-24],[x-8,y-48]],'#fff1ca',3);this.line([[x-15,y-42],[x-8,y-48],[x-2,y-36]],'#fff1ca',3);}
    }else{
      table();
      if(['code','test','perf','eval'].includes(id)){
        screen(x,y-33,43,29);
        if(id==='code'){c.font='bold 14px monospace';c.textAlign='center';c.fillStyle='#36685c';c.fillText('{ }',x,y-41);}
        else if(id==='perf'){this.line([[x-16,y-38],[x-9,y-45],[x-2,y-41],[x+4,y-54+progress*5],[x+16,y-49]],'#b88c3e',2);}
        else{for(let i=0;i<3;i++){this.line([[x-14,y-54+i*7],[x-11,y-51+i*7],[x-7,y-56+i*7]],color,1.8);this.line([[x-3,y-53+i*7],[x+14,y-53+i*7]],'#7f9d8b',1.5);}}
        this.poly([[x-15,y-19],[x+2,y-11],[x+20,y-20],[x+3,y-28]],'#a9bdaa');
      }else if(id==='art'){
        const lift=working?Math.sin(this.time/600)*2:0,yy=y-48+lift;
        this.poly([[x-19,yy],[x,yy+10],[x+19,yy],[x,yy-11]],'#d6c6df',color);this.poly([[x-19,yy],[x,yy+10],[x,yy+31],[x-19,yy+20]],color);this.poly([[x,yy+10],[x+19,yy],[x+19,yy+20],[x,yy+31]],'#bba8c7');
        this.line([[x-28,y-43],[x-28,y-70]],'#c5a262',3);this.ellipse(x-28,y-71,4,4,'#e1ba76');
      }else if(id==='rech'){
        for(let i=0;i<3;i++)this.poly([[x-28+i*8,y-23+i*3],[x-22+i*8,y-20+i*3],[x-22+i*8,y-52+i*3],[x-28+i*8,y-55+i*3]],[color,'#bd9b6d','#7d9c91'][i]);
        c.strokeStyle='#55776b';c.lineWidth=3;c.beginPath();c.arc(x+14,y-36,10,0,Math.PI*2);c.stroke();this.line([[x+20,y-29],[x+29,y-19]],'#55776b',4);
      }else if(id==='plan'||id==='arch'||id==='design'){
        this.poly([[x-30,y-38],[x+26,y-11],[x+26,y-53],[x-30,y-80]],'#f8f6e8',color);
        if(id==='design'){this.poly([[x-22,y-66],[x+17,y-47],[x+17,y-25],[x-22,y-44]],light,color);this.line([[x-17,y-57],[x+10,y-44]],color,2);}
        else{for(let j=0;j<3;j++){const xx=x-19+j*15,yy=y-57+j*7;this.line([[xx,yy],[xx,yy+14]],color,2);c.fillStyle=j===1?'#d8ae68':color;c.fillRect(xx-4,yy-8,9,7);c.fillRect(xx-4,yy+13,9,7);}this.line([[x-19,y-46],[x+11,y-32]],color,2);}
      }else if(id==='tri'){
        for(let j=0;j<3;j++){const xx=x-24+j*18,yy=y-29+j*8;this.poly([[xx,yy],[xx+12,yy+6],[xx+12,yy+17],[xx,yy+11]],[color,'#c9a264','#8aa798'][j]);this.line([[xx+2,yy-3-progress*4],[xx+10,yy+1-progress*4]],'#fff9e8',3);}
      }else{
        this.poly([[x-25,y-27],[x+5,y-12],[x+25,y-23],[x-5,y-38]],'#fffae9','#bdc6ad');
        for(let j=0;j<3;j++)this.line([[x-15,y-27+j*5],[x+2,y-19+j*5]],'#8ea58f',1.5);
        if(id==='rel'){this.line([[x+6,y-37],[x+13,y-29],[x+27,y-43]],'#578477',4);}
        else{this.line([[x+14,y-18],[x+28,y-44-progress*3]],'#af8350',4);this.ellipse(x+28,y-46,5,3,'#e2c482');}
      }
    }
    // A compact numbered badge ties the miniature to the accessible role roster.
    const badgeX=x+40,badgeY=y-44,number=this.roles.indexOf(id)+1;
    this.ellipse(badgeX,badgeY,10,10,active?'#ead09f':light);c.font='bold 11px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#203d36';c.fillText(String(number),badgeX,badgeY);c.textBaseline='alphabetic';
    if(working){for(let j=0;j<3;j++)this.ellipse(x-7+j*7,y+14,2,2,(Math.floor(this.time/230)%3===j||this.reduced.matches)?'#bb893b':'#d2d7c3');}
  }
  person(person){
    const p=iso(person.u,person.v),c=this.ctx,walking=person.walking&&!this.reduced.matches&&!this.paused;
    c.save();c.translate(p.x,p.y);const size=person.portrait?1.2:Math.max(1,.78/this.scale);c.scale(size*(person.facing||1),size);
    const phase=this.time/95+person.phase,bob=walking?Math.abs(Math.sin(phase))*.8:0,x=0,y=-bob,[coat]=palette[person.id]||palette.plan;
    this.ellipse(x+2,2,7,3,'#3c584e28');
    if(person.id==='lecture'||person.id==='export'){
      c.fillStyle=person.id==='lecture'?'#809db1':'#b79873';c.beginPath();c.roundRect(-8,-23,16,22,3);c.fill();
      c.fillStyle='#edf3e8';c.fillRect(-5,-20,10,10);this.line([[-4,-15],[4,-15]],'#56766e',1);
      if(person.id==='lecture'){const scan=person.working&&!this.reduced.matches?Math.sin(this.time/220)*3:0;this.line([[-5,-15+scan],[5,-15+scan]],'#e8bd64',2);}else c.fillRect(-5,-7,10,3);
      if(person.package){c.fillStyle='#fff6d8';c.fillRect(4,-15,7,10);}
      this.ellipse(-5,1,3,3,'#445e58');this.ellipse(5,1,3,3,'#445e58');c.restore();return;
    }
    c.lineWidth=3;c.strokeStyle='#526c63';c.lineCap='round';const stride=walking?Math.sin(phase)*3:0;
    this.line([[x-2,y-4],[x-3+stride,y+2]],'#526c63',3);this.line([[x+2,y-4],[x+3-stride,y+2]],'#526c63',3);
    c.fillStyle=coat;c.beginPath();c.roundRect(x-5,y-16,10,12,3);c.fill();
    const work=person.working&&!this.paused&&!this.reduced.matches?Math.sin(this.time/140)*1.5:0;
    this.line([[x-5,y-14],[x-7-stride*.4,y-7+work]],'#d9bd8a',2.5);this.line([[x+5,y-14],[x+7+stride*.4,y-7-work]],'#d9bd8a',2.5);
    this.ellipse(x,y-22,5,5.5,'#e7c89c');this.ellipse(x,y-25,6.5,3,person.id==='plan'?'#d1a151':'#536d5d');
    if(['code','arch','ops'].includes(person.id)){c.fillStyle='#dec07d';c.beginPath();c.arc(x,y-25,6,Math.PI,0);c.fill();}
    if(['rel','rech','eval'].includes(person.id)){c.strokeStyle='#354e46';c.lineWidth=1;c.strokeRect(x-3,y-24,3,3);c.strokeRect(x+1,y-24,3,3);}
    if(['red','art','design'].includes(person.id)){c.fillStyle='#f0dfb3';c.fillRect(x-3,y-12,6,7);this.line([[x+5,y-10],[x+10,y-17]],'#a6784c',2);}
    if(person.id==='tri'){c.fillStyle='#cfb278';c.fillRect(x-8,y-13,4,9);}
    if(person.id==='security'){this.poly([[x-3,y-13],[x+3,y-13],[x+3,y-9],[x,y-6],[x-3,y-9]],'#f6e8b7');}
    this.ellipse(x+2,y-22,.7,.7,'#3d544a');
    if(person.package){this.poly([[x+3,y-13],[x+10,y-16],[x+10,y-7],[x+3,y-4]],'#fbf6df','#b6bd9d');this.line([[x+5,y-11],[x+8,y-12]],'#a4ad91',.6);}
    c.restore();
  }
  portrait(canvas,id){canvas.width=88;canvas.height=88;const context=canvas.getContext('2d');if(!context)return;context.setTransform(2,0,0,2,44,68);const original=this.ctx;this.ctx=context;this.person({id,u:0,v:0,phase:0,walking:false,package:false,portrait:true});this.ctx=original;}
  label(text,x,y,active){const c=this.ctx,s=this.scale,ox=this.width/2+this.pan.x+this.camera.x,oy=this.height*.55+this.pan.y+this.camera.y;c.font=`500 ${Math.max(12,12/s)}px system-ui`;const tw=c.measureText(text).width,sx=ox+x*s,sy=oy+y*s;if(sx<0||sx>this.width||sy< -35||sy>this.height+35)return;x=(Math.max(tw*s/2+9,Math.min(this.width-tw*s/2-9,sx))-ox)/s;y=(Math.max(17,Math.min(this.height-17,sy))-oy)/s;const height=23/s;c.fillStyle=active?'#294c40':'#fffff4ed';c.beginPath();c.roundRect(x-tw/2-6/s,y-height/2,tw+12/s,height,4/s);c.fill();c.fillStyle=active?'#fff9e9':'#596b58';c.textAlign='center';c.textBaseline='middle';c.fillText(text,x,y+.5);}
}


const $=id=>document.getElementById(id),key='processarium:v1';
const state={version:1,guide:'publication',selected:'tri',completed:[],met:[],runs:{},language:'fr',speed:1};
let storageAvailable=true,playing=false,busy=false,generation=0,level=0;
let sceneProgress=0,scenePhase='transfer',pack,ui,translationController=null,translationTicket=0;
let cache={};
const automaticPacks=new Map();
function readState(){
  try{
    const raw=JSON.parse(localStorage.getItem(key));if(raw?.version!==1)return;
    state.guide=guides.some(g=>g.id===raw.guide)?raw.guide:'publication';
    state.selected=agents[raw.selected]?raw.selected:'tri';
    state.language=raw.language==='en'?'en':'fr';
    state.speed=[.75,1,1.5,2].includes(raw.speed)?raw.speed:1;
    state.completed=Array.isArray(raw.completed)?[...new Set(raw.completed.filter(id=>guides.some(g=>g.id===id)))]:[];
    const previousEclipse=['plan','rech','design','art','test','code','rel'];
    state.met=Array.isArray(raw.met)?[...new Set(raw.met.filter(id=>agents[id]))]:[...new Set(state.completed.flatMap(id=>id==='eclipse'?previousEclipse:id==='reponse'&&!(raw.runs?.reponse?.revision>=2)?['tri','red','rel']:guides.find(g=>g.id===id).steps.flatMap(s=>s.actors)))];
    for(const g of guides){const r=raw.runs?.[g.id];if(!r)continue;const updated=(r.revision||1)!==(g.revision||1);state.runs[g.id]={step:r.finished?g.steps.length:updated?0:Number.isInteger(r.step)?Math.max(0,Math.min(g.steps.length,r.step)):0,fix:updated?0:Number.isInteger(r.fix)?Math.max(0,Math.min(3,r.fix)):0,input:['scan','text'].includes(r.input)?r.input:'mixed',finished:!!r.finished,revision:g.revision||1};}
  }catch{storageAvailable=false;}
}
readState();
const queryLanguage=new URL(location.href).searchParams.get('lang');
if(['fr','en'].includes(queryLanguage))state.language=queryLanguage;
pack=primaryPack(state.language);ui=pack.ui;
const t=(name,values)=>message(ui,name,values);
const text=(id,value)=>{const el=$(id);if(el.textContent!==String(value))el.textContent=value;};
function save(){try{localStorage.setItem(key,JSON.stringify(state));}catch{storageAvailable=false;}text('storage-note',storageAvailable?ui.storage:ui.storageUnavailable);}
function baseGuide(){return pack.guides.find(g=>g.id===state.guide);}
function run(){return state.runs[state.guide]??={step:0,fix:0,input:'mixed',finished:false,revision:baseGuide().revision||1};}
function duration(seconds){seconds=Math.round(seconds);return seconds<120?seconds+' s':Math.floor(seconds/60)+' min'+(seconds%60?' '+seconds%60+' s':'');}
function guide(){
  const g=baseGuide(),r=run();if(g.id!=='calque'||r.input==='mixed')return g;
  const steps=g.steps.map(s=>({...s})),isText=r.input==='text';
  steps[1].output=isText?ui.pdfTextPath:ui.pdfScanPath;
  steps[2].seconds=isText?48:420;steps[2].effort=steps[2].seconds;
  steps[2].output=isText?ui.pdfTextResult:ui.pdfScanResult;steps[2].resource=isText?ui.pdfTextResource:ui.pdfScanResource;
  return {...g,input:isText?ui.pdfTextInput:ui.pdfScanInput,steps};
}
function roles(g=guide()){return [...new Set(g.steps.flatMap(s=>s.actors))];}
function button(label,fn,className=''){const b=document.createElement('button');b.type='button';b.textContent=label;b.className=className;b.addEventListener('click',fn);return b;}
function firstSentence(value){try{return [...new Intl.Segmenter(pack.locale,{granularity:'sentence'}).segment(value)][0]?.segment.trim()||value;}catch{return value;}}
function nameList(ids){const names=ids.map(id=>pack.agents[id].name);try{return new Intl.ListFormat(pack.locale,{style:'short',type:'conjunction'}).format(names);}catch{return names.join(', ');}}
const world=new World($('world'),Object.fromEntries(Object.entries(pack.agents).map(([id,a])=>[id,a.name])),id=>{state.selected=id;render();save();});
const fullscreen=new SceneFullscreen($('animation-scene'),$('fullscreen-toggle'),()=>ui);
world.onFollow=value=>{$('follow-toggle').setAttribute('aria-pressed',String(value));text('follow-toggle',value?ui.overview:ui.followAction);};
world.speed=state.speed;
level=baseGuide().level;
function pause(){playing=false;world.pauseTravel();}
function cancel(){generation++;busy=false;pause();world.stopTravel();sceneProgress=0;}
function choose(id){if(id===state.guide)return;cancel();state.guide=id;level=baseGuide().level;state.selected=roles()[0];world.center();render(true);save();}
function nextActors(){const g=guide(),r=run();if(r.finished)return[];if(r.step<g.steps.length)return g.steps[r.step].actors;if(r.fix===1)return[['code','red','export','lecture','tri'].find(id=>roles().includes(id))];if(r.fix===2)return[roles().includes('test')?'test':'rel'];return[];}
function fixing(){const r=run();return r.step===guide().steps.length&&(r.fix===1||r.fix===2);}
function needsHuman(){const r=run(),g=guide();return !fixing()&&(r.step===g.steps.length||g.steps[r.step]?.human);}
function renderStatic(){
  document.documentElement.lang=pack.locale;
  let direction='ltr';try{const l=new Intl.Locale(pack.locale);direction=l.getTextInfo?.().direction||l.textInfo?.direction||(['ar','fa','he','ur','ps','sd','ug','yi','dv'].includes(pack.locale.split('-')[0])?'rtl':'ltr');}catch{}
  document.documentElement.dir=direction;document.title=ui.pageTitle;
  document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=ui[el.dataset.i18n]);
  document.querySelectorAll('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',ui[el.dataset.i18nAria]));
  document.querySelectorAll('[data-level]').forEach(b=>b.textContent=ui.levels[Number(b.dataset.level)]);
  document.querySelectorAll('[data-language]').forEach(b=>b.setAttribute('aria-pressed',String(!pack.automatic&&pack.locale===b.dataset.language)));
  text('automatic-warning',ui.automaticWarning);$('automatic-warning').hidden=!pack.automatic;
  $('translation-target').placeholder=ui.languagePlaceholder;
  $('glossary').replaceChildren(...ui.glossary.flatMap(item=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=item.word;dd.textContent=item.meaning;return[dt,dd];}));
  world.names=Object.fromEntries(Object.entries(pack.agents).map(([id,a])=>[id,a.name]));
  text('details-toggle',document.querySelector('main').dataset.details==='true'?ui.hideDetails:ui.showDetails);
  fullscreen.sync();
  world.onFollow(world.follow);
  cache={};
}
function setLanguage(nextPack){pack=nextPack;ui=pack.ui;if(!pack.automatic){state.language=pack.locale;try{const url=new URL(location.href);url.searchParams.set('lang',pack.locale);history.replaceState(null,'',url);}catch{}}renderStatic();render();save();}
function renderStory(){
  const g=guide(),r=run(),n=g.steps.length,gate=r.step===n,actors=nextActors();
  const waiting=!busy&&needsHuman()&&!r.finished;
  text('story-number',t('stepOf',{step:Math.min(r.step+1,n),total:n}));
  text('story-phase',busy?(world.travel?.pausedAt?ui.paused:ui.phaseLabels[scenePhase]):r.finished?ui.teamDone:waiting?ui.humanGate:ui.nextUp);
  text('story-title',r.finished?g.result:fixing()?(r.fix===1?ui.applyFix:ui.verifyAgain):gate?ui.humanGate:g.steps[r.step].name);
  const description=r.finished?ui.catalogFoot:waiting?(gate?ui.finalExplain:ui.humanExplain):fixing()?firstSentence(g.fix):!busy&&r.step===0?ui.beforeStart:firstSentence(g.steps[Math.min(r.step,n-1)].output);
  text('story-text',description);
  const index=Math.min(r.step,n-1);
  text('scene-input',firstSentence(index?g.steps[index-1].output:g.input));
  text('scene-output',firstSentence(fixing()?g.fix:g.steps[index].output));
  text('scene-output-label',r.finished||gate||scenePhase==='result'?ui.outputReady:ui.outputExpected);
  world.actionTitle=fixing()?(r.fix===1?ui.applyFix:ui.verifyAgain):g.steps[index].name;
  text('story-actors',actors.length?ui.who+' '+nameList(actors)+(actors.length>1?' · '+ui.sameTime:''):'');
  text('map-caption',busy?(world.travel?.pausedAt?ui.paused:ui.phaseLabels[scenePhase]+' · '+(fixing()?(r.fix===1?ui.applyFix:ui.verifyAgain):g.steps[Math.min(r.step,n-1)].name)):r.finished?ui.teamDone:waiting?ui.humanGate:ui.ready);
  text('activity-title',r.finished?ui.teamDone:gate&&!fixing()?g.result:fixing()?(r.fix===1?ui.applyFix:ui.verifyAgain):g.steps[index].name);
  text('activity-label',busy?ui.nowLabel:r.finished||gate?ui.outputReady:ui.nextUp);
  const jobsKey=pack.locale+':'+g.id+':'+r.step+':'+r.fix+':'+r.finished;
  if(cache.jobs!==jobsKey){
    $('activity-jobs').replaceChildren(...(r.finished||gate&&!fixing()?[]:actors.map((id,i)=>{
      const li=document.createElement('li'),symbol=document.createElement('span'),content=document.createElement('span'),name=document.createElement('strong'),task=document.createElement('span');
      symbol.className='job-symbol';symbol.textContent=roleVisuals[id];symbol.style.setProperty('--role-color',roleColors[id]);
      name.textContent=pack.agents[id].name;task.textContent=fixing()?(r.fix===1?ui.applyFix:ui.verifyAgain):g.steps[index].tasks[i];content.append(name,task);li.append(symbol,content);return li;
    })));cache.jobs=jobsKey;
  }
  $('motion-note').hidden=!world.reduced.matches;
  $('activity-jobs').dataset.human=String(!!g.steps[index].human);
}
function paintProgress(){
  const g=guide(),r=run(),n=g.steps.length,p=(r.step+(busy&&r.step<n?sceneProgress:0))/n;
  $('progress').style.transform='scaleX('+Math.min(1,p)+')';
  const percentage=String(Math.round(p*100));if($('progress-track').getAttribute('aria-valuenow')!==percentage)$('progress-track').setAttribute('aria-valuenow',percentage);
  $('progress-track').setAttribute('aria-label',t('stepsDone',{step:r.step,total:n}));
  const done=g.steps.slice(0,r.step),factor=[1,2,5,12][level];
  const extraTime=(r.fix===3?36:r.fix===2?24:0)*factor,extraWork=(r.fix===3?48:r.fix===2?32:0)*factor;
  const current=busy&&r.step<n?g.steps[r.step]:null;
  text('elapsed',duration(done.reduce((sum,s)=>sum+s.seconds,0)+extraTime+(current?current.seconds*sceneProgress:0)));
  text('effort',duration(done.reduce((sum,s)=>sum+s.effort,0)+extraWork+(current?current.effort*sceneProgress:0)));
  text('human',done.filter(s=>s.human).length+(r.fix?1:0)+(r.finished?1:0));
}
world.onProgress=(p,phase)=>{sceneProgress=p;if(scenePhase!==phase){scenePhase=phase;renderStory();}paintProgress();};
function render(reset=false){
  const g=guide(),r=run(),n=g.steps.length,gate=r.step===n,active=nextActors(),crew=roles(g),done=g.steps.slice(0,r.step);
  if(!crew.includes(state.selected))state.selected=crew[0];
  document.querySelectorAll('[data-level]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.level)===level)));
  const catalogKey=pack.locale+':'+level+':'+g.id+':'+state.completed.join();
  if(cache.catalog!==catalogKey){
    $('guide-list').replaceChildren(...pack.guides.filter(x=>x.level===level).map((x,i)=>{const b=button('',()=>choose(x.id),'guide-button'+(x.id===g.id?' selected':''));b.setAttribute('aria-pressed',String(x.id===g.id));const num=document.createElement('span');num.className='guide-number';num.textContent=String(i+1).padStart(2,'0');const content=document.createElement('span'),title=document.createElement('strong'),sub=document.createElement('small'),lesson=document.createElement('span');title.textContent=x.title;lesson.className='guide-lesson';lesson.textContent=x.lesson;sub.textContent=t('guideInfo',{steps:x.steps.length,roles:roles(x).length})+(state.completed.includes(x.id)?' · '+ui.completed:'');content.append(title,lesson,sub);b.append(num,content);return b;}));
    $('guide-picker').replaceChildren(...pack.guides.filter(x=>x.level===level).map(x=>{const o=document.createElement('option');o.value=x.id;o.textContent=x.title;o.selected=x.id===g.id;return o;}));cache.catalog=catalogKey;
  }
  text('level-label',ui.levelLabels[level]);text('guide-title',g.title);text('guide-size',t('rolesSteps',{roles:crew.length,steps:n}));
  text('guide-lesson',g.lesson);text('guide-focus',g.focus);text('guide-deliverable',g.deliverable);text('guide-pattern',g.patternLabel);text('transcript-pattern',g.patternLabel);
  text('level-description',ui.subtitles[level]);text('prerequisites',ui.beforeRequirements+(g.requires||ui.defaults[level]));
  text('peak-workers',Math.max(...g.steps.map(s=>s.actors.length)));text('planned-work',duration(g.steps.reduce((sum,s)=>sum+s.effort,0)));
  text('parallel-key',active.length>1?t('parallel',{n:active.length}):'');
  text('next',r.finished?ui.finished:fixing()?(r.fix===1?ui.applyFix:ui.verifyAgain):gate?ui.finishGuide:g.steps[r.step].human?ui.humanAction:r.step===0?ui.start:ui.next);
  $('next').disabled=busy||r.finished||playing;
  $('play').disabled=r.finished||(gate&&!fixing());
  text('play-symbol',playing?'Ⅱ':'▶︎');text('play-text',playing?ui.pause:ui.play);
  $('play').setAttribute('aria-pressed',String(playing));$('play').setAttribute('aria-label',playing?ui.pauseAria:ui.playAria);
  $('speed').value=String(state.speed);
  text('step-status',r.finished?ui.collected:gate?ui.humanGate:t('stepsDone',{step:r.step,total:n}));
  text('document-label',r.finished?g.result:gate&&r.fix?['',ui.backRequested,ui.correctionApplied,ui.correctionChecked][r.fix]:r.step===0?ui.initialRequest:t('outputLabel',{name:g.steps[r.step-1].name}));
  text('document-content',gate&&r.fix?g.fix:r.step===0?g.input:g.steps[r.step-1].output);
  $('correct').hidden=!gate||!!r.fix||r.finished;$('correct').disabled=busy;
  text('resources',(done.length?done.at(-1).resource:ui.subtitles[level])+' '+(done.some(s=>s.actors.length>1)?ui.parallelNote+' ':'')+ui.simulatedNote);
  $('branch').hidden=g.id!=='calque';$('pdf-type').value=r.input;$('pdf-type').disabled=busy||r.step>0;
  const roleKey=pack.locale+':'+g.id;
  if(cache.roles!==roleKey){$('role-list').replaceChildren(...crew.map((id,i)=>{const b=button('',()=>{state.selected=id;render();save();});b.dataset.role=id;b.dataset.symbol=roleVisuals[id];b.dataset.type=roleTypes[id];b.style.setProperty('--role-color',roleColors[id]);b.setAttribute('aria-label',pack.agents[id].name+' · '+ui.typeNames[roleTypes[id]]);const number=document.createElement('span'),name=document.createElement('span');number.className='role-number';number.textContent=i+1;name.textContent=pack.agents[id].name;b.append(number,name);if(roleTypes[id]==='tool'){const kind=document.createElement('small');kind.textContent=ui.toolLegend;b.append(kind);}return b;}));cache.roles=roleKey;}
  $('role-list').querySelectorAll('button').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.role===state.selected));b.dataset.relevant=String(crew.length<=5||active.includes(b.dataset.role)||b.dataset.role===state.selected);b.dataset.active=String(busy&&active.includes(b.dataset.role));});
  text('role-detail',pack.agents[state.selected].name+' · '+ui.typeNames[roleTypes[state.selected]]+' — '+pack.agents[state.selected].detail);
  const boardKey=pack.locale+':'+g.id;
  if(cache.board!==boardKey){$('storyboard').replaceChildren(...g.steps.map((step,i)=>{const li=document.createElement('li'),title=document.createElement('strong'),description=document.createElement('p'),meta=document.createElement('span');li.dataset.step=i;title.textContent=(i+1)+'. '+step.name;description.textContent=firstSentence(step.output);meta.className='step-meta';meta.textContent=step.human?ui.humanLegend:step.actors.length>1?t('parallel',{n:step.actors.length}):pack.agents[step.actors[0]].name;li.append(title,meta,description);return li;}));cache.board=boardKey;}
  $('storyboard').querySelectorAll('li').forEach((li,i)=>{li.classList.toggle('is-current',!r.finished&&i===Math.min(r.step,n-1));if(!r.finished&&i===Math.min(r.step,n-1))li.setAttribute('aria-current','step');else li.removeAttribute('aria-current');li.classList.toggle('is-done',i<r.step);});
  const pathKey=pack.locale+':'+g.id+':'+r.step;
  if(cache.path!==pathKey){$('process-path').replaceChildren(...g.steps.map((s,i)=>{const el=document.createElement('span');el.className='path-step'+(i<r.step?' done':i===r.step?' current':'');el.textContent=(i<r.step?'✓ ':String(i+1)+'. ')+s.name;return el;}));cache.path=pathKey;}
  text('source-note',g.source?ui.sourceReal:ui.sourceFiction);$('source-link').hidden=!g.source;if(g.source)$('source-link').href='https://github.com/mativ117/'+g.source+'/blob/main/README.md';
  world.setView(crew,state.selected,active,done.flatMap(s=>s.actors),reset);
  world.setFlow(g.steps,r.step);
  if(reset&&r.step>0&&active.length){world.inbox=new Set(active);const [u,v]=world.getLot(active.at(-1));world.handoff={u:u+.9,v:v+.8};}
  if(reset&&crew.length>5&&world.width<700)world.setFollow(true);
  renderStory();paintProgress();renderCollection();renderInventory();
}
function renderCollection(){
  text('collection-count',state.completed.length);text('collection-summary',t('collectionSummary',{done:state.completed.length,total:pack.guides.length,met:state.met.length,roles:Object.keys(pack.agents).length}));
  const collectionKey=pack.locale+':'+state.completed.join()+':'+state.met.join();if(cache.collection===collectionKey)return;cache.collection=collectionKey;
  $('collected-agents').replaceChildren(...Object.entries(pack.agents).map(([id,a])=>{const unlocked=state.met.includes(id),el=document.createElement('div');el.className='agent-card'+(unlocked?'':' locked');const portrait=document.createElement(unlocked?'canvas':'span');portrait.className='agent-portrait';if(unlocked)world.portrait(portrait,id);else portrait.textContent='?';portrait.setAttribute('aria-hidden','true');const name=document.createElement('span');name.textContent=a.name;el.append(portrait,name);return el;}));
  $('collection-guides').replaceChildren(...pack.guides.map(g=>{const b=button('',()=>{$('collection-dialog').close();choose(g.id);});const name=document.createElement('span'),status=document.createElement('span');name.textContent=g.title;status.textContent=state.completed.includes(g.id)?ui.completeStatus:ui.discover;b.append(name,status);return b;}));
}
async function advance(){
  if(busy||run().finished)return;
  const g=guide(),r=run(),n=g.steps.length,atGate=r.step===n,fix=fixing();
  if(atGate&&!fix){r.finished=true;if(!state.completed.includes(g.id))state.completed.push(g.id);state.met=[...new Set([...state.met,...roles(g)])];pause();render();save();return;}
  const ticket=++generation;busy=true;sceneProgress=0;scenePhase='transfer';
  const following=!fix&&r.step+1<n?g.steps[r.step+1].actors:[];
  const moving=world.travelTo(nextActors(),{automatic:playing,recipients:following});render();
  const moved=await moving;if(ticket!==generation||!moved)return;
  if(fix)r.fix++;else r.step++;
  busy=false;sceneProgress=0;
  if(r.step===n&&!fixing()||r.finished)pause();
  render();save();
  // Start the following scene in the same frame; there is no inter-scene timer.
  if(playing)void advance();
}
$('next').addEventListener('click',()=>{pause();void advance();});
$('play').addEventListener('click',()=>{if(playing){pause();render();return;}if(run().finished)return;if(!busy&&run().step===guide().steps.length&&!fixing())return;playing=true;world.resumeTravel();render();if(!busy)void advance();});
$('replay').addEventListener('click',()=>{cancel();const input=run().input;state.runs[state.guide]={step:0,fix:0,input,finished:false,revision:baseGuide().revision||1};render(true);save();});
$('correct').addEventListener('click',()=>{pause();run().fix=1;render();save();});
$('speed').addEventListener('change',e=>{state.speed=Number(e.target.value);world.speed=state.speed;save();});
for(const b of document.querySelectorAll('[data-level]'))b.addEventListener('click',()=>choose(pack.guides.find(g=>g.level===Number(b.dataset.level)).id));
$('guide-picker').addEventListener('change',e=>choose(e.target.value));
$('pdf-type').addEventListener('change',e=>{if(!busy&&run().step===0){run().input=e.target.value;render();save();}});
$('details-toggle').addEventListener('click',()=>{const main=document.querySelector('main'),open=main.dataset.details!=='true';main.dataset.details=String(open);$('details-toggle').setAttribute('aria-expanded',String(open));text('details-toggle',open?ui.hideDetails:ui.showDetails);});
$('zoom-in').addEventListener('click',()=>world.changeZoom(.15));$('zoom-out').addEventListener('click',()=>world.changeZoom(-.15));$('zoom-reset').addEventListener('click',()=>world.center());
$('follow-toggle').addEventListener('click',()=>{world.pan={x:0,y:0};if(world.follow)world.center();else world.setFollow(true);});
$('collection-toggle').addEventListener('click',()=>{pause();render();save();$('collection-dialog').showModal();});$('close-collection').addEventListener('click',()=>$('collection-dialog').close());
for(const b of document.querySelectorAll('[data-language]'))b.addEventListener('click',()=>setLanguage(primaryPack(b.dataset.language)));
function cancelTranslation(){translationTicket++;translationController?.abort();translationController=null;$('generate-language').disabled=false;text('translation-status',ui.translationCancelled);}
$('more-languages').addEventListener('click',()=>{pause();render();text('translation-status',typeof globalThis.Translator?.availability==='function'?'':ui.translationUnavailable);$('language-dialog').showModal();});
$('close-language').addEventListener('click',()=>{cancelTranslation();$('language-dialog').close();});
$('cancel-translation').addEventListener('click',()=>{cancelTranslation();$('language-dialog').close();});
$('language-dialog').addEventListener('cancel',cancelTranslation);
$('translation-form').addEventListener('submit',async e=>{
  e.preventDefault();cancelTranslation();const ticket=translationTicket,controller=new AbortController();translationController=controller;
  const target=$('translation-target').value.trim();$('generate-language').disabled=true;text('translation-status',ui.translationPreparing);
  const timeout=setTimeout(()=>controller.abort(),300000);
  try{
    const translated=automaticPacks.get(target)||await generateLanguage(target,{signal:controller.signal,onDownload:()=>text('translation-status',ui.translationDownloading),onProgress:(done,total)=>text('translation-status',t('translationProgress',{done,total}))});
    if(ticket!==translationTicket||controller.signal.aborted)return;
    automaticPacks.set(target,translated);setLanguage(translated);$('language-dialog').close();
  }catch(error){if(ticket!==translationTicket)return;const kind=controller.signal.aborted?'Cancelled':error.message==='invalid'?'Invalid':error.message==='unsupported'?'Unsupported':error.message==='unavailable'?'Unavailable':'Failed';text('translation-status',ui['translation'+kind]);}
  finally{clearTimeout(timeout);if(ticket===translationTicket){translationController=null;$('generate-language').disabled=false;}}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();render();}});
renderStatic();render(true);save();

function renderInventory(){
  const g=guide(),r=run(),index=Math.min(r.step,g.steps.length-1),ids=nextActors();
  const profile=resourceProfile(g,index,{input:r.input,actors:ids.length?ids:g.steps[index].actors});
  if(fixing()){profile.tools=r.fix===1?(roles().includes('code')?['code']:g.id==='calque'?['comparison','word']:g.id==='reponse'?['checklist']:['model']):(roles().includes('test')?['test']:g.id==='calque'?['validation']:['model']);profile.workSeconds=(r.fix===1?32:16)*[1,2,5,12][level];profile.quantities=null;profile.human=false;profile.modelRequests=profile.tools.includes('model')?1:['calque','reponse'].includes(g.id)?0:null;}
  const parts=[profile.agents===1?ui.agentOne:t('agentCount',{n:profile.agents}),profile.tools.length===1?ui.toolOne:t('toolCount',{n:profile.tools.length})];if(profile.toolRoles)parts.push(profile.toolRoles===1?ui.toolRoleOne:t('toolRoleCount',{n:profile.toolRoles}));
  if(profile.quantities)parts.push(ui.pageQuantity+': '+profile.quantities.pages,'OCR: '+profile.quantities.ocrPages);
  text('resource-summary',parts.join(' · '));
  $('resource-roles').replaceChildren(...(ids.length?ids:g.steps[index].actors).map(id=>{const el=document.createElement('p');el.dataset.type=roleTypes[id];el.textContent=roleVisuals[id]+' '+pack.agents[id].name+' · '+ui.typeNames[roleTypes[id]];return el;}));
  $('resource-tools').replaceChildren(...profile.tools.map(id=>{const el=document.createElement('span');el.className='tool-tag';el.textContent=ui.toolNames[id];return el;}));
  const values=[[ui.workQuantity,profile.workSeconds]];if(profile.modelRequests!==null)values.push([ui.modelRequests,profile.modelRequests]);if(profile.quantities)values.push([ui.pageQuantity,profile.quantities.pages],[ui.ocrQuantity,profile.quantities.ocrPages],[ui.textQuantity,profile.quantities.textPages]);
  $('resource-quantities').replaceChildren(...values.flatMap(([label,value])=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=String(value);return[dt,dd];}));
  text('resource-hardware',(profile.hardware.length?ui.hardwareLabel+profile.hardware.map(id=>ui.hardwareNames[id]).join(', ')+'. ':'')+ui.hardwareUnknown+(profile.human?' '+ui.humanRequired:''));
}

})();
