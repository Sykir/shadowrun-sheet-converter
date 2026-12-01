# Shadowrun — Fiches SR6 / Anarchy 2.0 & Convertisseur

Application web statique (100 % côté client, prête pour **GitHub Pages**) permettant de :

- **Convertir des personnages Shadowrun 6e (SR6) et Anarchy 1.0 (SRA) vers Shadowrun : Anarchy 2.0** (conversion mécanique Étapes 1–11 selon le guide officiel *Anarchy & Shadowrun 2.0*, plus calculateur du budget de recréation PJ en nuyens).
- **Gérer des fiches de personnage Shadowrun 6e (SR6)** : attributs, moniteurs Physique/Étourdissant cliquables, Atout, 19 compétences avec spécialisations/maîtrises, armes, armures, augmentations (calcul auto d'Essence), traits, sorts/pouvoirs, contacts.
- **Gérer des fiches de personnage Shadowrun : Anarchy 2.0** : attributs, points d'Anarchy, Essence auto, mots-clés, comportements, répliques, compétences avec calcul automatique de **Réserve de Dés (RD)** et **Réduction de Risque (RR)** agrégée, armes, armures & seuils de blessures (`L / G / INC`), cases de blessures interactives, atouts, sorts et formes complexes (technomancien).
- **Consulter un catalogue Anarchy 2.0** (Traits, Armes, Armures, Cyberware, Bioware, Cyberdecks, Sorts, Pouvoirs d'adepte, Focus, Esprits mentors, Formes complexes, Véhicules & Drones, Drogues, Medtech, Matériel) avec ajout direct sur la fiche active.
- **Lancer les dés** en mode **Anarchy 2.0** (dés de risque, application automatique de la RR, Avantage/Désavantage, détection des complications) ou **SR6** (d6, Règle de 6, complications/échec critique).
- **Sauvegarder localement** (`localStorage`), **importer/exporter en JSON**, et **imprimer en PDF** (`@media print`).

## Développement local

```bash
npm install
npm run dev
```

## Tests & Build

```bash
npm test
npm run build
```

## Déploiement sur GitHub Pages

Le projet inclut le workflow `.github/workflows/deploy.yml` et `base: './'` dans `vite.config.ts`.

1. Poussez ce dépôt sur GitHub (branche `main`).
2. Dans **Settings → Pages → Build and deployment**, choisissez **Source : GitHub Actions**.
3. À chaque push sur `main`, le site est automatiquement testé, compilé et publié.
