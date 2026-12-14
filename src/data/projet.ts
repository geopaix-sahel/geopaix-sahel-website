// Textes communs à l'accueil et aux pages (EN puis FR).
// Pour changer un texte, modifiez-le ici : il change partout où il est utilisé.

export const composantes = {
  en: [
    { titre: 'Participatory diagnosis', texte: 'Workshops in 12 communities to map sensitive areas, transhumance corridors and water points with residents, after their free, prior and informed consent.' },
    { titre: 'Mapping and open data', texte: 'A shared geographic database (KoboCollect, QGIS, PostGIS) and Sentinel-2 and SMAP satellite indicators of vegetation, surface water and soil moisture, updated every 10 days through Google Earth Engine and shared on a public WebSIG.' },
    { titre: 'Early warning', texte: 'Vigilance indicators co-designed with communities and Local Peace Committees, and monthly bulletins in French, Senufo, Malinke and Dioula, shared by WebSIG, SMS and four community radio stations.' },
    { titre: 'Youth sentinels and dialogue', texte: '150 young people aged 18 to 29, at least half of them women, with Catholic and Muslim scouts trained together, trained with WANEP-CI to support Local Peace Committees.' },
    { titre: 'Shared knowledge', texte: 'An open toolbox (CC-BY-SA for content, MIT for code) and a two-day regional workshop in Abidjan with six neighbouring countries: Burkina Faso, Mali, Niger, Benin, Togo and Ghana.' },
  ],
  fr: [
    { titre: 'Diagnostic participatif', texte: "Des ateliers dans 12 communautés pour cartographier avec les habitants les zones sensibles, les couloirs de transhumance et les points d'eau, après leur consentement libre, préalable et éclairé." },
    { titre: 'Cartographie et données ouvertes', texte: "Une base de données géographique partagée (KoboCollect, QGIS, PostGIS) et des indicateurs satellitaires Sentinel-2 et SMAP sur la végétation, les eaux de surface et l'humidité des sols, mis à jour tous les 10 jours via Google Earth Engine et partagés sur un WebSIG public." },
    { titre: 'Alerte précoce', texte: 'Des indicateurs de vigilance co-construits avec les communautés et les Comités Locaux de Paix, et des bulletins mensuels en français, sénoufo, malinké et dioula, diffusés par le WebSIG, SMS et quatre radios communautaires.' },
    { titre: 'Jeunes sentinelles et dialogue', texte: '150 jeunes de 18 à 29 ans, dont au moins la moitié de femmes, avec des scouts catholiques et musulmans formés ensemble, formés avec le WANEP-CI pour appuyer les Comités Locaux de Paix.' },
    { titre: 'Partage des connaissances', texte: 'Une boîte à outils en accès libre (CC-BY-SA pour les contenus, MIT pour le code) et un atelier régional de deux jours à Abidjan avec six pays voisins : Burkina Faso, Mali, Niger, Bénin, Togo et Ghana.' },
  ],
};

export const regions = [
  { nom: 'Bounkani', ville: 'Bouna' },
  { nom: 'Tchologo', ville: 'Ferkessédougou' },
  { nom: 'Poro', ville: 'Korhogo' },
  { nom: 'Bagoué', ville: 'Boundiali' },
];

// Objectifs du cadre de résultats (ce ne sont pas des résultats atteints).
export const objectifs = {
  en: [
    { valeur: '12', libelle: 'pilot communities' },
    { valeur: '150', libelle: 'trained youth sentinels' },
    { valeur: '~5,000', libelle: 'direct beneficiaries' },
    { valeur: '15+', libelle: 'monthly early warning bulletins' },
  ],
  fr: [
    { valeur: '12', libelle: 'communautés pilotes' },
    { valeur: '150', libelle: 'jeunes sentinelles formées' },
    { valeur: '~5 000', libelle: 'bénéficiaires directs' },
    { valeur: '15+', libelle: "bulletins mensuels d'alerte précoce" },
  ],
};

// Partenaires : texte seulement, pas de logos sans accord écrit.
export const partenaires = {
  en: [
    { nom: 'Youth4Climate · UNDP', role: 'Youth4Climate 2026 award, Climate, Peace & Security category.' },
    { nom: 'CURAT · Université Félix Houphouët-Boigny', role: 'Scientific support in remote sensing and GIS.' },
    { nom: 'WANEP-CI', role: 'Training of youth sentinels in conflict prevention and dialogue.' },
    { nom: 'Local Peace Committees', role: 'Existing local bodies that the project supports, rather than creating new ones.' },
  ],
  fr: [
    { nom: 'Youth4Climate · PNUD', role: 'Prix Youth4Climate 2026, catégorie Climate, Peace & Security.' },
    { nom: 'CURAT · Université Félix Houphouët-Boigny', role: 'Appui scientifique en télédétection et SIG.' },
    { nom: 'WANEP-CI', role: 'Formation des jeunes sentinelles à la prévention des conflits et au dialogue.' },
    { nom: 'Comités Locaux de Paix', role: "Les instances locales existantes que le projet appuie, plutôt que d'en créer de nouvelles." },
  ],
};
