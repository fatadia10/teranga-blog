import { Link } from "react-router";
import { tempsDeLecture } from "../contenus";

export default function ArticleCard({ article, estFavori, onToggleFavori }) {
  const extrait =
    article.body.length > 100
      ? `${article.body.slice(0, 100)}...`
      : article.body;

  return (
    <article className="carte-article">
      <h2>
        <Link to={`/articles/${article.id}`}>{article.title}</Link>
      </h2>
      <p className="infos-article">
        {article.theme} · {tempsDeLecture(article.body)} min de lecture
      </p>
      <p>{extrait}</p>
      {onToggleFavori && (
        <button type="button" onClick={() => onToggleFavori(article)}>
          {estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
        </button>
      )}
    </article>
  );
}
