"use client";

import { useMemo, useState } from "react";
import { RoomPlanner, PlannerConfig, FloorMaterial, LightingPreset } from "@/components/RoomPlanner";

const FLOOR_OPTIONS: { label: string; value: FloorMaterial }[] = [
  { label: "Eiche Natur", value: "eiche" },
  { label: "Polierter Beton", value: "beton" },
  { label: "Carrara Marmor", value: "marmor" }
];

const LIGHTING_OPTIONS: { label: string; value: LightingPreset }[] = [
  { label: "Sanftes Morgenlicht", value: "morgen" },
  { label: "Warme Abendsonne", value: "abend" },
  { label: "Klares Nachtambiente", value: "nacht" }
];

const FURNITURE = [
  { name: "Modulares Sofa", zone: "Wohnbereich" },
  { name: "Rundtisch mit 4 Stühlen", zone: "Essplatz" },
  { name: "Küchenblock mit Kochinsel", zone: "Küche" },
  { name: "King Size Bett", zone: "Suite" },
  { name: "Indirekte LED-Schiene", zone: "Wohnbereich" }
];

const baseConfig: PlannerConfig = {
  floorMaterial: "eiche",
  accentColor: "#7b9dff",
  lightingPreset: "abend",
  showZones: true
};

export default function Page() {
  const [config, setConfig] = useState<PlannerConfig>(baseConfig);

  const stats = useMemo(
    () => [
      {
        label: "Wohnfläche",
        value: "104 m²"
      },
      {
        label: "Deckenhöhe",
        value: "3.2 m"
      },
      {
        label: "Tageslichtfaktor",
        value: config.lightingPreset === "morgen" ? "82 %" : config.lightingPreset === "abend" ? "76 %" : "61 %"
      }
    ],
    [config.lightingPreset]
  );

  return (
    <main>
      <div className="top-bar">
        <h1>
          3D Raumplan <span>Modern European Loft</span>
        </h1>
        <div className="scene-actions">
          <button
            onClick={() =>
              setConfig((prev) => ({
                ...prev,
                showZones: !prev.showZones
              }))
            }
          >
            Zonen {config.showZones ? "ausblenden" : "anzeigen"}
          </button>
          <button
            onClick={() => {
              setConfig(baseConfig);
            }}
          >
            Zurücksetzen
          </button>
        </div>
      </div>

      <div className="app-shell">
        <aside className="sidebar">
          <section>
            <h2>Materialbibliothek</h2>
            <div>
              <label htmlFor="floor-select">Bodenbelag</label>
              <select
                id="floor-select"
                value={config.floorMaterial}
                onChange={(event) =>
                  setConfig((prev) => ({
                    ...prev,
                    floorMaterial: event.target.value as FloorMaterial
                  }))
                }
              >
                {FLOOR_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="accent">Akzentfarbe</label>
              <input
                id="accent"
                type="color"
                value={config.accentColor}
                onChange={(event) =>
                  setConfig((prev) => ({
                    ...prev,
                    accentColor: event.target.value
                  }))
                }
              />
            </div>
            <div>
              <label htmlFor="lighting">Lichtszenario</label>
              <select
                id="lighting"
                value={config.lightingPreset}
                onChange={(event) =>
                  setConfig((prev) => ({
                    ...prev,
                    lightingPreset: event.target.value as LightingPreset
                  }))
                }
              >
                {LIGHTING_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </section>

          <section>
            <h2>Konzept</h2>
            <p>
              Klare Linien, natürliche Materialien und großzügige Räume schaffen eine
              moderne europäische Wohnatmosphäre mit Fokus auf Licht und Komfort.
            </p>
          </section>

          <section>
            <h2>Möblierung</h2>
            <div className="furniture-list">
              {FURNITURE.map((item) => (
                <div key={item.name} className="furniture-item">
                  {item.name}
                  <span>{item.zone}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>Legende</h2>
            <div className="legend">
              <div className="legend-item">
                <span className="legend-swatch" style={{ background: "#475569" }}></span>
                Aufenthaltsbereich
              </div>
              <div className="legend-item">
                <span className="legend-swatch" style={{ background: "#334155" }}></span>
                Private Suite
              </div>
              <div className="legend-item">
                <span className="legend-swatch" style={{ background: "#0f172a" }}></span>
                Service & Technik
              </div>
            </div>
          </section>
        </aside>

        <div className="canvas-wrapper">
          <RoomPlanner config={config} />
          <div className="canvas-overlay">
            <strong>Interaktion</strong>
            <span>• Klicken und ziehen zum Rotieren</span>
            <span>• Scrollen zum Zoomen</span>
            <span>• Rechtsklick zum Verschieben</span>
            <strong>Planungshinweis</strong>
            <span>Optimal für Süd-West Ausrichtung mit großformatigen Fenstern.</span>
          </div>
        </div>
      </div>

      <div className="stats-panel">
        {stats.map((entry) => (
          <div key={entry.label} className="stats-card">
            <span>{entry.label}</span>
            <strong>{entry.value}</strong>
          </div>
        ))}
      </div>
    </main>
  );
}
