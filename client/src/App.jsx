import { useState, useEffect, useRef, useCallback } from "react";
import apiService from "./services/api";
import {
  useJsApiLoader,
  GoogleMap,
  Marker,
  Circle,
} from "@react-google-maps/api";

const MapArea = ({ pin, setPin, theme, radius }) => {
  const mapRef = useRef();
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  });
  const mapStyle = { width: "100%", height: "100%" };
  const defaultCenter = { lat: 13.1036, lng: 77.6229 };

  const darkMapStyle = [
    { elementType: "geometry", stylers: [{ color: "#0d1117" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#5a6a85" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#0a0d13" }] },
    {
      featureType: "water",
      elementType: "geometry.fill",
      stylers: [{ color: "#060910" }],
    },
    {
      featureType: "road",
      elementType: "geometry",
      stylers: [{ color: "#182035" }],
    },
    {
      featureType: "road",
      elementType: "geometry.stroke",
      stylers: [{ color: "#111827" }],
    },
    {
      featureType: "road.highway",
      elementType: "geometry",
      stylers: [{ color: "#1e2d4a" }],
    },
    {
      featureType: "poi",
      elementType: "geometry",
      stylers: [{ color: "#141c2a" }],
    },
    {
      featureType: "poi.park",
      elementType: "geometry.fill",
      stylers: [{ color: "#0b1218" }],
    },
    {
      featureType: "transit",
      elementType: "geometry",
      stylers: [{ color: "#141a26" }],
    },
  ];

  const lightMapStyle = [
    { elementType: "geometry", stylers: [{ color: "#f5f5f5" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#616161" }] },
    {
      featureType: "water",
      elementType: "geometry",
      stylers: [{ color: "#c9d6e3" }],
    },
    {
      featureType: "road",
      elementType: "geometry",
      stylers: [{ color: "#ffffff" }],
    },
    {
      featureType: "road.highway",
      elementType: "geometry",
      stylers: [{ color: "#dadce0" }],
    },
    {
      featureType: "poi",
      elementType: "geometry",
      stylers: [{ color: "#e8ebe4" }],
    },
    {
      featureType: "poi.park",
      elementType: "geometry.fill",
      stylers: [{ color: "#d4edda" }],
    },
  ];

  const onMapClick = useCallback((e) => {
    setPin({ lat: e.latLng.lat(), lng: e.latLng.lng() });
    console.log(e.latLng.lat());
  }, []);

  return (
    <main className="map-area">
      {pin && (
        <div className="map-chip">
          Selected
          <div className="coords">
            {pin.lat.toFixed(4)}, {pin.lng.toFixed(4)}
          </div>
        </div>
      )}
      {isLoaded ? (
        <GoogleMap
          mapContainerStyle={mapStyle}
          center={pin || defaultCenter}
          zoom={13}
          options={{
            disableDefaultUI: true,
            zoomControl: true,
            styles: theme === "dark" ? darkMapStyle : lightMapStyle,
          }}
          onClick={onMapClick}
          onLoad={(m) => {
            mapRef.current = m;
          }}
        >
          {pin && (
            <>
              <Marker position={pin} />
              <Circle center={pin} radius={radius * 1000} />
            </>
          )}
        </GoogleMap>
      ) : (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
          }}
        >
          Loading Map...
        </div>
      )}
    </main>
  );
};
const Sidebar = ({ pin, radius, setRadius }) => {
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [showDD, setShowDD] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const timer = useRef(null);
  useEffect(() => {
    if (query.length < 1) {
      setSuggestions([]);
      setShowDD(false);
      return;
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      try {
        const r = await apiService.getBusinesses(query);
        console.log(r);
        setSuggestions(r.results || []);
        setShowDD(true);
      } catch (e) {
        console.error(e);
      }
    }, 100);
    return () => clearTimeout(timer.current);
  }, [query]);

  const pick = (t) => {
    setSelectedType(t);
    setQuery("");
    setShowDD(false);
  };

  return (
    <aside className="sidebar">
      <div>
        <div className="step">
          <span className="step-num">1</span>
          <span className="step-text">Business type</span>
        </div>
        {selectedType ? (
          <div className="pill">
            <span className="pill-icon">{selectedType.icon}</span>
            <div className="pill-body">
              <div className="pill-tag">Selected</div>
              <div className="pill-name">{selectedType.label}</div>
              <div className="pill-sub">{selectedType.category}</div>
            </div>
            <button
              className="pill-x"
              onClick={() => {
                setSelectedType(null);
                resetResults();
              }}
            >
              ✕
            </button>
          </div>
        ) : (
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              placeholder="Search... restaurant, salon, gym"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => suggestions.length > 0 && setShowDD(true)}
              onBlur={() => setTimeout(() => setShowDD(false), 200)}
            />
            {showDD && suggestions.length > 0 && (
              <div className="dropdown">
                {suggestions.map((s, i) => (
                  <div key={i} className="dd-item" onMouseDown={() => pick(s)}>
                    <div className="dd-name">
                      {s.icon} {s.label}
                    </div>
                    <div className="dd-cat">{s.category}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div>
        <div className="step">
          <span className="step-num">2</span>
          <span className="step-text">Location</span>
        </div>
        <div className="loc-row">
          <div className="loc-text">
            {pin ? (
              <span className="c">
                {pin.lat.toFixed(4)}, {pin.lng.toFixed(4)}
              </span>
            ) : (
              "Click on map"
            )}
          </div>
        </div>
      </div>

      <div className="slider-row">
        <input
          type="range"
          min="0.5"
          max="5"
          step="0.5"
          value={radius}
          onChange={(e) => {
            setRadius(Number(e.target.value));
          }}
        ></input>
        <span className="slider-val">{radius} km</span>
      </div>
    </aside>
  );
};

function App() {
  const [theme, setTheme] = useState("dark");
  const [pin, setPin] = useState(null);
  const [radius, setRadius] = useState(3);
  return (
    <div className="app">
      <header className="header">
        <div className="logo">Storential</div>
        <div className="header-pills">
          <span className="h-pill h-pill-green">Live data</span>
          <div className="theme-switch">
            <span style={{ fontSize: 11 }}>Dark</span>
            <div
              className={`toggle-track ${theme === "light" ? "on" : ""}`}
              onClick={() => {
                if (theme === "light") setTheme("dark");
                else setTheme("light");
              }}
            >
              {" "}
              <div className="toggle-knob"></div>
            </div>
          </div>
          <span style={{ fontSize: 11 }}>Light</span>
        </div>
      </header>

      <MapArea pin={pin} setPin={setPin} radius={radius} theme={theme} />
      <Sidebar pin={pin} radius={radius} setRadius={setRadius} />
    </div>
  );
}

export default App;
