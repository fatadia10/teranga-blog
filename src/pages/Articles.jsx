import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { API_URL } from "../constants";
import { habillerArticles } from "../contenus";
import { useTitre } from "../useTitre";
import EtatRequete from "../components/EtatRequete";
import BarreRecherche from "../components/BarreRecherche";
import FiltreThemes from "../components/FiltreThemes";
import ListeArticles from "../components/ListeArticles";

export default function Articles() {
  useTitre("Articles");
  const outletContext = useOutletContext() || {};
  const { favoris = [], onToggleFavori } = outletContext;

  const [articles, setArticles] = useState([]);
  const [recherche, setRecherche] = useState("");
  const [theme, setTheme] = useState("");
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function chargerArticles() {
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
          setErreur(err.message || "Une erreur est survenue lors du chargement.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setChargement(false);
        }
      }
    }

    chargerArticles();

    return () => controller.abort();
  }, []);

  const articlesFiltres = articles.filter(
    (article) =>
      (theme === "" || article.theme === theme) &&
      article.title.toLowerCase().includes(recherche.trim().toLowerCase())
  );

  return (
    <section className="page page-articles">
      <h1>Articles</h1>
      <BarreRecherche recherche={recherche} onRechercheChange={setRecherche} />
      <FiltreThemes theme={theme} onThemeChange={setTheme} />
      <EtatRequete
        chargement={chargement}
        erreur={erreur}
        estVide={articlesFiltres.length === 0}
        messageVide="Aucun article ne correspond à votre recherche."
      >
        <ListeArticles
          articles={articlesFiltres}
          favoris={favoris}
          onToggleFavori={onToggleFavori}
        />
      </EtatRequete>
    </section>
  );
}
