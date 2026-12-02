// Initialize map centered on Northern/Central Portuguese Coast
const map = L.map('map').setView([40.85, -9.05], 7);

// OpenStreetMap Basemap (No API Key Required)
const tileUrl = ['https://', 'tile.openstreetmap.org', '/{z}/{x}/{y}.png'].join('');

L.tileLayer(tileUrl, {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 18
}).addTo(map);

// Support Ports Coordinates
const supportPorts = [
    { name: "Port of Viana do Castelo", coords: [41.683, -8.833] },
    { name: "Port of Leixões", coords: [41.183, -8.703] },
    { name: "Port of Figueira da Foz", coords: [40.146, -8.867] }
];

supportPorts.forEach(port => {
    L.circleMarker(port.coords, {
        radius: 7,
        fillColor: "#38bdf8",
        color: "#ffffff",
        weight: 2,
        fillOpacity: 1
    }).addTo(map).bindPopup(`<strong>${port.name}</strong><br>Primary O&M Logistics Hub`);
});

// Helper for Environmental Risk Color
function getRiskColor(riskText) {
    if (!riskText) return "#10b981";
    if (riskText.includes("High")) return "#ef4444";
    if (riskText.includes("Medium") || riskText.includes("Buffer")) return "#f59e0b";
    return "#10b981";
}

// Load Logistics Routes GeoJSON
fetch('data/routes.geojson')
    .then(res => res.json())
    .then(data => {
        L.geoJSON(data, {
            style: {
                color: "#38bdf8",
                weight: 2,
                dashArray: "6, 6",
                opacity: 0.85
            },
            onEachFeature: (feature, layer) => {
                const p = feature.properties;
                layer.bindPopup(`
                    <strong>Logistics Route</strong><br>
                    <b>Project:</b> ${p.windfarm_name}<br>
                    <b>Nearest Port:</b> ${p.nearest_port}<br>
                    <b>Distance:</b> ${p.distance_km} km (${p.distance_nm} NM)
                `);
                layer.bindTooltip(`${p.distance_km} km`, {
                    permanent: true,
                    direction: 'center',
                    className: 'route-label'
                });
            }
        }).addTo(map);
    })
    .catch(err => console.warn("routes.geojson requires a web server (e.g., GitHub Pages or VS Code Live Server):", err));

// Load Wind Farms Environmental Check GeoJSON
fetch('data/windfarms.geojson')
    .then(res => res.json())
    .then(data => {
        L.geoJSON(data, {
            pointToLayer: (feature, latlng) => {
                const color = getRiskColor(feature.properties.environmental_risk);
                return L.circleMarker(latlng, {
                    radius: 8,
                    fillColor: color,
                    color: "#0f172a",
                    weight: 2,
                    fillOpacity: 0.95
                });
            },
            onEachFeature: (feature, layer) => {
                const p = feature.properties;
                layer.bindPopup(`
                    <strong>${p.windfarm_name}</strong><br>
                    <b>Status:</b> ${p.status}<br>
                    <b>Capacity:</b> ${p.power_mw} MW<br>
                    <b>Dist. to Natura 2000:</b> ${p.dist_to_natura2000_km} km<br>
                    <b>Assessment:</b> ${p.environmental_risk}
                `);
            }
        }).addTo(map);
    })
    .catch(err => console.warn("windfarms.geojson requires a web server (e.g., GitHub Pages or VS Code Live Server):", err));

// Add Map Legend
const legend = L.control({ position: 'bottomleft' });
legend.onAdd = function () {
    const div = L.DomUtil.create('div', 'legend');
    div.innerHTML = `
        <div class="legend-title">Map Legend</div>
        <div class="legend-item"><span class="dot" style="background:#ef4444;"></span> Inside Natura 2000 (High Risk)</div>
        <div class="legend-item"><span class="dot" style="background:#f59e0b;"></span> Buffer Zone &lt; 5 km (Medium Risk)</div>
        <div class="legend-item"><span class="dot" style="background:#10b981;"></span> Clear (&gt; 5 km)</div>
        <div class="legend-item"><span class="dot" style="background:#38bdf8; border:1px solid #fff;"></span> Support Port</div>
        <div class="legend-item"><span class="line-sample"></span> Port Logistics Route</div>
    `;
    return div;
};
legend.addTo(map);

// Table Data (Synced with PostGIS output)
const projectData = [
    { name: "Caravela Offshore Floating Wind Farm", status: "Planned", mw: 600, port: "Viana do Castelo", distKm: "2.53", distNm: "1.37", natKm: "0.22 km", risk: "Medium" },
    { name: "Viana do Castelo", status: "Planned", mw: 600, port: "Viana do Castelo", distKm: "17.75", distNm: "9.58", natKm: "14.48 km", risk: "Low" },
    { name: "WindFloat Atlantic", status: "Production", mw: 25, port: "Viana do Castelo", distKm: "17.91", distNm: "9.67", natKm: "15.93 km", risk: "Low" },
    { name: "Nortada", status: "Planned", mw: 2000, port: "Figueira da Foz", distKm: "20.23", distNm: "10.92", natKm: "0.00 km", risk: "High" },
    { name: "Nau Azul", status: "Approved", mw: 2, port: "Leixões", distKm: "20.96", distNm: "11.32", natKm: "12.37 km", risk: "Low" },
    { name: "WavEC", status: "Planned", mw: 2, port: "Viana do Castelo", distKm: "23.34", distNm: "12.60", natKm: "9.48 km", risk: "Low" },
    { name: "WindFloat Prototype", status: "Dismantled", mw: 2, port: "Viana do Castelo", distKm: "24.88", distNm: "13.43", natKm: "6.22 km", risk: "Low" },
    { name: "Creoula", status: "Planned", mw: 1440, port: "Viana do Castelo", distKm: "26.13", distNm: "14.11", natKm: "25.42 km", risk: "Low" },
    { name: "Âncora Offshore Floating Wind Farm", status: "Planned", mw: 765, port: "Leixões", distKm: "36.05", distNm: "19.47", natKm: "9.28 km", risk: "Low" },
    { name: "Botafogo", status: "Planned", mw: 990, port: "Figueira da Foz", distKm: "55.04", distNm: "29.72", natKm: "15.45 km", risk: "Low" }
];

function renderTable(filterPort) {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '';
    const filtered = filterPort === 'ALL' ? projectData : projectData.filter(d => d.port === filterPort);

    filtered.forEach(item => {
        const badgeClass = item.risk === 'High' ? 'pill-high' : (item.risk === 'Medium' ? 'pill-med' : 'pill-low');
        const riskLabel = item.risk === 'High' ? 'Inside Protected Area' : (item.risk === 'Medium' ? 'Buffer < 5 km' : 'Clear (> 5 km)');

        tbody.innerHTML += `
            <tr>
                <td><strong>${item.name}</strong></td>
                <td>${item.status}</td>
                <td>${item.mw.toLocaleString()} MW</td>
                <td>${item.port}</td>
                <td>${item.distKm} km <span class="muted-nm">(${item.distNm} NM)</span></td>
                <td>${item.natKm}</td>
                <td><span class="pill ${badgeClass}">${riskLabel}</span></td>
            </tr>
        `;
    });
}

document.getElementById('portFilter').addEventListener('change', (e) => renderTable(e.target.value));
renderTable('ALL');
