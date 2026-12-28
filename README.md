# Teranga Blog

Un mini-blog React sur le Sénégal (cuisine, musique, quartiers, artisanat et langue), avec un style inspiré
des cars rapides de Dakar. Projet du cours React.

## Fonctionnalités

- Liste d'articles avec recherche par titre et filtre par thème (« lignes »)
- Détail d'un article, commentaires et ajout d'un commentaire (local, avec validation)
- Liste des auteurs et fiche de chaque auteur avec ses articles
- Favoris conservés après rechargement (`localStorage`)
- « Escale au hasard » : ouvre un article tiré au sort
- Connexion simulée et espace protégé, avec un carnet de voyage à tampons
- Page 404 et messages de chargement, d'erreur et de liste vide

## Lancer le projet

```bash
npm install
npm run dev
```

Pour vérifier la version de production : `npm run build`, puis `npm run preview`.

## Technologies

React 19, React Router 8 et Vite 8. Les données viennent de
[JSONPlaceholder](https://jsonplaceholder.typicode.com), une API de démonstration.

L'API renvoie des articles en faux latin : `src/contenus.js` les remplace par des textes en français.
Les auteurs et les commentaires d'origine sont ceux de l'API, donc fictifs.

## Organisation

```
src/
  components/         briques réutilisables
  pages/              une page par route
  layouts/            menu et zone de page partagés
  router.jsx          table des routes
  contenus.js         illustrations, textes des articles et thèmes
  favorisStockes.js   lecture et enregistrement des favoris
  useTitre.js         titre de l'onglet
  index.css           style « car rapide »
```

## Utilisation de l'IA

La première version React (pages, routes, appels à l'API, favoris, commentaires, connexion simulée) a été
réalisée avant l'usage de l'IA sur le code. Avec l'accord de l'enseignant, Claude a ensuite réalisé le style,
les textes et les illustrations des articles, la conservation des favoris, le filtre par thème, l'escale au hasard et le carnet de voyage.
