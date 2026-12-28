import { useEffect, useState } from "react";
import { Link, NavLink, Outlet } from "react-router";
import { enregistrerFavoris, lireFavoris } from "../favorisStockes";

export default function LayoutPrincipal() {
  const [favoris, setFavoris] = useState(lireFavoris);
  const [estConnecte, setEstConnecte] = useState(false);

  useEffect(() => {
    enregistrerFavoris(favoris);
  }, [favoris]);

  function handleToggleFavori(article) {
    setFavoris((prev) => {
      const existe = prev.some((item) => item.id === article.id);
      if (existe) {
        return prev.filter((item) => item.id !== article.id);
      }
      return [...prev, article];
    });
  }

  const getLienClass = ({ isActive }) =>
    isActive ? "nav-lien nav-lien--actif" : "nav-lien";

  return (
    <div className="app-layout">
      <header className="barre-navigation">
        <Link to="/" className="marque-logo">
          <img
            src="/logo-teranga-blog.png"
            alt="Logo Teranga Blog"
            className="logo-img"
          />
          <span>Teranga Blog</span>
        </Link>

        <nav className="liens-navigation">
          <NavLink to="/" end className={getLienClass}>
            Accueil
          </NavLink>
          <NavLink to="/articles" className={getLienClass}>
            Articles
          </NavLink>
          <NavLink to="/auteurs" className={getLienClass}>
            Auteurs
          </NavLink>
          <NavLink to="/favoris" className={getLienClass}>
            Favoris ({favoris.length})
          </NavLink>
          <NavLink to="/mon-espace" className={getLienClass}>
            Mon espace
          </NavLink>
          <NavLink to="/connexion" className={getLienClass}>
            {estConnecte ? "Connecté" : "Connexion"}
          </NavLink>
        </nav>
      </header>

      <main className="contenu-principal">
        <Outlet
          context={{
            favoris,
            onToggleFavori: handleToggleFavori,
            estConnecte,
            setEstConnecte,
          }}
        />
      </main>
    </div>
  );
}
