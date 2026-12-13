import { useEffect } from "react";

import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";

import { Compass } from "lucide-react";
import "leaflet/dist/leaflet.css";

import "../App.css";

function getLocationName(report) {
  if (typeof report.location === "object" && report.location !== null) {
    return report.location.address || "Location unavailable";
  }

  return report.location || "Location unavailable";
}

function getCoordinates(report) {
  const location = report.location;

  if (!location || typeof location !== "object") return null;

  const latitude = Number(location.latitude);
  const longitude = Number(location.longitude);

  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    (latitude === 0 && longitude === 0) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    return null;
  }

  return [latitude, longitude];
}

// Automatically adjusts the map to display all report markers
function MapBounds({ reports }) {
  const map = useMap();

  useEffect(() => {
    if (reports.length === 0) {
      map.setView([10.5, 76.1], 7);
      return;
    }

    const bounds = reports.map((report) => report.position);

    if (bounds.length === 1) {
      map.setView(bounds[0], 11);
    } else {
      map.fitBounds(bounds, {
        padding: [50, 50],
        maxZoom: 11,
      });
    }
  }, [reports, map]);

  return null;
}

function CoastalMap({ reports = [] }) {
  const mappedReports = reports
    .map((report) => ({
      ...report,
      position: getCoordinates(report),
    }))
    .filter((report) => report.position);

  return (
    <div className="map-container">

      <MapContainer
        center={[10.5, 76.1]}
        zoom={7}
        scrollWheelZoom={true}
        className="coastal-map"
      >

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapBounds reports={mappedReports} />

        {mappedReports.map((report) => {
          const color =
            report.severity === "High" ||
            report.severity === "Critical"
              ? "#e56f5c"
              : report.severity === "Moderate"
                ? "#e4a64d"
                : "#269d83";

          return (
            <CircleMarker
              key={report._id}
              center={report.position}
              radius={
                report.severity === "High" ||
                report.severity === "Critical"
                  ? 11
                  : 8
              }
              pathOptions={{
                color,
                fillColor: color,
                fillOpacity: 0.8,
                weight: 2,
              }}
            >
              <Popup>
                <strong>{report.title}</strong>
                <br />

                {getLocationName(report)}
                <br />

                Category: {report.category}
                <br />

                Severity: {report.severity}
                <br />

                Status: {report.status}
              </Popup>
            </CircleMarker>
          );
        })}

      </MapContainer>

      <div className="map-legend">
        <strong>REPORT SEVERITY</strong>

        <span>
          <i className="legend-high" /> High
        </span>

        <span>
          <i className="legend-medium" /> Moderate
        </span>

        <span>
          <i className="legend-low" /> Low
        </span>
      </div>

      <div className="map-label">
        <Compass size={15} />
        Coastal monitoring map
      </div>

    </div>
  );
}

export default CoastalMap;