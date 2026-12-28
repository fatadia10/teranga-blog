import { THEMES } from "../contenus";

// Les thèmes sont présentés comme les lignes d'un car rapide.
// theme vaut "" quand toutes les lignes sont affichées.
export default function FiltreThemes({ theme, onThemeChange }) {
  return (
    <div className="lignes" role="group" aria-label="Filtrer par thème">
      <button
        type="button"
        className="ligne"
        aria-pressed={theme === ""}
        onClick={() => onThemeChange("")}
      >
        Toutes les lignes
      </button>
      {THEMES.map((nom, index) => (
        <button
          key={nom}
          type="button"
          className="ligne"
          aria-pressed={theme === nom}
          onClick={() => onThemeChange(nom)}
        >
          <span className="ligne-numero">{index + 1}</span> {nom}
        </button>
      ))}
    </div>
  );
}
