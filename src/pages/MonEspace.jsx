import { Navigate, useOutletContext } from "react-router";
import CarnetVoyage from "../components/CarnetVoyage";
import { useTitre } from "../useTitre";

export default function MonEspace() {
  useTitre("Mon espace");
  const { estConnecte, setEstConnecte, favoris } = useOutletContext();

  if (!estConnecte) {
    return <Navigate to="/connexion" replace />;
  }

  return (
    <section className="page page-espace">
      <h1>Mon espace</h1>
      <p>Bienvenue dans votre espace personnel sur Teranga Blog.</p>
      <p>Articles favoris enregistrés : {favoris.length}</p>
      <CarnetVoyage favoris={favoris} />
      <button type="button" onClick={() => setEstConnecte(false)}>
        Se déconnecter
      </button>
    </section>
  );
}
