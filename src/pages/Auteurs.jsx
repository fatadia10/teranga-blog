import { useEffect, useState } from "react";
import { Link } from "react-router";
import { API_URL } from "../constants";
import { useTitre } from "../useTitre";
import EtatRequete from "../components/EtatRequete";

export default function Auteurs() {
  useTitre("Auteurs");
  const [auteurs, setAuteurs] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function chargerAuteurs() {
      setChargement(true);
      setErreur(null);

      try {
        const reponse = await fetch(`${API_URL}/users`, {
          signal: controller.signal,
        });

        if (!reponse.ok) {
          throw new Error(
            `Impossible de charger les auteurs (HTTP ${reponse.status}).`
          );
        }

        const donnees = await reponse.json();
        setAuteurs(donnees);
      } catch (err) {
        if (err.name !== "AbortError") {
          setErreur(err.message || "Erreur réseau.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setChargement(false);
        }
      }
    }

    chargerAuteurs();

    return () => controller.abort();
  }, []);

  return (
    <section className="page page-auteurs">
      <h1>Auteurs</h1>
      <EtatRequete
        chargement={chargement}
        erreur={erreur}
        estVide={auteurs.length === 0}
        messageVide="Aucun auteur trouvé."
      >
        <ul className="liste-auteurs">
          {auteurs.map((auteur) => (
            <li key={auteur.id} className="carte-auteur">
              <h2>
                <Link to={`/auteurs/${auteur.id}`}>{auteur.name}</Link>
              </h2>
              <p>
                @{auteur.username} — {auteur.email}
              </p>
              {auteur.company?.name && (
                <p>Entreprise : {auteur.company.name}</p>
              )}
            </li>
          ))}
        </ul>
      </EtatRequete>
    </section>
  );
}
