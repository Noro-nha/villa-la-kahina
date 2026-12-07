/* ==========================================================================
   DISPONIBILITÉS : fichier à mettre à jour à la main (pas de synchronisation Airbnb).

   Pour bloquer des dates, ajouter une ligne { du: "AAAA-MM-JJ", au: "AAAA-MM-JJ" }
   dans le logement concerné. "du" = jour d'arrivée, "au" = jour de départ
   (la nuit du départ reste libre pour un nouveau voyageur).

   La villa complète est automatiquement indisponible dès qu'un des deux
   appartements est occupé : il suffit donc de remplir rdc et etage.
   Les réservations de la villa complète se notent dans "villa".
   ========================================================================== */

window.DISPONIBILITES = {
  rdc: {
    nom: "Appartement du rez-de-jardin",
    reserve: [
      // Exemples à remplacer par les vraies réservations :
      { du: "2026-12-20", au: "2026-12-27" },
      { du: "2027-01-10", au: "2027-01-17" },
    ],
  },
  etage: {
    nom: "Appartement de l'étage",
    reserve: [
      { du: "2026-12-26", au: "2027-01-04" },
      { du: "2027-02-07", au: "2027-02-14" },
    ],
  },
  villa: {
    nom: "Villa complète",
    reserve: [],
  },
};
