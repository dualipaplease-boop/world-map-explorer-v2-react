import { tileLayerGeographical, tileLayerPolitical } from '../components/tile-layer.js';
import { cancelShowPlaceDetails, geoLayer } from '../services/fetch-place.js';
import { onSubmitonMainSearchBar } from '../components/Search/search.js';
import { getDetailsCloseButton } from '../utils/dom-elements.js';
import { fetchCurrentLocation } from '../services/current-location.js';
import { closeSearchResultsOnClickOutside } from '../utils/general-events.js';
import { closeSound } from '../utils/sounds.js';
import { map } from '../components/map.js';

export function addListenerstoUI(){
  let layersBtn = document.getElementById('layers-btn');
  let layersDropdown = document.getElementById('layers-dropdown');
  let geographicalLayerBtn = document.getElementById("geographical-layer");
  let politicalLayerBtn = document.getElementById("political-layer");
  let locationArrow = document.getElementById('controls-box')?.querySelector('.fa-location-arrow');
  let plusIcon = document.getElementById('controls-box')?.querySelector('.fa-plus');
  let minusIcon = document.getElementById('controls-box')?.querySelector('.fa-minus');

  layersBtn.addEventListener('click', function () {
    layersDropdown.style.display =
      layersDropdown.style.display === 'block' ? 'none' : 'block';
  });

  locationArrow.addEventListener('click', fetchCurrentLocation);

  plusIcon.addEventListener('click', function () {
    map.zoomIn();
  });

  minusIcon.addEventListener('click', function () {
    map.zoomOut();
  });

  document.getElementById('search-input').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      onSubmitonMainSearchBar();
    }
  });
  document.getElementById('searchbutton').addEventListener('click', function () {
    onSubmitonMainSearchBar();
  });
  document.addEventListener('click', closeSearchResultsOnClickOutside);

  getDetailsCloseButton()?.addEventListener('click', function () {
    closeSound.play()
    document.getElementById("searchdetails").style.display = "none";
    if (geoLayer != null) {
      geoLayer.remove();
    }
    marker.clearGeoJson();
    cancelShowPlaceDetails()
  })

  geographicalLayerBtn.addEventListener("click", function () {
    layersDropdown.style.display = "none";
    tileLayerPolitical.remove();
    tileLayerGeographical.addTo(map);
    notifySreenReader("Switched to geograhical map");
  });

  politicalLayerBtn.addEventListener("click", function () {
    layersDropdown.style.display = "none";
    tileLayerGeographical.remove();
    tileLayerPolitical.addTo(map);
    notifySreenReader("Switched to political map");
  });
}
