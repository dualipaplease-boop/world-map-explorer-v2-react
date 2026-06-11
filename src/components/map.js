import { tileLayerPolitical } from "./tile-layer.js";
import { toKMorMeter } from "../utils/to-km-or-meter.js";
import { notifySreenReader } from "../utils/accessibility.js";
import { addIndiaBoundaries } from "../services/fetch-india.js";

export let map = null;

export function createMap() {
  if (map) return map;
  
  map = L.map("map", {
    keyboardPanDelta: 0,
  });
  tileLayerPolitical.addTo(map);
  window.map = map;
  
  map.on('zoomend', function () {
    notifySreenReader(`Zoom level ${map.getZoom()}`, true);
    calculateHeight();
    addIndiaBoundaries();
  });

  map.on('keydown', (event) => {
    if (event.originalEvent.code == "KeyL") {
      document.getElementById("locateme").click();
    }
  });
  map.on("locationfound", function (e) {
    marker && marker.setLatLng(e.latlng);
  });
  map.on("locationerror", function (e) {
    notifySreenReader(
      e.code == 1 ? "Please grant loacation permission" : e.message,
      true
    );
    alert(
      e.code == 1 ? "Please grant loacation permission" : e.message
    );
  });

  var pane = map.createPane('customPane');
  map.getPane('customPane').style.zIndex = 1000;
  var selectedPane = map.createPane('selectedPane');
  selectedPane.style.zIndex = 999;

  L.control.scale().addTo(map);
  
  return map;
}

function calculateHeight() {
  let num =
    ((40075016 * Math.cos((map.getCenter().lat * Math.PI) / 180)) /
      Math.pow(2, map.getZoom() + 8)) *
    1050;
  notifySreenReader(document.getElementById("camera-height").innerText = "View Height :" + toKMorMeter(num));
}
