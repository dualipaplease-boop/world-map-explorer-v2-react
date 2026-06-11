import { map } from '/src/components/map.js';

var indiaBoundaries;

const loadCache = {};
async function loadJSON(url) {
  if (loadCache[url]) return loadCache[url];
  const response = await fetch(url);
  const data = await response.json();
  loadCache[url] = data;
  return data;
}

export async function getIndiaBoundary() {
  return loadJSON('/src/assets/geojson/boundary.geojson');
}
window.getIndiaBoundary = getIndiaBoundary;

export async function getIndiaFull() {
  return loadJSON('/src/assets/geojson/india-osm.geojson');
}

export async function getKasmir() {
  return loadJSON('/src/assets/geojson/kashmir.geojson');
}

export async function getIndiaNorthBoundary() {
  return loadJSON('/src/assets/geojson/boundary.geojson');
}

// Lazy-initialized cached values
let _IndiaFull, _kasmir, _IndiaNorthBoundary;
let initPromise;

async function ensureInit() {
  if (!initPromise) {
    initPromise = Promise.all([
      getIndiaNorthBoundary().then(d => { _IndiaNorthBoundary = d; }),
      getIndiaFull().then(d => { _IndiaFull = d; }),
      getKasmir().then(d => { _kasmir = d; }),
    ]);
  }
  return initPromise;
}

// Backward compat: getters that resolve to cached values
export async function getIndiaFullCached() { await ensureInit(); return _IndiaFull; }
export async function getKasmirCached() { await ensureInit(); return _kasmir; }

export async function addIndiaBoundaries() {
  if (!map.getPane('borderPane')) {
    var borderpane = map.createPane("borderPane");
    map.getPane("borderPane").style.zIndex = 200;
  }
  const boundaryData = await getIndiaNorthBoundary();
  indiaBoundaries?.remove();
  indiaBoundaries = L.geoJSON(boundaryData, {
    style: boundaryStyle,
    pane: "borderPane",
  }).addTo(map);
}

function boundaryStyle(feature) {
  var wt;
  wt = map.getZoom() / 4;
  switch (feature.properties.boundary) {
    case 'disputed':
      return { color: "#f2efea", weight: wt * 2 };
    case 'claimed':
      return { color: "#b9a8b9", weight: wt };
  }
}
