/* WebSIG GeoPaix-Sahel : prototype v0.9
 * Les limites des régions sont réelles (Overture Maps / OpenStreetMap).
 * Tous les indicateurs, alertes, incidents, couloirs et courbes sont FICTIFS (démonstration).
 */

// ============ LANGUE (EN par défaut, FR si l'adresse commence par /fr/) ============
const LANG = location.pathname.startsWith('/fr/') ? 'fr' : 'en';
document.documentElement.lang = LANG;

const TEXTES = {
  en: {
    sousTitre: 'Community digital sentinel · WebSIG',
    retour: '← Back to website',
    avertTitre: 'Prototype · illustrative data, not real',
    avertTexte: 'This demo was built for the Youth4Climate 2026 application. Indicators, alerts, incidents, corridors and charts are examples only. Region boundaries are real.',
    sourcesPrevues: 'Planned sources',
    resolution: 'Resolution',
    legendeTitre: 'Study area',
    legendeCible: 'Target regions: Bagoué, Poro, Tchologo, Bounkani',
    legendeAutre: "Other regions of Côte d'Ivoire",
    legendePression: 'Resource pressure index (illustrative)',
    stable: 'Stable', vigilance: 'Watch', critique: 'Critical', info: 'Information',
    regionsTitre: '4 target regions',
    communautes12: '12 communities',
    communautes3: '3 communities',
    couchesTitre: 'Map layers',
    coucheNdvi: 'NDVI · Forage biomass',
    coucheNdwi: 'NDWI · Surface water',
    coucheSmap: 'SMAP · Soil moisture',
    coucheLocalites: 'Example localities',
    coucheCouloirs: 'Transhumance corridors (illustrative)',
    coucheIncidents: 'Incidents (illustrative)',
    bientot: 'coming soon',
    indicTitre: 'Regional indicators',
    indicNote: 'Example values, not measurements.',
    statNdvi: 'Forage NDVI', statEau: 'Surface water', statSols: 'Soil moisture', statPression: 'Pressure index',
    graphTitre: 'NDVI over 12 months (example)',
    graphRef: 'Reference (example)', graphActuel: 'Current year (example)',
    alertesTitre: 'Early alerts (examples)',
    objectifsTitre: 'Project targets',
    objSentinelles: 'youth sentinels to train',
    objNombre: '~5,000', objCommunautes: 'communities', objRegions: 'regions', objBeneficiaires: 'beneficiaries',
    objNote: 'Targets from the Youth4Climate 2026 proposal, not results.',
    citation: '“It is not about predicting conflicts. It is about preventing them.”',
    citationAuteur: 'Ethical stance of the project',
    sources: 'Region boundaries: <a href="https://overturemaps.org" target="_blank" rel="noopener">Overture Maps Foundation</a>, from <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> (ODbL), simplified for the web. Basemaps: OpenStreetMap contributors; Esri World Imagery.',
    region: 'Region', niveau: 'Level (example)', pression: 'Pressure index (example)',
    regionCible: 'Target region', autreRegion: "Region of Côte d'Ivoire",
    exemple: 'Illustrative data',
    fondPlan: 'Map (OpenStreetMap)', fondSat: 'Satellite (Esri)',
    mois: ['January','February','March','April','May','June','July','August','September','October','November','December'],
    moisCourts: ['Jan','Mar','May','Jul','Sep','Nov'],
    saisons: ['Dry season','Dry season','Dry season','Dry season','Pre-rains','Rainy season','Rainy season','Rainy season','Rainy season','Post-rains','Dry season','Dry season'],
    moisGraph: ['May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr'],
    alertes: [
      { niveau: 'critique', titre: 'Water pressure · Doropo (Bounkani)', meta: 'Shared water points at risk · peace committee informed' },
      { niveau: 'vigilance', titre: "Pasture convergence · M'Bengué (Poro)", meta: 'Unusual concentration · dialogue suggested' },
      { niveau: 'info', titre: 'Monthly bulletin shared', meta: 'Communities · local languages · SMS and radio' }
    ]
  },
  fr: {
    sousTitre: 'Sentinelle numérique communautaire · WebSIG',
    retour: '← Retour au site',
    avertTitre: 'Prototype · données illustratives, non réelles',
    avertTexte: 'Cette démonstration a été conçue pour la candidature Youth4Climate 2026. Indicateurs, alertes, incidents, couloirs et courbes sont des exemples. Les limites des régions sont réelles.',
    sourcesPrevues: 'Sources prévues',
    resolution: 'Résolution',
    legendeTitre: "Zone d'étude",
    legendeCible: 'Régions cibles : Bagoué, Poro, Tchologo, Bounkani',
    legendeAutre: "Autres régions de Côte d'Ivoire",
    legendePression: 'Indice de pression sur les ressources (illustratif)',
    stable: 'Stable', vigilance: 'Vigilance', critique: 'Critique', info: 'Information',
    regionsTitre: '4 régions cibles',
    communautes12: '12 communautés',
    communautes3: '3 communautés',
    couchesTitre: 'Couches de la carte',
    coucheNdvi: 'NDVI · Biomasse fourragère',
    coucheNdwi: 'NDWI · Eau de surface',
    coucheSmap: 'SMAP · Humidité des sols',
    coucheLocalites: "Localités d'exemple",
    coucheCouloirs: 'Couloirs de transhumance (illustratif)',
    coucheIncidents: 'Incidents (illustratif)',
    bientot: 'à venir',
    indicTitre: 'Indicateurs régionaux',
    indicNote: 'Valeurs d’exemple, pas des mesures.',
    statNdvi: 'NDVI fourrager', statEau: 'Eau de surface', statSols: 'Humidité des sols', statPression: 'Indice de pression',
    graphTitre: 'NDVI sur 12 mois (exemple)',
    graphRef: 'Référence (exemple)', graphActuel: 'Année en cours (exemple)',
    alertesTitre: 'Alertes préventives (exemples)',
    objectifsTitre: 'Objectifs du projet',
    objSentinelles: 'jeunes sentinelles à former',
    objNombre: '~5 000', objCommunautes: 'communautés', objRegions: 'régions', objBeneficiaires: 'bénéficiaires',
    objNote: 'Objectifs de la proposition Youth4Climate 2026, pas des résultats.',
    citation: '« Il ne s’agit pas de prédire les conflits. Il s’agit de les prévenir. »',
    citationAuteur: 'Posture éthique du projet',
    sources: 'Limites des régions : <a href="https://overturemaps.org" target="_blank" rel="noopener">Overture Maps Foundation</a>, d’après <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> (ODbL), simplifiées pour le web. Fonds de carte : contributeurs OpenStreetMap ; Esri World Imagery.',
    region: 'Région', niveau: 'Niveau (exemple)', pression: 'Indice de pression (exemple)',
    regionCible: 'Région cible', autreRegion: "Région de Côte d'Ivoire",
    exemple: 'Données illustratives',
    fondPlan: 'Plan (OpenStreetMap)', fondSat: 'Satellite (Esri)',
    mois: ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'],
    moisCourts: ['JAN','MAR','MAI','JUIL','SEP','NOV'],
    saisons: ['Saison sèche','Saison sèche','Saison sèche','Saison sèche','Pré-pluies','Saison des pluies','Saison des pluies','Saison des pluies','Saison des pluies','Post-pluies','Saison sèche','Saison sèche'],
    moisGraph: ['Mai','Juin','Juil','Août','Sep','Oct','Nov','Déc','Jan','Fév','Mars','Avr'],
    alertes: [
      { niveau: 'critique', titre: 'Pression sur l’eau · Doropo (Bounkani)', meta: 'Points d’eau partagés à risque · comité de paix informé' },
      { niveau: 'vigilance', titre: "Convergence des pâturages · M'Bengué (Poro)", meta: 'Concentration inhabituelle · dialogue suggéré' },
      { niveau: 'info', titre: 'Bulletin mensuel diffusé', meta: 'Communautés · langues locales · SMS et radio' }
    ]
  }
};
const T = TEXTES[LANG];

document.querySelectorAll('[data-i18n]').forEach(el => {
  const v = T[el.dataset.i18n];
  if (typeof v === 'string') el.textContent = v;
});
document.querySelectorAll('[data-i18n-html]').forEach(el => {
  const v = T[el.dataset.i18nHtml];
  if (typeof v === 'string') el.innerHTML = v;
});
document.querySelectorAll('.langues a').forEach(a => a.classList.toggle('actif', a.dataset.lang === LANG));
const accueil = LANG === 'fr' ? '/fr/' : '/';
document.getElementById('lien-retour').href = accueil;
document.getElementById('lien-accueil').href = accueil;
document.title = LANG === 'fr' ? 'WebSIG · GeoPaix-Sahel (prototype)' : 'WebSIG · GeoPaix-Sahel (prototype)';

// ============ DONNÉES D'EXEMPLE (FICTIVES) ============
const COULEUR_NIVEAU = { stable: '#2F5D2F', vigilance: '#F2B134', critique: '#A63D2A' };

const REGIONS = {
  bounkani: { nom: 'Bounkani', niveau: 'critique',  etiquette: [9.15, -3.40], ndvi: 0.34, eau: '12%', smap: 0.18, pression: 7.2 },
  tchologo: { nom: 'Tchologo', niveau: 'vigilance', etiquette: [9.45, -4.75], ndvi: 0.42, eau: '19%', smap: 0.24, pression: 6.4 },
  poro:     { nom: 'Poro',     niveau: 'vigilance', etiquette: [9.15, -5.85], ndvi: 0.45, eau: '22%', smap: 0.26, pression: 6.1 },
  bagoue:   { nom: 'Bagoué',   niveau: 'stable',    etiquette: [10.0, -6.55], ndvi: 0.54, eau: '34%', smap: 0.32, pression: 4.3 }
};
const ORDRE = ['bounkani', 'tchologo', 'poro', 'bagoue'];

// Localités réelles, placées à titre d'exemple (ce ne sont pas des communautés pilotes confirmées)
const LOCALITES = [
  { nom: 'Bouna', region: 'bounkani', lat: 9.27, lng: -2.99, niveau: 'critique' },
  { nom: 'Doropo', region: 'bounkani', lat: 9.81, lng: -3.34, niveau: 'critique' },
  { nom: 'Téhini', region: 'bounkani', lat: 9.61, lng: -3.27, niveau: 'vigilance' },
  { nom: 'Ferkessédougou', region: 'tchologo', lat: 9.59, lng: -5.20, niveau: 'vigilance' },
  { nom: 'Ouangolodougou', region: 'tchologo', lat: 9.97, lng: -5.14, niveau: 'vigilance' },
  { nom: 'Kong', region: 'tchologo', lat: 9.15, lng: -4.61, niveau: 'stable' },
  { nom: 'Korhogo', region: 'poro', lat: 9.46, lng: -5.63, niveau: 'vigilance' },
  { nom: 'Sinématiali', region: 'poro', lat: 9.59, lng: -5.39, niveau: 'stable' },
  { nom: "M'Bengué", region: 'poro', lat: 10.00, lng: -5.92, niveau: 'vigilance' },
  { nom: 'Boundiali', region: 'bagoue', lat: 9.52, lng: -6.48, niveau: 'stable' },
  { nom: 'Tengréla', region: 'bagoue', lat: 10.48, lng: -6.40, niveau: 'stable' },
  { nom: 'Kouto', region: 'bagoue', lat: 9.88, lng: -6.41, niveau: 'stable' }
];

const COULOIRS = [
  [[10.5, -6.4], [10.0, -5.8], [9.6, -5.3], [9.4, -4.5], [9.3, -3.5], [9.3, -3.0]],
  [[10.4, -5.0], [10.0, -4.5], [9.6, -3.8], [9.4, -3.2]]
];
const INCIDENTS = [[9.27, -2.99, 9], [9.81, -3.34, 6], [9.50, -3.10, 5], [9.95, -5.15, 5]];

// ============ CARTE ============
const map = L.map('map', { center: [9.5, -5.0], zoom: 7, zoomSnap: 0.25 });

// Fonds de carte gratuits, sans clé
const fondPlan = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
});
const fondSat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
  maxZoom: 18,
  attribution: 'Tiles &copy; Esri, Maxar, Earthstar Geographics, GIS User Community'
});
fondPlan.addTo(map);
L.control.layers({ [T.fondPlan]: fondPlan, [T.fondSat]: fondSat }, null, { position: 'topright' }).addTo(map);
map.attributionControl.addAttribution('Limites / boundaries: Overture Maps, OSM (ODbL)');
L.control.scale({ imperial: false, position: 'bottomright' }).addTo(map);

const STYLE_CIBLE = { color: '#2F5D2F', weight: 2, fillColor: '#2F5D2F', fillOpacity: 0.45 };
const STYLE_CIBLE_ACTIF = { color: '#F2B134', weight: 4, fillColor: '#2F5D2F', fillOpacity: 0.6 };
const STYLE_AUTRE = { color: '#8E897E', weight: 0.8, fillColor: '#BDB8AD', fillOpacity: 0.55 };

const couchesRegions = {};
let regionActive = 'bounkani';

fetch('/websig/regions-ci.geojson')
  .then(r => r.json())
  .then(geo => {
    const couche = L.geoJSON(geo, {
      style: f => (f.properties.target ? STYLE_CIBLE : STYLE_AUTRE),
      onEachFeature: (f, layer) => {
        const p = f.properties;
        if (p.target) {
          couchesRegions[p.key] = layer;
          layer.on('click', () => choisirRegion(p.key, false));
          const r = REGIONS[p.key];
          layer.bindPopup(
            `<div class="popup__titre">${r.nom}</div>` +
            `<div class="popup__ligne"><span>${T.regionCible}</span><span>${T.communautes3}</span></div>` +
            `<div class="popup__ligne"><span>${T.niveau}</span><span style="color:${COULEUR_NIVEAU[r.niveau]};font-weight:600">${T[r.niveau]}</span></div>` +
            `<div class="popup__ligne"><span>${T.pression}</span><span>${r.pression}/10</span></div>` +
            `<div class="popup__note">${T.exemple}</div>`
          );
        } else {
          layer.bindTooltip(`${p.name}`, { sticky: true });
        }
      }
    }).addTo(map);
    couche.bringToBack();

    // Cadrage sur les 4 régions cibles
    const cibles = L.featureGroup(Object.values(couchesRegions));
    map.fitBounds(cibles.getBounds(), { padding: [20, 20] });
    marquerActive();
  })
  .catch(() => { /* la carte reste utilisable sans les limites */ });

// Noms des régions cibles sur la carte
ORDRE.forEach(key => {
  const r = REGIONS[key];
  L.marker(r.etiquette, {
    icon: L.divIcon({ className: '', html: `<span class="etiquette-region">${r.nom}</span>`, iconSize: [0, 0] }),
    interactive: false, keyboard: false
  }).addTo(map);
});

// Localités d'exemple
const coucheLocalites = L.layerGroup(LOCALITES.map(c => {
  const m = L.marker([c.lat, c.lng], {
    icon: L.divIcon({ className: '', html: `<div class="repere" style="background:${COULEUR_NIVEAU[c.niveau]}"></div>`, iconSize: [14, 14], iconAnchor: [7, 7] })
  });
  m.bindPopup(
    `<div class="popup__titre">${c.nom}</div>` +
    `<div class="popup__ligne"><span>${T.region}</span><span>${REGIONS[c.region].nom}</span></div>` +
    `<div class="popup__ligne"><span>${T.niveau}</span><span style="color:${COULEUR_NIVEAU[c.niveau]};font-weight:600">${T[c.niveau]}</span></div>` +
    `<div class="popup__note">${T.exemple}</div>`
  );
  return m;
})).addTo(map);

const coucheCouloirs = L.layerGroup(COULOIRS.map(c => L.polyline(c, { color: '#F2B134', weight: 3, opacity: 0.9, dashArray: '8 6' })));
const coucheIncidents = L.layerGroup(INCIDENTS.map(([lat, lng, r]) =>
  L.circleMarker([lat, lng], { radius: r, color: '#A63D2A', fillColor: '#A63D2A', fillOpacity: 0.35, weight: 1.5 })));

const COUCHES = { communities: coucheLocalites, corridors: coucheCouloirs, incidents: coucheIncidents };
document.querySelectorAll('button.couche').forEach(btn => {
  btn.addEventListener('click', () => {
    const actif = btn.classList.toggle('actif');
    btn.setAttribute('aria-pressed', String(actif));
    const c = COUCHES[btn.dataset.layer];
    if (actif) c.addTo(map); else map.removeLayer(c);
  });
});

// ============ LISTE DES RÉGIONS + INDICATEURS ============
const liste = document.getElementById('region-list');
ORDRE.forEach(key => {
  const r = REGIONS[key];
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'region';
  b.dataset.region = key;
  b.innerHTML =
    `<span class="region__haut"><span class="region__nom">${r.nom}</span>` +
    `<span class="niveau niveau--${r.niveau}">${T[r.niveau]}</span></span>` +
    `<span class="region__meta">${T.communautes3}</span>`;
  b.addEventListener('click', () => choisirRegion(key, true));
  liste.appendChild(b);
});

function marquerActive() {
  document.querySelectorAll('.region').forEach(b => b.classList.toggle('actif', b.dataset.region === regionActive));
  Object.entries(couchesRegions).forEach(([k, layer]) => {
    layer.setStyle(k === regionActive ? STYLE_CIBLE_ACTIF : STYLE_CIBLE);
    if (k === regionActive) layer.bringToFront();
  });
}

function choisirRegion(key, zoomer) {
  regionActive = key;
  const r = REGIONS[key];
  document.getElementById('stat-ndvi').textContent = r.ndvi.toFixed(2);
  document.getElementById('stat-water').textContent = r.eau;
  document.getElementById('stat-smap').textContent = r.smap.toFixed(2);
  document.getElementById('stat-pressure').textContent = r.pression.toFixed(1);
  document.getElementById('region-display').textContent = r.nom;
  marquerActive();
  if (zoomer && couchesRegions[key]) {
    map.flyToBounds(couchesRegions[key].getBounds(), { duration: 0.8, padding: [30, 30] });
    // Sur téléphone, remonter vers la carte
    if (window.innerWidth <= 700) document.getElementById('map').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
choisirRegion('bounkani', false);

// ============ ALERTES (EXEMPLES) ============
document.getElementById('alert-list').innerHTML = T.alertes.map(a =>
  `<div class="alerte alerte--${a.niveau}">` +
  `<div class="alerte__niveau">${T[a.niveau]}</div>` +
  `<div class="alerte__titre">${a.titre}</div>` +
  `<div class="alerte__meta">${a.meta}</div></div>`
).join('');

// ============ CURSEUR DU TEMPS ============
document.getElementById('slider-ticks').innerHTML = T.moisCourts.map(m => `<span>${m}</span>`).join('');
const curseur = document.getElementById('time-slider');
function majMois() {
  const i = parseInt(curseur.value, 10);
  document.getElementById('slider-month').textContent = T.mois[i] + ' 2026';
  document.getElementById('slider-meta').textContent = T.saisons[i];
}
curseur.addEventListener('input', majMois);
majMois();

// ============ GRAPHIQUE NDVI (EXEMPLE) ============
new Chart(document.getElementById('trend-chart'), {
  type: 'line',
  data: {
    labels: T.moisGraph,
    datasets: [
      { label: T.graphRef, data: [0.42, 0.51, 0.62, 0.68, 0.65, 0.55, 0.48, 0.42, 0.38, 0.36, 0.34, 0.36],
        borderColor: '#8E897E', borderWidth: 1.5, borderDash: [4, 4], pointRadius: 0, tension: 0.4 },
      { label: T.graphActuel, data: [0.39, 0.46, 0.55, 0.61, 0.59, 0.49, 0.42, 0.38, 0.35, 0.33, 0.31, 0.34],
        borderColor: '#2F5D2F', backgroundColor: 'rgba(47,93,47,0.12)', borderWidth: 2.5,
        pointRadius: 2.5, pointBackgroundColor: '#2F5D2F', tension: 0.4, fill: true }
    ]
  },
  options: {
    responsive: true, maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', align: 'end', labels: { color: '#6B675E', font: { size: 11, family: 'Open Sans' }, boxWidth: 8, boxHeight: 8, usePointStyle: true } }
    },
    scales: {
      x: { ticks: { color: '#6B675E', font: { size: 10 } }, grid: { color: 'rgba(0,0,0,0.05)' } },
      y: { min: 0.2, max: 0.75, ticks: { color: '#6B675E', font: { size: 10 } }, grid: { color: 'rgba(0,0,0,0.05)' } }
    }
  }
});
