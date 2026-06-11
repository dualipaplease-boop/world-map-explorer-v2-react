export default function ControlsBox() {
  return (
    <div tabIndex="0" id="controls-box">
      <button
        title="Click to Zoom-In"
        aria-label="Click to Zoom-In"
        className="fa fa-plus"
      />
      <button
        title="Click to Zoom-Out"
        aria-label="Click to Zoom-Out"
        className="fa fa-minus"
      />
      <button
        title="Click to select Layers"
        aria-label="Click to select layers"
        className="fa fa-layer-group"
        id="layers-btn"
      />
      <div id="layers-dropdown" className="dropdown-content">
        <button
          title="geographical-layer"
          aria-label="geographical-layer"
          id="geographical-layer"
        >
          Geographical
        </button>
        <button
          title="political-layer"
          aria-label="political-layer"
          id="political-layer"
        >
          Political
        </button>
      </div>
      <button
        className="fa fa-location-arrow"
        id="locateme"
        title="Locate me"
        aria-label="Locate your location on map"
      />
    </div>
  )
}
