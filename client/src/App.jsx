import { useState } from "react";

const MapArea = () => <main className="map-area">Map</main>;
const Sidebar = () => <aside className="sidebar">Sidebar</aside>;

function App() {
  const [theme, setTheme] = useState("dark");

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

      <div className="content">
        <MapArea />
        <Sidebar />
      </div>
    </div>
  );
}

export default App;
