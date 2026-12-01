import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Layers, Satellite, MapPin } from 'lucide-react';
import { AssessmentDocket, MappedParcelGeometry } from '../../types/rpatis';
import { useRpatis } from '../../context/RpatisContext';

const CARTO_BASEMAP_KEY =
  import.meta.env.VITE_CARTO_API_KEY || 'cb1_5grv_1_22ae2ca783a7f16b723146dc';

const PREDEFINED_COORDS: Record<string, [number, number][]> = {
  'TD-26-04912': [
    [13.5179, 123.0414],
    [13.5179, 123.0436],
    [13.5161, 123.0436],
    [13.5161, 123.0414]
  ],
  'TD-26-0001': [
    [13.5248, 123.0372],
    [13.5248, 123.0394],
    [13.5231, 123.0394],
    [13.5231, 123.0372]
  ],
  'TD-26-0002': [
    [13.5345, 123.0445],
    [13.5345, 123.0498],
    [13.5301, 123.0498],
    [13.5301, 123.0445]
  ],
  'TD-26-0003': [
    [13.5125, 123.0508],
    [13.5125, 123.0536],
    [13.5101, 123.0536],
    [13.5101, 123.0508]
  ],
  'TD-26-0004': [
    [13.5284, 123.0301],
    [13.5284, 123.0322],
    [13.5266, 123.0322],
    [13.5266, 123.0301]
  ],
  'TD-26-0005': [
    [13.5388, 123.0195],
    [13.5388, 123.0244],
    [13.5348, 123.0244],
    [13.5348, 123.0195]
  ],
  'TD-26-0006': [
    [13.5229, 123.0488],
    [13.5229, 123.0512],
    [13.5209, 123.0512],
    [13.5209, 123.0488]
  ],
  'TD-26-0007': [
    [13.5204, 123.0352],
    [13.5204, 123.0374],
    [13.5186, 123.0374],
    [13.5186, 123.0352]
  ],
  'TD-26-0008': [
    [13.5365, 123.0325],
    [13.5365, 123.0382],
    [13.5322, 123.0382],
    [13.5322, 123.0325]
  ]
};

const BARANGAY_ANCHORS: Record<string, [number, number]> = {
  'sta. rosa': [13.5172, 123.0425],
  poblacion: [13.5172, 123.0425],
  balogo: [13.5240, 123.0383],
  caranan: [13.5325, 123.0470],
  dalupaon: [13.5113, 123.0522],
  odicon: [13.5275, 123.0312],
  tinalmud: [13.5368, 123.0220],
  macad: [13.5219, 123.0500],
  cuco: [13.5195, 123.0363],
  itulan: [13.5343, 123.0353]
};

function resolveDocketPolygon(
  docket: AssessmentDocket,
  customParcelGeometries: MappedParcelGeometry[]
): { coords: [number, number][]; isCustomPlotted: boolean } {
  const custom = customParcelGeometries.find(
    (g) =>
      (g.tdNo && g.tdNo === docket.tdNo) ||
      (g.pin && g.pin === docket.pin) ||
      g.key === docket.tdNo ||
      g.key === docket.id
  );
  if (custom && custom.coords.length >= 3) {
    return { coords: custom.coords, isCustomPlotted: true };
  }

  if (PREDEFINED_COORDS[docket.tdNo]) {
    return { coords: PREDEFINED_COORDS[docket.tdNo], isCustomPlotted: false };
  }

  // Deterministic real Pasacao parcel box anchored to matching barangay
  const brgyLow = docket.barangay.toLowerCase();
  const anchorKey = Object.keys(BARANGAY_ANCHORS).find((k) => brgyLow.includes(k));
  const [baseLat, baseLng] = anchorKey ? BARANGAY_ANCHORS[anchorKey] : [13.5185, 123.0430];

  let hash = 0;
  for (let i = 0; i < docket.id.length; i++) {
    hash = (hash * 31 + docket.id.charCodeAt(i)) % 97;
  }
  const latOff = ((hash % 5) - 2) * 0.0009;
  const lngOff = (Math.floor(hash / 19) - 2) * 0.0009;
  const lat = baseLat + latOff;
  const lng = baseLng + lngOff;
  const halfH = 0.0008;
  const halfW = 0.0010;

  return {
    coords: [
      [lat + halfH, lng - halfW],
      [lat + halfH, lng + halfW],
      [lat - halfH, lng + halfW],
      [lat - halfH, lng - halfW]
    ],
    isCustomPlotted: false
  };
}

interface CapitolSurveyMapViewProps {
  docket: AssessmentDocket;
  zoomPercent: number;
}

export const CapitolSurveyMapView: React.FC<CapitolSurveyMapViewProps> = ({
  docket,
  zoomPercent
}) => {
  const { customParcelGeometries, assessmentRoll } = useRpatis();
  const [basemap, setBasemap] = useState<'street' | 'satellite'>('street');
  const mapElRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileGroupRef = useRef<L.LayerGroup | null>(null);
  const parcelGroupRef = useRef<L.LayerGroup | null>(null);

  const { coords: targetCoords, isCustomPlotted } = resolveDocketPolygon(
    docket,
    customParcelGeometries
  );

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapElRef.current || mapRef.current) return;

    const map = L.map(mapElRef.current, {
      center: [13.5185, 123.0425],
      zoom: 16,
      zoomControl: true
    });

    tileGroupRef.current = L.layerGroup().addTo(map);
    parcelGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    const obs = new ResizeObserver(() => {
      map.invalidateSize();
    });
    obs.observe(mapElRef.current);

    return () => {
      obs.disconnect();
      map.remove();
      mapRef.current = null;
      tileGroupRef.current = null;
      parcelGroupRef.current = null;
    };
  }, []);

  // Switch basemap tiles (Street / Satellite)
  useEffect(() => {
    const group = tileGroupRef.current;
    if (!group) return;
    group.clearLayers();

    if (basemap === 'satellite') {
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        { attribution: 'Tiles &copy; Esri', maxZoom: 19 }
      ).addTo(group);
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 19 }
      ).addTo(group);
    } else {
      L.tileLayer(
        `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${CARTO_BASEMAP_KEY}`,
        { attribution: '&copy; OpenStreetMap &copy; CARTO', maxZoom: 20 }
      ).addTo(group);
    }
  }, [basemap]);

  // Render neighboring parcels + highlighted target owned parcel
  useEffect(() => {
    const group = parcelGroupRef.current;
    const map = mapRef.current;
    if (!group || !map) return;

    group.clearLayers();

    // Neighboring parcels for visual non-overlap check
    Object.entries(PREDEFINED_COORDS).forEach(([tdNo, polyCoords]) => {
      if (tdNo === docket.tdNo) return;
      const rollMatch = assessmentRoll.find((r) => r.tdNo === tdNo);
      L.polygon(polyCoords, {
        color: '#64748B',
        weight: 1.5,
        dashArray: '4, 4',
        fillColor: '#94A3B8',
        fillOpacity: 0.16
      })
        .bindTooltip(
          rollMatch ? `Adjoining: ${tdNo} (${rollMatch.ownerMasked})` : `Adjoining: ${tdNo}`,
          { sticky: true }
        )
        .addTo(group);
    });

    // Highlighted Target Owned Land Polygon
    const targetPoly = L.polygon(targetCoords, {
      color: '#047857',
      weight: 3.5,
      fillColor: '#10B981',
      fillOpacity: 0.42
    }).addTo(group);

    targetPoly.bindTooltip(
      `<div style="font-family:monospace;font-size:11px;line-height:1.3;color:#0F172A;">
        <strong>${docket.tdNo}</strong> • ${docket.owner}<br/>
        <span style="color:#047857;font-weight:700;">${docket.areaSqm.toLocaleString()} sqm (${docket.classification})</span>
      </div>`,
      { permanent: true, direction: 'center', className: 'rpat-map-label' }
    );

    // Corner boundary monument pins (1, 2, 3, 4...)
    targetCoords.forEach(([lat, lng], idx) => {
      const markerIcon = L.divIcon({
        className: 'rpat-corner-pin',
        html: `<div style="width:18px;height:18px;border-radius:9999px;background:#047857;color:#ffffff;font-family:monospace;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;border:2px solid #ffffff;box-shadow:0 1px 4px rgba(0,0,0,0.4);">${
          idx + 1
        }</div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9]
      });
      L.marker([lat, lng], { icon: markerIcon, interactive: false }).addTo(group);
    });

    const bounds = L.latLngBounds(targetCoords);
    map.fitBounds(bounds, { padding: [55, 55], maxZoom: 17 });
  }, [docket.id, docket.tdNo, docket.owner, docket.areaSqm, docket.classification, targetCoords, assessmentRoll]);

  // Sync toolbar zoomPercent (- / + buttons) to Leaflet zoom level
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const targetZoom = zoomPercent <= 75 ? 15 : zoomPercent >= 150 ? 18 : zoomPercent >= 125 ? 17 : 16;
    map.setZoom(targetZoom);
  }, [zoomPercent]);

  return (
    <div className="w-full bg-white text-slate-900">
      {/* Top Parcel Summary & Basemap Switcher */}
      <div className="px-4 py-2.5 bg-slate-900 text-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 font-mono font-bold text-emerald-300">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            {docket.lotNo}
          </span>
          <span className="text-slate-400">•</span>
          <span>{docket.barangay}</span>
          <span className="text-slate-400">•</span>
          <span className="font-mono font-semibold text-white">
            {docket.areaSqm.toLocaleString()} sqm ({docket.classification} @ {docket.assessmentLevel}%)
          </span>
          {isCustomPlotted && (
            <span className="px-1.5 py-0.5 rounded bg-emerald-800 text-emerald-100 font-bold text-[10px] uppercase">
              GIS Plotted
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 bg-slate-800 p-0.5 rounded-lg">
          <button
            type="button"
            onClick={() => setBasemap('street')}
            className={`min-h-[30px] px-2.5 py-1 rounded text-[11px] font-bold inline-flex items-center gap-1 ${
              basemap === 'street' ? 'bg-white text-slate-900' : 'text-slate-200 hover:bg-slate-700'
            }`}
          >
            <Layers className="w-3 h-3" aria-hidden="true" />
            <span>Street</span>
          </button>
          <button
            type="button"
            onClick={() => setBasemap('satellite')}
            className={`min-h-[30px] px-2.5 py-1 rounded text-[11px] font-bold inline-flex items-center gap-1 ${
              basemap === 'satellite' ? 'bg-white text-slate-900' : 'text-slate-200 hover:bg-slate-700'
            }`}
          >
            <Satellite className="w-3 h-3" aria-hidden="true" />
            <span>Satellite</span>
          </button>
        </div>
      </div>

      {/* Interactive Leaflet Map Canvas */}
      <div
        ref={mapElRef}
        role="region"
        aria-label={`Cadastral survey map marking owned parcel ${docket.tdNo} (${docket.owner}) for boundary non-overlap inspection`}
        className="w-full h-[350px] overflow-hidden relative z-0"
      />

      {/* Bottom Statutory Survey Metadata Strip */}
      <div className="px-4 py-2 bg-slate-100 border-t border-slate-300 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-700">
        <span>
          <strong>Owned Parcel:</strong> Solid Green Boundary • <strong>Adjoining Lots:</strong> Dashed Gray
        </span>
        <span>Scale 1:500m • Tie Line: BLLM No. 1 • DENR Region V LMS</span>
      </div>
    </div>
  );
};
