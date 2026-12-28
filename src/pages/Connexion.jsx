import { useNavigate, useOutletContext } from "react-router";
import { useTitre } from "../useTitre";

export default function Connexion() {
  useTitre("Connexion");
  const { estConnecte, setEstConnecte } = useOutletContext();
  const navigate = useNavigate();

  function handleConnexion() {
    setEstConnecte(true);
    navigate("/mon-espace");
  }

  function handleDeconnexion() {
    setEstConnecte(false);
  }

  return (
    <section className="page page-connexion">
      <h1>Connexion</h1>
      <p>
        État de session :{" "}
        <strong>{estConnecte ? "Connecté" : "Déconnecté"}</strong>
      </p>
      {!estConnecte ? (
        <button type="button" onClick={handleConnexion}>
          Se connecter (simulation)
        </button>
      ) : (
        <button type="button" onClick={handleDeconnexion}>
          Se déconnecter
        </button>
      )}
    </section>
  );
}
