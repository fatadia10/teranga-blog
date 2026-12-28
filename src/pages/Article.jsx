import { useEffect, useState } from "react";
import { Link, useOutletContext, useParams } from "react-router";
import { API_URL } from "../constants";
import { ILLUSTRATIONS, habillerArticles, tempsDeLecture } from "../contenus";
import { useTitre } from "../useTitre";
import EtatRequete from "../components/EtatRequete";
import CommentaireForm from "../components/CommentaireForm";
import ListeCommentaires from "../components/ListeCommentaires";

export default function Article({ idProp }) {
  const params = useParams();
  const articleId = idProp ?? params.id;

  const outletContext = useOutletContext() || {};
  const { favoris = [], onToggleFavori } = outletContext;

  const [article, setArticle] = useState(null);
  const [commentaires, setCommentaires] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useTitre(article ? article.title : "Article");

  useEffect(() => {
    const controller = new AbortController();

    async function chargerArticleEtCommentaires() {
      setChargement(true);
      setErreur(null);
      setArticle(null);
      setCommentaires([]);

      try {
        const [resArticle, resCommentaires] = await Promise.all([
          fetch(`${API_URL}/posts/${articleId}`, { signal: controller.signal }),
          fetch(`${API_URL}/posts/${articleId}/comments`, {
            signal: controller.signal,
          }),
        ]);

        if (!resArticle.ok) {
          throw new Error(
            resArticle.status === 404
              ? `L'article #${articleId} est introuvable (404).`
              : `Erreur lors du chargement de l'article (HTTP ${resArticle.status}).`
          );
        }

        if (!resCommentaires.ok) {
          throw new Error(
            `Erreur lors du chargement des commentaires (HTTP ${resCommentaires.status}).`
          );
        }

        const dataArticle = await resArticle.json();
        const dataCommentaires = await resCommentaires.json();

        // Un article de l'API sans texte dans contenus.js n'existe pas sur le blog.
        const [articleHabille] = habillerArticles([dataArticle]);
        if (!articleHabille) {
          throw new Error(`L'article #${articleId} est introuvable (404).`);
        }

        setArticle(articleHabille);
        setCommentaires(dataCommentaires);
      } catch (err) {
        if (err.name !== "AbortError") {
          setErreur(err.message || "Erreur réseau lors du chargement.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setChargement(false);
        }
      }
    }

    chargerArticleEtCommentaires();

    return () => controller.abort();
  }, [articleId]);

  function handleAjouterCommentaire(nouveauCommentaire) {
    setCommentaires((prev) => [...prev, nouveauCommentaire]);
  }

  const estFavori = article
    ? favoris.some((item) => item.id === article.id)
    : false;

  return (
    <section className="page page-article">
      <EtatRequete
        chargement={chargement}
        erreur={erreur}
        estVide={!article}
        messageVide="Article introuvable."
      >
        {article && (
          <>
            <p>
              <Link to="/articles">← Retour aux articles</Link> |{" "}
              <Link to={`/auteurs/${article.userId}`}>
                Auteur #{article.userId}
              </Link>
            </p>
            <p className="infos-article">
              {article.theme} · {tempsDeLecture(article.body)} min de lecture
            </p>
            <h1>{article.title}</h1>
            <img
              className="article-image"
              src={ILLUSTRATIONS[article.theme].src}
              alt={ILLUSTRATIONS[article.theme].alt}
              width="640"
              height="400"
            />
            <p className="article-texte">{article.body}</p>

            {onToggleFavori && (
              <button type="button" onClick={() => onToggleFavori(article)}>
                {estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
              </button>
            )}

            <hr />
            <CommentaireForm onAjouterCommentaire={handleAjouterCommentaire} />
            <h2>Commentaires ({commentaires.length})</h2>
            <ListeCommentaires commentaires={commentaires} />
          </>
        )}
      </EtatRequete>
    </section>
  );
}
