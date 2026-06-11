export default function SearchBar() {
  return (
    <div className="box-input" id="search-container" aria-label="search places">
      <div id="c-search-input">
        <input type="text" tabIndex="0" id="search-input" placeholder="Search Places" />
        <button tabIndex="0" id="searchbutton" aria-label="click to search">
          <i className="fa fa-search" />
        </button>
      </div>
      <div
        id="searchdetails"
        tabIndex="0"
        className="searchdetails"
        style={{ display: 'none' }}
        aria-label="Search results"
      >
        <button
          className="fas fa-times-circle"
          id="closeBtnD"
          aria-label="Close details tab"
        />
        <span aria-live="polite" aria-atomic="true" id="detalisElement" />
      </div>
    </div>
  )
}
