# Zellige Fassi — Next.js

Migration fidèle du prototype design-v4 (HTML) vers Next.js App Router et React. La version HTML demeure indépendante.

## Démarrage
- npm install
- npm run dev
- http://localhost:3056/

Production : npm run build puis npm run start.

## Structure
- app/page.jsx : accueil.
- app/catalogue.html/page.jsx : catalogue, filtrage de catégorie côté serveur ; recherche et tri côté client.
- app/[slug]/page.jsx : 18 fiches produits prérendues, URL .html conservée.
- lib/catalogue.js : données centralisées (6 catégories, 18 produits fictifs).
- components : navigation, pied de page, cartes et filtres.
- app/globals.css : feuille de style du prototype, sans changement de typographie.
- public/img : visuels de démonstration.

Les prix et caractéristiques sont fictifs. Supabase, commandes, panier, stocks, authentification et administration ne sont pas encore implémentés. Aucun paiement ni données personnelles ne sont collectés.

## Fiches produits
Galerie de trois vues (illustration individuelle, agrandissement, inspiration), descriptions spécifiques, caractéristiques, FAQ, projet personnalisable avec récapitulatif local et produits associés. Les 18 illustrations JPEG sont générées pour la démonstration, non contractuelles.
