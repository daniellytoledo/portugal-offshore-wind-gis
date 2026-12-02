-- ============================================================================
-- PORTUGAL OFFSHORE WIND FARMS: SPATIAL & LOGISTICS FEASIBILITY ANALYSIS
-- Database: PostgreSQL + PostGIS (Coordinate System: EPSG:3763 - Portugal TM06)
-- Data Source: EMODnet Human Activities (Wind Farms, Main Ports, Natura 2000)
-- ============================================================================

-- 1. Enable Spatial Extension
CREATE EXTENSION IF NOT EXISTS postgis;

-- 2. Filter Portuguese Offshore Wind Farms
DROP TABLE IF EXISTS pt_windfarms;
CREATE TABLE pt_windfarms AS
SELECT 
    id,
    name AS windfarm_name,
    status,
    n_turbines,
    power_mw,
    dist_coast,
    geom
FROM windfarms_points
WHERE country ILIKE '%Portugal%' OR country = 'PT';

-- 3. Filter Unique Portuguese Commercial Ports & Fix Character Encoding
DROP TABLE IF EXISTS pt_ports;
CREATE TABLE pt_ports AS
SELECT DISTINCT ON (port_id)
    port_id,
    port AS port_name,
    portcode,
    geom
FROM ports
WHERE country ILIKE '%Portugal%' OR country = 'PT';

UPDATE pt_ports SET port_name = 'Leixões' WHERE port_name LIKE 'Leix%';
UPDATE pt_ports SET port_name = 'Setúbal' WHERE port_name LIKE 'Set%';
UPDATE pt_ports SET port_name = 'Portimão' WHERE port_name LIKE 'Portim%';

-- 4. Port Logistics Proximity Analysis (Nearest O&M Support Port & Route Lines)
DROP TABLE IF EXISTS pt_windfarm_logistics;
CREATE TABLE pt_windfarm_logistics AS
SELECT 
    w.windfarm_name,
    w.status,
    w.power_mw,
    w.n_turbines,
    p.port_name AS nearest_port,
    ROUND((ST_Distance(w.geom, p.geom) / 1000.0)::numeric, 2) AS distance_km,
    ROUND((ST_Distance(w.geom, p.geom) / 1852.0)::numeric, 2) AS distance_nm,
    ST_MakeLine(w.geom, p.geom)::geometry(LineString, 3763) AS route_geom
FROM pt_windfarms w
JOIN LATERAL (
    SELECT port_name, geom
    FROM pt_ports
    ORDER BY w.geom <-> geom
    LIMIT 1
) p ON true;

-- Query Logistics Results
SELECT windfarm_name, status, power_mw, nearest_port, distance_km, distance_nm 
FROM pt_windfarm_logistics
ORDER BY distance_km ASC;

-- 5. Environmental Conflict Screening (Natura 2000 Protected Areas)
DROP TABLE IF EXISTS pt_environmental_check;
CREATE TABLE pt_environmental_check AS
SELECT 
    w.windfarm_name,
    w.status,
    w.power_mw,
    ROUND((MIN(ST_Distance(w.geom, n.geom)) / 1000.0)::numeric, 2) AS dist_to_natura2000_km,
    CASE 
        WHEN MIN(ST_Distance(w.geom, n.geom)) = 0 THEN 'Inside Protected Area (High Risk)'
        WHEN MIN(ST_Distance(w.geom, n.geom)) < 5000 THEN 'Buffer Zone < 5km (Medium Risk)'
        ELSE 'Clear (> 5km)'
    END AS environmental_risk,
    w.geom::geometry(Point, 3763) AS geom
FROM pt_windfarms w
CROSS JOIN protected_areas n
GROUP BY w.windfarm_name, w.status, w.power_mw, w.geom
ORDER BY dist_to_natura2000_km ASC;

-- Query Environmental Results
SELECT windfarm_name, status, power_mw, dist_to_natura2000_km, environmental_risk
FROM pt_environmental_check;
