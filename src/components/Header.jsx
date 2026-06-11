export default function Header() {
  return (
    <header>
      <div className="header-content">
        <div className="logo">
          <img src="/map-logo.png" alt="Map Logo" className="map-logo" tabIndex="-1" />
          <p id="map-explorer-text" tabIndex="0">
            <b>World-Map-Explorer</b>
          </p>
        </div>
        <div className="header-icons">
          <button
            title="Help"
            id="help-btn"
            tabIndex="0"
            aria-label="select for read user manual"
            onClick={() => window.open('/src/pages/user-guide/index.html', '_blank')}
            style={{ cursor: 'pointer' }}
          >
            Help <i className="fa fa-question-circle" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  )
}
