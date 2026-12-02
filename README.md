# 🌊 Portugal Offshore Wind Farms — Spatial & Port Logistics Feasibility (WebGIS)

[![Live WebGIS Dashboard](https://shields.io)](https://github.io)
![PostgreSQL](https://shields.io)
![QGIS](https://shields.io)
![Leaflet](https://shields.io)

> **End-to-end Geo-data & Supply Chain spatial analysis** evaluating offshore wind farm projects along the Portuguese coast, screening environmental conflicts with **Natura 2000** protected areas, and calculating **O&M (Operations & Maintenance) support port proximity**.

🔗 **[Explore the Interactive WebGIS Dashboard](https://github.io)**

---

## 🗺️ Cartographic Output (QGIS + PostGIS)

![Portugal Offshore Wind Spatial & Logistics Map](assets/portugal_offshore_wind_gis.png)

---

## 🎯 Business Context & Objectives

As offshore wind energy expands across the Iberian Atlantic coast, early-stage site selection requires integrating **geospatial intelligence** with **maritime supply chain logistics**. Inspired by real-world offshore site characterization workflows, this project answers three core engineering and logistics questions:

1. **Spatial Standardization & Data QC:** Standardize European marine datasets into Portugal's official metric coordinate reference system (**ETRS89 / Portugal TM06 — EPSG:3763**) for accurate distance and buffer calculations.
2. **Environmental Conflict Screening:** Identify spatial overlaps or proximity risks between proposed wind farms and **Natura 2000** marine protected areas (`ST_Distance`).
3. **Port Logistics & Supply Chain Optimization:** Determine the nearest commercial support port for each offshore site and generate straight-line transit routes (`ST_MakeLine`) in kilometers and nautical miles (NM) to support O&M vessel planning.

---

## 🛠️ Tech Stack & Architecture

* **Spatial Database:** PostgreSQL 18 + PostGIS (`ST_Distance`, `ST_MakeLine`, Spatial Indexing with `<->` KNN operator).
* **Desktop GIS & Cartography:** QGIS (CRS reprojection, layer styling, print layout composition).
* **WebGIS Frontend:** HTML5, CSS3, Vanilla JavaScript, and **Leaflet.js** consuming exported GeoJSON layers (`EPSG:4326`).
* **Data Sources:** [EMODnet Human Activities](https://europa.eu) (Offshore Wind Farms, Main Commercial Ports, and Natura 2000 Protected Sites).

---

## 📊 Key Findings & Feasibility Matrix

| Wind Farm Project | Status | Capacity (MW) | Nearest Support Port | Distance (km / NM) | Natura 2000 Distance | Environmental Assessment |
| :--- | :--- | :---: | :--- | :---: | :---: | :--- |
| **Caravela Offshore Floating** | Planned | 600 | Viana do Castelo | 2.53 km (1.37 NM) | 0.22 km | ⚠️ Buffer Zone < 5 km |
| **Viana do Castelo** | Planned | 600 | Viana do Castelo | 17.75 km (9.58 NM) | 14.48 km | ✅ Clear (> 5 km) |
| **WindFloat Atlantic** | Production | 25 | Viana do Castelo | 17.91 km (9.67 NM) | 15.93 km | ✅ Clear (> 5 km) |
| **Nortada** | Planned | 2,000 | Figueira da Foz | 20.23 km (10.92 NM) | 0.00 km | 🔴 Inside Protected Area |
| **Nau Azul** | Approved | 2 | Leixões | 20.96 km (11.32 NM) | 12.37 km | ✅ Clear (> 5 km) |
| **WavEC** | Planned | 2 | Viana do Castelo | 23.34 km (12.60 NM) | 9.48 km | ✅ Clear (> 5 km) |
| **WindFloat Prototype** | Dismantled | 2 | Viana do Castelo | 24.88 km (13.43 NM) | 6.22 km | ✅ Clear (> 5 km) |
| **Creoula** | Planned | 1,440 | Viana do Castelo | 26.13 km (14.11 NM) | 25.42 km | ✅ Clear (> 5 km) |
| **Âncora Offshore Floating** | Planned | 765 | Leixões | 36.05 km (19.47 NM) | 9.28 km | ✅ Clear (> 5 km) |
| **Botafogo** | Planned | 990 | Figueira da Foz | 55.04 km (29.72 NM) | 15.45 km | ✅ Clear (> 5 km) |

### 💡 Strategic Takeaways
* **Three Primary Logistics Hubs:** **Viana do Castelo** serves 50% of all mapped projects (including the operational *WindFloat Atlantic* and the 1,440 MW *Creoula* project), while **Leixões** and **Figueira da Foz** anchor the central-north offshore clusters.
* **Early Permitting Alerts:** The planned **Nortada (2,000 MW)** coordinates intersect directly with a Natura 2000 boundary (`0.00 km`), and **Caravela (600 MW)** sits just `220 m` outside a protected zone — highlighting critical early-stage environmental survey priorities.

---

## 📂 Repository Structure

```text
portugal-offshore-wind-gis/
├── index.html                              # Interactive WebGIS dashboard
├── README.md                               # Project documentation & findings
├── css/
│   └── style.css                           # Responsive dark-mode UI styling
├── js/
│   └── app.js                              # Leaflet map logic, GeoJSON loaders & table filter
├── data/
│   ├── routes.geojson                      # PostGIS-generated port logistics routes (WGS84)
│   └── windfarms.geojson                   # Environmental risk screening layer (WGS84)
├── sql/
│   └── portugal_offshore_wind_analysis.sql # Spatial SQL queries (EPSG:3763)
└── assets/
    └── portugal_offshore_wind_gis.png      # High-resolution QGIS cartographic layout
```

---