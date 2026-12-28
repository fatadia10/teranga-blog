import { useEffect, useState } from "react";
import { Link, useNavigate, useOutletContext } from "react-router";
import { API_URL } from "../constants";
import { habillerArticles } from "../contenus";
import { useTitre } from "../useTitre";
import EtatRequete from "../components/EtatRequete";
import ListeArticles from "../components/ListeArticles";

const NOMBRE_A_LA_UNE = 6;

export default function Accueil() {
  useTitre("");
  const navigate = useNavigate();
  const outletContext = useOutletContext() || {};
  const { favoris = [], onToggleFavori } = outletContext;

  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function chargerDerniersArticles() {
      setChargement(true);
      setErreur(null);

      try {
        const reponse = await fetch(`${API_URL}/posts`, {
          signal: controller.signal,
        });

        if (!reponse.ok) {
          throw new Error(
            `Impossible de charger les articles (HTTP ${reponse.status}).`
          );
        }

        const donnees = await reponse.json();
        setArticles(habillerArticles(donnees));
      } catch (err) {
        if (err.name !== "AbortError") {
          setErreur(err.message || "Erreur réseau.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setChargement(false);
        }
      }
    }

    chargerDerniersArticles();

    return () => controller.abort();
  }, []);

  function handleEscaleAuHasard() {
    const index = Math.floor(Math.random() * articles.length);
    navigate(`/articles/${articles[index].id}`);
  }

  return (
    <section className="page page-accueil">
      <div className="presentation">
        <h1>Montez, on fait le tour du Sénégal</h1>
        <p>
          Teranga Blog raconte la cuisine, la musique, les quartiers,
          l'artisanat et les mots du pays. Choisissez un article, ou laissez
          le car décider.
        </p>
        <button
          type="button"
          onClick={handleEscaleAuHasard}
          disabled={articles.length === 0}
        >
          Escale au hasard
        </button>
      </div>

      <h2>À la une</h2>
      <EtatRequete
        chargement={chargement}
        erreur={erreur}
        estVide={articles.length === 0}
        messageVide="Aucun article disponible."
      >
        <ListeArticles
          articles={articles.slice(0, NOMBRE_A_LA_UNE)}
          favoris={favoris}
          onToggleFavori={onToggleFavori}
        />
      </EtatRequete>
      <p className="lien-suite">
        <Link to="/articles">Voir tous les articles</Link>
      </p>
    </section>
  );
}
