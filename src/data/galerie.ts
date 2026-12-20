// Photos de la page Galerie (EN /gallery/ et FR /fr/gallery/).
// Pour ajouter une photo : mettez le fichier dans public/images/galerie/ (WebP),
// puis copiez un bloc { ... }. « grande » est facultatif (version 1200 px).
// Règle : photos réelles, non retouchées, avec leur crédit.

export interface PhotoGalerie {
  petite: string;            // version 640 px (affichée dans la grille)
  grande?: string;           // version 1200 px (ouverte au clic, si elle existe)
  largeur: number;
  hauteur: number;
  alt: { en: string; fr: string };
  legende: { en: string; fr: string };
  lieu: { en: string; fr: string };
  date: { en: string; fr: string };
  credit: { en: string; fr: string };
}

const y4c = { en: 'Photo: Youth4Climate', fr: 'Photo : Youth4Climate' };
const y4cap = { en: 'Photo: Youth4Capacity Action Lab', fr: 'Photo : Youth4Capacity Action Lab' };
const studyTour = { en: 'October 2026', fr: 'Octobre 2026' };
const bonn = { en: '25 to 26 October 2026', fr: '25 et 26 octobre 2026' };

export const galerie: PhotoGalerie[] = [
  {
    petite: '/images/galerie/y4c-remise-prix-milan-640.webp',
    grande: '/images/galerie/y4c-remise-prix-milan-1200.webp',
    largeur: 1200, hauteur: 800,
    alt: { en: 'Nadir Koffi on stage with the Youth4Climate organisers, holding the laureate certificate', fr: 'Nadir Koffi sur scène avec les organisateurs de Youth4Climate, tenant le certificat de lauréat' },
    legende: { en: 'GeoPaix-Sahel receives its Youth4Climate 2026 award.', fr: 'GeoPaix-Sahel reçoit son prix Youth4Climate 2026.' },
    lieu: { en: 'Youth4Climate Study Tour, Italy', fr: 'Study Tour Youth4Climate, Italie' },
    date: studyTour, credit: y4c,
  },
  {
    petite: '/images/galerie/y4c-groupe-bologne-640.webp',
    grande: '/images/galerie/y4c-groupe-bologne-1200.webp',
    largeur: 1200, hauteur: 800,
    alt: { en: 'Group photo of the Youth4Climate 2026 laureates in front of a glass building in Bologna', fr: 'Photo de groupe des lauréats Youth4Climate 2026 devant un bâtiment vitré à Bologne' },
    legende: { en: 'The 2026 laureates during the Study Tour.', fr: 'Les lauréats 2026 pendant le Study Tour.' },
    lieu: { en: 'Bologna, Italy', fr: 'Bologne, Italie' },
    date: studyTour, credit: y4c,
  },
  {
    petite: '/images/galerie/y4c-groupe-cour-milan-640.webp',
    grande: '/images/galerie/y4c-groupe-cour-milan-1200.webp',
    largeur: 1200, hauteur: 800,
    alt: { en: 'Group photo of the Youth4Climate 2026 laureates in an arcaded courtyard in Milan', fr: 'Photo de groupe des lauréats Youth4Climate 2026 dans une cour à arcades à Milan' },
    legende: { en: 'Laureates from around the world, gathered in Milan.', fr: 'Des lauréats du monde entier, réunis à Milan.' },
    lieu: { en: 'Milan, Italy', fr: 'Milan, Italie' },
    date: studyTour, credit: y4c,
  },
  {
    petite: '/images/galerie/y4capacity-atelier-bonn-640.webp',
    largeur: 640, hauteur: 427,
    alt: { en: 'Participants working together around a table during a workshop in Bonn', fr: 'Des participants travaillent ensemble autour d’une table lors d’un atelier à Bonn' },
    legende: { en: 'Group work at the Youth4Capacity Action Lab.', fr: 'Travail en groupe au Youth4Capacity Action Lab.' },
    lieu: { en: 'UNFCCC, Bonn, Germany', fr: 'CCNUCC, Bonn, Allemagne' },
    date: bonn, credit: y4cap,
  },
  {
    petite: '/images/galerie/y4capacity-visite-campus-bonn-640.webp',
    largeur: 640, hauteur: 427,
    alt: { en: 'Five participants standing in front of a screen reading Guided campus tour', fr: 'Cinq participants debout devant un écran indiquant Guided campus tour' },
    legende: { en: 'Guided tour of the UN campus.', fr: 'Visite guidée du campus des Nations unies.' },
    lieu: { en: 'UNFCCC, Bonn, Germany', fr: 'CCNUCC, Bonn, Allemagne' },
    date: bonn, credit: y4cap,
  },
  {
    petite: '/images/galerie/y4capacity-groupe-bonn-640.webp',
    largeur: 640, hauteur: 427,
    alt: { en: 'Group photo of the Youth4Capacity Action Lab participants in a conference room', fr: 'Photo de groupe des participants du Youth4Capacity Action Lab dans une salle de conférence' },
    legende: { en: 'The Youth4Capacity Action Lab participants.', fr: 'Les participants du Youth4Capacity Action Lab.' },
    lieu: { en: 'UNFCCC, Bonn, Germany', fr: 'CCNUCC, Bonn, Allemagne' },
    date: bonn, credit: y4cap,
  },
];
