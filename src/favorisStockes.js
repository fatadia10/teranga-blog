import { habillerArticles } from "./contenus";

const CLE = "teranga-blog-favoris";

// On enregistre seulement les identifiants, puis on retrouve les articles.
// Si la donnée est absente ou abîmée, on repart d'une liste vide.
export function lireFavoris() {
  try {
    const ids = JSON.parse(localStorage.getItem(CLE));
    if (!Array.isArray(ids)) return [];
    return habillerArticles([...new Set(ids)].map((id) => ({ id })));
  } catch {
    return [];
  }
}

export function enregistrerFavoris(favoris) {
  try {
    localStorage.setItem(CLE, JSON.stringify(favoris.map((item) => item.id)));
  } catch {
    // Stockage bloqué par le navigateur : les favoris restent en mémoire.
  }
}
