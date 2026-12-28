import { useEffect } from "react";

// Change le titre de l'onglet du navigateur pour la page affichée.
export function useTitre(titre) {
  useEffect(() => {
    document.title = titre ? `${titre} · Teranga Blog` : "Teranga Blog";
  }, [titre]);
}
