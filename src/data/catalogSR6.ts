import type { SR6CatalogItem, SR6CatalogSection } from '../types/shadowrun'

export const SR6_CATALOG_SECTIONS: Array<{
  id: SR6CatalogSection
  labelFr: string
  labelEn: string
}> = [
  { id: 'traits', labelFr: 'Traits (Avantages / Défauts)', labelEn: 'Qualities (Pos. / Neg.)' },
  { id: 'armes', labelFr: 'Armes', labelEn: 'Weapons' },
  { id: 'armures', labelFr: 'Armures', labelEn: 'Armor' },
  { id: 'augmentations', labelFr: 'Augmentations (Cyber / Bio)', labelEn: 'Augmentations (Cyber / Bio)' },
  { id: 'magie', labelFr: 'Magie & Résonance', labelEn: 'Magic & Resonance' },
  { id: 'matrice', labelFr: 'Matrice (Decks & Prog.)', labelEn: 'Matrix (Decks & Prog.)' },
  { id: 'rigging', labelFr: 'Rigging, Véhicules & Drones', labelEn: 'Rigging, Vehicles & Drones' },
  { id: 'equipement', labelFr: 'Équipement & Drogues', labelEn: 'Gear & Drugs' },
]

function sr6(
  id: string,
  name: string,
  section: SR6CatalogSection,
  effect: string,
  sourceRef: string,
  extra: Partial<SR6CatalogItem> = {},
): SR6CatalogItem {
  return { id, name, section, effect, sourceRef, ...extra }
}

export const SR6_CATALOG: SR6CatalogItem[] = [
  // ==================== TRAITS (AVANTAGES & DÉFAUTS) ====================
  sr6('sr6_tr_ambidextre', 'Ambidextre', 'traits', 'Pas de malus en utilisant la main non directrice.', 'SR6 p. 70', { nameEn: 'Ambidextrous', qualityType: 'avantage', karmaCost: 4 }),
  sr6('sr6_tr_analyste', 'Esprit analytique', 'traits', '+2 dés et 1 Atout gratuit sur les tests de Logique pour analyser des indices/énigmes.', 'SR6 p. 71', { nameEn: 'Analytical Mind', qualityType: 'avantage', karmaCost: 3 }),
  sr6('sr6_tr_astral_cam', 'Caméléon astral', 'traits', '+2 dés pour dissimuler son aura, signature astrale disparaît deux fois plus vite.', 'SR6 p. 70', { nameEn: 'Astral Chameleon', qualityType: 'avantage', karmaCost: 9 }),
  sr6('sr6_tr_athlete', 'Athlète né', 'traits', '+1 en Athlétisme max et +1 dé sur un test d’Athlétisme.', 'SR6 p. 70', { nameEn: 'Double Jointed / Athlete', qualityType: 'avantage', karmaCost: 6 }),
  sr6('sr6_tr_chanceux', 'Chanceux', 'traits', 'Permet d’augmenter l’attribut Atout au-delà du maximum naturel (+1).', 'SR6 p. 71', { nameEn: 'Lucky', qualityType: 'avantage', karmaCost: 12 }),
  sr6('sr6_tr_conc_accrue', 'Concentration accrue (1–6)', 'traits', 'Maintient un sort/forme complexe de niveau ≤ rang sans malus de maintien.', 'SR6 p. 71', { nameEn: 'Focused Concentration', qualityType: 'avantage', karmaCost: 12 }),
  sr6('sr6_tr_dur_cuire', 'Dur à cuire (1–3)', 'traits', '+1 case au moniteur Physique ou Étourdissant par niveau.', 'SR6 p. 71', { nameEn: 'Toughness', qualityType: 'avantage', karmaCost: 12 }),
  sr6('sr6_tr_endurance_douleur', 'Endurance à la douleur (1–3)', 'traits', 'Ignore 1 niveau de malus de blessures par rang.', 'SR6 p. 74', { nameEn: 'High Pain Tolerance', qualityType: 'avantage', karmaCost: 7 }),
  sr6('sr6_tr_guerison_rapide', 'Guérison rapide', 'traits', '+2 dés aux tests de récupération naturelle.', 'SR6 p. 72', { nameEn: 'Quick Healer', qualityType: 'avantage', karmaCost: 3 }),
  sr6('sr6_tr_immun_toxines', 'Résistance aux toxines / pathogènes', 'traits', '+1 Atout et +2 dés pour résister aux toxines ou maladies.', 'SR6 p. 73', { nameEn: 'Toxin / Pathogen Resistance', qualityType: 'avantage', karmaCost: 6 }),
  sr6('sr6_tr_memoire_photo', 'Mémoire photographique', 'traits', 'Se souvient parfaitement de tout ce qu’il voit/lit ; +2 dés aux tests de Mémoire.', 'SR6 p. 72', { nameEn: 'Photographic Memory', qualityType: 'avantage', karmaCost: 6 }),
  sr6('sr6_tr_mentor', 'Esprit mentor', 'traits', 'Bonus selon le mentor choisi et un trait comportemental associé.', 'SR6 p. 72', { nameEn: 'Mentor Spirit', qualityType: 'avantage', karmaCost: 5 }),
  sr6('sr6_tr_premiere_imp', 'Première impression', 'traits', '+2 Atout lors de la première interaction sociale avec un interlocuteur.', 'SR6 p. 72', { nameEn: 'First Impression', qualityType: 'avantage', karmaCost: 5 }),
  sr6('sr6_tr_res_magie', 'Résistance à la magie (1–4)', 'traits', '+1 dé par niveau pour résister aux sorts (ne s’applique pas aux soins).', 'SR6 p. 73', { nameEn: 'Magic Resistance', qualityType: 'avantage', karmaCost: 8 }),
  sr6('sr6_tr_sens_aigu', 'Sens aigu', 'traits', '+1 Atout pour les tests de Perception liés au sens choisi.', 'SR6 p. 73', { nameEn: 'Acute Sense', qualityType: 'avantage', karmaCost: 6 }),
  sr6('sr6_tr_tripes', 'Tripes', 'traits', '+2 dés aux tests de Sang-froid et résistance à la peur/intimidation.', 'SR6 p. 74', { nameEn: 'Guts', qualityType: 'avantage', karmaCost: 5 }),
  sr6('sr6_tr_allergie', 'Allergie (Légère / Grave)', 'traits', 'Subit un malus aux dés et des dommages continus au contact de l’allergène.', 'SR6 p. 75', { nameEn: 'Allergy', qualityType: 'defaut', karmaCost: 5 }),
  sr6('sr6_tr_code_honneur', 'Code d’honneur', 'traits', 'Refuse d’accomplir certaines actions contraires à son code moral.', 'SR6 p. 75', { nameEn: 'Code of Honor', qualityType: 'defaut', karmaCost: 15 }),
  sr6('sr6_tr_dependance', 'Dépendance', 'traits', 'Besoin régulier d’une substance/activité sous peine de malus et perte d’Atout.', 'SR6 p. 76', { nameEn: 'Addiction', qualityType: 'defaut', karmaCost: 6 }),
  sr6('sr6_tr_gremlins', 'Gremlins', 'traits', 'Les appareils électroniques manipulés subissent des complications plus facilement.', 'SR6 p. 77', { nameEn: 'Gremlins', qualityType: 'defaut', karmaCost: 6 }),
  sr6('sr6_tr_incompetent', 'Incompétent', 'traits', 'Impossible d’utiliser la compétence choisie (même inexpérimenté).', 'SR6 p. 77', { nameEn: 'Incompetent', qualityType: 'defaut', karmaCost: 5 }),
  sr6('sr6_tr_sinner', 'SINner (National / Corpo)', 'traits', 'Possède un SIN légal traçable par les autorités ou une mégacorpo.', 'SR6 p. 78', { nameEn: 'SINner', qualityType: 'defaut', karmaCost: 8 }),
  sr6('sr6_tr_mauvaise_rep', 'Mauvaise réputation', 'traits', 'Débute avec une Réputation négative ; malus sociaux initiaux.', 'SR6 p. 77', { nameEn: 'Bad Rep', qualityType: 'defaut', karmaCost: 7 }),

  // ==================== ARMES SR6 ====================
  sr6('sr6_wpn_mains_nues', 'Combat à mains nues', 'armes', 'Attaque sans arme, VD basée sur Force/2 (étourdissant).', 'SR6 p. 253', { weaponCategory: 'Contact', damage: '2E', attackRatings: 'FOR+AGI/–/–/–/–', modes: 'CC', costNuyen: 0 }),
  sr6('sr6_wpn_couteau_survie', 'Couteau de survie', 'armes', 'Lame courte utilitaire et discrète.', 'SR6 p. 253', { weaponCategory: 'Lame', damage: '3P', attackRatings: '6/2/–/–/–', modes: 'CC', costNuyen: 150, availability: '1' }),
  sr6('sr6_wpn_katana', 'Katana', 'armes', 'Épée longue traditionnelle à deux mains.', 'SR6 p. 253', { weaponCategory: 'Lame', damage: '4P', attackRatings: '10/–/–/–/–', modes: 'CC', costNuyen: 950, availability: '4L' }),
  sr6('sr6_wpn_fouet_mono', 'Fouet monofilament', 'armes', 'Arme exotique redoutable, échec critique dangereux pour le porteur.', 'SR6 p. 253', { weaponCategory: 'Exotique', damage: '6P', attackRatings: '14/–/–/–/–', modes: 'CC', costNuyen: 5500, availability: '6I' }),
  sr6('sr6_wpn_matraque', 'Matraque électrique', 'armes', 'Arme contondante électrique.', 'SR6 p. 253', { weaponCategory: 'Contondante', damage: '4E', attackRatings: '6/–/–/–/–', modes: 'CC', costNuyen: 450, availability: '2L' }),
  sr6('sr6_wpn_defiance_taser', 'Defiance EX Shocker (Taser)', 'armes', 'Taser à fléchettes standard.', 'SR6 p. 254', { weaponCategory: 'Taser', damage: '4E', attackRatings: '10/6/–/–/–', modes: 'SA', costNuyen: 350, availability: '2' }),
  sr6('sr6_wpn_streetline', 'Streetline Special', 'armes', 'Pistolet de poche composite très dissimulable (seuil dissim. 4).', 'SR6 p. 254', { weaponCategory: 'Pistolet poche', damage: '2P', attackRatings: '8/8/–/–/–', modes: 'SA', costNuyen: 140, availability: '2L' }),
  sr6('sr6_wpn_light_fire', 'Ares Light Fire 70', 'armes', 'Pistolet léger précis, faible recul.', 'SR6 p. 254', { weaponCategory: 'Pistolet léger', damage: '2P', attackRatings: '10/8/6/–/–', modes: 'SA', costNuyen: 230, availability: '2L' }),
  sr6('sr6_wpn_crusader', 'Ares Crusader II', 'armes', 'Pistolet automatique avec smartlink intégré.', 'SR6 p. 255', { weaponCategory: 'Pistolet auto', damage: '2P', attackRatings: '9/9/7/–/–', modes: 'SA/TR', costNuyen: 600, availability: '3L' }),
  sr6('sr6_wpn_predator_vi', 'Ares Predator VI', 'armes', 'Pistolet lourd emblématique des Ombres, smartlink interne.', 'SR6 p. 255', { weaponCategory: 'Pistolet lourd', damage: '3P', attackRatings: '10/10/8/–/–', modes: 'SA/TR', costNuyen: 750, availability: '3L' }),
  sr6('sr6_wpn_warhawk', 'Ruger Super Warhawk', 'armes', 'Revolver lourd 6 coups à très fort pouvoir d’arrêt.', 'SR6 p. 255', { weaponCategory: 'Pistolet lourd', damage: '4P', attackRatings: '8/10/8/–/–', modes: 'CC', costNuyen: 600, availability: '3L' }),
  sr6('sr6_wpn_hk227', 'HK 227', 'armes', 'Mitraillette tactique compacte avec silencieux amovible.', 'SR6 p. 256', { weaponCategory: 'Mitraillette', damage: '3P', attackRatings: '10/11/8/–/–', modes: 'SA/TR/TA', costNuyen: 850, availability: '4I' }),
  sr6('sr6_wpn_ingram', 'Ingram Smartgun XI', 'armes', 'Mitraillette avec smartlink, silencieux et compensateur intégrés.', 'SR6 p. 256', { weaponCategory: 'Mitraillette', damage: '3P', attackRatings: '11/10/8/–/–', modes: 'SA/TR/TA', costNuyen: 1100, availability: '4I' }),
  sr6('sr6_wpn_t250', 'Defiance T-250', 'armes', 'Fusil à pompe robuste.', 'SR6 p. 257', { weaponCategory: 'Shotgun', damage: '4P', attackRatings: '8/9/5/–/–', modes: 'CC/SA', costNuyen: 480, availability: '2L' }),
  sr6('sr6_wpn_spas22', 'Franchi SPAS-24', 'armes', 'Shotgun de combat automatique.', 'SR6 p. 257', { weaponCategory: 'Shotgun', damage: '4P', attackRatings: '10/11/5/–/–', modes: 'SA/TR', costNuyen: 1300, availability: '4I' }),
  sr6('sr6_wpn_ak97', 'AK-97', 'armes', 'Fusil d’assaut fiable et répandu.', 'SR6 p. 258', { weaponCategory: 'Fusil d’assaut', damage: '5P', attackRatings: '4/11/9/7/1', modes: 'SA/TR/TA', costNuyen: 950, availability: '3I' }),
  sr6('sr6_wpn_ares_alpha', 'Ares Alpha', 'armes', 'Fusil d’assaut militaire avec lance-grenades sous canon et smartlink.', 'SR6 p. 258', { weaponCategory: 'Fusil d’assaut', damage: '4P', attackRatings: '6/11/10/7/2', modes: 'SA/TR/TA', costNuyen: 2650, availability: '5I' }),
  sr6('sr6_wpn_desert_strike', 'Ares Desert Strike', 'armes', 'Fusil de précision longue portée.', 'SR6 p. 259', { weaponCategory: 'Précision', damage: '5P', attackRatings: '2/6/10/10/10', modes: 'SA', costNuyen: 17500, availability: '5I' }),
  sr6('sr6_wpn_panther', 'Canon d’assaut Panther XXL', 'armes', 'Canon d’assaut lourd anti-véhicule.', 'SR6 p. 259', { weaponCategory: 'Arme lourde', damage: '7P', attackRatings: '2/7/12/10/8', modes: 'CC', costNuyen: 43000, availability: '7I' }),
  sr6('sr6_wpn_grenade_he', 'Grenade offensive HE', 'armes', 'Explosion de zone (dispersion et réduction avec la distance).', 'SR6 p. 261', { weaponCategory: 'Explosif', damage: '16P', attackRatings: '10/8/4/–/–', costNuyen: 100, availability: '5I' }),

  // ==================== ARMURES SR6 ====================
  sr6('sr6_arm_vetements', 'Vêtements pare-balle', 'armures', 'Tenue discrète de tous les jours renforcée.', 'SR6 p. 265', { defenseRating: 2, costNuyen: 450, availability: '1' }),
  sr6('sr6_arm_actioneer', 'Costume Actioneer', 'armures', 'Costume de cadre dissimulant une protection balistique.', 'SR6 p. 265', { defenseRating: 2, costNuyen: 1500, availability: '2' }),
  sr6('sr6_arm_manteau', 'Manteau long renforcé', 'armures', 'Manteau iconique de runner (+2 dissimulation d’armes).', 'SR6 p. 265', { defenseRating: 3, costNuyen: 900, availability: '2' }),
  sr6('sr6_arm_veste', 'Veste pare-balle', 'armures', 'Standard de protection urbaine dans les Ombres.', 'SR6 p. 265', { defenseRating: 4, costNuyen: 1000, availability: '2' }),
  sr6('sr6_arm_cameleon', 'Combinaison caméléon', 'armures', 'Revêtement adaptatif (+2 Atout en Furtivité visuelle).', 'SR6 p. 265', { defenseRating: 2, costNuyen: 1700, availability: '4I' }),
  sr6('sr6_arm_integrale', 'Armure intégrale', 'armures', 'Armure tactique lourde complète (casque +2 optionnel).', 'SR6 p. 266', { defenseRating: 5, costNuyen: 2000, availability: '4L' }),
  sr6('sr6_arm_swat', 'Armure de sécurité lourde / Militaire', 'armures', 'Protection corporatiste ou militaire maximale.', 'SR6 p. 266', { defenseRating: 6, costNuyen: 12000, availability: '6I' }),
  sr6('sr6_arm_bouclier', 'Bouclier anti-émeute / balistique', 'armures', 'Bonus cumulatif au Score Défensif (+2).', 'SR6 p. 266', { defenseRating: 2, costNuyen: 1200, availability: '3L' }),

  // ==================== AUGMENTATIONS SR6 ====================
  sr6('sr6_aug_datajack', 'Datajack', 'augmentations', 'Interface Neurale Directe (IND) et réduction de Bruit de 1.', 'SR6 p. 285', { augType: 'cyberware', essenceCost: 0.1, costNuyen: 1000, availability: '2' }),
  sr6('sr6_aug_datajack_plus', 'Datajack Plus (1–3)', 'augmentations', 'IND, réduction de Bruit, permet d’exécuter des programmes sans deck.', 'SR6 p. 285', { augType: 'cyberware', essenceCost: 0.2, costNuyen: 5000, availability: '3L' }),
  sr6('sr6_aug_cyberjack_2', 'Cyberjack (Indice 2)', 'augmentations', 'Fournit Traitement de données 5, Firewall 4, +1D6 Init Matrice.', 'SR6 p. 285', { augType: 'cyberware', essenceCost: 1.0, costNuyen: 38000, availability: '4L' }),
  sr6('sr6_aug_ccv_2', 'Câblage de contrôle de véhicule (Indice 2)', 'augmentations', 'IND, -2 Maniabilité, Remise d’Atout de 1 sur tests de véhicule en plongée.', 'SR6 p. 286', { augType: 'cyberware', essenceCost: 1.5, costNuyen: 97000, availability: '4L' }),
  sr6('sr6_aug_yeux_2', 'Cyber-yeux (Indice 2) + Smartlink', 'augmentations', 'Vision nocturne, thermographique et Smartlink (+2 SO, +1 dé si connecté).', 'SR6 p. 287', { augType: 'cyberware', essenceCost: 0.3, costNuyen: 8500, availability: '3' }),
  sr6('sr6_aug_oreilles_2', 'Cyber-oreilles (Indice 2)', 'augmentations', 'Amortisseur sonore, sélecteur audio et amplificateur.', 'SR6 p. 288', { augType: 'cyberware', essenceCost: 0.3, costNuyen: 6000, availability: '2' }),
  sr6('sr6_aug_reflexes_1', 'Réflexes câblés 1', 'augmentations', '+1 Réaction, +1D6 Initiative physique, +1 Action Mineure.', 'SR6 p. 289', { augType: 'cyberware', essenceCost: 2.0, costNuyen: 40000, availability: '3L' }),
  sr6('sr6_aug_reflexes_2', 'Réflexes câblés 2', 'augmentations', '+2 Réaction, +2D6 Initiative physique, +2 Actions Mineures.', 'SR6 p. 289', { augType: 'cyberware', essenceCost: 3.0, costNuyen: 147000, availability: '5I' }),
  sr6('sr6_aug_armure_derm', 'Armure dermique (1–6)', 'augmentations', '+1 Score Défensif par niveau.', 'SR6 p. 289', { augType: 'cyberware', essenceCost: 0.5, costNuyen: 6000, availability: '3L' }),
  sr6('sr6_aug_ossature_titane', 'Ossature renforcée (Titane)', 'augmentations', '+3 SD, +2 cases de moniteur Physique, VD mains nues 3P.', 'SR6 p. 290', { augType: 'cyberware', essenceCost: 1.5, costNuyen: 30000, availability: '5I' }),
  sr6('sr6_aug_cyberbras', 'Cyberbras évident (complet)', 'augmentations', 'FOR/AGI de base 2 (personnalisable), capacité 15.', 'SR6 p. 291', { augType: 'cyberware', essenceCost: 1.0, costNuyen: 15000, availability: '2' }),
  sr6('sr6_aug_griffes', 'Griffes / Lames rétractiles', 'augmentations', 'Arme de mêlée implantée (VD 3P, SO 8/–/–/–/–).', 'SR6 p. 292', { augType: 'cyberware', essenceCost: 0.25, costNuyen: 3500, availability: '4I' }),
  sr6('sr6_aug_amp_synap_2', 'Amplificateur synaptique 2', 'augmentations', '+2 Réaction, +2D6 Initiative physique, +2 Actions Mineures (bioware).', 'SR6 p. 293', { augType: 'bioware', essenceCost: 1.0, costNuyen: 190000, availability: '5L' }),
  sr6('sr6_aug_tonif_2', 'Tonification musculaire 2', 'augmentations', '+2 Agilité (bioware).', 'SR6 p. 293', { augType: 'bioware', essenceCost: 0.4, costNuyen: 64000, availability: '4L' }),
  sr6('sr6_aug_renf_2', 'Renforcement musculaire 2', 'augmentations', '+2 Force (bioware).', 'SR6 p. 293', { augType: 'bioware', essenceCost: 0.4, costNuyen: 64000, availability: '4L' }),
  sr6('sr6_aug_cerveau_2', 'Amplification cérébrale 2', 'augmentations', '+2 Logique (bioware).', 'SR6 p. 293', { augType: 'bioware', essenceCost: 0.4, costNuyen: 63000, availability: '4L' }),
  sr6('sr6_aug_orthoderme_2', 'Orthoderme 2', 'augmentations', '+2 Score Défensif (bioware).', 'SR6 p. 294', { augType: 'bioware', essenceCost: 0.5, costNuyen: 12000, availability: '4L' }),
  sr6('sr6_aug_pheromones_2', 'Phéromones optimisées 2', 'augmentations', '+2 dés et +1 Atout sur les tests sociaux en présentiel.', 'SR6 p. 294', { augType: 'bioware', essenceCost: 0.4, costNuyen: 62000, availability: '4L' }),

  // ==================== MAGIE & RÉSONANCE SR6 ====================
  sr6('sr6_sp_eclair_mana', 'Éclair mana', 'magie', 'Combat direct mana (VOL + INT), pas de résistance aux dommages, Drain 4.', 'SR6 p. 136', { spellCategory: 'sort' }),
  sr6('sr6_sp_eclair_etourd', 'Éclair étourdissant', 'magie', 'Combat direct mana étourdissant (VOL + INT), Drain 3.', 'SR6 p. 136', { spellCategory: 'sort' }),
  sr6('sr6_sp_boule_feu', 'Boule de feu', 'magie', 'Combat indirect feu de zone (RÉA + VOL, puis rés.), état Enflammé, Drain 6.', 'SR6 p. 136', { spellCategory: 'sort' }),
  sr6('sr6_sp_foudre', 'Éclair de foudre', 'magie', 'Combat indirect électricité (RÉA + VOL, puis rés.), état Électrocuté, Drain 5.', 'SR6 p. 136', { spellCategory: 'sort' }),
  sr6('sr6_sp_soin', 'Soins', 'magie', 'Soigne 1 case de dommages par succès net (seuil 5 - Essence), Drain 3.', 'SR6 p. 139', { spellCategory: 'sort' }),
  sr6('sr6_sp_aug_reflexes', 'Augmentation de réflexes', 'magie', 'Sort maintenu : +1D6 Init et +1 Action Mineure par 2 succès nets, Drain 5.', 'SR6 p. 139', { spellCategory: 'sort' }),
  sr6('sr6_sp_invisibilite_sup', 'Invisibilité supérieure', 'magie', 'Illusion physique : affecte êtres vivants et caméras, Drain 4.', 'SR6 p. 138', { spellCategory: 'sort' }),
  sr6('sr6_sp_armure', 'Armure', 'magie', 'Manipulation physique : +1 Score Défensif par succès net, Drain 4.', 'SR6 p. 140', { spellCategory: 'sort' }),
  sr6('sr6_sp_levitation', 'Lévitation', 'magie', 'Déplace un objet/être vivant dans les airs, Drain 4.', 'SR6 p. 141', { spellCategory: 'sort' }),
  sr6('sr6_sp_sonde_mentale', 'Sonde mentale', 'magie', 'Détection mentale pour extraire des informations de la cible, Drain 4.', 'SR6 p. 137', { spellCategory: 'sort' }),
  sr6('sr6_ad_armure_myst', 'Armure mystique (Adepte)', 'magie', '0,5 PP / niveau : +1 au Score Défensif par niveau.', 'SR6 p. 158', { spellCategory: 'pouvoir_adepte' }),
  sr6('sr6_ad_mains_mortelles', 'Mains mortelles (Adepte)', 'magie', '0,5 PP : attaques à mains nues infligent des dommages Physiques (P).', 'SR6 p. 158', { spellCategory: 'pouvoir_adepte' }),
  sr6('sr6_ad_reflexes_2', 'Réflexes améliorés 2 (Adepte)', 'magie', '2 PP : +2 Réaction, +2D6 Initiative, +2 Actions Mineures.', 'SR6 p. 159', { spellCategory: 'pouvoir_adepte' }),
  sr6('sr6_ad_sens_combat', 'Sens du combat (Adepte)', 'magie', '0,5 PP / niveau : +1 dé en défense et perception des embuscades.', 'SR6 p. 159', { spellCategory: 'pouvoir_adepte' }),
  sr6('sr6_ad_comp_amel', 'Compétence améliorée (Adepte)', 'magie', '0,5 PP / niveau : +1 dé à une compétence choisie.', 'SR6 p. 158', { spellCategory: 'pouvoir_adepte' }),
  sr6('sr6_fc_marionnettiste', 'Marionnettiste', 'magie', 'Force un appareil à exécuter une action sans accès (seuil = FW/VOL), Techno.', 'SR6 p. 191', { spellCategory: 'forme_complexe' }),
  sr6('sr6_fc_nettoyeuse', 'Nettoyeuse', 'magie', 'Réduit le Score de Surveillance (SS) du technomancien.', 'SR6 p. 191', { spellCategory: 'forme_complexe' }),
  sr6('sr6_fc_pic_resonance', 'Pic de Résonance', 'magie', 'Inflige des dommages matriciels directs, Techno.', 'SR6 p. 192', { spellCategory: 'forme_complexe' }),

  // ==================== MATRICE SR6 ====================
  sr6('sr6_mat_avalon', 'Transys Avalon (Commlink)', 'matrice', 'Indice d’appareil 6, Traitement 3, Firewall 3.', 'SR6 p. 269', { costNuyen: 5000, availability: '3' }),
  sr6('sr6_mat_erika_mcd6', 'Erika MCD-6 (Cyberdeck)', 'matrice', 'IA 1, ASDF : Attaque 4, Corruption 3, 2 emplacements de programmes.', 'SR6 p. 270', { costNuyen: 24750, availability: '3L' }),
  sr6('sr6_mat_spinrad_falcon', 'Spinrad Falcon (Cyberdeck)', 'matrice', 'IA 2, ASDF : Attaque 5, Corruption 4, 3 emplacements de programmes.', 'SR6 p. 270', { costNuyen: 61000, availability: '4L' }),
  sr6('sr6_mat_renraku_kitsune', 'Renraku Kitsune (Cyberdeck)', 'matrice', 'IA 4, ASDF : Attaque 7, Corruption 6, 4 emplacements de programmes.', 'SR6 p. 270', { costNuyen: 132000, availability: '5I' }),
  sr6('sr6_mat_excalibur', 'Fairlight Excalibur (Cyberdeck)', 'matrice', 'IA 6, ASDF : Attaque 9, Corruption 8, 6 emplacements de programmes.', 'SR6 p. 270', { costNuyen: 410000, availability: '6I' }),
  sr6('sr6_mat_prog_exploit', 'Programme : Exploit', 'matrice', '+2 dés à l’action Utiliser une backdoor (+1 SS par action).', 'SR6 p. 187', { costNuyen: 250, availability: '3I' }),
  sr6('sr6_mat_prog_biofeedback', 'Programme : Biofeedback', 'matrice', 'Inflige des dommages de biofeedback (E en cold-sim, P en hot-sim) en cybercombat.', 'SR6 p. 187', { costNuyen: 250, availability: '4I' }),
  sr6('sr6_mat_prog_stealth', 'Programme : Furtivité (Stealth)', 'matrice', '+1 dé à Se cacher et Effacer une signature matricielle.', 'SR6 p. 188', { costNuyen: 250, availability: '3I' }),

  // ==================== RIGGING, VÉHICULES & DRONES SR6 ====================
  sr6('sr6_rig_poseidon', 'CCR Proteus Poseidon', 'rigging', 'IA 5, Traitement 5, Firewall 6, contrôle jusqu’à 15 drones asservis.', 'SR6 p. 271', { costNuyen: 68000, availability: '4L' }),
  sr6('sr6_rig_americar', 'Ford Americar (Berline)', 'rigging', 'Maniabilité 4/5, Accél. 13, Vit. max 160, Structure 11, Blindage 6, Sièges 4.', 'SR6 p. 296', { costNuyen: 16000, availability: '1' }),
  sr6('sr6_rig_bulldog', 'GMC Bulldog (Van)', 'rigging', 'Maniabilité 4/5, Accél. 10, Vit. max 120, Structure 16, Blindage 12, Sièges 6.', 'SR6 p. 296', { costNuyen: 35000, availability: '2' }),
  sr6('sr6_rig_flyspy', 'MCT Fly-Spy (Microdrone)', 'rigging', 'Maniabilité 3, Accél. 12, Vit. max 30, Autopilote 3, Structure 1, Senseurs 3.', 'SR6 p. 298', { costNuyen: 2000, availability: '2' }),
  sr6('sr6_rig_doberman', 'GM-Nissan Doberman (Drone moyen)', 'rigging', 'Maniabilité 4, Accél. 12, Vit. max 60, Autopilote 3, Structure 4, Blindage 4, tourelle.', 'SR6 p. 299', { costNuyen: 5000, availability: '3L' }),
  sr6('sr6_rig_roto_drone', 'MCT-Nissan Roto-drone (Drone volant)', 'rigging', 'Maniabilité 3, Accél. 16, Vit. max 120, Autopilote 3, Structure 6, Blindage 4, monture arme.', 'SR6 p. 299', { costNuyen: 5000, availability: '3L' }),
  sr6('sr6_rig_steel_lynx', 'Steel Lynx (Drone de combat lourd)', 'rigging', 'Maniabilité 4, Accél. 12, Vit. max 75, Autopilote 3, Structure 8, Blindage 12, monture lourde.', 'SR6 p. 299', { costNuyen: 25000, availability: '5I' }),

  // ==================== ÉQUIPEMENT & DROGUES SR6 ====================
  sr6('sr6_eq_faux_sin', 'Faux SIN (Indice 4)', 'equipement', 'Identité falsifiée crédible pour les contrôles standards et corporatistes.', 'SR6 p. 273', { costNuyen: 10000, availability: '4I' }),
  sr6('sr6_eq_medikit_6', 'Médikit (Indice 6)', 'equipement', 'Soigne Biotech + LOG (5 - Essence), 1 case par succès net.', 'SR6 · Aides de jeu p. 1', { costNuyen: 1500, availability: '2' }),
  sr6('sr6_eq_stim_patch', 'Stim Patch (Indice 6)', 'equipement', 'Permet d’ignorer temporairement les malus de blessures étourdissantes.', 'SR6 p. 276', { costNuyen: 150, availability: '2' }),
  sr6('sr6_eq_trauma_patch', 'Trauma Patch', 'equipement', 'Stabilise automatiquement un personnage inconscient/mourant.', 'SR6 p. 276', { costNuyen: 500, availability: '2' }),
  sr6('sr6_eq_passe_maglock', 'Passe-partout Maglock (Indice 4)', 'equipement', 'Permet de crocheter les serrures électroniques (Ingénierie + AGI).', 'SR6 p. 277', { costNuyen: 4000, availability: '4I' }),
  sr6('sr6_eq_jazz', 'Jazz (Drogue)', 'equipement', 'Réaction +1, +2D6 Initiative pendant 10 × 1D6 min (Virulence 9).', 'SR6 · Aides de jeu p. 8', { costNuyen: 75, availability: '3I' }),
  sr6('sr6_eq_kamikaze', 'Kamikaze (Drogue)', 'equipement', 'CON +1, AGI +1, FOR +2, VOL +1, +2D6 Init, Endurance à la douleur (Virulence 10).', 'SR6 · Aides de jeu p. 8', { costNuyen: 100, availability: '4I' }),
  sr6('sr6_eq_psyche', 'Psyché (Drogue)', 'equipement', 'Intuition +1, Logique +1 pendant (12 - CON) heures.', 'SR6 · Aides de jeu p. 8', { costNuyen: 200, availability: '3I' }),
]
