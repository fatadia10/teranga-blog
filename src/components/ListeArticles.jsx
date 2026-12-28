import ArticleCard from "./ArticleCard";

export default function ListeArticles({
  articles,
  favoris = [],
  onToggleFavori,
}) {
  if (articles.length === 0) {
    return <p>Aucun article à afficher.</p>;
  }

  return (
    <div className="grille-articles">
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          estFavori={favoris.some((item) => item.id === article.id)}
          onToggleFavori={onToggleFavori}
        />
      ))}
    </div>
  );
}
