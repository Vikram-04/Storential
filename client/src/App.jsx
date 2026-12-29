import { useState, useEffect, useRef } from "react";
import apiService from "./services/api";
const MapArea = () => <main className="map-area">Map</main>;
const Sidebar = ({ pin }) => {
  const [radius, setRadius] = useState(3);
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
        const r = apiService.getBusinesses(query);
        setSuggestions(r.results || []);
        setShowDD(true);
      } catch (e) {
        console.error(e);
      }
    }, 100);
    return () => clearTimeout(timer.current);
  }, [query]);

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

      <MapArea />
      <Sidebar pin={pin} />
    </div>
  );
}

export default App;
