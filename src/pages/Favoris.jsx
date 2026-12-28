import { useOutletContext } from "react-router";
import ListeArticles from "../components/ListeArticles";
import { useTitre } from "../useTitre";

export default function Favoris() {
  useTitre("Favoris");
  const { favoris, onToggleFavori } = useOutletContext();

  return (
    <section className="page page-favoris">
      <h1>Favoris ({favoris.length})</h1>
      {favoris.length === 0 ? (
        <p>Aucun article en favori pour le moment.</p>
      ) : (
        <ListeArticles
          articles={favoris}
          favoris={favoris}
          onToggleFavori={onToggleFavori}
        />
      )}
    </section>
  );
}
