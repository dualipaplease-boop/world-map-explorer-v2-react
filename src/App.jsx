import { useEffect, useRef } from 'react'
import { initMap } from './lib/map-manager.js'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import SearchBar from './components/SearchBar.jsx'
import ControlsBox from './components/ControlsBox.jsx'
import InfoBox from './components/InfoBox.jsx'
import DistanceFinder from './components/DistanceFinder.jsx'

export default function App() {
  const mapRef = useRef(null)
  const initialized = useRef(false)

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true
      initMap(() => {})
    }
  }, [])

  return (
    <>
      <Header />
      <div id="left-container">
        <SearchBar />
        <button
          className="fas fa-directions"
          tabIndex="0"
          id="trigger-icon"
          aria-label="find distance between places"
        />
      </div>
      <ControlsBox />
      <InfoBox />
      <DistanceFinder />
      <div
        ref={mapRef}
        tabIndex="0"
        aria-label="focused on map. use arrow keys to navigate"
        id="map"
      />
      <Footer />
    </>
  )
}
