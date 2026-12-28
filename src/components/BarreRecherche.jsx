export default function BarreRecherche({ recherche, onRechercheChange }) {
  return (
    <div className="barre-recherche">
      <label htmlFor="recherche-titre">Filtrer par titre :</label>
      <input
        id="recherche-titre"
        type="text"
        value={recherche}
        onChange={(e) => onRechercheChange(e.target.value)}
        placeholder="Rechercher un article..."
      />
      {recherche && (
        <button type="button" onClick={() => onRechercheChange("")}>
          Réinitialiser
        </button>
      )}
    </div>
  );
}
