import { THEMES } from "../contenus";

// Un tampon par thème : il est obtenu dès qu'un favori porte ce thème.
export default function CarnetVoyage({ favoris }) {
  const themesObtenus = THEMES.filter((theme) =>
    favoris.some((article) => article.theme === theme)
  );

  return (
    <div className="carnet">
      <h2>Carnet de voyage</h2>
      <p>
        {themesObtenus.length} tampon{themesObtenus.length > 1 ? "s" : ""} sur{" "}
        {THEMES.length}. Ajoutez un article de chaque ligne à vos favoris pour
        remplir le carnet.
      </p>
      <ul className="tampons">
        {THEMES.map((theme) => {
          const obtenu = themesObtenus.includes(theme);
          return (
            <li key={theme} className={obtenu ? "tampon tampon--obtenu" : "tampon"}>
              <strong>{theme}</strong>
              <span>{obtenu ? "Validé" : "À visiter"}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
