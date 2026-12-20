// Actualités du site. Pour en ajouter une, copiez un bloc { ... } EN HAUT de la liste
// (la plus récente en premier), dans les deux langues. L'accueil affiche les 3 premières.
// Règle : uniquement des faits vrais et vérifiables.
//
// Photo (facultative) : mettez le fichier dans public/images/actualites/ (WebP, 640 px de large)
// puis remplissez « image ». « contenir: true » affiche l'image entière (pour un logo).

export interface Actualite {
  date: string;
  titre: string;
  texte: string;
  image?: { src: string; alt: string; largeur: number; hauteur: number; credit?: string; contenir?: boolean };
}

const img = {
  logo: { src: '/images/actualites/logo-geopaix-sahel-400.webp', largeur: 400, hauteur: 400, contenir: true },
  bonn: { src: '/images/actualites/bonn-session-640.webp', largeur: 640, hauteur: 427 },
  tram: { src: '/images/actualites/study-tour-tram-milan-640.webp', largeur: 640, hauteur: 427 },
  laureat: { src: '/images/actualites/laureat-certificat-640.webp', largeur: 640, hauteur: 427 },
};

export const actualites: { en: Actualite[]; fr: Actualite[] } = {
  en: [
    { date: 'November 2026', titre: 'A new visual identity', texte: 'GeoPaix-Sahel adopted its final logo: a solar arc, green leaves, an ox, an acacia on the savannah and a handshake.',
      image: { ...img.logo, alt: 'The GeoPaix-Sahel logo' } },
    { date: 'October 2026', titre: 'Youth4Capacity Action Lab in Bonn', texte: 'GeoPaix-Sahel took part in the Youth4Capacity Action Lab at the UNFCCC in Bonn, on 25 and 26 October.',
      image: { ...img.bonn, alt: 'Nadir Koffi speaking during a session of the Youth4Capacity Action Lab in Bonn', credit: 'Photo: Youth4Capacity Action Lab' } },
    { date: 'October 2026', titre: 'Youth4Climate Study Tour in Italy', texte: 'The project was presented during the Youth4Climate Study Tour in Milan, Venice, Bologna, Naples and Rome, from 19 to 23 October.',
      image: { ...img.tram, alt: 'Youth4Climate 2026 laureates gathered in front of the Youth4Climate tram in Milan', credit: 'Photo: Youth4Climate' } },
    { date: 'July 2026', titre: 'Youth4Climate 2026 laureate', texte: 'GeoPaix-Sahel was selected as a Youth4Climate 2026 laureate in the Climate, Peace & Security category, among more than 2,200 applications.',
      image: { ...img.laureat, alt: 'Nadir Koffi receiving the Youth4Climate 2026 laureate certificate on stage', credit: 'Photo: Youth4Climate' } },
  ],
  fr: [
    { date: 'Novembre 2026', titre: 'Une nouvelle identité visuelle', texte: 'GeoPaix-Sahel a adopté son logo définitif : un arc solaire, des feuilles vertes, un bœuf, un acacia sur la savane et une poignée de main.',
      image: { ...img.logo, alt: 'Le logo de GeoPaix-Sahel' } },
    { date: 'Octobre 2026', titre: 'Youth4Capacity Action Lab à Bonn', texte: "GeoPaix-Sahel a participé au Youth4Capacity Action Lab de la CCNUCC à Bonn, les 25 et 26 octobre.",
      image: { ...img.bonn, alt: 'Nadir Koffi prend la parole lors d’une session du Youth4Capacity Action Lab à Bonn', credit: 'Photo : Youth4Capacity Action Lab' } },
    { date: 'Octobre 2026', titre: 'Study Tour Youth4Climate en Italie', texte: 'Le projet a été présenté lors du Study Tour Youth4Climate à Milan, Venise, Bologne, Naples et Rome, du 19 au 23 octobre.',
      image: { ...img.tram, alt: 'Les lauréats Youth4Climate 2026 réunis devant le tram Youth4Climate à Milan', credit: 'Photo : Youth4Climate' } },
    { date: 'Juillet 2026', titre: 'Lauréat Youth4Climate 2026', texte: 'GeoPaix-Sahel a été retenu lauréat Youth4Climate 2026 dans la catégorie Climate, Peace & Security, parmi plus de 2 200 candidatures.',
      image: { ...img.laureat, alt: 'Nadir Koffi reçoit sur scène le certificat de lauréat Youth4Climate 2026', credit: 'Photo : Youth4Climate' } },
  ],
};
