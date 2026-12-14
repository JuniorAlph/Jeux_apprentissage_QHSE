(function () {
  const competencies = [
    "Connaître", "Identifier", "Analyser", "Évaluer", "Prévenir",
    "Intervenir", "Contrôler et améliorer"
  ];

  const sectorProfiles = {
    industrie: {
      name: "Industrie",
      process: "l'atelier de fabrication et de maintenance",
      riskFocus: "En atelier, les risques mécaniques et électriques se maîtrisent par des protections adaptées et une consignation vérifiée. Pour les produits de nettoyage, consulter les consignes et la FDS, maintenir l'étiquetage et éviter l'exposition. Réduire le bruit et les manutentions à la source avant de compléter par des EPI adaptés.",
      operationsFocus: "Avant une maintenance, identifier chaque énergie, consigner selon la procédure du site et vérifier l'état sûr. Pour un point chaud ou un espace confiné, évaluer les dangers, obtenir les autorisations prévues, maîtriser la coactivité et préparer l'alerte avant de commencer.",
      task: "intervention sur une presse de production",
      hazard: "le mouvement des organes et le redémarrage inattendu de la presse",
      exposed: "l'opérateur et le technicien de maintenance présents dans la zone",
      harm: "l'écrasement ou l'amputation d'un membre",
      control: "consigner toutes les énergies, vérifier l'absence d'énergie et empêcher le redémarrage",
      response: "arrêter l'intervention, empêcher l'accès à la zone et alerter le responsable selon la procédure",
      audit: [
        "Le dispositif de consignation est identifié et disponible au poste.",
        "L'arrêt d'urgence et les protecteurs sont présents et fonctionnels.",
        "Les interventions sont réalisées après consignation et vérification d'absence d'énergie.",
        "Les produits chimiques sont étiquetés et accompagnés de leurs consignes de sécurité.",
        "Les circulations piétons-engins sont séparées et dégagées."
      ],
      situations: [
        "un protecteur de presse retiré pendant un réglage",
        "une consignation incomplète avant une opération de maintenance",
        "une fuite d'huile qui rend le sol glissant près d'une machine",
        "un chariot élévateur circulant dans une allée fréquentée par les piétons",
        "un bidon de produit de nettoyage sans étiquette dans l'atelier"
      ],
      incidents: [
        "un presque-accident lors du redémarrage d'une machine pendant un réglage",
        "une chute de plain-pied près d'un équipement présentant une fuite",
        "un heurt évité de justesse entre un chariot et un piéton",
        "une projection de produit lors d'un transvasement non préparé",
        "une blessure à la main pendant une intervention de maintenance"
      ],
      ppe: "lunettes, protections auditives ou gants adaptés au risque après étude du poste"
    },
    btp: {
      name: "BTP",
      process: "un chantier de construction et de rénovation",
      riskFocus: "Sur chantier, traiter en priorité les chutes de hauteur, l'instabilité des fouilles et la coactivité avec les engins. Repérer les réseaux électriques avant travaux, réduire les poussières et le bruit, et organiser les manutentions avec des aides mécaniques lorsque c'est possible.",
      operationsFocus: "Pour un travail en hauteur, préférer un poste protégé collectivement et vérifier les accès. Pour une fouille, un point chaud ou un levage, préparer les autorisations et le balisage, vérifier les conditions réelles et coordonner les entreprises avant toute reprise.",
      task: "travail en hauteur sur un plancher de chantier",
      hazard: "la chute depuis une rive non protégée ou une ouverture",
      exposed: "les compagnons, intérimaires et sous-traitants qui travaillent ou circulent à proximité",
      harm: "une fracture grave, un traumatisme ou un décès",
      control: "privilégier un accès et un poste de travail sûrs, puis installer une protection collective conforme avant l'intervention",
      response: "arrêter le travail en hauteur, interdire l'accès à la zone et prévenir l'encadrement du chantier",
      audit: [
        "Les rives et trémies sont protégées par des dispositifs collectifs adaptés.",
        "Les accès aux échafaudages sont sûrs et leur montage a été vérifié.",
        "Les circulations et zones de levage sont balisées et séparées.",
        "Les réseaux enterrés et aériens sont repérés avant le démarrage des travaux.",
        "Les équipements et accessoires de levage sont identifiés et contrôlés avant usage."
      ],
      situations: [
        "une trémie ouverte sans protection ni balisage",
        "un échafaudage utilisé sans vérification après modification",
        "une fouille dont les parois ne sont pas sécurisées",
        "une charge suspendue au-dessus d'une zone de circulation",
        "un travail par point chaud à proximité de matériaux combustibles"
      ],
      incidents: [
        "un outil tombé d'un plancher de travail vers une zone occupée",
        "un presque-accident au bord d'une trémie ouverte",
        "un début d'effondrement dans une fouille après des intempéries",
        "un heurt évité sous une charge déplacée par une grue",
        "un départ de feu pendant une opération de découpe"
      ],
      ppe: "casque, chaussures adaptées et protection antichute si le risque résiduel le justifie"
    },
    agricole: {
      name: "Agriculture",
      process: "une exploitation agricole et ses travaux saisonniers",
      riskFocus: "Les risques mécaniques des tracteurs et outils, les expositions aux produits phytopharmaceutiques, le bruit et les vibrations demandent des mesures adaptées à la tâche. Lire l'étiquette et la FDS, prévenir la dérive des produits, organiser les manutentions et tenir les personnes à distance des engins.",
      operationsFocus: "Avant un dégagement d'outil, arrêter et immobiliser l'ensemble puis vérifier l'absence de mouvement. Une entrée en silo exige une évaluation spécifique, une organisation de l'accès, une surveillance et un secours préparé; ne jamais improviser un sauvetage en espace confiné.",
      task: "dégagement d'un bourrage sur un outil attelé au tracteur",
      hazard: "le mouvement des pièces, la prise de force et le redémarrage du tracteur",
      exposed: "le conducteur, les saisonniers et toute personne présente près de l'outil",
      harm: "un happement, un écrasement ou une amputation",
      control: "arrêter le moteur, retirer la clé, attendre l'arrêt complet et empêcher toute remise en marche avant l'intervention",
      response: "ne pas tenter de dégager l'outil en mouvement, arrêter l'ensemble et éloigner les personnes avant d'alerter",
      audit: [
        "Les protecteurs de prise de force et des pièces mobiles sont en place.",
        "Le tracteur et l'outil sont immobilisés avant tout dégagement ou réglage.",
        "Les produits phytopharmaceutiques sont stockés et manipulés selon leurs consignes.",
        "Les personnes sont séparées des engins pendant les manœuvres.",
        "Les accès aux silos et espaces présentant un risque d'ensevelissement sont maîtrisés."
      ],
      situations: [
        "un bourrage dégagé à la main alors que l'outil n'est pas immobilisé",
        "une prise de force dont le protecteur est endommagé",
        "un transvasement de produit phytopharmaceutique sans préparation adaptée",
        "une marche arrière de tracteur dans une cour où circulent des personnes",
        "une entrée dans un silo sans évaluation ni organisation du secours"
      ],
      incidents: [
        "un vêtement happé lors d'un dégagement d'outil",
        "un presque-accident causé par une prise de force non protégée",
        "une éclaboussure lors d'une préparation de traitement",
        "un piéton évité de justesse pendant une manœuvre de tracteur",
        "un malaise survenu à proximité d'un silo"
      ],
      ppe: "protection adaptée au produit, à la tâche et aux consignes figurant sur l'étiquette"
    },
    minier: {
      name: "Mines",
      process: "un site d'exploitation minière et de traitement du minerai",
      riskFocus: "L'instabilité du terrain, les poussières, le bruit, les vibrations et la circulation d'engins sont évalués à partir des conditions réelles du site. Respecter les soutènements, l'exclusion des zones, la ventilation et les contrôles d'atmosphère prévus par les procédures locales.",
      operationsFocus: "Avant une intervention en zone isolée ou sur un convoyeur, appliquer le système du site pour l'autorisation, la consignation, les communications et le contrôle de l'atmosphère. Définir les limites d'accès et les moyens d'alerte; une personne non formée ne pénètre pas pour porter secours.",
      task: "inspection d'une zone d'extraction avant la reprise du poste",
      hazard: "l'instabilité du terrain et la chute de blocs dans la zone d'extraction",
      exposed: "les mineurs, conducteurs d'engins et équipes intervenant dans la zone",
      harm: "un ensevelissement, un écrasement ou un traumatisme mortel",
      control: "respecter le contrôle géotechnique et le soutènement défini, puis maintenir l'exclusion tant que la zone n'est pas déclarée sûre",
      response: "suspendre l'accès, mettre en sécurité les personnes et déclencher l'alerte selon le plan du site",
      audit: [
        "La stabilité du front et les soutènements sont contrôlés selon la procédure du site.",
        "Les zones d'exclusion et les communications avec les engins sont opérationnelles.",
        "La ventilation et le contrôle de l'atmosphère sont réalisés dans les zones concernées.",
        "Les voies d'évacuation et moyens d'alerte sont accessibles et connus.",
        "Les installations de traitement sont consignées avant une intervention."
      ],
      situations: [
        "des blocs récemment tombés près d'un front d'extraction",
        "une intervention sur un convoyeur sans consignation vérifiée",
        "un engin circulant dans une zone où des piétons travaillent",
        "une alarme de ventilation dans une zone souterraine",
        "une entrée envisagée dans une zone isolée sans contrôle de l'atmosphère"
      ],
      incidents: [
        "un bloc détaché dans une zone fréquentée par l'équipe",
        "un convoyeur redémarré pendant une intervention",
        "un croisement évité de justesse entre un engin et un piéton",
        "une alarme d'atmosphère ignorée lors d'un poste précédent",
        "une perte de communication pendant une opération en zone isolée"
      ],
      ppe: "casque, chaussures, protection respiratoire et moyens d'alerte selon l'évaluation du site"
    },
    transport: {
      name: "Transport",
      process: "un entrepôt de préparation et d'expédition des marchandises",
      riskFocus: "Séparer les flux piétons-engins et stabiliser les charges pour réduire heurts et écrasements. Adapter les manutentions et l'organisation des postes aux efforts et aux répétitions, maîtriser le bruit des équipements et suivre les procédures de sécurité des batteries et produits présents.",
      operationsFocus: "Au quai, confirmer l'immobilisation du véhicule et la séparation de la zone avant chargement. Pour le levage ou une intervention technique, vérifier l'équipement, les personnes autorisées, la stabilité de la charge et la communication avant toute manœuvre.",
      task: "chargement d'une palette dans une zone de quai",
      hazard: "la coactivité entre piétons, chariots et véhicules en manœuvre",
      exposed: "les caristes, préparateurs, chauffeurs et visiteurs présents sur le quai",
      harm: "un heurt, un écrasement ou une chute depuis le quai",
      control: "séparer physiquement les flux, définir les règles de quai et empêcher les manœuvres si la zone n'est pas maîtrisée",
      response: "interrompre la manœuvre, mettre les personnes à l'abri et alerter le responsable du quai",
      audit: [
        "Les cheminements piétons sont matérialisés et séparés des engins.",
        "Les quais disposent de protections et les règles de mise à quai sont appliquées.",
        "Les charges sont stables et les équipements de manutention adaptés.",
        "Les zones de recul des véhicules sont visibles et maîtrisées.",
        "Les consignes de circulation et de vitesse sont connues et affichées."
      ],
      situations: [
        "un piéton traversant une allée pendant une manœuvre de chariot",
        "un véhicule qui quitte le quai avant la fin du chargement",
        "une palette instable transportée à hauteur masquant la visibilité",
        "un chauffeur présent dans une zone de manœuvre non sécurisée",
        "une allée encombrée qui oblige les piétons à contourner par la voie engins"
      ],
      incidents: [
        "un chariot ayant freiné juste avant un piéton dans une allée",
        "un départ de véhicule alors qu'un opérateur se trouvait encore au quai",
        "une palette tombée lors d'un déplacement dans l'entrepôt",
        "un chauffeur exposé à une manœuvre sans séparation de zone",
        "un heurt évité dans une allée encombrée"
      ],
      ppe: "chaussures de sécurité et vêtement haute visibilité selon l'analyse du poste"
    },
    sante: {
      name: "Santé",
      process: "une unité de soins et son circuit de prise en charge des patients",
      riskFocus: "Les précautions standard, l'hygiène des mains et l'élimination immédiate des objets piquants réduisent l'exposition biologique. Adapter les protections au risque de projection, utiliser les aides à la manutention des patients et suivre les consignes des produits de désinfection ou médicaments dangereux.",
      operationsFocus: "Avant un soin exposant au sang, préparer le dispositif sécurisé et le collecteur à portée, puis appliquer le protocole d'exposition au sang si un incident survient. Pour une intervention technique ou un produit dangereux, coordonner l'équipe et suivre la procédure locale plutôt que d'improviser.",
      task: "soin nécessitant la manipulation d'un objet piquant ou tranchant",
      hazard: "l'exposition au sang lors de l'utilisation ou de l'élimination d'un objet piquant",
      exposed: "les soignants, agents de collecte et autres personnes pouvant accéder au matériel",
      harm: "une blessure avec exposition à un agent biologique",
      control: "utiliser un dispositif sécurisé adapté, ne pas recapuchonner et éliminer immédiatement l'objet dans le collecteur prévu",
      response: "appliquer sans délai le protocole d'exposition au sang de l'établissement et prévenir le référent prévu",
      audit: [
        "Les collecteurs d'objets piquants sont accessibles, stables et remplacés avant leur limite de remplissage.",
        "Les précautions standard et l'hygiène des mains sont appliquées selon les soins.",
        "Les équipements de protection sont disponibles et adaptés à l'exposition attendue.",
        "Les déchets de soins sont triés et évacués dans les filières prévues.",
        "Le protocole d'exposition au sang est connu et accessible aux équipes."
      ],
      situations: [
        "un collecteur d'aiguilles rempli au-delà de sa limite",
        "une aiguille recapuchonnée après un soin",
        "un soin réalisé sans protection adaptée à une projection prévisible",
        "un chariot de soins laissant du matériel piquant accessible",
        "une procédure d'exposition au sang introuvable dans l'unité"
      ],
      incidents: [
        "une piqûre après un soin pendant l'élimination du matériel",
        "un presque-accident lié à un collecteur trop rempli",
        "une projection sur une muqueuse lors d'un soin",
        "une blessure causée par un objet piquant laissé sur un chariot",
        "un signalement tardif d'une exposition au sang"
      ],
      ppe: "gants et protection du visage ou de la tenue selon le geste et le risque de projection"
    }
  };

  const levelData = [
    {
      title: "Fondamentaux de la sécurité",
      summary: "Distinguer danger, exposition, risque et dommage, puis comprendre les événements et les responsabilités SST.",
      modules: [
        ["Danger, situation dangereuse et risque", "Un danger est une source potentielle de dommage. Le risque dépend de l'exposition, de la probabilité et de la gravité. Une situation dangereuse existe lorsqu'une personne peut être exposée au danger."],
        ["Accident, incident et presque-accident", "Un accident entraîne un dommage. Un incident est un événement non souhaité; le presque-accident n'a pas blessé mais aurait pu le faire. Tous méritent un signalement et une analyse proportionnée."],
        ["Principes SST et responsabilités", "La prévention se prépare avant le travail: évaluer, supprimer ou réduire les risques, informer et former, puis vérifier les mesures. L'employeur organise la prévention; chacun respecte les consignes et signale les dangers."]
      ]
    },
    {
      title: "Identification et évaluation des risques",
      summary: "Observer le travail réel, évaluer la criticité et formaliser les résultats dans une démarche de prévention.",
      modules: [
        ["Repérer les dangers et les personnes exposées", "Observer tâches normales et inhabituelles, équipements, produits, déplacements et coactivité. Identifier qui peut être exposé, quand, comment et avec quelles protections existantes."],
        ["Analyser et hiérarchiser les risques", "Décrire le scénario dommageable, puis apprécier la probabilité et la gravité selon une méthode cohérente. La matrice aide à prioriser; elle ne remplace ni l'observation ni le jugement professionnel."],
        ["DUERP et méthodes d'analyse", "Le DUERP formalise l'évaluation des risques par unité de travail et alimente le plan d'action. L'analyse doit être mise à jour lors de changements importants et après des événements révélateurs."]
      ]
    },
    {
      title: "Prévention et protection",
      summary: "Choisir des mesures efficaces à la source et adapter protections, équipements et organisation aux expositions.",
      modules: [
        ["Hiérarchie des mesures et EPI / EPC", "Prioriser la suppression du danger, la substitution, les protections collectives et l'organisation. Les EPI complètent la prévention lorsque le risque résiduel le nécessite; ils doivent être adaptés et utilisés correctement."],
        ["Risques liés aux activités du secteur", "Évaluer les expositions propres au métier: énergie, produits, agents biologiques, manutention, circulation ou équipements. Adapter la mesure au danger réel, aux personnes et à la durée d'exposition."],
        ["Ergonomie, ambiances et vérification", "Réduire les contraintes à la source par l'aménagement, l'aide mécanique et l'organisation. Vérifier sur le terrain que la mesure est utilisée, reste efficace et n'introduit pas un nouveau risque."]
      ]
    },
    {
      title: "Maîtrise opérationnelle et urgences",
      summary: "Préparer les tâches à risques, maîtriser les autorisations et agir sans s'exposer lors d'une urgence.",
      modules: [
        ["Préparer les opérations à risques", "Avant une tâche inhabituelle, définir le périmètre, les énergies, les intervenants, la coactivité et les protections. Les permis et analyses préalables coordonnent les mesures; ils ne remplacent pas leur mise en œuvre."],
        ["Consignation, vérification et coordination", "Identifier les énergies ou dangers, isoler selon la procédure, condamner, vérifier l'état sûr et communiquer avant reprise. Adapter la démarche aux équipements et règles du site."],
        ["Alerte, urgence et premiers secours", "Protéger sans se mettre en danger, alerter selon le dispositif local, transmettre des faits utiles et suivre les consignes des personnes formées. Ne pas improviser une intervention spécialisée."]
      ]
    },
    {
      title: "Management et amélioration de la sécurité",
      summary: "Inspecter, analyser les causes, suivre les actions et développer une culture de prévention durable.",
      modules: [
        ["Inspections et audits SST", "Une inspection observe les conditions de travail et les barrières de prévention. Un audit suit des critères et collecte des preuves. Les constats décrivent des faits, un risque et une exigence, sans chercher un coupable."],
        ["Analyse des événements et actions", "Reconstituer les faits et rechercher les causes immédiates et profondes avec les personnes concernées. Définir des actions qui réduisent le risque à la source, avec responsable, échéance et vérification."],
        ["Indicateurs, culture et ISO 45001", "Combiner indicateurs de résultats et de prévention, écouter les remontées et évaluer l'efficacité des actions. Le cycle Planifier-Réaliser-Vérifier-Améliorer soutient un système SST participatif."]
      ]
    }
  ];

  const skillByLevel = [
    ["Connaître", "Identifier", "Analyser"],
    ["Identifier", "Analyser", "Évaluer"],
    ["Évaluer", "Prévenir", "Contrôler et améliorer"],
    ["Prévenir", "Intervenir", "Contrôler et améliorer"],
    ["Analyser", "Intervenir", "Contrôler et améliorer"]
  ];

  const quizForms = [
    [
      "Quel élément du scénario constitue la source de dommage?",
      "Quelle formulation décrit correctement le risque, plutôt que le seul danger?",
      "Qui est directement exposé dans cette situation de travail?",
      "Quel dommage plausible doit être pris en compte dans l'analyse?",
      "Quelle observation manque pour comprendre le travail réellement effectué?",
      "Quel événement doit être signalé même en l'absence de blessure?",
      "Quelle distinction est correcte entre accident et presque-accident?",
      "Quelle première action évite d'aggraver une situation dangereuse?",
      "Quel rôle contribue à la prévention au quotidien?",
      "Quel élément prouve que les consignes sont comprises et applicables?"
    ],
    [
      "Quelle source de dommage doit être relevée dans l'observation?",
      "Quelle formulation décrit un scénario d'exposition et un dommage possible?",
      "Quelles personnes doivent être incluses dans l'analyse de l'exposition?",
      "Quelle conséquence plausible doit être envisagée dans l'évaluation?",
      "Quelle observation permet de décrire le travail et les protections réellement utilisées?",
      "Quel événement révèle une défaillance possible, même sans blessure?",
      "Comment distinguer un accident d'un presque-accident?",
      "Que faire si une exposition dangereuse est en cours?",
      "Qui contribue à la prévention en appliquant les consignes et en signalant les dangers?",
      "Comment vérifier que les mesures réduisent effectivement le risque?"
    ],
    [
      "Quelle source de dommage faut-il traiter avant de choisir une protection?",
      "Quel scénario de risque doit guider le choix d'une mesure?",
      "Quelles personnes doivent être protégées par les mesures retenues?",
      "Quel dommage la mesure de prévention doit-elle éviter?",
      "Quelle vérification confirme que la protection prévue est réellement utilisée?",
      "Quel signal doit conduire à revoir les mesures de prévention?",
      "Comment qualifier un événement selon qu'il a causé ou non un dommage?",
      "Que faire si une protection nécessaire est absente ou défectueuse?",
      "Qui contribue à maintenir les mesures en place et à signaler leurs limites?",
      "Comment confirmer l'efficacité d'une mesure de prévention?"
    ]
  ];

  const activityTypes = [
    ["simulations", "Simulations", 10],
    ["audits", "Audits", 5],
    ["quizzes", "Questions de quiz", 150],
    ["cases", "Études de cas", 5]
  ];

  const simPrompts = [
    "Identifier le danger prioritaire",
    "Repérer les personnes exposées",
    "Décrire le dommage crédible",
    "Relier danger, exposition et dommage",
    "Hiérarchiser le risque",
    "Choisir une mesure de prévention",
    "Décider si le travail peut continuer",
    "Donner l'alerte de façon adaptée",
    "Vérifier l'efficacité d'une barrière",
    "Définir le suivi après l'événement"
  ];

  const caseFocus = [
    "Reconstituer les faits et distinguer accident, incident et presque-accident.",
    "Identifier les personnes exposées et hiérarchiser le risque selon probabilité et gravité.",
    "Comparer les mesures possibles et retenir une action à la source avant de compter sur les EPI.",
    "Définir la mise en sécurité, l'alerte et la coordination avant toute reprise.",
    "Rechercher les causes immédiates et profondes, attribuer une action et vérifier son efficacité."
  ];

  const auditFocus = [
    "Repérer les dangers observables et signaler sans délai une défaillance critique.",
    "Vérifier l'exposition, les personnes concernées et la cohérence de l'évaluation du risque.",
    "Contrôler l'adéquation et l'efficacité des mesures de prévention réellement utilisées.",
    "Confirmer la préparation, les autorisations requises et la coordination avant l'intervention.",
    "Collecter des preuves, décrire les écarts et vérifier la clôture efficace des actions."
  ];

  let currentSector = null;
  let currentLevel = 0;
  let activeFilter = "all";
  let currentQuiz = null;
  let currentActivity = null;
  let wolfLesson = null;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[character]));
  }

  function orderAnswers(correctAnswer, distractors, seed) {
    const positions = [2, 0, 3, 1, 2, 0, 3, 1, 2, 1];
    const correct = positions[seed % positions.length];
    const answers = distractors.slice(0, 3);
    answers.splice(correct, 0, correctAnswer);
    return { answers, correct };
  }

  function showPage(id) {
    document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function storageKey() {
    return "simuqhseSecurityProgress";
  }

  function readProgress() {
    const stored = JSON.parse(localStorage.getItem(storageKey()) || "{}");
    return stored[currentSector] || {};
  }

  function getProgressCount(state) {
    return state.lessons.length + state.quizzes.length +
      state.simulations.length + state.audits.length + state.cases.length;
  }

  function saveProgress(state) {
    const stored = JSON.parse(localStorage.getItem(storageKey()) || "{}");
    stored[currentSector] = state;
    localStorage.setItem(storageKey(), JSON.stringify(stored));
    localStorage.setItem("simuqhseLastSecuritySector", currentSector);
  }

  function getLevelState(index) {
    const state = readProgress();
    return state[index] || { lessons: [], quizzes: [], simulations: [], audits: [], cases: [] };
  }

  function isStateComplete(state) {
    return state.lessons.length === 3 && state.quizzes.length === 3 &&
      state.simulations.length === 10 && state.audits.length === 5 && state.cases.length === 5;
  }

  function setLevelState(index, levelState) {
    const state = readProgress();
    state[index] = levelState;
    saveProgress(state);
  }

  function isLevelUnlocked(index) {
    if (index === 0) return true;
    return isLevelComplete(index - 1);
  }

  function isLevelComplete(index) {
    return isStateComplete(getLevelState(index));
  }

  function allPracticalUnlocked(index) {
    const state = getLevelState(index);
    return state.quizzes.length === 3;
  }

  function levelActivities(index) {
    return {
      simulations: 10,
      audits: 5,
      quizzes: 30,
      cases: 5
    };
  }

  function getGlobalCounts() {
    return activityTypes.map(([key, label]) => {
      let total = 0;
      for (let index = 0; index < levelData.length; index++) {
        const remaining = levelActivities(index);
        total += remaining[key];
      }
      return { key, label, total };
    });
  }

  function getNextStep(index, state) {
    state = state || getLevelState(index);
    const missingLesson = levelData[index].modules.findIndex((_, moduleIndex) =>
      !state.lessons.includes(moduleIndex));
    if (missingLesson !== -1) return `Leçon ${missingLesson + 1} — ${levelData[index].modules[missingLesson][0]}`;

    const missingQuiz = levelData[index].modules.findIndex((_, moduleIndex) =>
      !state.quizzes.includes(moduleIndex));
    if (missingQuiz !== -1) return `Quiz du module ${missingQuiz + 1}`;
    if (state.simulations.length < 10) return `Simulation ${state.simulations.length + 1}`;
    if (state.audits.length < 5) return `Inspection ${state.audits.length + 1}`;
    if (state.cases.length < 5) return `Étude de cas ${state.cases.length + 1}`;
    return "Niveau validé";
  }

  function getSectorOverview(sectorId) {
    const allProgress = JSON.parse(localStorage.getItem(storageKey()) || "{}");
    const progressByLevel = allProgress[sectorId] || {};
    let completedActivities = 0;
    let completedLevelsCount = 0;
    let resumeLevel = -1;

    for (let index = 0; index < levelData.length; index++) {
      const state = progressByLevel[index] || {
        lessons: [], quizzes: [], simulations: [], audits: [], cases: []
      };
      completedActivities += getProgressCount(state);
      if (isStateComplete(state)) {
        completedLevelsCount++;
      } else if (resumeLevel === -1) {
        resumeLevel = index;
      }
    }
    if (resumeLevel === -1) resumeLevel = levelData.length - 1;

    const totalActivities = levelData.length * 26;
    const activeLevel = Math.min(resumeLevel, levelData.length - 1);
    return {
      completedActivities,
      completedLevels: completedLevelsCount,
      percent: Math.round(completedActivities / totalActivities * 100),
      resumeLevel: activeLevel,
      nextStep: getNextStep(activeLevel, progressByLevel[activeLevel] || {
        lessons: [], quizzes: [], simulations: [], audits: [], cases: []
      })
    };
  }

  function getHomeSummary() {
    const allProgress = JSON.parse(localStorage.getItem(storageKey()) || "{}");
    let completedActivities = 0;
    let completedLevelsCount = 0;

    Object.keys(sectorProfiles).forEach(sectorId => {
      const progressByLevel = allProgress[sectorId] || {};
      levelData.forEach((_, index) => {
        const state = progressByLevel[index] || {
            lessons: [], quizzes: [], simulations: [], audits: [], cases: []
        };
        completedActivities += getProgressCount(state);
        if (isStateComplete(state)) completedLevelsCount++;
      });
    });

    const totalActivities = Object.keys(sectorProfiles).length * levelData.length * 26;
    const lastSector = localStorage.getItem("simuqhseLastSecuritySector");
    const validLastSector = Object.prototype.hasOwnProperty.call(sectorProfiles, lastSector);
    const sectorOverview = validLastSector ? getSectorOverview(lastSector) : null;
    const level = sectorOverview ? sectorOverview.resumeLevel : 0;
    return {
      completedActivities,
      completedLevels: completedLevelsCount,
      percent: Math.round(completedActivities / totalActivities * 100),
      sectorName: validLastSector ? sectorProfiles[lastSector].name : null,
      nextStep: sectorOverview ? sectorOverview.nextStep : null,
      resumeLevel: level
    };
  }

  function open(sector) {
    currentSector = sector.id;
    activeFilter = "all";
    localStorage.setItem("simuqhseLastSecuritySector", currentSector);
    document.getElementById("securitySectorTitle").textContent =
      "🦺 Sécurité SST — " + sectorProfiles[currentSector].name;
    document.getElementById("securitySectorDescription").textContent =
      "Socle commun de prévention appliqué au secteur : " + sector.description +
      " La progression reste indépendante des autres secteurs.";
    renderDashboard();
  }

  function openCurrent() {
    if (!currentSector) return;
    open({ id: currentSector, description: sectorProfiles[currentSector].process });
  }

  function renderDashboard() {
    WolfGuide.stop();
    const overview = getSectorOverview(currentSector);
    document.getElementById("securityJourney").innerHTML = `
      <section class="security-journey" aria-label="Progression du parcours">
        <div>
          <span class="tag">${overview.completedLevels === levelData.length ? "PARCOURS TERMINÉ" : "PROCHAIN OBJECTIF"}</span>
          <h3>${overview.completedLevels}/${levelData.length} niveaux entièrement validés</h3>
          <p>${overview.completedActivities}/130 activités réalisées dans ce secteur. Reprends au point où tu en es, sans perdre les acquis.</p>
          <p class="journey-next">À faire : niveau ${overview.resumeLevel + 1} — ${escapeHtml(overview.nextStep)}</p>
        </div>
        <div class="journey-side">
          <strong>${overview.percent}%</strong>
          <span>progression du parcours</span>
          <div class="progress-track"><div class="progress-fill" style="width:${overview.percent}%"></div></div>
          <button class="security-action" onclick="SecurityTraining.openLevel(${overview.resumeLevel})">
            ${overview.completedLevels === levelData.length ? "Réviser le parcours" : `Reprendre le niveau ${overview.resumeLevel + 1}`}
          </button>
        </div>
      </section>
    `;

    document.getElementById("securityStats").innerHTML = getGlobalCounts().map(item => `
      <button class="security-stat ${activeFilter === item.key ? "active" : ""}"
              onclick="SecurityTraining.filter('${item.key}')">
        <strong>${item.total}</strong>${item.label}
      </button>
    `).join("");

    document.getElementById("securityFilters").innerHTML = `
      <button class="security-filter ${activeFilter === "all" ? "active" : ""}"
              onclick="SecurityTraining.filter('all')">Tous les niveaux</button>
      ${getGlobalCounts().map(item => `
        <button class="security-filter ${activeFilter === item.key ? "active" : ""}"
                onclick="SecurityTraining.filter('${item.key}')">Voir ${item.label.toLowerCase()}</button>
      `).join("")}
    `;

    document.getElementById("securityLevels").innerHTML = levelData.map((level, index) => {
      const unlocked = isLevelUnlocked(index);
      const counts = levelActivities(index);
      const visibleCount = activeFilter === "all" ? 1 : counts[activeFilter];
      if (!visibleCount) return "";
      const done = isLevelComplete(index);
      const state = getLevelState(index);
      const progressCount = getProgressCount(state);
      const progressPercent = Math.round(progressCount / 26 * 100);
      return `
        <article class="security-level-card ${unlocked ? "" : "locked"}">
          <div>
            <h3>${done ? "✓ " : ""}Niveau ${index + 1} — ${escapeHtml(level.title)}</h3>
            <p>${escapeHtml(level.summary)}</p>
            <div class="security-level-meta">
              ${unlocked ? `Leçons : ${getLevelState(index).lessons.length}/3 · Quiz : ${getLevelState(index).quizzes.length}/3 · Pratiques : ${getLevelState(index).simulations.length + getLevelState(index).audits.length + getLevelState(index).cases.length}/20` : "Verrouillé — terminez toutes les activités du niveau précédent."}
            </div>
            <div class="security-level-progress">
              <div class="progress-track" role="progressbar" aria-valuenow="${progressPercent}" aria-valuemin="0" aria-valuemax="100">
                <div class="progress-fill" style="width:${progressPercent}%"></div>
              </div>
              <p>${progressCount}/26 étapes validées</p>
            </div>
          </div>
          ${unlocked
            ? `<button class="security-action" onclick="SecurityTraining.openLevel(${index})">Ouvrir le niveau →</button>`
            : `<span class="security-level-meta">🔒 Prérequis manquants</span>`}
        </article>
      `;
    }).join("");

    showPage("securityHome");
  }

  function filter(type) {
    activeFilter = type;
    renderDashboard();
  }

  function openLevel(index) {
    if (!isLevelUnlocked(index)) return;
    currentLevel = index;
    localStorage.setItem("simuqhseLastSecurityLevel", String(index));
    renderLevel();
  }

  function lessonContent(module, profile) {
    const examples = [
      `Dans ${profile.process}, la situation à observer est : ${profile.situations[currentLevel]}. Le danger est ${profile.hazard}; l'exposition des personnes peut conduire à ${profile.harm}.`,
      `Exemple professionnel : ${profile.incidents[currentLevel]}. Même sans blessure, le signalement permet de comprendre les circonstances et d'éviter une répétition.`,
      `Application guidée : pour la tâche « ${profile.task} », observer l'activité réelle, identifier qui peut être exposé, puis choisir une mesure adaptée. Ici, ${profile.control}.`
    ];
    const guided = [
      `Démonstration : nommer la source de dommage (« ${profile.hazard} »), préciser la situation d'exposition et décrire le dommage possible. Ne pas confondre danger et risque.`,
      `Démonstration : reconstituer les faits, identifier les barrières qui ont fonctionné ou manqué, puis signaler l'événement sans attribuer d'emblée la cause à une personne.`,
      `Démonstration : appliquer la prévention avant de commencer. Si une barrière essentielle manque, interrompre la tâche et prévenir l'encadrement; l'EPI ne compense pas une protection collective absente.`
    ];
    const sectorFocus = currentLevel === 2 && module > 0
      ? profile.riskFocus
      : currentLevel === 3
        ? profile.operationsFocus
        : currentLevel === 4 && module === 0
          ? `Pendant l'inspection, vérifier notamment : ${profile.audit[0]}`
          : "";
    return {
      example: examples[module] + (currentLevel === 2 && module === 0
        ? ` Dans ce secteur, ${profile.ppe}.`
        : "") + (sectorFocus ? ` ${sectorFocus}` : ""),
      guided: guided[module] + (sectorFocus ? ` ${sectorFocus}` : "")
    };
  }

  function buildPracticalActivities(profile, levelIndex) {
    return {
      simulations: Array.from({ length: 10 }, (_, index) => ({
        type: "simulations", index, title: `Simulation ${index + 1}`,
        prompt: `${profile.task} : vérifie le danger, l'exposition et la mesure de prévention avant d'agir.`
      })),
      audits: Array.from({ length: 5 }, (_, index) => ({
        type: "audits", index, title: `Inspection ${index + 1}`,
        prompt: profile.audit[index] || `Contrôle de prévention du niveau ${levelIndex + 1}.`
      })),
      cases: Array.from({ length: 5 }, (_, index) => ({
        type: "cases", index, title: `Étude de cas ${index + 1}`,
        prompt: profile.incidents[index] || profile.situations[index]
      }))
    };
  }

  function renderActivityCard(activity, state, unlocked) {
    const completed = state[activity.type].includes(activity.index);
    return `<article class="security-activity-card ${completed ? "completed" : ""}">
      <div class="security-activity-panel"><strong>${escapeHtml(activity.title)}</strong><p>${escapeHtml(activity.prompt)}</p></div>
      <button class="security-action" ${!unlocked || completed ? "disabled" : ""} onclick="SecurityTraining.completeActivity('${activity.type}', ${activity.index})">
        ${completed ? "Validée ✓" : unlocked ? "Valider" : "Verrouillée"}
      </button>
    </article>`;
  }

  function completeActivity(type, index) {
    if (!allPracticalUnlocked(currentLevel)) return;
    const state = getLevelState(currentLevel);
    if (!state[type].includes(index)) state[type].push(index);
    setLevelState(currentLevel, state);
    renderLevel();
  }

  function renderLevel() {
    WolfGuide.stop();
    const level = levelData[currentLevel];
    const state = getLevelState(currentLevel);
    const competenciesForLevel = skillByLevel[currentLevel];
    const unlocked = allPracticalUnlocked(currentLevel);
    document.getElementById("securityLevelTag").textContent =
      `${sectorProfiles[currentSector].name.toUpperCase()} · NIVEAU ${currentLevel + 1}`;
    document.getElementById("securityLevelTitle").textContent = level.title;
    document.getElementById("securityLevelDescription").textContent = level.summary;

    const doneCount = state.lessons.length + state.quizzes.length +
      state.simulations.length + state.audits.length + state.cases.length;
    const percentage = Math.round(doneCount / 26 * 100);
    document.getElementById("securityLevelProgress").innerHTML = `
      <div class="progress-panel">
        <div class="progress-info"><strong>Progression du niveau</strong><span>${percentage}% · ${doneCount}/26 activités validées</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${percentage}%"></div></div>
        <div class="security-competencies">${competencies.map(skill => `
          <span>${competenciesForLevel.includes(skill) ? "✓ " : ""}${skill}</span>
        `).join("")}</div>
      </div>
    `;

    const modulesMarkup = level.modules.map((entry, moduleIndex) => {
      const isLessonDone = state.lessons.includes(moduleIndex);
      const quizUnlocked = state.lessons.length === 3;
      const quizDone = state.quizzes.includes(moduleIndex);
      const [title, teaching] = entry;
      const example = lessonContent(moduleIndex, sectorProfiles[currentSector]);
      return `
        <article class="security-module">
          <h3>Module ${moduleIndex + 1} — ${escapeHtml(title)}</h3>
          <p>${escapeHtml(teaching)}</p>
          <div class="security-callout"><strong>Exemple professionnel</strong><br>${escapeHtml(example.example)}</div>
          <div class="security-callout"><strong>Exemple corrigé</strong><br>${escapeHtml(example.guided)}</div>
          <p class="security-module-meta">
            ${isLessonDone ? "Leçon validée ✓" : "Leçon à étudier"}
            · ${quizDone ? "Quiz réussi ✓" : quizUnlocked ? "Quiz déverrouillé" : `Quiz verrouillé — ${3 - state.lessons.length} leçon(s) à valider`}
          </p>
          <button class="security-action" onclick="SecurityTraining.openLesson(${currentLevel}, ${moduleIndex})">${isLessonDone ? "Revoir la leçon" : "Étudier la leçon"}</button>
          ${quizUnlocked
            ? `<button class="security-action" onclick="SecurityTraining.startQuiz(${currentLevel}, ${moduleIndex})">${quizDone ? "Revoir le quiz réussi" : "Faire le quiz (10 questions)"}</button>`
            : `<button class="security-action" disabled title="Étudiez d'abord tous les modules du niveau">Quiz verrouillé — 3 leçons requises</button>`}
        </article>
      `;
    }).join("");

    const practical = buildPracticalActivities(sectorProfiles[currentSector], currentLevel);
    const activeTypes = activeFilter === "all"
      ? ["simulations", "audits", "cases"]
      : [activeFilter].filter(type => type !== "quizzes");
    const practicalMarkup = activeTypes.map(type => {
      const activity = practical[type];
      if (!activity) return "";
      const label = type === "simulations" ? "Simulations pratiques" :
        type === "audits" ? "Audits et inspections" : "Études de cas";
      return `
        <h3 class="subheading">${label} (${activity.length})</h3>
        <div class="security-activities">${activity.map(item => renderActivityCard(item, state, unlocked)).join("")}</div>
      `;
    }).join("");

    document.getElementById("securityLevelContent").innerHTML = `
      <h3 class="subheading">Modules et leçons · 3 quiz de 10 questions</h3>
      <div class="security-modules">${modulesMarkup}</div>
      <div class="${unlocked ? "security-hidden" : "security-callout"}">
        ${unlocked ? "" : "Les quiz se débloquent après validation des trois leçons afin de garantir que toutes les notions évaluées ont été enseignées. Simulations, audits et études de cas s'ouvrent après réussite des trois quiz (8/10 minimum)."}
      </div>
      ${practicalMarkup}
    `;
    showPage("securityLevel");
  }

  function quizQuestions(moduleIndex) {
    const level = levelData[currentLevel];
    const profile = sectorProfiles[currentSector];
    const subject = level.modules[moduleIndex][0];
    const task = profile.task;
    const questionFocus = quizForms[moduleIndex];
    const qData = [
      [profile.hazard, "La cadence de production", "La présence d'un planning", "La couleur du poste"],
      [`Le risque d'exposition à ${profile.hazard} pouvant entraîner ${profile.harm}`, "Le danger isolé sans personne exposée", "Une conséquence sans scénario d'exposition", "Une consigne sans observation du travail"],
      [profile.exposed, "Uniquement le responsable hiérarchique absent du poste", "Toute personne sans lien avec la zone", "Personne, si le danger est connu"],
      [profile.harm, "Une gêne sans rapport avec le danger", "La seule perte de production", "Aucun dommage n'est à considérer"],
      ["Observer les étapes, les personnes présentes et les protections réellement utilisées", "Lire uniquement la procédure sans observer le poste", "Interroger uniquement le responsable absent", "Conclure à partir d'une photographie ancienne"],
      ["Un presque-accident, même sans blessure, car il révèle une défaillance possible", "Uniquement un événement ayant entraîné un arrêt de travail", "Aucun événement sans dommage matériel", "Un événement seulement s'il est répété"],
      ["Un accident entraîne un dommage; un presque-accident n'en entraîne pas mais aurait pu en causer un", "Un presque-accident est un événement sans danger", "Un accident est toujours sans dommage", "Les deux termes désignent uniquement les blessures graves"],
      [profile.response, "Continuer pour respecter le délai", "S'approcher sans protection pour mieux voir", "Demander à une personne non formée d'intervenir"],
      ["L'encadrement organise la prévention et chaque travailleur applique les consignes et signale les dangers", "La prévention relève uniquement du service SST", "Seul le travailleur exposé est responsable de toutes les mesures", "Le signalement est facultatif si aucun dommage n'est survenu"],
      ["Une vérification sur le terrain avec les personnes concernées et la correction des écarts", "L'affichage d'une consigne sans vérifier son application", "L'absence de signalement pendant une journée", "La supposition que la mesure est efficace"]
    ];
    const explanations = [
      `Le danger à repérer est ${profile.hazard}. Le rythme de travail ou une consigne ne sont pas la source de dommage.`,
      `Le risque décrit un scénario d'exposition et un dommage possible: ${profile.harm}. Le danger seul ne décrit pas l'exposition.`,
      `L'analyse doit inclure ${profile.exposed}. Il faut aussi examiner la coactivité et les personnes pouvant entrer dans la zone.`,
      `Le dommage doit être cohérent avec le danger: ${profile.harm}. L'évaluation ne se limite pas aux pertes de production.`,
      `L'observation du travail réel révèle les écarts entre la procédure, les conditions, les protections et l'activité effective.`,
      `Les presque-accidents sont des signaux utiles: les analyser permet de corriger les barrières avant qu'une personne soit blessée.`,
      `La distinction repose sur la présence d'un dommage, pas sur la gravité ni sur l'intention.`,
      `${profile.response}. Ne pas improviser une intervention et ne pas s'exposer.`,
      `La prévention s'organise à tous les niveaux: l'employeur définit les moyens et les travailleurs contribuent en respectant les consignes et en signalant les situations.`,
      `L'efficacité se vérifie dans les conditions réelles de travail, avec correction des écarts et retour des utilisateurs.`
    ];

    return questionFocus.map((stem, index) => {
      const answerOrder = orderAnswers(qData[index][0], qData[index].slice(1), index);
      return {
        question: `${stem} (module : ${subject}) Dans ${profile.process}, la tâche est : ${task}.`,
        answers: answerOrder.answers,
        correct: answerOrder.correct,
        explanation: explanations[index]
      };
    });
  }

  function wolfLessonSlides(moduleIndex) {
    const common = [
      {
        eyebrow: "OBJECTIF DU MODULE",
        title: "Observer avant d'agir",
        text: "Sur une presse industrielle, commence par regarder l'activité réelle: la machine, les énergies, les personnes proches et les protections présentes.",
        callout: "Règle simple : une situation n'est sûre que lorsque son danger, son exposition et ses protections ont été vérifiés.",
        visual: "presse",
        expression: "guide",
        message: "Nous allons apprendre une notion à la fois. Observe d'abord les faits, puis choisis une action adaptée."
      },
      {
        eyebrow: "NOTION 1",
        title: "Danger, exposition et risque",
        text: "Le danger est une source potentielle de dommage. Le risque apparaît lorsque une personne peut être exposée au danger.",
        callout: "Pour une presse: organes en mouvement = danger; opérateur proche = exposition; écrasement = dommage possible.",
        visual: "concept",
        expression: "neutral",
        message: "Retiens les trois éléments : source de dommage, personne exposée et conséquence possible."
      }
    ];

    if (moduleIndex === 0) {
      return [
        ...common,
        {
          eyebrow: "ÉQUIPEMENTS À OBSERVER",
          title: "Les protections collectives",
          text: "Un protecteur de presse, une zone balisée et un arrêt d'urgence doivent être présents et utilisables.",
          callout: "Les équipements protègent le poste. Ils ne remplacent pas la consignation avant une intervention.",
          visual: "ppe",
          expression: "alert",
          message: "Un équipement absent ou défectueux doit conduire à interrompre la tâche."
        },
        {
          eyebrow: "EXEMPLE CORRIGÉ",
          title: "Exemple professionnel",
          text: "Le protecteur est ouvert lors d'un réglage. Wolf conseille d'arrêter la machine, de sécuriser la zone et de ne pas poursuivre.",
          callout: "Réponse adaptée: arrêt, information à l'encadrement, remise en sécurité avant reprise.",
          visual: "example",
          expression: "success",
          message: "Tu as identifié la mesure sûre: mettre fin à l'exposition avant de réparer ou régler."
        },
        {
          eyebrow: "EXERCICE PRATIQUE",
          title: "Que fais-tu en premier?",
          text: "Tu vois le protecteur d'une presse ouvert pendant qu'un opérateur prépare un réglage.",
          visual: "exercise",
          expression: "alert",
          message: "Choisis l'action qui évite l'exposition. Tu verras ensuite la correction.",
          exercise: {
            question: "Quelle est ta première décision?",
            answers: [
              "Arrêter la tâche et sécuriser la zone",
              "Demander à l'opérateur de terminer rapidement",
              "Se tenir à distance sans rien signaler",
              "Continuer si la machine tourne lentement"
            ],
            correct: 0,
            explanation: "Il faut arrêter l'exposition, empêcher l'accès et alerter l'encadrement. La maintenance ou le réglage ne reprend qu'après remise en sécurité."
          }
        }
      ];
    }

    if (moduleIndex === 1) {
      return [
        ...common,
        {
          eyebrow: "NOTION 2",
          title: "Accident, incident et presque-accident",
          text: "Un accident entraîne un dommage. Un incident est un événement non souhaité. Un presque-accident n'a pas blessé, mais aurait pu le faire.",
          callout: "Tout presque-accident mérite un signalement: il révèle une barrière défaillante avant un dommage grave.",
          visual: "concept",
          expression: "neutral",
          message: "Un événement sans blessure reste une information précieuse pour prévenir."
        },
        {
          eyebrow: "EXEMPLE CORRIGÉ",
          title: "Redémarrage évité de justesse",
          text: "Pendant une maintenance, personne n'est blessée lorsqu'un redémarrage est enclenché. Il faut traiter l'événement comme un presque-accident.",
          callout: "Reconstituer les faits, vérifier les énergies consignées et empêcher toute reprise jusqu'à la correction.",
          visual: "example",
          expression: "success",
          message: "Même sans dommage, l'événement doit déclencher une vérification."
        },
        {
          eyebrow: "EXERCICE PRATIQUE",
          title: "Comment qualifier l'événement?",
          text: "Une palette tombe près d'un piéton. Il fait un pas de côté et n'est pas blessé.",
          visual: "exercise",
          expression: "guide",
          message: "Observe le résultat: dommage ou quasi-dommage?",
          exercise: {
            question: "Quelle qualification est la plus juste?",
            answers: [
              "Un accident sans conséquence",
              "Un presque-accident",
              "Une simple remarque sans analyse",
              "Un événement normal"
            ],
            correct: 1,
            explanation: "Il n'y a pas de dommage constaté, mais un dommage aurait pu se produire. C'est un presque-accident à signaler."
          }
        }
      ];
    }

    return [
      ...common,
      {
        eyebrow: "NOTION 3",
        title: "Rôles et responsabilités",
        text: "L'employeur organise la prévention. Les travailleurs appliquent les consignes, utilisent les protections prévues et signalent les situations dangereuses.",
        callout: "La sécurité est une responsabilité partagée: l'organisation fournit les moyens et chacun contribue sur le poste.",
        visual: "roles",
        expression: "neutral",
        message: "Ne reste pas seul face à une situation dangereuse. Signale-la et suis les consignes du site."
      },
      {
        eyebrow: "ÉQUIPEMENTS À OBSERVER",
        title: "Choisir la protection adaptée",
        text: "Après suppression ou maîtrise du danger, les lunettes, gants, chaussures ou protections auditives complètent la prévention.",
        callout: "Les équipements individuels sont choisis selon le risque résiduel, pas comme première solution automatique.",
        visual: "ppe",
        expression: "guide",
        message: "Examine d'abord la machine, puis l'organisation, puis les protections individuelles."
      },
      {
        eyebrow: "EXERCICE PRATIQUE",
        title: "Qui intervient?",
        text: "Une fuite d'huile rend le sol glissant près d'une ligne de production.",
        visual: "exercise",
        expression: "alert",
        message: "Ta réponse doit protéger les personnes puis déclencher le traitement à la source.",
        exercise: {
          question: "Quelle conduite est la plus adaptée?",
          answers: [
            "Attendre la fin du poste",
            "Éloigner les personnes, signaler et faire traiter la fuite",
            "Jeter du papier absorbant sans baliser",
            "Demander à un collègue non formé de nettoyer"
          ],
          correct: 1,
          explanation: "Il faut protéger l'accès, alerter les personnes compétentes et traiter la fuite pour supprimer ou réduire le danger."
        }
      }
    ];
  }

  function openWolfLesson(moduleIndex) {
    wolfLesson = {
      levelIndex: 0,
      moduleIndex,
      slideIndex: 0,
      slides: wolfLessonSlides(moduleIndex)
    };
    renderWolfLesson();
  }

  function wolfVisual(type) {
    if (type === "ppe") {
      return `<div class="wolf-equipment-grid">
        <div class="wolf-equipment"><span>⛑️</span><strong>Protection adaptée</strong><small>Selon le danger réel</small></div>
        <div class="wolf-equipment"><span>🥽</span><strong>Lunettes</strong><small>Projections possibles</small></div>
        <div class="wolf-equipment"><span>🧤</span><strong>Gants</strong><small>Choisis pour le risque</small></div>
        <div class="wolf-equipment"><span>👷</span><strong>Chaussures</strong><small>Protection des pieds</small></div>
      </div>`;
    }
    if (type === "presse") {
      return `<div class="wolf-workscene"><div class="wolf-machine">⚙️</div><div class="wolf-zone">ZONE DE TRAVAIL</div><div class="wolf-person">🧑</div></div>`;
    }
    if (type === "roles") {
      return `<div class="wolf-role-grid"><div><span>🏢</span><strong>Entreprise</strong><small>Organise les moyens</small></div><div><span>👷</span><strong>Travailleurs</strong><small>Appliquent les consignes</small></div><div><span>🛡️</span><strong>Prévention</strong><small>Se construit ensemble</small></div></div>`;
    }
    if (type === "example") {
      return `<div class="wolf-example-visual"><span class="wolf-step">1. Observer</span><span class="wolf-arrow">→</span><span class="wolf-step">2. Arrêter</span><span class="wolf-arrow">→</span><span class="wolf-step wolf-step-good">3. Sécuriser</span></div>`;
    }
    return "";
  }

  function renderWolfLesson() {
    if (!wolfLesson) return;
    const slide = wolfLesson.slides[wolfLesson.slideIndex];
    const total = wolfLesson.slides.length;
    const position = wolfLesson.slideIndex + 1;
    const percent = Math.round(position / total * 100);
    let exerciseMarkup = "";
    if (slide.exercise) {
      exerciseMarkup = `
        <h4>${escapeHtml(slide.exercise.question)}</h4>
        <div class="answer-list">${slide.exercise.answers.map((answer, index) => `
          <button class="answer-option wolf-answer" onclick="SecurityTraining.selectWolfAnswer(${index})">${String.fromCharCode(65 + index)}. ${escapeHtml(answer)}</button>
        `).join("")}</div>
        <div id="wolfExerciseFeedback" class="feedback hidden"></div>
        <button id="wolfExerciseValidate" class="security-action" onclick="SecurityTraining.validateWolfAnswer()">Valider ma réponse</button>
      `;
    }
    document.getElementById("securityLevelContent").innerHTML = `
      <div class="wolf-lesson-progress">
        <div><strong>Leçon progressive</strong><span>${position}/${total}</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div>
      </div>
      <div class="wolf-guide-host"></div>
      <article class="wolf-lesson-card">
        <span class="tag">${escapeHtml(slide.eyebrow)}</span>
        <h3>${escapeHtml(slide.title)}</h3>
        <p>${escapeHtml(slide.text)}</p>
        ${slide.visual !== "exercise" && slide.visual !== "concept" ? wolfVisual(slide.visual) : slide.visual === "concept" ? `<div class="wolf-concept"><span>Danger</span><b>+</b><span>Exposition</span><b>→</b><span>Risque</span></div>` : ""}
        ${slide.callout ? `<div class="security-callout"><strong>À retenir</strong><br>${escapeHtml(slide.callout)}</div>` : ""}
        ${exerciseMarkup}
        <div class="wolf-lesson-nav">
          <button class="security-filter" onclick="SecurityTraining.previousWolfSlide()" ${wolfLesson.slideIndex === 0 ? "disabled" : ""}>← Précédent</button>
          ${wolfLesson.slideIndex < total - 1
            ? `<button class="security-action" onclick="SecurityTraining.nextWolfSlide()">Suivant →</button>`
            : `<button id="wolfLessonValidate" class="security-action" onclick="SecurityTraining.validateWolfLesson(0, ${wolfLesson.moduleIndex})">Terminer la leçon ✓</button>`}
        </div>
      </article>
    `;
    const host = document.querySelector(".wolf-guide-host");
    if (host && window.WolfGuide) {
      window.WolfGuide.set(host, slide.message, slide.expression);
      window.WolfGuide.speak(`${slide.title}. ${slide.text} ${slide.callout || ""}`, document.querySelector(".wolf-mouth-caption"));
    }
  }

  function nextWolfSlide() {
    if (!wolfLesson || wolfLesson.slideIndex >= wolfLesson.slides.length - 1) return;
    wolfLesson.slideIndex++;
    wolfLesson.selected = undefined;
    wolfLesson.answered = false;
    renderWolfLesson();
  }

  function previousWolfSlide() {
    if (!wolfLesson || wolfLesson.slideIndex === 0) return;
    wolfLesson.slideIndex--;
    wolfLesson.selected = undefined;
    wolfLesson.answered = false;
    renderWolfLesson();
  }

  function selectWolfAnswer(index) {
    if (!wolfLesson || wolfLesson.answered) return;
    wolfLesson.selected = index;
    document.querySelectorAll(".wolf-answer").forEach((button, i) => button.classList.toggle("selected", i === index));
  }

  function validateWolfAnswer() {
    if (!wolfLesson || wolfLesson.selected === undefined) {
      alert("Choisis une réponse avant de valider.");
      return;
    }
    const slide = wolfLesson.slides[wolfLesson.slideIndex];
    const exercise = slide.exercise;
    wolfLesson.answered = true;
    document.querySelectorAll(".wolf-answer").forEach((button, index) => {
      button.disabled = true;
      if (index === exercise.correct) button.classList.add("correct");
      else if (index === wolfLesson.selected) button.classList.add("wrong");
    });
    const correct = wolfLesson.selected === exercise.correct;
    const feedback = document.getElementById("wolfExerciseFeedback");
    feedback.className = "feedback " + (correct ? "good" : "bad");
    feedback.innerHTML = `${correct ? "✓ Bonne réponse." : "✗ Réponse à corriger."}<br><br>${escapeHtml(exercise.explanation)}`;
    document.getElementById("wolfExerciseValidate").classList.add("security-hidden");
  }

  function validateWolfLesson(levelIndex, moduleIndex) {
    if (!wolfLesson) return;
    if (!wolfLesson.answered) {
      alert("Réponds à l'exercice pratique puis lis la correction avant de terminer.");
      return;
    }
    validateLesson(levelIndex, moduleIndex);
  }

  function openLesson(levelIndex, moduleIndex) {
    if (levelIndex !== currentLevel || !isLevelUnlocked(levelIndex)) return;
    if (currentSector === "industrie" && levelIndex === 0) {
      openWolfLesson(moduleIndex);
      return;
    }
    const module = levelData[levelIndex].modules[moduleIndex];
    const content = lessonContent(moduleIndex, sectorProfiles[currentSector]);
    const narration = `${module[1]} Exemple professionnel : ${content.example} Démonstration guidée : ${content.guided}`;
    document.getElementById("securityLevelContent").innerHTML = `
      <article class="security-lesson">
        <div class="wolf-guide-host"></div>
        <div class="wolf-narration">
          <span class="tag">COURS RACONTÉ PAR LA MASCOTTE</span>
          <p class="lesson-narration-text">La mascotte présente la leçon dans la bulle près de sa bouche.</p>
          ${WolfGuide.controls()}
        </div>
        <span class="tag">LEÇON ${moduleIndex + 1} · ${escapeHtml(sectorProfiles[currentSector].name.toUpperCase())}</span>
        <h3>${escapeHtml(module[0])}</h3>
        <p>${escapeHtml(module[1])}</p>
        <div class="security-callout"><strong>Exemple professionnel</strong><br>${escapeHtml(content.example)}</div>
        <div class="security-callout"><strong>Démonstration guidée</strong><br>${escapeHtml(content.guided)}</div>
        <p>Compétences travaillées : ${skillByLevel[levelIndex].join(" · ")}. Relis les notions, l'exemple et la correction avant de valider. Le quiz de ce module ne sera disponible qu'après validation.</p>
        <button class="security-action" onclick="SecurityTraining.validateLesson(${levelIndex}, ${moduleIndex})">Valider la leçon</button>
      </article>
      <button class="security-filter" onclick="SecurityTraining.openLevel(${levelIndex})">Retour aux modules</button>
    `;
    WolfGuide.set(document.querySelector(".wolf-guide-host"), "Je vais t'expliquer cette leçon étape par étape.", "guide");
    WolfGuide.speak(narration, document.querySelector(".wolf-mouth-caption"));
  }

  function validateLesson(levelIndex, moduleIndex) {
    const state = getLevelState(levelIndex);
    if (!state.lessons.includes(moduleIndex)) state.lessons.push(moduleIndex);
    setLevelState(levelIndex, state);
    renderLevel();
  }

  function startQuiz(levelIndex, moduleIndex) {
    if (levelIndex !== currentLevel) return;
    const state = getLevelState(levelIndex);
    if (state.lessons.length !== 3 || !state.lessons.includes(moduleIndex)) return;
    currentQuiz = {
      levelIndex,
      moduleIndex,
      questions: quizQuestions(moduleIndex),
      index: 0,
      score: 0,
      answered: false,
      selection: null
    };
    renderQuiz();
  }

  function renderQuiz() {
    if (!currentQuiz) return;
    const question = currentQuiz.questions[currentQuiz.index];
    document.getElementById("securityLevelContent").innerHTML = `
      <article class="security-lesson">
        <span class="tag">QUIZ ${currentQuiz.index + 1}/${currentQuiz.questions.length}</span>
        <h3>${escapeHtml(question.question)}</h3>
        <div class="answer-list">${question.answers.map((answer, index) => `
          <button class="answer-option" onclick="SecurityTraining.selectQuizAnswer(${index})">
            ${String.fromCharCode(65 + index)}. ${escapeHtml(answer)}
          </button>
        `).join("")}</div>
        <div id="securityQuizFeedback" class="feedback hidden"></div>
        <button id="securityQuizValidate" class="security-action" onclick="SecurityTraining.validateQuizAnswer()">Valider ma réponse</button>
        <button id="securityQuizNext" class="security-action security-hidden" onclick="SecurityTraining.nextQuizQuestion()">Question suivante →</button>
      </article>`;
  }

  function selectQuizAnswer(index) {
    if (!currentQuiz || currentQuiz.answered) return;
    currentQuiz.selection = index;
    document.querySelectorAll("#securityLevelContent .answer-option").forEach((button, i) => button.classList.toggle("selected", i === index));
  }

  function validateQuizAnswer() {
    if (!currentQuiz || currentQuiz.selection === null) {
      alert("Choisis une réponse avant de valider.");
      return;
    }
    const question = currentQuiz.questions[currentQuiz.index];
    currentQuiz.answered = true;
    const correct = currentQuiz.selection === question.correct;
    if (correct) currentQuiz.score++;
    document.querySelectorAll("#securityLevelContent .answer-option").forEach((button, index) => {
      button.disabled = true;
      if (index === question.correct) button.classList.add("correct");
      else if (index === currentQuiz.selection) button.classList.add("wrong");
    });
    const feedback = document.getElementById("securityQuizFeedback");
    feedback.className = `feedback ${correct ? "good" : "bad"}`;
    feedback.innerHTML = `${correct ? "✓ Bonne réponse." : "✗ Réponse incorrecte."}<br><br>${escapeHtml(question.explanation)}`;
    document.getElementById("securityQuizValidate").classList.add("security-hidden");
    document.getElementById("securityQuizNext").classList.remove("security-hidden");
  }

  function nextQuizQuestion() {
    if (!currentQuiz || !currentQuiz.answered) return;
    if (currentQuiz.index < currentQuiz.questions.length - 1) {
      currentQuiz.index++;
      currentQuiz.answered = false;
      currentQuiz.selection = null;
      renderQuiz();
      return;
    }
    const state = getLevelState(currentQuiz.levelIndex);
    if (!state.quizzes.includes(currentQuiz.moduleIndex) && currentQuiz.score >= 8) {
      state.quizzes.push(currentQuiz.moduleIndex);
      setLevelState(currentQuiz.levelIndex, state);
    }
    currentQuiz = null;
    renderLevel();
  }

  function completedLevels(sectorId) {
    const previousSector = currentSector;
    currentSector = sectorId;
    let count = 0;
    for (let index = 0; index < levelData.length; index++) {
      if (isStateComplete(getLevelState(index))) count++;
    }
    currentSector = previousSector;
    return count;
  }

  function resume() {
    if (currentSector) openCurrent();
    else if (typeof window.showSectors === "function") window.showSectors();
  }

  window.SecurityTraining = {
    open, openCurrent, openLevel, openLesson, validateLesson, startQuiz,
    selectQuizAnswer, validateQuizAnswer, nextQuizQuestion,
    nextWolfSlide, previousWolfSlide, selectWolfAnswer, validateWolfAnswer,
    validateWolfLesson, completeActivity, filter, completedLevels, getHomeSummary, resume
  };
}());

/* Ancien code applicatif désactivé : il est porté par scripts/app.js. */
/* const sectors = [
  {
    id: "industrie",
    name: "Industrie",
    icon: "🏭",
    description: "Usines, production, machines et transformation des matières premières.",
    context: "Dans une usine de fabrication de pièces métalliques"
  },
  {
    id: "btp",
    name: "BTP et Construction",
    icon: "🏗️",
    description: "Chantiers, travaux publics, bâtiments et infrastructures.",
    context: "Sur un chantier de construction"
  },
  {
    id: "agricole",
    name: "Agriculture",
    icon: "🌾",
    description: "Exploitations agricoles, cultures et activités agroalimentaires.",
    context: "Dans une exploitation agricole"
  },
  {
    id: "minier",
    name: "Secteur Minier",
    icon: "⛏️",
    description: "Extraction minière, carrières et traitement des minerais.",
    context: "Dans une exploitation minière"
  },
  {
    id: "transport",
    name: "Transport et Logistique",
    icon: "🚛",
    description: "Transport des marchandises, entreposage et circulation.",
    context: "Dans un entrepôt logistique"
  },
  {
    id: "sante",
    name: "Santé",
    icon: "🏥",
    description: "Hôpitaux, cliniques, laboratoires et soins.",
    context: "Dans un établissement de santé"
  }
];



const domains = [
  {
    id: "qualite",
    name: "Qualité",
    icon: "🎯",
    description: "Contrôle qualité, conformité, gestion des non-conformités et amélioration continue.",
    type: "fondamental"
  },
  {
    id: "environnement",
    name: "Environnement",
    icon: "🌍",
    description: "Gestion des déchets, prévention des pollutions et maîtrise des impacts environnementaux.",
    type: "fondamental"
  },
  {
    id: "hygiene",
    name: "Hygiène",
    icon: "🧼",
    description: "Hygiène industrielle, propreté, conditions sanitaires et prévention des expositions.",
    type: "fondamental"
  },
  {
    id: "securite",
    name: "Sécurité",
    icon: "🦺",
    description: "Identification des dangers, évaluation des risques et prévention des accidents.",
    type: "fondamental"
  },
  {
    id: "management",
    name: "Management QHSE",
    icon: "📊",
    description: "Pilotage intégré des quatre domaines, audits, indicateurs, conformité et amélioration continue.",
    type: "avance"
  }
];




const levels = [
  {
    name: "Niveau 1 : Découverte",
    description: "Comprendre les fondamentaux du domaine.",
    difficulty: "Débutant"
  },
  {
    name: "Niveau 2 : Identification",
    description: "Repérer les dangers, anomalies et non-conformités.",
    difficulty: "Intermédiaire"
  },
  {
    name: "Niveau 3 : Analyse",
    description: "Évaluer les risques et rechercher les causes.",
    difficulty: "Intermédiaire"
  },
  {
    name: "Niveau 4 : Prévention et maîtrise",
    description: "Choisir les mesures de prévention et les actions correctives.",
    difficulty: "Avancé"
  },
  {
    name: "Niveau 5 : Mission professionnelle",
    description: "Résoudre une situation complexe et piloter une démarche QHSE.",
    difficulty: "Expert"
  }
];

// Banque de questions pédagogiques
const questionBank = {
  qualite: [
    {
      question: "Quel est l'objectif principal de la qualité dans une entreprise ?",
      answers: [
        "Augmenter uniquement la production",
        "Satisfaire les exigences des clients et les exigences applicables",
        "Réduire le nombre de salariés",
        "Supprimer les contrôles"
      ],
      correct: 1,
      explanation: "La qualité vise à répondre aux exigences des clients et aux exigences applicables, tout en améliorant les processus."
    },
    {
      question: "Dans une entreprise, qu'est-ce qu'une non-conformité ?",
      answers: [
        "Un produit conforme",
        "Une absence de personnel",
        "Le non-respect d'une exigence",
        "Une augmentation des ventes"
      ],
      correct: 2,
      explanation: "Une non-conformité correspond au non-respect d'une exigence définie."
    },
    {
      question: "Quel outil permet de rechercher les causes d'un problème ?",
      answers: [
        "La méthode des 5 pourquoi",
        "Le planning des congés",
        "La fiche de paie",
        "Le registre des visiteurs"
      ],
      correct: 0,
      explanation: "Les 5 pourquoi permettent de remonter progressivement vers la cause racine d'un problème."
    },
    {
      question: "Que signifie PDCA ?",
      answers: [
        "Préparer, Déplacer, Contrôler, Arrêter",
        "Planifier, Réaliser, Vérifier, Agir",
        "Prévenir, Détecter, Corriger, Appliquer",
        "Produire, Distribuer, Contrôler, Acheter"
      ],
      correct: 1,
      explanation: "PDCA signifie Plan, Do, Check, Act. C'est un cycle d'amélioration continue."
    },
    {
      question: "Quel est le rôle d'un audit qualité ?",
      answers: [
        "Sanctionner systématiquement les salariés",
        "Vérifier la conformité et l'efficacité du système",
        "Remplacer la direction",
        "Supprimer les procédures"
      ],
      correct: 1,
      explanation: "Un audit permet de recueillir des preuves et d'évaluer la conformité ainsi que l'efficacité du système."
    }
  ],

  securite: [
    {
      question: "Quelle est la différence entre un danger et un risque ?",
      answers: [
        "Ce sont exactement les mêmes notions",
        "Le danger peut causer un dommage, le risque combine probabilité et gravité",
        "Le risque est toujours visible",
        "Le danger concerne uniquement les machines"
      ],
      correct: 1,
      explanation: "Le danger est une source potentielle de dommage. Le risque prend notamment en compte la probabilité et la gravité du dommage."
    },
    {
      question: "Quel est le premier objectif de l'évaluation des risques professionnels ?",
      answers: [
        "Identifier les dangers et évaluer les risques",
        "Augmenter les cadences",
        "Réduire les pauses",
        "Supprimer les formations"
      ],
      correct: 0,
      explanation: "L'identification des dangers et l'évaluation des risques permettent de construire un programme de prévention."
    },
    {
      question: "Que signifie EPI ?",
      answers: [
        "Équipement de Protection Individuelle",
        "Évaluation Professionnelle Industrielle",
        "Environnement de Production Interne",
        "Équipement de Prévention Industrielle"
      ],
      correct: 0,
      explanation: "Les EPI protègent individuellement les travailleurs contre certains risques professionnels."
    },
    {
      question: "Un opérateur remarque une fuite chimique. Quelle est la bonne réaction ?",
      answers: [
        "Continuer son travail",
        "Toucher le produit pour l'identifier",
        "Alerter, sécuriser la zone et appliquer la procédure d'urgence",
        "Nettoyer sans protection"
      ],
      correct: 2,
      explanation: "Il faut éviter toute exposition, alerter et appliquer les consignes adaptées à la substance et à la situation."
    },
    {
      question: "Quel est le principe de la hiérarchie des mesures de prévention ?",
      answers: [
        "Privilégier uniquement les EPI",
        "Supprimer le danger lorsque cela est possible, puis réduire le risque à la source",
        "Attendre qu'un accident survienne",
        "Remplacer toutes les formations par des affiches"
      ],
      correct: 1,
      explanation: "La prévention privilégie l'élimination du danger, la substitution et les mesures techniques et organisationnelles avant de s'appuyer sur les EPI."
    }
  ],

  environnement: [
    {
      question: "Qu'est-ce qu'un aspect environnemental ?",
      answers: [
        "Un élément d'une activité pouvant interagir avec l'environnement",
        "Une fiche de présence",
        "Un équipement de sécurité",
        "Un document commercial"
      ],
      correct: 0,
      explanation: "Un aspect environnemental est un élément des activités, produits ou services qui interagit ou peut interagir avec l'environnement."
    },
    {
      question: "Quel est un exemple d'impact environnemental ?",
      answers: [
        "Une réunion d'équipe",
        "La pollution d'un cours d'eau",
        "Une formation informatique",
        "Une augmentation des salaires"
      ],
      correct: 1,
      explanation: "La pollution d'un cours d'eau est un impact environnemental négatif."
    },
    {
      question: "Que signifie le tri sélectif ?",
      answers: [
        "Mélanger tous les déchets",
        "Trier les déchets selon leur nature et leur filière",
        "Brûler les déchets",
        "Jeter les déchets dans la nature"
      ],
      correct: 1,
      explanation: "Le tri sélectif permet d'orienter les déchets vers les filières de traitement et de valorisation appropriées."
    },
    {
      question: "Quel est l'objectif de l'ISO 14001 ?",
      answers: [
        "Gérer la comptabilité",
        "Mettre en place un système de management environnemental",
        "Contrôler uniquement les salariés",
        "Organiser les ventes"
      ],
      correct: 1,
      explanation: "ISO 14001 définit les exigences d'un système de management environnemental."
    },
    {
      question: "Une entreprise constate une consommation excessive d'eau. Quelle action est pertinente ?",
      answers: [
        "Ignorer le problème",
        "Identifier les causes et mettre en place un plan de réduction",
        "Augmenter les fuites",
        "Supprimer les relevés"
      ],
      correct: 1,
      explanation: "L'analyse des consommations permet d'identifier les causes et de définir des actions d'amélioration."
    }
  ],

  management: [
    {
      question: "Que signifie QHSE ?",
      answers: [
        "Qualité, Hygiène, Sécurité, Environnement",
        "Quantité, Habitude, Service, Économie",
        "Qualité, Humidité, Santé, Énergie",
        "Qualification, Hygiène, Santé, Entreprise"
      ],
      correct: 0,
      explanation: "QHSE signifie Qualité, Hygiène, Sécurité et Environnement."
    },
    {
      question: "Quel est le rôle d'un responsable QHSE ?",
      answers: [
        "Gérer uniquement les achats",
        "Piloter et améliorer les démarches QHSE",
        "Remplacer tous les opérateurs",
        "Gérer uniquement la production"
      ],
      correct: 1,
      explanation: "Le responsable QHSE coordonne les démarches de prévention, de conformité et d'amélioration continue."
    },
    {
      question: "Qu'est-ce qu'un audit interne ?",
      answers: [
        "Une inspection improvisée sans critères",
        "Une évaluation planifiée et méthodique du système",
        "Une réunion commerciale",
        "Un contrôle des salaires"
      ],
      correct: 1,
      explanation: "L'audit interne évalue de manière méthodique la conformité et l'efficacité du système de management."
    },
    {
      question: "Que signifie CAPA ?",
      answers: [
        "Correction et Actions Préventives Automatiques",
        "Corrective and Preventive Actions",
        "Contrôle et Analyse des Produits Agricoles",
        "Comité d'Application des Procédures"
      ],
      correct: 1,
      explanation: "CAPA signifie Corrective and Preventive Actions : actions correctives et préventives."
    },
    {
      question: "Quel est le but principal d'un système de management intégré ?",
      answers: [
        "Séparer totalement les démarches qualité, sécurité et environnement",
        "Coordonner plusieurs systèmes de management dans une démarche cohérente",
        "Supprimer les indicateurs",
        "Remplacer toutes les procédures par des affiches"
      ],
      correct: 1,
      explanation: "Un SMI permet de coordonner les exigences et les processus de plusieurs systèmes de management."
    }
  ]
};

let currentSector = null;
let currentDomain = null;
let currentLevel = 0;
let questions = [];
let questionIndex = 0;
let score = 0;
let selectedAnswer = null;
let answered = false;

// Sauvegarde de la progression
let progress = JSON.parse(
  localStorage.getItem("simuqhseProgress") || "{}"
);

function saveProgress() {
  localStorage.setItem(
    "simuqhseProgress",
    JSON.stringify(progress)
  );
}

function getKey(sector, domain) {
  return sector + "_" + domain;
}

function getCompleted(sector, domain) {
  return progress[getKey(sector, domain)] || [];
}

function getAllCompleted(sector) {
  return domains.reduce((total, domain) => {
    if (domain.id === "securite") {
      return total + SecurityTraining.completedLevels(sector);
    }
    return total + getCompleted(sector, domain.id).length;
  }, 0);
}

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goHome() {
  const summary = SecurityTraining.getHomeSummary();
  const totalActivities = 6 * 5 * 26;
  document.getElementById("homeActivityCount").textContent =
    summary.completedActivities + " / " + totalActivities;
  document.getElementById("homeActivityLabel").textContent = "étapes validées";
  document.getElementById("homeProgressBar").style.width =
    summary.percent + "%";

  if (summary.sectorName) {
    document.getElementById("homeJourneyTitle").textContent =
      "Reprends là où tu en étais";
    document.getElementById("homeJourneyText").textContent =
      `${summary.completedLevels}/30 niveaux validés · Prochaine étape : ${summary.sectorName}, ${summary.nextStep}.`;
    document.getElementById("homeResumeButton").textContent =
      "Reprendre " + summary.sectorName + " →";
  } else {
    document.getElementById("homeJourneyTitle").textContent =
      "Prêt à commencer sur le terrain ?";
    document.getElementById("homeJourneyText").textContent =
      "Choisis un secteur, étudie une leçon et progresse à ton rythme.";
    document.getElementById("homeResumeButton").textContent =
      "Choisir mon secteur →";
  }

  showPage("home");
}

function showSectors() {
  const grid = document.getElementById("sectorGrid");

  grid.innerHTML = sectors.map(sector => `
    <div class="sector-card" onclick="selectSector('${sector.id}')">
      <div class="card-icon">${sector.icon}</div>
      <h3>${sector.name}</h3>
      <p>${sector.description}</p>
      <span class="card-action">Explorer le secteur →</span>
    </div>
  `).join("");

  showPage("sectors");
}

function selectSector(id) {
  currentSector = sectors.find(s => s.id === id);
  showDomains();
}

function showDomains() {
  if (!currentSector) return;

  document.getElementById("sectorTitle").textContent =
    currentSector.icon + " " + currentSector.name;

  document.getElementById("sectorDescription").textContent =
    currentSector.description;

  const completed = getAllCompleted(currentSector.id);
  const total = domains.length * levels.length;
  const percentage = Math.round(completed / total * 100);

  document.getElementById("sectorProgressText").textContent =
    percentage + "%";

  document.getElementById("sectorProgressBar").style.width =
    percentage + "%";

  document.getElementById("domainGrid").innerHTML =
    domains.map(domain => {
      const done = domain.id === "securite"
        ? SecurityTraining.completedLevels(currentSector.id)
        : getCompleted(currentSector.id, domain.id).length;
      const percent = Math.round(done / levels.length * 100);

      return `
        <div class="domain-card"
             onclick="selectDomain('${domain.id}')">
          <div class="card-icon">${domain.icon}</div>
          <h3>${domain.name}</h3>
          <p>${domain.description}</p>
          <div class="domain-progress">
            ${done}/5 niveaux terminés • ${percent}%
          </div>
          <span class="card-action">Accéder au domaine →</span>
        </div>
      `;
    }).join("");

  showPage("domains");
}

function selectDomain(id) {
  currentDomain = domains.find(d => d.id === id);
  if (id === "securite") {
    SecurityTraining.open(currentSector);
    return;
  }
  showLevels();
}

function showLevels() {
  if (!currentDomain || !currentSector) return;

  document.getElementById("domainTitle").textContent =
    currentDomain.icon + " " + currentDomain.name;

  document.getElementById("domainDescription").textContent =
    currentDomain.description + " | Secteur : " + currentSector.name;

  const completed = getCompleted(currentSector.id, currentDomain.id);

  document.getElementById("levelList").innerHTML =
    levels.map((level, index) => {
      const done = completed.includes(index);
      const unlocked = index === 0 || completed.includes(index - 1);

      return `
        <div class="level-card ${unlocked ? "" : "locked"}"
             ${unlocked ? `onclick="startMission(${index})"` : ""}>
          <div class="level-number">
            ${done ? "✓" : index + 1}
          </div>
          <div class="level-content">
            <h3>${level.name}</h3>
            <p>${level.description}</p>
            <p>${level.difficulty}</p>
          </div>
          <div class="level-status">
            ${done ? "TERMINÉ ✓" : unlocked ? "COMMENCER →" : "🔒 VERROUILLÉ"}
          </div>
        </div>
      `;
    }).join("");

  showPage("levels");
}

function buildQuestions() {
  const base = questionBank[currentDomain.id];

  return base.map((q, index) => {
    let question = { ...q, answers: [...q.answers] };

    const sectorContext = currentSector.context;

    if (index === 1) {
      question.question =
        sectorContext + " : " + question.question;
    }

    if (index === 3) {
      question.question =
        "Dans le secteur " + currentSector.name +
        ", " + question.question;
    }

    return question;
  });
}

function startMission(levelIndex) {
  currentLevel = levelIndex;
  questions = buildQuestions();
  questionIndex = 0;
  score = 0;
  selectedAnswer = null;
  answered = false;

  document.getElementById("missionTag").textContent =
    currentSector.name + " • " + currentDomain.name;

  document.getElementById("missionTitle").textContent =
    levels[levelIndex].name;

  document.getElementById("missionDescription").textContent =
    "Mission professionnelle : " + currentSector.context +
    ". Mets tes connaissances en pratique.";

  showQuestion();
  showPage("mission");
}

function showQuestion() {
  const q = questions[questionIndex];

  selectedAnswer = null;
  answered = false;

  document.getElementById("questionNumber").textContent =
    `Question ${questionIndex + 1} / ${questions.length}`;

  document.getElementById("questionScore").textContent =
    "Score : " + score;

  document.getElementById("questionProgress").style.width =
    (questionIndex / questions.length * 100) + "%";

  document.getElementById("questionText").textContent =
    q.question;

  document.getElementById("answerList").innerHTML =
    q.answers.map((answer, index) => `
      <button class="answer-option"
              onclick="selectAnswer(${index})">
        ${String.fromCharCode(65 + index)}. ${answer}
      </button>
    `).join("");

  document.getElementById("feedback").className =
    "feedback hidden";

  document.getElementById("validateButton").classList.remove("hidden");
  document.getElementById("nextButton").classList.add("hidden");
}

function selectAnswer(index) {
  if (answered) return;

  selectedAnswer = index;

  document.querySelectorAll(".answer-option").forEach((button, i) => {
    button.classList.toggle("selected", i === index);
  });
}

function validateAnswer() {
  if (selectedAnswer === null) {
    alert("Choisis une réponse avant de valider.");
    return;
  }

  answered = true;

  const q = questions[questionIndex];
  const buttons = document.querySelectorAll(".answer-option");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === q.correct) {
      button.classList.add("correct");
    } else if (index === selectedAnswer) {
      button.classList.add("wrong");
    }
  });

  const correct = selectedAnswer === q.correct;

  if (correct) score++;

  const feedback = document.getElementById("feedback");

  feedback.className = "feedback " + (correct ? "good" : "bad");

  feedback.innerHTML =
    (correct ? "✓ Bonne réponse !" : "✗ Réponse incorrecte.") +
    "<br><br>" + q.explanation;

  document.getElementById("validateButton").classList.add("hidden");
  document.getElementById("nextButton").classList.remove("hidden");

  document.getElementById("questionScore").textContent =
    "Score : " + score;
}

function nextQuestion() {
  questionIndex++;

  if (questionIndex < questions.length) {
    showQuestion();
  } else {
    finishMission();
  }
}

function finishMission() {
  const percentage = Math.round(score / questions.length * 100);

  const key = getKey(currentSector.id, currentDomain.id);
  const completed = getCompleted(currentSector.id, currentDomain.id);

  // Un niveau est validé à partir de 60 %
  const passed = percentage >= 60;

  if (passed && !completed.includes(currentLevel)) {
    completed.push(currentLevel);
    progress[key] = completed;
    saveProgress();
  }

  document.getElementById("finalScore").textContent =
    score + "/" + questions.length;

  document.getElementById("resultPercentage").textContent =
    "Résultat : " + percentage + "%";

  document.getElementById("resultIcon").textContent =
    passed ? "🏆" : "📚";

  document.getElementById("resultTitle").textContent =
    passed ? "Mission réussie !" : "Continue tes efforts !";

  document.getElementById("resultMessage").textContent =
    passed
      ? "Félicitations ! Tu as validé ce niveau. Le niveau suivant est maintenant accessible si tu as terminé le précédent."
      : "Tu n'as pas encore atteint les 60 % nécessaires. Révise les corrections et recommence la mission.";

  showPage("results");
}

// Initialisation
goHome();


function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
  document.getElementById("sidebarOverlay").classList.toggle("visible");
}

function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").classList.remove("visible");
}

function openFeature(feature) {
  closeSidebar();

  const messages = {
    missions: "Cette rubrique regroupera les missions pratiques, les études de cas et les simulations professionnelles.",
    bibliotheque: "Cette bibliothèque regroupera les cours, les fiches techniques, les normes ISO, les procédures et les documents QHSE.",
    assistant: "L'assistant intelligent sera un outil d'aide pour répondre aux questions QHSE, expliquer les notions et accompagner les exercices.",
    statistiques: "Cette rubrique présentera les scores, les niveaux terminés et la progression dans les différents secteurs.",
    profil: "Cette rubrique permettra de consulter et de gérer le profil de l'apprenant."
  };

  alert(messages[feature]);
}
*/
