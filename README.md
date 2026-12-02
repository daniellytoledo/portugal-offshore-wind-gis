# 🌊 Portugal Offshore Wind Farms — Spatial & Port Logistics Feasibility (WebGIS)

[![Live WebGIS Dashboard](https://img.shields.io/badge/Live-Dashboard-brightgreen?style=for-the-badge&logo=leaflet&logoColor=white)](https://seu-usuario.github.io/seu-repositorio)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![QGIS](https://img.shields.io/badge/QGIS-589632?style=for-the-badge&logo=qgis&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white)

> **End-to-end Geo-data & Supply Chain spatial analysis** evaluating offshore wind farm projects along the Portuguese coast, screening environmental conflicts with **Natura 2000** protected areas, and calculating **O&M (Operations & Maintenance) support port proximity**.

🔗 **[Explore the Interactive WebGIS Dashboard](https://daniellytoledo.github.io/portugal-offshore-wind-gis/)**

---

## 🎯 Business Context & Objectives

As offshore wind energy expands across the Iberian Atlantic coast, early-stage site selection requires integrating **geospatial intelligence** with **maritime supply chain logistics**. Inspired by real-world offshore site characterization workflows, this project answers three core engineering and logistics questions:

1. **Spatial Standardization & Data QC:** Standardize European marine datasets into Portugal's official metric coordinate reference system (**ETRS89 / Portugal TM06 — EPSG:3763**) for accurate distance and buffer calculations.
2. **Environmental Conflict Screening:** Identify spatial overlaps or proximity risks between proposed wind farms and **Natura 2000** marine protected areas (`ST_Distance`).
3. **Port Logistics & Supply Chain Optimization:** Determine the nearest commercial support port for each offshore site and generate straight-line transit routes (`ST_MakeLine`) in kilometers and nautical miles (NM) to support O&M vessel planning.

---

## 🚀 End-to-End Project Workflow (Step-by-Step)

### Step 1: Marine Data Acquisition (EMODnet Human Activities)
Public marine datasets covering the Portuguese Exclusive Economic Zone (EEZ) were sourced and downloaded from the **EMODnet Human Activities** portal in Shapefile format, including **Offshore Wind Farms** (points and polygons), **Main Commercial Ports** (goods traffic), and **Natura 2000 Protected Sites**.

![EMODnet Data Acquisition](/assets/EMODnet_Data.jpg)

---

### Step 2: QGIS Ingestion & CRS Standardization (`EPSG:3763`)
Raw layers (originally in geographic coordinates `EPSG:4326`) were imported into **QGIS Desktop**, visually inspected against OpenStreetMap basemaps, and reprojected into Portugal's official projected metric system (**ETRS89 / Portugal TM06 — EPSG:3763**) to enable accurate metric spatial calculations before migrating to the spatial database.

![QGIS Layer Ingestion and Reprojection](/assets/QGIS_Importing_Layers.jpg)

---

### Step 3: Spatial Database Modeling & PostGIS Analysis
Using **PostgreSQL 18 + PostGIS 3.7** (via pgAdmin 4), the standardized layers were loaded with spatial indexes. Custom SQL scripts ([`sql/portugal_offshore_wind_analysis.sql`](/sql/portugal_offshore_wind_analysis.sql)) were executed to:
* Filter Portuguese offshore assets and clean port character encoding.
* Calculate the nearest O&M support port using the `<->` spatial KNN operator and `ST_Distance`, generating route geometries via `ST_MakeLine`.
* Classify environmental permitting risk against Natura 2000 boundaries (`Inside Protected Area`, `Buffer Zone < 5 km`, and `Clear > 5 km`).

![PostgreSQL PostGIS Spatial Queries](/assets/Creating_SQL_Tables.jpg)

---

### Step 4: Regional Symbology & Logistics Route Visualization
The processed PostGIS tables (`pt_windfarm_logistics`, `pt_environmental_check`, and `pt_ports`) were connected back into **QGIS** to style risk categories, label maritime transit distances in kilometers, and inspect the northern-central offshore cluster stretching from **Viana do Castelo** down to **Figueira da Foz**.

![QGIS Symbology from Viana do Castelo to Figueira da Foz](/assets/Map_from_Viana_to_Figueira.jpg)

---

### Step 5: Final Cartographic Layout & WebGIS Deployment
Finally, a high-resolution cartographic map was composed in QGIS Print Layout, and the spatial layers were exported to `EPSG:4326` GeoJSON to power an interactive **Leaflet.js WebGIS dashboard** hosted on GitHub Pages.

![Portugal Offshore Wind Final Map](/assets/portugal_offshore_wind_gis.png)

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
├── README.md                               # End-to-end project documentation & findings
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
    ├── EMODnet_Data.png                    # Step 1: Marine data acquisition
    ├── QGIS_Importing_Layers.png           # Step 2: QGIS ingestion & CRS reprojection
    ├── Creating_SQL_Tables.png             # Step 3: PostGIS spatial queries
    ├── Map_from_Viada_to_Figueira.png      # Step 4: Regional symbology & route check
    └── portugal_offshore_wind_gis.png      # Step 5: Final high-resolution QGIS layout
```

---
