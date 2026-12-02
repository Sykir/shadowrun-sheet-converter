// Auto-generated from official Seafile VF PDFs by scratch/build_reference.py

export type SR6ReferenceCategoryId =
  | 'combat'
  | 'etats'
  | 'magie'
  | 'matrice'
  | 'rigging'
  | 'social'

export interface SR6ReferenceCategory {
  id: SR6ReferenceCategoryId
  labelFr: string
  labelEn: string
  descriptionFr: string
}

export interface SR6ReferenceTable {
  id: string
  category: SR6ReferenceCategoryId
  titleFr: string
  sourceRef: string
  columns: string[]
  rows: string[][]
}

export interface TarotArcanaCard {
  id: string
  number: string
  name: string
  symbolism: string
  upright: string
  reversed: string
  sourceRef: string
}

export const TAROT_SPREAD_POSITIONS = [
  {
    id: 'materiel',
    labelFr: 'Soi matériel primaire',
    labelEn: 'Primary Material Self',
    descriptionFr: 'Situation concrète, corps physique et condition immédiate dans le monde matériel.',
  },
  {
    id: 'astral',
    labelFr: 'Soi astral',
    labelEn: 'Astral Self',
    descriptionFr: 'Monde intérieur, émotions, psyché, aura et influences magiques ou spirituelles.',
  },
  {
    id: 'matriciel',
    labelFr: 'Soi matriciel',
    labelEn: 'Matrix Self',
    descriptionFr: 'Influences extérieures, réseau de contacts, Matrice et forces corporatistes autour du runner.',
  },
] as const

export const SR6_REFERENCE_CATEGORIES: SR6ReferenceCategory[] = [
  {
    "id": "combat",
    "labelFr": "Combat & Atout",
    "labelEn": "Combat & Edge",
    "descriptionFr": "Actions de combat, bonus & actions d’Atout (SR6 + Feu Nourri), soins et tactiques d’escouade."
  },
  {
    "id": "etats",
    "labelFr": "États & Blessures",
    "labelEn": "Statuses",
    "descriptionFr": "Tous les états SR6 officiels et les nouveaux états de Feu Nourri (Déséquilibré, Estropié, Muet)."
  },
  {
    "id": "magie",
    "labelFr": "Magie, Esprits & Traditions",
    "labelEn": "Magic & Traditions",
    "descriptionFr": "Actions magiques, procédures de Sorcellerie/Conjuration/Alchimie, esprits et traditions françaises."
  },
  {
    "id": "matrice",
    "labelFr": "Matrice, CI & Sprites",
    "labelEn": "Matrix, IC & Sprites",
    "descriptionFr": "Actions matricielles, Bruit, Score de Surveillance, 13 CI/GLACE et 5 types de Sprites."
  },
  {
    "id": "rigging",
    "labelFr": "Rigging & Véhicules",
    "labelEn": "Rigging & Vehicles",
    "descriptionFr": "Actions de rigger plongé, matrice de contrôle véhicule/drone, CCV/CCR et table des vitesses."
  },
  {
    "id": "social",
    "labelFr": "Social, Pression & Complications",
    "labelEn": "Social, Heat & Glitches",
    "descriptionFr": "Atouts sociaux, loyauté/réseau, réputation, pression policière, dissimulation et idées de complications."
  }
]

export const SR6_REFERENCE_TABLES: SR6ReferenceTable[] = [
  {
    "id": "ref_combat_actions",
    "category": "combat",
    "titleFr": "Actions de combat & coûts",
    "sourceRef": "Aides de jeu SR6 p. 1",
    "columns": [
      "Action",
      "Type",
      "Coût Atout"
    ],
    "rows": [
      [
        "Ajuster (I) / Changer de mode (L)",
        "Mineure",
        "—"
      ],
      [
        "Attaquer depuis un couvert (I) / Attaques multiples (I)",
        "Mineure",
        "—"
      ],
      [
        "Bloquer (L) / Esquiver (L) / Éviter (L) / Intercepter (L)",
        "Mineure",
        "—"
      ],
      [
        "Cibler (I) / Dégainer rapidement (I) / Recharger smartgun (I)",
        "Mineure",
        "—"
      ],
      [
        "Se coucher (I) / Se déplacer (I) / Se jeter par terre (L) / Se mettre à couvert (I) / Se relever (I)",
        "Mineure",
        "—"
      ],
      [
        "Arracher (L) / Faire trébucher (I) / Roulade tactique (L)",
        "Mineure",
        "2 / — / 1"
      ],
      [
        "Attaquer (I) / Assister (L) / Défense totale (L)",
        "Majeure",
        "—"
      ],
      [
        "Observer attentivement (I) / Préparer ou Recharger arme (I)",
        "Majeure",
        "—"
      ],
      [
        "Sprinter (I) / Ramasser ou poser objet (I) / Utiliser compétence (I)",
        "Majeure",
        "—"
      ],
      [
        "Coup assommant (mêlée) / Tirer depuis un couvert (à distance)",
        "Majeure",
        "2"
      ],
      [
        "Poignarder (mêlée) / Renverser (mêlée)",
        "Majeure",
        "1"
      ],
      [
        "Placement parfait (à distance)",
        "Majeure",
        "4"
      ],
      [
        "Viser les organes vitaux (toute attaque)",
        "Majeure",
        "5"
      ]
    ]
  },
  {
    "id": "ref_combat_edge_boosts",
    "category": "combat",
    "titleFr": "Bonus d’Atout universels & Feu Nourri",
    "sourceRef": "Aides de jeu SR6 p. 1 · Feu Nourri p. 93",
    "columns": [
      "Bonus d’Atout",
      "Atout",
      "Effet"
    ],
    "rows": [
      [
        "Prendre un risque (avant)",
        "1",
        "Transforme le jet en test à risque."
      ],
      [
        "Ajouter +3 à son Initiative (n’importe quand)",
        "1",
        "+3 au score d’initiative pour le round."
      ],
      [
        "Relancer un dé raté (après)",
        "1",
        "Relance 1 dé au choix après le jet."
      ],
      [
        "Ajouter +1 au résultat d’un dé (après)",
        "2",
        "Peut transformer un 4 en 5 ou annuler un 1."
      ],
      [
        "Donner 1 point d’Atout à un allié",
        "2",
        "Transfère 1 Atout à un coéquipier."
      ],
      [
        "Réduire de 1 l’Atout d’un adversaire (avant)",
        "2",
        "Retire 1 Atout avant déclaration ennemie."
      ],
      [
        "Acheter 1 succès automatique (après)",
        "3",
        "+1 succès net garanti sur le test."
      ],
      [
        "Récupérer 1 case étourdissante",
        "3",
        "Soigne 1 case du moniteur étourdissant."
      ],
      [
        "Ajouter son rang d’Atout à la réserve (avant)",
        "4",
        "Ajoute [ATOUT] dés + dés qui explosent sur 6."
      ],
      [
        "Relancer tous les dés ratés (après)",
        "4",
        "Relance intégrale des dés sans succès."
      ],
      [
        "Récupérer 1 case physique",
        "4",
        "Soigne 1 case du moniteur physique."
      ],
      [
        "Les 2 adverses comptent comme des 1 (avant)",
        "5",
        "Augmente fortement les risques de complication ennemie."
      ],
      [
        "Provoquer des effets particuliers (narration)",
        "5",
        "Déclenche un effet narratif/environnemental majeur."
      ],
      [
        "Je l’ai déjà vu dans une tridéo (Feu Nourri)",
        "4",
        "Exécute n’importe quelle technique d’art martial non apprise sur la prochaine action."
      ],
      [
        "Se rétablir d’un état (Feu Nourri)",
        "3 / niv (ou 5)",
        "Action majeure : réduit un état à niveaux (3/niv) ou supprime un état sans niveau (5 pts)."
      ]
    ]
  },
  {
    "id": "ref_combat_healing",
    "category": "combat",
    "titleFr": "Règles de Soins & Récupération",
    "sourceRef": "Aides de jeu SR6 p. 1",
    "columns": [
      "Méthode",
      "Test / Délai",
      "Effet"
    ],
    "rows": [
      [
        "Premiers soins",
        "Biotech + LOG (5 - Essence) · Délai 1 min",
        "Soigne 1 case E / succès net OU 1 case P / 2 succès nets (1 usage par série de blessures)."
      ],
      [
        "Médikit",
        "Biotech + LOG (5 - Essence) · 1h après",
        "1 min/case : soigne 1 case E, P ou surplus par succès net (1 charge)."
      ],
      [
        "Magie (Sort Soins)",
        "Sorcellerie + MAG (5 - Essence)",
        "Soigne 1 case E, P ou surplus par succès net (1 fois par série de blessures)."
      ],
      [
        "Récupération naturelle",
        "CON + VOL (1h E / 1 jour P)",
        "Soigne 1 case par succès (+2 dés avec assistance médicale)."
      ]
    ]
  },
  {
    "id": "ref_combat_fn_edge_actions",
    "category": "combat",
    "titleFr": "Actions d’Atout étendues (Feu Nourri)",
    "sourceRef": "Feu Nourri p. 88–92",
    "columns": [
      "Action d’Atout (Déclencheur)",
      "Coût",
      "Effet",
      "Source"
    ],
    "rows": [
      [
        "Adroit comme un singe (Escalade)",
        "2 pts",
        "Vous n’êtes pas du genre à garder les pieds sur terre. Vous ne connaissez pas la peur quand vous fendez le vent, vous balançant d’une prise à l’autre, en prêtant à peine attention à atterrir en toute sécurité. Modifiez la distance d’escalade de 1,2 m par…",
        "Feu Nourri p. 88"
      ],
      [
        "Ancré au sol (Défense)",
        "2 pts",
        "Lorsque quelqu’un tente de vous mettre à terre, vous avez le réflexe d’ajuster votre centre de gravité pour contrebalancer la force qui vous renverse. Le personnage fait un test d’Agilité + Athlétisme et ajoute ses succès à son indice de Constitution…",
        "Feu Nourri p. 88"
      ],
      [
        "Armoire à glace (Intercepter)",
        "2 pts",
        "Armoire à glace permet non seulement au personnage d’intercepter l’adversaire, mais aussi de l’empêcher de passer. Chaque succès réduit le déplacement de l’adversaire de 1 mètre. Si le résultat de l’attaque est supérieur à l’Agilité de l’adversaire,…",
        "Feu Nourri p. 89"
      ],
      [
        "Attaque ciblée : Destruction d’arme (Toute attaque)",
        "5 pts",
        "Si vous ne pouvez pas désarmer votre adversaire ou que vous voulez seulement frimer, vous pouvez diriger votre attaque sur l’arme de votre adversaire pour la détruire. Dans ce cas, la cible ne subit aucun dommage. Le test d’Attaque est le même que pour…",
        "Feu Nourri p. 89"
      ],
      [
        "Attaque ciblée : Neutraliser (Toute attaque)",
        "2 pts",
        "S’il vous est impossible de vaincre votre adversaire à la loyale, le mieux est encore de lui infliger une commotion en premier lieu. Avec cette attaque ciblée, si la VD modifiée est supérieure à l’attribut Réaction de la cible, celle-ci gagne l’état…",
        "Feu Nourri p. 89"
      ],
      [
        "Béquille (Toute attaque)",
        "2 pts",
        "Cette action inclut toute attaque qui cible le tendon, le genou ou d’autres parties de la jambe dans le but précis de ralentir un adversaire. Si la VD modifiée de l’Attaque est supérieure à l’Agilité de l’adversaire, celui-ci gagne l’état Entravé pendant…",
        "Feu Nourri p. 89"
      ],
      [
        "Claque assourdissante (Toute attaque)",
        "2 pts",
        "Un coup rapide sur les oreilles et l’adversaire sera incapable d’entendre cette incroyable répartie que vous venez de trouver. Si les succès nets sont supérieurs à la Volonté de l’adversaire, celui-ci gagne l’état Assourdi pendant un nombre de rounds de…",
        "Feu Nourri p. 89"
      ],
      [
        "Clouer (Attaque avec arme de jet ou arme de trait)",
        "2 pts",
        "Vous avez probablement déjà vu une scène d’action où la cible est clouée au mur par une flèche, un couteau ou quelque chose d’autre qui l’immobilise. Ce n’est pas simple, notamment parce qu’il est plus instinctif de viser les organes vitaux. Si la VD…",
        "Feu Nourri p. 89"
      ],
      [
        "Coup bas (Toute attaque de mêlée)",
        "2 pts",
        "Ici on ne cherche pas à respecter les règles, mais à délivrer un coup en traître, pour frapper l’adversaire en premier, le prendre au dépourvu, ou employer toute autre forme de combat déloyal. Si la VD modifiée est supérieure à la Volonté de…",
        "Feu Nourri p. 89"
      ],
      [
        "Démonstration de force (Bloquer)",
        "1 pt",
        "Un bâton qui tourbillonne à une vitesse incroyable, une barre en métal de près d’un mètre qui apparaît dans le champ de vision, ou même le son d’un objet massif fendant l’air peut être intimidant psychologiquement, même pour ceux qui sont éloignés ou qui…",
        "Feu Nourri p. 89"
      ],
      [
        "Diversion (Attaque de mêlée)",
        "2 pts",
        "Vous lancez un objet quelconque ou une arme de jet sur votre adversaire pour le déconcentrer et en profitez pour l’attaquer en combat rapproché. En dépensant une action mineure et en réussissant un test d’Athlétisme + Agilité (3), vous pouvez réduire la…",
        "Feu Nourri p. 89"
      ],
      [
        "Enchevêtrer (Lutte avec armes exotiques)",
        "2 pts",
        "Les armes exotiques telles que les fouets, les chaînes, les bolas et les lassos ont la capacité d’enchevêtrer un adversaire. Lorsqu’elles sont utilisées en lutte, après une attaque réussie, faites un test d’Agilité + Succès nets contre Agilité de la…",
        "Feu Nourri p. 90"
      ],
      [
        "Évasion karmique (Bloquer, Esquiver)",
        "2 pts",
        "Les dommages subis, c’est pas ce qui compte pour vous. Mais plutôt ce que votre contrat DocWagon Premium va devoir prendre en charge. Pour utiliser cette action, le personnage doit avoir tenté d’esquiver ou de bloquer une attaque qui pourrait lui…",
        "Feu Nourri p. 90"
      ],
      [
        "Faire le mort (Utiliser une compétence (Influence))",
        "3 pts",
        "Vous n’êtes pas encore tout à fait mort, mais vous voulez faire croire à votre adversaire que vous êtes fini, ou plus blessé que vous ne l’êtes vraiment. Le personnage fait un test d’Escroquerie + Charisme contre Volonté + Intuition. Le maître de jeu…",
        "Feu Nourri p. 90"
      ],
      [
        "Fracture (Toute attaque)",
        "4 pts",
        "Comme son nom l’indique, cette attaque est destinée à neutraliser l’efficacité au combat d’un adversaire ou sa capacité à s’échapper. Le personnage cible un membre précis (la jambe gauche, le bras droit, etc.). Cette attaque inflige un malus de –4 à la…",
        "Feu Nourri p. 90"
      ],
      [
        "Frappe à la gorge (Toute attaque de mêlée)",
        "2 pts",
        "Un coup efficace quand vous voulez que votre adversaire la ferme avec ses jurons, on est là pour se battre. Si les succès nets à ce test d’Attaque sont supérieurs à l’Agilité de l’adversaire, celui-ci gagne l’état Muet (p. 102). La durée de l’état…",
        "Feu Nourri p. 90"
      ],
      [
        "Frappe aveuglante (Toute attaque)",
        "4 pts",
        "Cette attaque spéciale vise les yeux des adversaires. Elle peut être aussi directe qu’un doigt dans l’œil ou indirecte, comme entailler le visage près des yeux pour que le sang obstrue la vue. Si l’attaque est réussie, la cible subit l’état Aveuglé à un…",
        "Feu Nourri p. 90"
      ],
      [
        "Parkour (Sprinter)",
        "2 pts",
        "Le personnage peut se déplacer rapidement et franchir des obstacles sur le terrain grâce à une série de mouvements de gymnastique. Cette action d’Atout permet à la fois des mouvements horizontaux et des mouvements verticaux avec une action majeure (au…",
        "Feu Nourri p. 90"
      ],
      [
        "Portée étendue (Attaque de mêlée)",
        "1 pt",
        "Lorsque vous maniez deux armes de mêlée, la portée Proche est étendue de 2 mètres pendant cette rencontre.",
        "Feu Nourri p. 90"
      ],
      [
        "Présence intimidante (Utiliser une compétence (Influence))",
        "2 pts",
        "Parfois, vous voulez juste vous redresser, contracter vos muscles et parler d’une voix autoritaire sans avoir à suriner une nouvelle série de gangers. Présence intimidante prévient les vauriens qu’ils feraient mieux de ne pas se frotter à vous. Pour…",
        "Feu Nourri p. 90"
      ],
      [
        "Projection (Lutte)",
        "2 pts ou 4 pts pour envoyer l’adversaire à un endroit précis",
        "Une fois que l’adversaire a été saisi, l’attaquant peut le soulever et le projeter. C’est un test de Combat rapproché + Force contre Constitution + Force. L’attaquant utilise son Score Offensif à mains nues et le défenseur ne subit pas le malus à sa…",
        "Feu Nourri p. 91"
      ],
      [
        "Prompt à dégainer (Dégainer rapidement, Attaque)",
        "2 pts",
        "Cette action d’Atout permet d’utiliser l’action Dégainer rapidement avec n’importe quelle arme de mêlée. Cette action doit être utilisée avec l’action majeure Attaquer.",
        "Feu Nourri p. 91"
      ],
      [
        "Protéger l’essentiel (Intercepter)",
        "2 pts",
        "Il faut parfois se sacrifier pour que le boulot soit fait. Si vous pouvez vous déplacer jusqu’à un allié en 1 action mineure, alors vous subissez les dommages de l’adversaire à la place de cet allié. Il vous est impossible de bloquer ou d’esquiver cette…",
        "Feu Nourri p. 91"
      ],
      [
        "Provocation (Utiliser une compétence (Influence))",
        "1 pt",
        "Quelqu’un tentera toujours de s’attaquer au mage en premier. Certains en font même des slogans. Si c’est le mage de votre groupe, alors vous devez lui retirer cette pression. L’une des options consiste à suggérer à l’adversaire de s’attaquer à quelqu’un…",
        "Feu Nourri p. 91"
      ],
      [
        "Repousser un adversaire (Attaque de mêlée, Déplacement)",
        "2 pts",
        "Vous vous jetez corps et âme dans cette attaque, en espérant à la fois faire mal et repousser violemment votre adversaire. Vous pouvez réaliser cette attaque contre votre ennemi après vous être déplacé d’au moins 5 mètres. Les succès nets permettent de…",
        "Feu Nourri p. 91"
      ],
      [
        "Retour à l’envoyeur ! (Éviter)",
        "3 pts",
        "Dans une tentative de survie presque folle, vous attrapez une grenade dégoupillée et essayez de la relancer plus loin. L’action mineure Éviter vous place au point d’impact de la grenade. Vous dépensez alors une action Ramasser un objet et faites un test…",
        "Feu Nourri p. 91"
      ],
      [
        "Riposte (Bloquer)",
        "4 pts",
        "Cette action permet au personnage de non seulement bloquer une attaque, mais aussi d’infliger éventuellement quelques dommages en retour. Premièrement, la dépense d’Atout permet au personnage de diminuer la base de dommages reçus de 2. Si son test de…",
        "Feu Nourri p. 91"
      ],
      [
        "Roulé-boulé (Le personnage obtient l’état À terre)",
        "1 pt",
        "Vous avez été renversé par une attaque (n’importe quelle attaque qui a mis le personnage à terre), mais vous pouvez au moins chuter à votre façon. Vous pouvez vous déplacer jusqu’à 1 mètre de l’emplacement où vous deviez atterrir (ce qui pourrait changer…",
        "Feu Nourri p. 91"
      ],
      [
        "Se rattraper aux branches (Tomber)",
        "2 pts",
        "Si vous êtes assez chanceux (façon de parler) pour tomber près d’un élément d’environnement tel qu’un mur, une falaise ou des arbres que vous pouvez atteindre, vous pouvez tenter de réduire votre énergie cinétique afin de ralentir votre chute pour un…",
        "Feu Nourri p. 91"
      ],
      [
        "Simuler (Toute attaque)",
        "2 pts",
        "Avec cette attaque, votre stratégie n’est pas de tuer ou de mutiler, mais de distraire, de déstabiliser votre adversaire ou de lui donner l’impression qu’il a gagné afin de le désavantager lorsqu’il tombe dans le panneau. Faites un test d’Attaque contre…",
        "Feu Nourri p. 92"
      ],
      [
        "Tir de couverture (Attaque TR ou TA)",
        "3 pts",
        "Pour faire simple, vous tirez le plus de balles possible en direction de votre adversaire pour le mettre en difficulté, ce qui permet à votre allié d’en profiter comme d’un couvert. Votre arme à feu doit tirer en Rafales ou en mode Tir Automatique.…",
        "Feu Nourri p. 92"
      ],
      [
        "Transfert de force (Faire trébucher)",
        "3 pts",
        "Au lieu d’utiliser la force pour contrer la force, vous essayez de tirer parti de la force et de l’élan de l’attaquant et de le déséquilibrer. Au lieu de bloquer l’attaque, le défenseur s’écarte, ce qui déséquilibre l’adversaire et, avec un peu de…",
        "Feu Nourri p. 92"
      ],
      [
        "Vif comme le vent (Sprinter)",
        "2 pts",
        "Grâce à une série de mouvements de gymnastique, le personnage utilise le terrain à son avantage en faisant des choses, comme se déplacer, pour ne laisser à découvert qu’une petite partie de son corps, glisser sur une rampe, sauter par-dessus les bancs,…",
        "Feu Nourri p. 92"
      ]
    ]
  },
  {
    "id": "ref_combat_squad_tactics",
    "category": "combat",
    "titleFr": "Tactiques d’escouade (TE — Influence + Logique)",
    "sourceRef": "Feu Nourri p. 82–85",
    "columns": [
      "Manœuvre",
      "Seuil",
      "Avantage tactique"
    ],
    "rows": [
      [
        "Barrage rampant",
        "4",
        "Équipe qui progresse +3 SO ; ennemi -3 SD (tir de soutien lourd)."
      ],
      [
        "Effraction dynamique",
        "3 (4 expl.)",
        "Participants +2 SO (+3 SO en embuscade) lors d’un assaut de pièce."
      ],
      [
        "Flanquer",
        "3",
        "Participants +2 SO (+3 si approche furtive), cible contournée -2 SD."
      ],
      [
        "Formation en diamant",
        "2",
        "-2 seuil Perception contre embuscade ; +2 Initiative si préparée avant combat."
      ],
      [
        "Ouverture d’angle",
        "Spécial",
        "+1 SD tous les 2 succès au test de TE pour l’opérateur en coin de mur."
      ],
      [
        "Progression en perroquet",
        "2 (couvert) / 3",
        "Tirs de couverture croisés : -3 SO pour les ennemis."
      ],
      [
        "Repli stratégique",
        "3",
        "+3 SD à l’équipe pendant le désengagement sous tirs de couverture."
      ],
      [
        "Sous le bouclier",
        "3",
        "Octroie le bonus au SD du bouclier balistique ou 1/2 Résistance d’un drone/véhicule."
      ],
      [
        "Tir de suppression",
        "2 (auto)",
        "Succès = nb de cibles ; réduit leur SD de VD et leur SO de VD/2 (arr. sup.)."
      ],
      [
        "Tirs croisés",
        "3",
        "Après Perception + INT (2) : attaquants +2 SO, défenseurs -3 SD."
      ],
      [
        "Tous contre un",
        "Spécial",
        "Attaque simultanée en meute (test d’équipe) : +1 VD tous les 2 coups nets."
      ]
    ]
  },
  {
    "id": "ref_statuses_sr6",
    "category": "etats",
    "titleFr": "États officiels SR6 & Feu Nourri",
    "sourceRef": "Aides de jeu SR6 p. 2 · Feu Nourri p. 102",
    "columns": [
      "État",
      "Effets mécaniques",
      "Source"
    ],
    "rows": [
      [
        "À terre",
        "Dépl. 2 m, Sprinter impossible. -4 dés mêlée/arc, -2 dés déf. proche, +2 dés déf. moyenne+. +2 SO armes à feu contre lui, -2 VD explosions.",
        "Aides SR6 p. 2"
      ],
      [
        "Assourdi I–III",
        "I–II : -3 dés/niveau tests auditifs. III : échec automatique aux tests auditifs.",
        "Aides SR6 p. 2"
      ],
      [
        "Aveuglé I–III",
        "I–II : -3 dés/niveau tests visuels. III : échec automatique aux tests visuels.",
        "Aides SR6 p. 2"
      ],
      [
        "Confus #",
        "-# dés à toutes les actions.",
        "Aides SR6 p. 2"
      ],
      [
        "Corrodé #",
        "Chaque round, résister à (#)P de dommages acides.",
        "Aides SR6 p. 2"
      ],
      [
        "Couvert I–IV",
        "+1/niv au SD et aux tests de défense. Mineure Attaquer depuis couvert. -2 dés attaque depuis Couvert IV ; pas de gain d’Atout.",
        "Aides SR6 p. 2"
      ],
      [
        "Déséquilibré",
        "Pas de dépense d’Atout sur attributs Physiques ni Défense. Compl. -> À terre. Mineure pour se rétablir.",
        "Feu Nourri p. 102"
      ],
      [
        "Désorienté",
        "-4 Initiative. Ni gain ni dépense d’Atout (brûler reste possible).",
        "Aides SR6 p. 2"
      ],
      [
        "Effrayé",
        "-4 dés aux tests et résistances face à la source de peur.",
        "Aides SR6 p. 2"
      ],
      [
        "Électrocuté",
        "-2 Initiative, -1 dé toutes actions, Sprinter impossible.",
        "Aides SR6 p. 2"
      ],
      [
        "Embrumé",
        "Impossible de passer entre plan physique et astral (projection/manifestation bloquées).",
        "Aides SR6 p. 2"
      ],
      [
        "Empoisonné #",
        "Fin de round : résister à (#)P ou E. VD -1 par round.",
        "Aides SR6 p. 2"
      ],
      [
        "Enflammé #",
        "Chaque round : résister à (#)P. Annulé par AGI+REA(2) (majeure) ou eau/Frigorifié/Trempé.",
        "Aides SR6 p. 2"
      ],
      [
        "Entravé",
        "Vitesse de déplacement à pied divisée par 2 (arr. sup.).",
        "Aides SR6 p. 2"
      ],
      [
        "Estropié I / II / III",
        "I : mineures du membre coûtent 2 mineures. II : majeures coûtent +1 mineure. III : Entravé (jambe) ou -4 dés (bras).",
        "Feu Nourri p. 102"
      ],
      [
        "Fatigué I–III",
        "-2 dés/niveau (hors résistance dommages). Marche 5 m, Sprint 10 m.",
        "Aides SR6 p. 2"
      ],
      [
        "Figé",
        "Immobilisé, -10 SD (min 0), défense impossible. Perception/comm. mentale & résis. dommages ok.",
        "Aides SR6 p. 2"
      ],
      [
        "Frigorifié",
        "-4 Initiative, -1 dé (hors résistance dommages). Annule/annulé par Enflammé.",
        "Aides SR6 p. 2"
      ],
      [
        "Immobilisé",
        "Déplacement impossible, -3 SO, -3 dés attaque, Réaction = 0 en défense.",
        "Aides SR6 p. 2"
      ],
      [
        "Invisible # / Silencieux #",
        "Repéré sur Perception (#). Version Supérieure affecte capteurs électroniques.",
        "Aides SR6 p. 2"
      ],
      [
        "Muet",
        "Incapable de parler (gestes/texto ok). Influence vocale bloquée selon MJ.",
        "Feu Nourri p. 102"
      ],
      [
        "Nauséeux",
        "Début round : CON + VOL (2) ou aucune action (si réussi : -1 mineure).",
        "Aides SR6 p. 2"
      ],
      [
        "Paniqué",
        "Ne peut rien faire d’autre que fuir/éviter la source de panique.",
        "Aides SR6 p. 2"
      ],
      [
        "Pétrifié",
        "Aucune action, +10 Armure, annule tout autre état infligeant des dommages.",
        "Aides SR6 p. 2"
      ],
      [
        "Trempé",
        "-6 dés contre dommages de froid et d’électricité. Annule/annulé par Enflammé.",
        "Aides SR6 p. 2"
      ]
    ]
  },
  {
    "id": "ref_magic_procedures",
    "category": "magie",
    "titleFr": "Actions & Procédures magiques",
    "sourceRef": "Aides de jeu SR6 p. 3",
    "columns": [
      "Domaine",
      "Jet / Paramètres",
      "Résistance & Drain"
    ],
    "rows": [
      [
        "Lancer un sort (Majeure / 4 Atout en mineure)",
        "MAG + Sorcellerie · SO = MAG + attr. tradition",
        "Combat direct : VOL+INT | Indirect : REA+VOL puis résis. · Drain VOL + tradition."
      ],
      [
        "Ajustements de sort",
        "Amplification (+1 VD / +2 Drain) · Extension zone (+2 m / +1 Drain)",
        "Drain physique si VD après résistance > MAG."
      ],
      [
        "Invoquer un esprit (Majeure)",
        "Conjuration + MAG vs (Puissance × 2)",
        "Services = succès nets. Drain = succès de l’esprit (VOL + tradition)."
      ],
      [
        "Bannir un esprit (Majeure)",
        "Conjuration + MAG vs (Puissance × 2)",
        "Succès nets retirent des services. Drain = 2 × succès esprit."
      ],
      [
        "Alchimie (Préparation)",
        "Enchantement + MAG vs Drain (Commande +2 / Contact +1 / Délai +2)",
        "Potentiel = succès nets. Déclenchement : Potentiel + MAG."
      ],
      [
        "Actions astrales",
        "Se projeter (MAJ), Se manifester (MAJ), Purifier (MAJ), Contresort (MAJ)",
        "Portée esprits : MAG × 100 m ; cumul Puissance max : MAG × 6."
      ]
    ]
  },
  {
    "id": "ref_magic_spirits",
    "category": "magie",
    "titleFr": "Caractéristiques des Esprits (Puissance P)",
    "sourceRef": "Aides de jeu SR6 p. 4",
    "columns": [
      "Type",
      "Attributs clés",
      "SD / Init (Phys./Astr.)",
      "Pouvoirs innés (* + Forme astrale, Conscience, Matérialisation)"
    ],
    "rows": [
      [
        "Esprits des Aînés",
        "CON P+1, RÉA P+2, FOR P-2, INT P+1",
        "1,5P+1 / [(2P+3)/2]+2D6",
        "Sorcellerie · Accident, Confusion, Dissimulation, Garde, Influence, Recherche, Sens accrus"
      ],
      [
        "Esprits de l’Air",
        "CON P-2, AGI P+3, RÉA P+4, FOR P-3",
        "1,5P-2 / [(2P+4)/2]+2D6",
        "Accident, Confusion, Dissimulation, Engloutissement (Air), Mouvement, Recherche"
      ],
      [
        "Esprits des Bêtes",
        "CON P+2, AGI P+1, FOR P+2",
        "1,5P+2 / 2P+2D6",
        "Contrôle animal, Mouvement, Peur, Sens accrus (ouïe, nocturne, odorat)"
      ],
      [
        "Esprits de l’Eau",
        "AGI P+1, RÉA P+2",
        "1,5P / [(2P+2)/2]+2D6",
        "Confusion, Dissimulation, Engloutissement (Eau), Mouvement, Recherche"
      ],
      [
        "Esprits du Feu",
        "CON P+1, AGI P+2, RÉA P+3, FOR P-2",
        "1,5P+1 / [(2P+4)/2]+2D6",
        "Accident, Attaque élém. (Feu), Aura énergie (Feu), Confusion, Engloutissement"
      ],
      [
        "Esprits de la Terre",
        "CON P+4, AGI P-2, RÉA P-1, FOR P+4",
        "1,5P+4 / [(2P-1)/2]+2D6",
        "Adhérence, Garde, Mouvement, Recherche"
      ]
    ]
  },
  {
    "id": "ref_magic_french_traditions",
    "category": "magie",
    "titleFr": "Traditions magiques françaises & d’Outre-mer",
    "sourceRef": "Bazar de l’Hexagone p. 54–59",
    "columns": [
      "Tradition",
      "Résistance au Drain",
      "Traits & spécificités"
    ],
    "rows": [
      [
        "Catholique française",
        "Volonté + Logique",
        "Traits + : Concentration accrue, Mage focalisé. Traits - : Non-létal, Robin des bois."
      ],
      [
        "Église Éveillée (Pays basque)",
        "Volonté + Charisme",
        "Traits + : Indomptable, Entraînement endurance astrale. Traits - : Code d’honneur, Invocateur maudit."
      ],
      [
        "Druidique bretonne",
        "Volonté + Charisme",
        "Esprits Dragon-Fée spéciaux. Traits + : Affinité esprits, Caméléon astral. Traits - : Balise astrale, Représentation."
      ],
      [
        "Chaféite de Mayotte",
        "Volonté + Logique",
        "Traits + : Esprit analytique, Esprit mentor (Djinns). Traits - : Code d’honneur, Indécis."
      ],
      [
        "Quimboise (Antilles / Guyane)",
        "Volonté + Charisme",
        "Tradition chamanique & herboristerie. Trait - recommandé : Tradition de possession."
      ],
      [
        "Vaudoue (Hexagone)",
        "Volonté + Charisme",
        "Vénération des Iwas. Traits + : Esprit mentor (Iwas), Masque astral. Trait - : Représentation."
      ]
    ]
  },
  {
    "id": "ref_matrix_basics",
    "category": "matrice",
    "titleFr": "Paramètres, Bruit, Score de Surveillance & Bonus d’Atout",
    "sourceRef": "Aides de jeu SR6 p. 5",
    "columns": [
      "Règle / Paramètre",
      "Formule / Valeur",
      "Effet"
    ],
    "rows": [
      [
        "Score Offensif / Défensif",
        "SO : Attaque + Corruption · SD : Traitement + Firewall",
        "Base des attaques et défenses matricielles."
      ],
      [
        "Initiative RA / RV",
        "RA : RÉA+INT+1D6 · Cold : INT+T+2D6 · Hot : INT+T+3D6",
        "Résis. dommages : Firewall · Résis. biofeedback : VOL."
      ],
      [
        "Convergence & SS",
        "Convergence à SS 40 (+1/prog. piratage, +1/+3 par round U/A)",
        "Persona brické, éjecté et géolocalisé par DIEU."
      ],
      [
        "Choc d’éjection",
        "3E (cold) / 3P (hot-sim) biofeedback",
        "Interdit toute utilisation d’Atout pdt (10 - VOL) minutes."
      ],
      [
        "Verrouillage de connexion",
        "Bloque Entrer/Sortir serveur, Rebooter, Changer interface",
        "Seule issue : réussir Se débrancher."
      ],
      [
        "Bruit par distance",
        "≤100 m: 0 · 101–1 km: 1 · 1–10 km: 3 · 10–100 km: 5 · >100 km: 8",
        "Connexion directe = 0 Bruit. Cage de Faraday : signal bloqué."
      ],
      [
        "Bonus d’Atout matriciels",
        "Optimisation (1), Signal hurlant (2), Technobavardage (2), Sous le radar (3)",
        "Ignore Bruit (2), CHA->LOG (2) ou action illégale sans SS (3)."
      ]
    ]
  },
  {
    "id": "ref_matrix_ic",
    "category": "matrice",
    "titleFr": "Contremesures d’Intrusion (CI / GLACE) — Init (T×2)+3D6, Réserve Indice×2",
    "sourceRef": "Aides de jeu SR6 p. 5",
    "columns": [
      "CI / GLACE",
      "Défense cible",
      "Effet de cybercombat"
    ],
    "rows": [
      [
        "Acide",
        "VOL + Firewall",
        "Firewall cible -1 / succès net (récupération 1 / min)."
      ],
      [
        "Blaster",
        "LOG + Firewall",
        "VD matriciels = Indice serveur + verrouillage de connexion."
      ],
      [
        "Bloqueuse",
        "VOL + Attaque",
        "Attaque cible -1 / succès net (0 = attaque impossible)."
      ],
      [
        "Brouilleuse",
        "VOL + Firewall",
        "Force la cible à rebooter au prochain tour (sauf verrouillée)."
      ],
      [
        "CI Noire",
        "INT + Firewall",
        "VD matriciels ET biofeedback = Indice serveur + succès nets."
      ],
      [
        "Crash",
        "INT + Firewall",
        "Plante 1 programme actif au hasard (reboot pour recharger)."
      ],
      [
        "Fragmenteuse",
        "VOL + Traitement",
        "Traitement de données -1 / succès net (0 = actions bloquées)."
      ],
      [
        "Furie",
        "INT + Firewall",
        "VD biofeedback = Indice serveur + succès nets."
      ],
      [
        "Patrouilleuse",
        "VOL + Corruption",
        "Détection Perception matricielle (renseigne serveur et lance CI)."
      ],
      [
        "Pot de colle",
        "LOG + Firewall",
        "Provoque un verrouillage de connexion sur la cible."
      ],
      [
        "Rongeuse",
        "VOL + Corruption",
        "Corruption cible -1 / succès net (récupération 1 / min)."
      ],
      [
        "Traqueuse",
        "VOL + Corruption",
        "Découvre la localisation physique exacte de la cible."
      ],
      [
        "Tueuse",
        "INT + Firewall",
        "VD matriciels = Indice serveur + succès nets."
      ]
    ]
  },
  {
    "id": "ref_matrix_sprites",
    "category": "matrice",
    "titleFr": "Sprites (Technomancien — Niveau N)",
    "sourceRef": "Aides de jeu SR6 p. 5 · SR6 p. 195",
    "columns": [
      "Sprite",
      "Attributs (A/C/T/F)",
      "Init / SO / SD",
      "Compétences & Pouvoirs"
    ],
    "rows": [
      [
        "Coursier",
        "N / N+3 / N+1 / N+2",
        "(2N)+1 +4D6 · SO 2N+3 · SD 2N+3",
        "Électronique, Piratage · Cookie, Hachage"
      ],
      [
        "Cracker",
        "N / N+3 / N+2 / N+1",
        "(2N)+2 +4D6 · SO 2N+3 · SD 2N+3",
        "Électronique, Piratage · Fantôme, Suppression"
      ],
      [
        "Données",
        "N-1 / N / N+4 / N+1",
        "(2N)+4 +4D6 · SO 2N-1 · SD 2N+5",
        "Électronique, Piratage · Camouflage, Filigrane"
      ],
      [
        "Erreur",
        "N+3 / N / N+1 / N+2",
        "(2N)+1 +4D6 · SO 2N+3 · SD 2N+3",
        "Électronique, Piratage · Tempête d’électrons, Piège"
      ],
      [
        "Machine",
        "N+1 / N / N+3 / N+2",
        "(2N)+3 +4D6 · SO 2N+1 · SD 2N+5",
        "Électronique, Ingénierie · Diagnostic, Prise contrôle, Stabilité"
      ]
    ]
  },
  {
    "id": "ref_matrix_actions",
    "category": "matrice",
    "titleFr": "Actions matricielles principales (pp. 181–186)",
    "sourceRef": "Aides de jeu SR6 p. 6",
    "columns": [
      "Action (L/I · Type)",
      "Test vs Défense",
      "Accès / Effet"
    ],
    "rows": [
      [
        "Percevoir la Matrice (L · MAJ RA / MIN RV)",
        "Électronique+INT vs VOL+Corruption",
        "— · Repère icônes et infos sur succès nets."
      ],
      [
        "Sonder l’accès (I · Étendu 1 min)",
        "Piratage+LOG vs VOL+F ou F×2",
        "— · Crée faille (10-IA) h ; +dés pour Backdoor."
      ],
      [
        "Utiliser une backdoor (I · MAJ)",
        "Piratage+LOG vs VOL+F",
        "— · Donne accès Admin sans augmenter SS !"
      ],
      [
        "Forcer l’accès (I · MAJ)",
        "Piratage+LOG (Cybercombat) vs VOL+F",
        "I/U · Accès brutal (défense +2/+4 si Admin)."
      ],
      [
        "Contrôler un appareil (L · MAJ)",
        "Électronique+LOG vs VOL+F",
        "U/A · Pilote/déclenche un appareil esclave."
      ],
      [
        "Éditer / Crypter / Décrypter un fichier (L/I · MAJ)",
        "Électronique+LOG vs INT/Corr+F",
        "U · Lit, copie, modifie ou verrouille fichiers."
      ],
      [
        "Pic de données / Empêtrer (I · MAJ)",
        "Piratage+LOG vs T+F",
        "I · VD (Att/2)+nets ou réduit Traitement."
      ],
      [
        "Traquer une icône (I · MAJ)",
        "Électronique+INT vs VOL/F+Corr",
        "A · Révèle la position physique du propriétaire."
      ],
      [
        "Imiter un ordre / Brouiller signaux (I · MAJ)",
        "Piratage+LOG vs Autopilote/T+F",
        "I / — · Fait obéir un appareil ou +Bruit 100 m."
      ],
      [
        "Se cacher / Effacer signature / Rebooter",
        "Piratage+INT ou LOG vs F",
        "—/U/A · Masque l’icône, efface traces ou réinitialise SS."
      ]
    ]
  },
  {
    "id": "ref_rigging_control",
    "category": "rigging",
    "titleFr": "Matrice de contrôle Véhicules & Drones",
    "sourceRef": "Aides de jeu SR6 p. 7",
    "columns": [
      "Paramètre",
      "Manuel / À distance",
      "Rigger plongé (RV)",
      "Drone autonome"
    ],
    "rows": [
      [
        "Initiative",
        "Physique / RA ou RV",
        "Initiative RV (INT+T+2D6/3D6)",
        "Autopilote × 2 + 4D6"
      ],
      [
        "Pilotage / Percuter (Attaque)",
        "Pilotage + RÉA (SO : Pil.+Sens.)",
        "Pilotage + INT (SO : Pil.+Sens.)",
        "Manœuvre + Autopilote"
      ],
      [
        "Arme de véhicule (Attaque)",
        "Ingénierie + LOG",
        "Ingénierie + LOG",
        "Acquisition [Arme] + Senseurs"
      ],
      [
        "Score Défensif / Défense",
        "SD : Pilotage + Blindage · RÉA + INT",
        "SD : Pilotage + Blindage · INT + INT",
        "Manœuvre + Blindage · Évasion + Auto"
      ],
      [
        "Résistance / Perception",
        "Résistance · Perception + INT",
        "Résistance · Perception + INT",
        "Résistance · Acuité + Senseurs"
      ],
      [
        "Infiltration / Filature",
        "Pilotage + INT",
        "Pilotage + INT",
        "Furtivité + Autopilote"
      ]
    ]
  },
  {
    "id": "ref_rigging_boosts_speeds",
    "category": "rigging",
    "titleFr": "Atouts Rigging, CCV, CCR & Table des vitesses",
    "sourceRef": "Aides de jeu SR6 p. 7",
    "columns": [
      "Élément",
      "Règle / Équivalence",
      "Détail"
    ],
    "rows": [
      [
        "Manœuvre risquée (3 Atout, MAJ)",
        "Course-poursuite",
        "Seuil +1 au test de pilotage d’un adversaire."
      ],
      [
        "Mets la gomme (4 Atout, MAJ)",
        "Accélération",
        "ACC × 2 pendant 1 round ; véhicule subit 1 case non résistée."
      ],
      [
        "Pilotage précis (3 Atout, avant)",
        "Bonus Atout",
        "Maniabilité du véhicule -1 pour le test."
      ],
      [
        "Câblage de contrôle (CCV)",
        "Maniabilité -(indice CCV)",
        "Remise d’Atout de 1 sur tous les tests de véhicule. Plongée : CON->VOL, FOR->CHA, AGI->LOG, RÉA->INT."
      ],
      [
        "CCR (Console de Commande)",
        "Max drones asservis : 3 × indice",
        "1 action commande tous les drones asservis ; partage [Traitement] autosofts ; Bruit -(IA)."
      ],
      [
        "Échelle des vitesses",
        "10 m/rd ≈ 12 km/h · 50 m/rd ≈ 60 km/h",
        "100 m/rd ≈ 120 km/h · 150 m/rd ≈ 180 km/h · 200 m/rd ≈ 240 km/h · 500 m/rd ≈ 600 km/h."
      ]
    ]
  },
  {
    "id": "ref_social_heat",
    "category": "social",
    "titleFr": "Réputation, Pression (2D6 fin de séance) & Contacts",
    "sourceRef": "Aides de jeu SR6 p. 9–10",
    "columns": [
      "Indice / Seuil",
      "Effet en jeu",
      "Détails"
    ],
    "rows": [
      [
        "Tests sociaux",
        "Influence+CHA (ou LOG) / Escroquerie+CHA",
        "Défense : VOL + INT (ou VOL + LOG)."
      ],
      [
        "Loyauté Contact (1–12)",
        "1–2 Mercenaire · 5–6 Connaissance · 7–8 Pote · 11–12 Frère d’arme",
        "Réseau : 1 Rue · 4 Chef gang · 6–7 Maire · 9 Cadre corpo · 11–12 Célébrité."
      ],
      [
        "Réputation (±10)",
        "+10 : Remise Atout flics/public/runners (-10 : idem criminels)",
        "Criminels ont remise vs +10 ; forces de l’ordre ont remise vs -10."
      ],
      [
        "Gain de Pression (fin séance)",
        "2D6 + Modifs : 9 (+1 Pression), 15 (+2 Pression)",
        "+1 violence intense/meurtre/médias ; -1 discrétion/pot-de-vin/alibi."
      ],
      [
        "Effets Pression (4–17+)",
        "4–6: -25% temps KE · 7–9: -50% · 10: SIN brûlé · 17+: Élite",
        "14–16 : avis de recherche Big Ten / nation ; 17+ : Samouraïs rouges / Wildcats."
      ],
      [
        "Actions d’Atout sociales",
        "Haranguer (4), Se mettre dans la poche (4), Ami d’un ami (R+L)",
        "Graisser la patte (2 pts) : +1 Loyauté pour 1 test."
      ]
    ]
  },
  {
    "id": "ref_social_conceal_glitches",
    "category": "social",
    "titleFr": "Dissimulation, Indices d’Appareil & Complications",
    "sourceRef": "Aides de jeu SR6 p. 8, 11–12",
    "columns": [
      "Domaine",
      "Barème / Exemples",
      "Complication / Échec critique typique"
    ],
    "rows": [
      [
        "Indices d’Appareil (IA)",
        "IA 1 Public · IA 2 Standard/Arme · IA 3 Corpo · IA 4 Betaware · IA 5 Deltaware",
        "IA 6 : matériel expérimental / spatial."
      ],
      [
        "Seuils de Dissimulation",
        "0 Canon · 1 Fusil/Épée · 2 SMG · 3 Pistolet · 4 Poche · 8 Mini/Implant",
        "Détection chimique : +1 / 10 balles ou grenade ou 100 g plastic."
      ],
      [
        "Complications Combat / Tir",
        "Arme enrayée (MAJ déblocage), Recul (Désorienté), Munition défectueuse",
        "Échec critique : arme explose, tir allié, perte définitive d’arme."
      ],
      [
        "Complications Magie",
        "Drain +1, Contrecoup (1 round sans sort), Drain devient Physique",
        "Échec critique : Drain subi sans résistance ou par allié, esprit incontrôlé."
      ],
      [
        "Complications Matrice / Pilotage",
        "Initiative -3, SS +3, Feedback (-1 attribut), Court-circuit (Électrocuté)",
        "Échec critique : Choc d’éjection, DIEU prévenu (2 rounds), perte contrôle véhicule."
      ]
    ]
  }
]

export const TAROT_MAJOR_ARCANA: TarotArcanaCard[] = [
  {
    "id": "tarot_000",
    "number": "000",
    "name": "Le Bâtard",
    "symbolism": "Un homme, jeune en apparence, mais doté d’une grande sagesse apparemment acquise au cours de nombreuses vies, se tient au bord d’un précipice moderne. L’étendue devant lui ne le préoccupe pas, pas plus que le sort d’un autre qui se trouve en dessous de lui. Il est un prince du destin et ce monde est son royaume. Il ne ressent ni peur, ni joie, ni honte, ni honneur ; il est donc libre. Les lames du tarot commencent avec lui, car il représente l’âme du voyage auquel elles invitent. Il n’a pas de numéro, car il n’est pas une étape sur ce chemin, mais le pèlerin. À l’endroit, il a les yeux ouverts sur les possibilités du monde. À l’envers, ses yeux sont fermés et il peut basculer dans le précipice.",
    "upright": "liberté, aventure, début, hystérie, dépendance, délire, frénésie",
    "reversed": "négligence, stupidité, absence, imprudence, apathie, vanité",
    "sourceRef": "Guide du Tarot p. 4"
  },
  {
    "id": "tarot_001",
    "number": "001",
    "name": "La Matrice",
    "symbolism": "Un jeune personnage sous la forme d’un artiste ou d’un athlète attire l’attention. Son visage évoque le divin Mercure ou Wotan. Son sourire montre qu’il est sûr de lui et ses yeux sont brillants. Émane de lui le signe du Saint-Esprit, le signe de la vie, comme une corde sans fin, formant le symbole de Moebius, celui des possibilités infinies. Autour de sa taille se trouve une ceinture en forme de serpent semblant dévorer sa propre queue, un autre symbole de sa quête éternelle. Autour de lui se trouvent les quatre symboles de ses études : une corne, un cristal, un pendentif et un sabre. La connaissance est le pouvoir, et il sait tout. La Matrice est le refuge de celui en quête de savoir, un lieu où chacun peut apprendre et grandir.",
    "upright": "compétences, connaissances, quêtes, habilité, confiance en soi, volonté, application à l’étude",
    "reversed": "inexactitude, erreur, superficialité, inquiétude, aveuglement, arrogance, confusion",
    "sourceRef": "Guide du Tarot p. 4"
  },
  {
    "id": "tarot_002",
    "number": "002",
    "name": "La Grande Prêtresse",
    "symbolism": "La Grande Prêtresse évoque la sagesse de ses ancêtres. Celle-ci se manifeste sous la forme d’un serpent et lui apporte une âme à interroger. Un brasero fait d’un feu lunaire brûle, brillant, à ses pieds. La prêtresse porte une large coiffe qui évoque le soleil et s’oppose ainsi aux ténèbres de la mort. Ses vêtements divins sont faits de la vie ellemême, ressuscitée avec un dessein renouvelé. Malgré sa férocité, elle sait déceler les vérités et elle les manie afin de servir la justice.",
    "upright": "intuition, mystère, futur caché, sujet féminin de la question du consultant, possiblement la consultante elle-même (si c’est une femme), silence, sagesse, subconscient",
    "reversed": "passion, ardeur morale ou physique, vanité, secrets, intentions cachées",
    "sourceRef": "Guide du Tarot p. 4"
  },
  {
    "id": "tarot_003",
    "number": "003",
    "name": "Aes Sídhe Banrìgh",
    "symbolism": "Le Reine des Elfes est une vision divine d’une beauté qui n’est pas de notre monde et qui plane au-dessus d’un terreau fertile. Sa robe diaphane ondule de manière éthérée. Dans une main, elle tient une grenade, la pomme d’Eden originelle. Devant elle, un bâton d’or lévite, symbole de son autorité divine. En dessous, une botte de céréales représente les richesses de la terre dans son domaine. Elle est presque une déesse et ce n’est pas faute d’adorateurs. Elle est au-delà des épreuves des simples mortels et réserve son pouvoir pour commander la nature.",
    "upright": "fertilité, nature, beauté, action, initiative, révélation, célébration",
    "reversed": "inconnue, impossible à appréhender, clandestinité, difficulté, doute, dénouement",
    "sourceRef": "Guide du Tarot p. 4"
  },
  {
    "id": "tarot_004",
    "number": "004",
    "name": "Le Directeur Général",
    "symbolism": "Un homme aux grandes responsabilités attend d’être informé ou interrogé. Son temps est précieux et son pouvoir presque infini. Un unique fauteuil devant lui attend le consultant, qui risque de lui faire perdre son temps. Il n’est pas de ce monde, c’est un être presque purement fait de pensées. Son symbole, le bélier, illustre sa masculinité manifeste. Il affronte de face ceux qui viennent le défier. Ce qui ne signifie pas nécessairement qu’il est sans cœur ou peu charitable, car il incarne la grandeur à tous les niveaux.",
    "upright": "pouvoir, stabilité, protection, grandeur, raison, logique, soutien, bienveillance, aide, croyance, autorité, volonté",
    "reversed": "domination, menace, autocratie, despotisme, oligarchie, fascisme, obstacle, immaturité",
    "sourceRef": "Guide du Tarot p. 5"
  },
  {
    "id": "tarot_005",
    "number": "005",
    "name": "Le Pouvoir Suprême",
    "symbolism": "Il n’y a qu’un Pouvoir Suprême sous lequel le monde est unifié : la richesse toute puissante. Le satellite à triple anneau en orbite audessus de la terre est la plus coûteuse et la plus précieuse des choses au monde. Il est composé de trois étages, de trois croix et d’un bâton. Deux globes le soutiennent : La Terre et la Lune. C’est une banque qui n’a d’autre autorité que la sienne, mais c’est le pilier sur lequel tout est construit. Les clés de ses mystères sont réservées à l’élite, et l’on peut entrevoir ici l’entrée dans ce cercle.",
    "upright": "unification, alliance, économie, inspiration, moyens, carburant, investissement, conformité",
    "reversed": "fardeau, dette, captivité, société, faiblesse, restriction",
    "sourceRef": "Guide du Tarot p. 5"
  },
  {
    "id": "tarot_006",
    "number": "006",
    "name": "Les Avatars",
    "symbolism": "Les trois parties d’une femme s’efforcent de fusionner et de trouver une synergie entre elles. Son soi physique, son soi spirituel et son soi social s’entraident en cas de besoin, se balançant au rythme invisible de son âme collective. Le monde est aujourd’hui fracturé. La recherche de la paix dans l’unité ne se fait plus vers l’extérieur, à la recherche d’un partenaire ou d’un compagnon, mais à l’intérieur, à la recherche d’une acceptation et d’une résolution. On dit que l’on est incapable d’aimer l’autre sans d’abord s’aimer soi-même. Les Avatars sont les soi entremêlés en chacun de nous, en quête constante d’équilibre.",
    "upright": "sa propre essence, âme, union, paix intérieure, acceptation de soi, confiance en soi, attractivité, amour, beauté, choix",
    "reversed": "disharmonie, psyché fracturée, échec, relations frustrantes, schizophrénie",
    "sourceRef": "Guide du Tarot p. 5"
  },
  {
    "id": "tarot_007",
    "number": "007",
    "name": "La Bécane",
    "symbolism": "Une fière et fabuleuse silhouette chevauche une moto exotique en suivant deux grands félins ; l’un d’esprit, l’autre de technologie. Elle brandit un bâton de pouvoir et sa tête est couronnée d’étoiles. Tout comme l’Arcane précédente représente l’équilibre émotionnel d’une personne, celle-ci incarne l’équilibre intellectuel d’un individu. Les moitiés droite et gauche de l’esprit ordonnent respectivement les pensées organiques et mathématiques de l’être. Cette carte représente généralement la victoire du consultant dans les premiers défis qu’il affronte et la façon dont il réagit, ou l’équilibre qu’il utilise pour prendre les décisions importantes dans sa vie.",
    "upright": "providence, progrès, triomphe, percée, conquête, célébration",
    "reversed": "confusion, émeute, querelle, dispute, défaite, trouble, agression",
    "sourceRef": "Guide du Tarot p. 5"
  },
  {
    "id": "tarot_008",
    "number": "008",
    "name": "La Discipline",
    "symbolism": "Une femme domine une bête sauvage, contenant sa nature. Elle-même vient de cette nature. On pourrait la croire indomptable, mais elle se maîtrise, elle et le monde, avec une grande force. Elle serait une grande alliée ou une adversaire redoutable. Des trois vertus des Arcanes majeurs, La Discipline est la plus simple à comprendre et la plus facile à appliquer. La Discipline n’est pas juste se contrôler soi-même (volonté) ni la domination des autres (charisme) mais la capacité d’insuffler une direction, un but, à toute force. Elle crée l’ordre à partir du chaos dans tous les domaines.",
    "upright": "discipline, force, contrôle, direction, courage, patience, compassion",
    "reversed": "faiblesse, doute, résistance, force opposée",
    "sourceRef": "Guide du Tarot p. 6"
  },
  {
    "id": "tarot_009",
    "number": "009",
    "name": "L’Ermite",
    "symbolism": "L’Ermite vit une vie de discipline et d’ordre. Pour le monde extérieur, il apparaît asocial et intolérant, mais il est en fait complètement concentré sur ses propres objectifs. Le monde extérieur est une distraction qu’il ne peut se permettre car il est sensible, bon et il peut facilement être blessé. Dans sa main brille une lueur provenant de sa force intérieure. Plus qu’une simple lumière pour se guider, c’est un indicateur de la proximité de son but. Des défis restent cependant à relever, et l’on ne sait pas s’il sera à la hauteur de la tâche.",
    "upright": "cran, introspection, détermination, circonspection, mesure",
    "reversed": "isolation, peur, négligence, mauvaise gestion, prudence irraisonnée",
    "sourceRef": "Guide du Tarot p. 6"
  },
  {
    "id": "tarot_010",
    "number": "010",
    "name": "La Roue de Fortune",
    "symbolism": "Au hasard du chemin, une rencontre s’impose parfois à nous. Historiquement, la Roue de Fortune est illustrée par des éléments multiculturels et mystiques qui évoquent tous des secrets divins que l’on ne peut atteindre. Le sort, le destin, la destinée et la voie sont tous des moyens d’accepter ces choses que l’on ne peut pas contrôler. Ce que l’on peut contrôler, cependant, est le premier pas sur ce chemin. L’aventure fait avancer une personne tandis que la peur en retient une autre. Lorsque la Roue apparaît dans le passé, elle représente un chemin pris ou, à l’inverse, ignoré. Dans le futur, la Roue suppose une décision probable concernant un chemin dont le résultat est incertain.",
    "upright": "chance, sort, destin, destinée, inévitabilité, prédestination, audace",
    "reversed": "suspicion, peur, réticence, crainte, paralysie",
    "sourceRef": "Guide du Tarot p. 6"
  },
  {
    "id": "tarot_011",
    "number": "011",
    "name": "La Justicière",
    "symbolism": "Une jeune femme regarde de haut celui qui l’observe avec un air de défi. Qui ose contester son droit de rendre la justice ? Qui ose questionner son sens de la morale ? Dans un monde où la justice est mesurée uniquement par le pouvoir et l’influence, en quoi est-elle pire qu’un système d’employés achetés et payés par les puissants pour qu’ils se maintiennent en place ? Originellement considérée comme l’une des trois vertus, cette autoproclamée juge, jury et bourreau est le dernier arbitre de la moralité. Dans les yeux des victimes, elle est une héroïne. Pour ceux qui veulent avoir la mainmise sur la loi, c’est une criminelle.",
    "upright": "vengeance, vertu, commandement, initiative, charisme",
    "reversed": "différents départements de la loi, complications légales, sectarisme, préjugés, sévérité excessive, négligence",
    "sourceRef": "Guide du Tarot p. 6"
  },
  {
    "id": "tarot_012",
    "number": "012",
    "name": "Le Pendu",
    "symbolism": "C’est littéralement un état de suspension. Pris entre le « chemin inférieur » de l’Arcane majeur et les vérités et défis plus larges du « chemin supérieur », le Pendu applique les leçons apprises et passe à l’action. Quoi qu’il arrive, le temps de la passivité est révolu. Bien qu’il soit vulnérable, le pendu montre un niveau de préparation et d’engagement. Lorsqu’il est inversé, son équilibre est précaire.",
    "upright": "sacrifice, suspension, épreuves, engagement",
    "reversed": "martyre, mauvaise préparation, retard",
    "sourceRef": "Guide du Tarot p. 7"
  },
  {
    "id": "tarot_013",
    "number": "013",
    "name": "...404...",
    "symbolism": "… données manquantes ou erronées lors de l’analyse de la bibliothèque. Le point d’entrée de la procédure ?XObjektCompiledFurMSekure@@ KLJHA087234Klass n’a pu être trouvée dans la bibliothèque de texte dynamique…",
    "upright": "changement, conclusions, transformation, mortalité, destruction, échec absolu",
    "reversed": "paralysie, pétrification, espoir anéanti, progrès empêché",
    "sourceRef": "Guide du Tarot p. 7"
  },
  {
    "id": "tarot_014",
    "number": "014",
    "name": "Le Seuil",
    "symbolism": "Voici le Gardien du Seuil, à qui vous devez prouver votre valeur pour traverser la frontière. Plus que la détentrice des secrets, elle est un point de contrôle au sein de l’âme, c’est elle qui détermine si l’on est prêt à passer de l’autre côté. La plupart des gens vivent dans leur propre monde, de leur propre côté. Seules les personnes éclairées peuvent maîtriser d’autres connaissances sans en être choquées ni les rejeter. L’une des trois vertus originelles, le Seuil incarne l’équilibre, ou la tempérance, entre toutes les forces opposées.",
    "upright": "gestion, équivalence, économie d’énergie, échange, équilibre, tempérance, modération",
    "reversed": "déséquilibre, excès, mauvaise gestion, manque de vision, conflit, discorde, désalignement, désespérance d’être guidé",
    "sourceRef": "Guide du Tarot p. 7"
  },
  {
    "id": "tarot_015",
    "number": "015",
    "name": "Le Dragon",
    "symbolism": "Le Dragon est l’autorité suprême. Cette bête particulière est aussi à l’aise dans un conseil d’administration que dans la bouche de l’enfer. Un homme et une femme sont attachés à son service, par choix et de manière indéfectible. Ce serait une erreur de le considérer comme le Mal, même s’il peut le permettre. Ses motivations et ses considérations ne sont pas humaines. Par conséquent, ceux qui bénéficient ou souffrent de ses actions sont à la merci de ses caprices plutôt que de ses louanges ou de sa réprobation. Une récompense peut être obtenue par des sacrifices, mais ne suscitez pas sa colère. Nul n’est simplement renvoyé de sa cour.",
    "upright": "servitude, dépendance, matérialisme, luxure, luxe, pillage, domination",
    "reversed": "malveillance, mesquinerie, aveuglement, misère, oppression",
    "sourceRef": "Guide du Tarot p. 7"
  },
  {
    "id": "tarot_016",
    "number": "016",
    "name": "La Tour",
    "symbolism": "L’histoire secrète de la Tour est incertaine mais constante. Bastion emblématique, c’est le centre d’une action ou d’une intervention divine. Deux personnages (au moins) s’effondrent en conséquence. La Tour est une tentative d’assimilation au divin et représente le sommet de ce qui peut être atteint. Cette carte est la contrepartie de cet orgueil démesuré. Contrairement à la 13e carte, il ne s’agit pas d’une carte représentant l’égalité de tous ayant à faire face aux changements. Il s’agit d’une ruine ou d’un châtiment spécifique et mérité, quand bien même celui-ci trouve sa cause dans un manque de planification (par exemple, les pieds d’argile). La plupart enlèvent cette carte avant un tirage.",
    "upright": "désastre, bouleversement, révélation, catastrophe, ruine",
    "reversed": "détresse, adversité, disgrâce, oppression, emprisonnement, déchéance",
    "sourceRef": "Guide du Tarot p. 8"
  },
  {
    "id": "tarot_017",
    "number": "017",
    "name": "La Comète",
    "symbolism": "Un homme révèle sa nouvelle forme sous la puissance de la Comète. La Comète est une étoile factice, elle peut tromper le voyageur et lui donner de faux espoirs s’il s’est éloigné de son chemin. Elle est le signe avant-coureur d’une transformation forcée et d’une perte, mais pas nécessairement de l’abandon. Les plus sages la reconnaissent pour ce qu’elle est, une distraction passagère qui fait perdre de vue son véritable chemin et qui doit être surmontée.",
    "upright": "épreuves, distraction, découragement, perte de la foi, faux espoir",
    "reversed": "renouveau, inspiration, changement de cap, Éveil",
    "sourceRef": "Guide du Tarot p. 8"
  },
  {
    "id": "tarot_018",
    "number": "018",
    "name": "Les Ombres",
    "symbolism": "Dans les Ombres on façonne son destin. Quels que soient les plans de chacun, ils seront affectés par l’inconnu et ceux, cachés, des autres. Une grande ville illumine le ciel au loin, tandis qu’au premier plan, les Ombres (apparemment illuminées par l’activité et les publicités) attirent toute l’attention. Voici les entrées de tous les endroits malséants et dédiés aux activités secrètes. Une paire de cabots se bat dans un duel à mort et barre le chemin. Les interrompre revient à attirer l’attention sur soi. Il est toujours préférable de repérer, mais pas de se faire remarquer par l’assassin dans l’obscurité.",
    "upright": "ennemis, danger, illusion, peur, anxiété, insécurité",
    "reversed": "tristesse, confusion, silence, erreur",
    "sourceRef": "Guide du Tarot p. 8"
  },
  {
    "id": "tarot_019",
    "number": "019",
    "name": "L’Éclipse",
    "symbolism": "Un enfant portant le squelette d’un cheval et un drapeau rouge se tient sous une brillante Éclipse. Quatre esprits de lumière tournent autour d’elle. Quand on a le plus besoin du soleil, celui qui donne la vie et renforce l’amour, il n’est pas là. Que le pouvoir du soleil soit terrestre ou non, il est désespérément désiré, voire nécessaire. Cet enfant est généralement un symbole d’espoir, de croissance et de commencement, mais il est, pour l’heure, bloqué. Le soleil nourricier et aimant est présent, mais caché. Un symbole qui rappelle que ce qui peut être donné peut être perdu. L’enfant, généralement symbole d’espoir et de croissance, est toujours menacé par le monde.",
    "upright": "émerveillement, désir, gains, confort, amusement",
    "reversed": "besoin matériel, mécontentement, désespoir, anxiété, étourdissement",
    "sourceRef": "Guide du Tarot p. 8"
  },
  {
    "id": "tarot_020",
    "number": "020",
    "name": "Le Karma",
    "symbolism": "Un guerrier est confronté à une situation mortelle. Derrière lui, le chaos et la peur. Devant lui, une mort ignoble. Dans ses mains, il tient le dernier de ses choix de vie, et il décide d’affronter le jugement éternel par sa propre volonté. Sera-t-il jugé digne de l’ascension ? Serat-il renouvelé et renaîtra-t-il ? Descendra-t-il dans un état de lutte ou de souffrance ? Le karma dépend considérablement des actions et des motivations de chacun.",
    "upright": "destin révélé, chemin de l’illumination, renouveau, clarification des choix, exposition des erreurs, chance de rédemption",
    "reversed": "entêtement, ténacité, acharnement, inflexibilité, destin triomphant ou tragique",
    "sourceRef": "Guide du Tarot p. 9"
  },
  {
    "id": "tarot_021",
    "number": "021",
    "name": "Le Monde Éveillé",
    "symbolism": "Vénus, ou Iordun, est la déesse de la terre au centre de l’univers. La Volonté et le Temps gravitent autour d’elle dans l’éternelle lutte pour la suprématie, et les quatre créatures de la vision d’Ezéchiel en sont les témoins. Une jeune fille caresse dans un miroir la vision d’une femme ailée, fière et merveilleuse, en lieu et place de son reflet exact. La vision représente ce qu’elle pourrait devenir un jour. Le Monde Éveillé est le plus haut degré de perfection naturelle. Cette époque est unique et plus grande que toutes les précédentes. Elle signifie la fin du cosmos et le ravissement de l’âme pour qui se réalise dans ce monde particulier.",
    "upright": "achèvement, évolution, accomplissement, voyage, élévation, succès",
    "reversed": "échec, déraison, réincarnation, immobilisme, stagnation, pourrissement, cycle Les Arcanes mineurs Bâtons 1 à 5 AS DE BÂTONS : La main divine du deus ex machina présente ou brandit un bâton de pouvoir.",
    "sourceRef": "Guide du Tarot p. 9"
  }
]
