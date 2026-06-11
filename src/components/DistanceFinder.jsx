export default function DistanceFinder() {
  return (
    <div className="box" id="box" tabIndex="0" aria-label="distance finder opened">
      <button
        className="fas fa-times-circle"
        id="closeBtn"
        aria-label="close distance finder"
        tabIndex="0"
      />
      <h1>Find Distance</h1>

      <div className="box-input">
        <span><i className="fas fa-circle" /></span>
        <div className="dist-input" id="c-beginning">
          <input
            type="text"
            tabIndex="0"
            id="beginning"
            placeholder="Enter Starting point"
            aria-label="type place and press enter"
          />
          <button
            tabIndex="0"
            aria-label="click to see suggessions"
            id="b-searchbutton"
          >
            <i className="fa fa-search" />
          </button>
        </div>
      </div>

      <div className="box-input">
        <span><i className="fas fa-map-marker-alt" /></span>
        <div className="dist-input" id="c-destination">
          <input
            tabIndex="0"
            type="text"
            id="destination"
            placeholder="Enter Destination"
            aria-label="type place and press enter"
          />
          <button
            id="d-searchbutton"
            tabIndex="0"
            aria-label="click to see suggessions"
          >
            <i className="fa fa-search" />
          </button>
        </div>
      </div>

      <button
        className="fas fa-map-marked-alt"
        aria-hidden="true"
        title="Choose from map"
        id="fromMap"
        tabIndex="-1"
      />
      <button
        className="fas fa-arrow-circle-right"
        tabIndex="0"
        id="find"
        title="Find Distance"
        aria-label="click to Find distance"
      />
      <div tabIndex="0" id="distanceResult" aria-live="polite">
        Distance : <span id="dist" />
        <br />
        Time : <span id="time" />
      </div>
      <p style={{ fontSize: '10px' }} className="text-center">
        <br />
        Directions courtesy of{' '}
        <a
          href="https://gis-ops.com/global-open-valhalla-server-online/"
          target="_blank"
          rel="noreferrer"
        >
          Valhalla (FOSSGIS)
        </a>
      </p>
    </div>
  )
}
