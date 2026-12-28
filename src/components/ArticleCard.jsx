import { Link } from "react-router";
import { ILLUSTRATIONS, tempsDeLecture } from "../contenus";

export default function ArticleCard({ article, estFavori, onToggleFavori }) {
  const extrait =
    article.body.length > 100
      ? `${article.body.slice(0, 100)}...`
      : article.body;

  return (
    <article className="carte-article">
      {/* Image décorative : le titre et le thème sont déjà écrits à côté. */}
      <img
        className="carte-image"
        src={ILLUSTRATIONS[article.theme].src}
        alt=""
        width="640"
        height="400"
      />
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
