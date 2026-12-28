import { Link } from "react-router";
import { useTitre } from "../useTitre";

export default function Introuvable() {
  useTitre("Page introuvable");
  return (
    <section className="page-404">
      <h1>404 — Page introuvable</h1>
      <p>L'adresse demandée n'existe pas sur Teranga Blog.</p>
      <Link to="/">Retour à l'accueil</Link>
    </section>
  );
}
