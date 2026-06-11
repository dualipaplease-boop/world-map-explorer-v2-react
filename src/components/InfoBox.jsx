export default function InfoBox() {
  return (
    <div id="infoBox" tabIndex="-1">
      Place: <span id="placeDisplay" />
      <br /><br />
      Angle: <span id="angleDisplay" />
      <br />
      Flat Map Distance: <span id="flatdistance" />
      <br />
      Real Distance: <span id="distanceDisplay" />
      <br />
      Real Angle: <span id="realAngle" />
      <br />
      <h3>coordinates:</h3>
      <pre />
      <span id="coordinates">
        <span id="lat" />
        <br />
        <span id="lng" />
      </span>
    </div>
  )
}
