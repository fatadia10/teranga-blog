export default function EtatRequete({
  chargement,
  erreur,
  estVide,
  messageVide = "Aucune donnée à afficher.",
  children,
}) {
  if (chargement) {
    return <p className="etat-chargement">Chargement en cours...</p>;
  }

  if (erreur) {
    return <p className="etat-erreur">Erreur : {erreur}</p>;
  }

  if (estVide) {
    return <p className="etat-vide">{messageVide}</p>;
  }

  return children;
}
