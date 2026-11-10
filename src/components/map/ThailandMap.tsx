import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Layers, X } from "lucide-react";
import type { Map as MapLibreMap, GeoJSONSource } from "maplibre-gl";
import { displayPrice, shortPrice, type Property } from "@/data/properties";

type Bounds = { north: number; south: number; east: number; west: number };
type Props = {
  items: Property[];
  selectedProvince: string | null;
  selectedDistrict: string | null;
  preview: Property | null;
  onProvince: (name: string | null) => void;
  onDistrict: (name: string | null) => void;
  onPreview: (property: Property | null) => void;
  onSearchArea: (bounds: Bounds) => void;
};

const thailandBounds: [[number, number], [number, number]] = [[97.1, 5.3], [105.9, 20.7]];
const standardStyle = "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json";
const satelliteStyle = {
  version: 8,
  glyphs: "https://basemaps.cartocdn.com/fonts/{fontstack}/{range}.pbf",
  sources: { esri: { type: "raster", tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"], tileSize: 256, attribution: "Imagery © Esri and contributors" } },
  layers: [{ id: "satellite", type: "raster", source: "esri" }],
};

export function ThailandMap(props: Props) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<MapLibreMap | null>(null);
  const propsRef = useRef(props);
  const [styleMode, setStyleMode] = useState<"standard" | "satellite">("standard");
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  propsRef.current = props;

  useEffect(() => {
    if (!container.current) return;
    let cancelled = false;
    let instance: MapLibreMap | null = null;
    setLoaded(false);
    setError(false);

    import("maplibre-gl").then(async (maplibre) => {
      if (cancelled || !container.current) return;
      try {
        const { configureMaplibreWorker } = await import("@/lib/maplibre-worker");
        configureMaplibreWorker();
        instance = new maplibre.Map({
          container: container.current,
          style: styleMode === "standard" ? standardStyle : satelliteStyle as never,
          bounds: thailandBounds,
          fitBoundsOptions: { padding: 28 },
          minZoom: 4,
          maxZoom: 18,
          maxBounds: [[96.4, 4.8], [106.7, 21.3]],
          attributionControl: { compact: true },
        });
        map.current = instance;
        instance.addControl(new maplibre.NavigationControl({ visualizePitch: true }), "top-right");
        instance.addControl(new maplibre.ScaleControl({ unit: "metric" }), "bottom-left");

        instance.on("load", async () => {
          if (!instance || cancelled) return;
          try {
            const response = await fetch("/geo/thailand-provinces.geojson");
            if (!response.ok) throw new Error("Province boundaries could not load");
            const provinces = await response.json();
            instance.addSource("provinces", { type: "geojson", data: provinces });
            instance.addLayer({ id: "province-fill", type: "fill", source: "provinces", paint: { "fill-color": styleMode === "satellite" ? "#d6b66f" : "#2d6665", "fill-opacity": styleMode === "satellite" ? 0.08 : 0.12 } });
            instance.addLayer({ id: "province-lines", type: "line", source: "provinces", paint: { "line-color": styleMode === "satellite" ? "#f4e5ba" : "#315b5b", "line-width": 0.8, "line-opacity": 0.75 } });
            instance.addLayer({ id: "province-selected", type: "fill", source: "provinces", filter: ["==", ["get", "pro_en"], propsRef.current.selectedProvince || ""], paint: { "fill-color": "#c7a45b", "fill-opacity": 0.38 } });

            instance.addSource("properties", { type: "geojson", cluster: true, clusterRadius: 52, clusterMaxZoom: 12, data: featureCollection(propsRef.current.items) });
            instance.addLayer({ id: "clusters", type: "circle", source: "properties", filter: ["has", "point_count"], paint: { "circle-color": "#c7a45b", "circle-radius": ["step", ["get", "point_count"], 20, 4, 26, 8, 32], "circle-stroke-width": 2, "circle-stroke-color": "#ffffff" } });
            instance.addLayer({ id: "cluster-count", type: "symbol", source: "properties", filter: ["has", "point_count"], layout: { "text-field": ["get", "point_count_abbreviated"], "text-font": ["Open Sans Bold", "Noto Sans Regular"], "text-size": 12 }, paint: { "text-color": "#163c3c" } });
            instance.addLayer({ id: "property-price", type: "circle", source: "properties", filter: ["!", ["has", "point_count"]], paint: { "circle-color": "#194c4b", "circle-radius": 25, "circle-stroke-width": 2, "circle-stroke-color": "#ffffff" } });
            instance.addLayer({ id: "property-price-label", type: "symbol", source: "properties", filter: ["!", ["has", "point_count"]], layout: { "text-field": ["get", "priceLabel"], "text-font": ["Open Sans Bold", "Noto Sans Regular"], "text-size": 10, "text-allow-overlap": true }, paint: { "text-color": "#ffffff" } });

            instance.on("click", "province-fill", (event) => {
              const feature = event.features?.[0];
              const name = feature?.properties?.["pro_en"];
              if (name) propsRef.current.onProvince(String(name));
            });
            instance.on("click", "clusters", async (event) => {
              if (!instance) return;
              const feature = event.features?.[0];
              const clusterId = feature?.properties?.["cluster_id"];
              const source = instance.getSource("properties") as GeoJSONSource;
              const zoom = await source.getClusterExpansionZoom(clusterId);
              const geometry = feature?.geometry;
              if (geometry?.type === "Point") instance.easeTo({ center: geometry.coordinates as [number, number], zoom });
            });
            instance.on("click", "property-price", (event) => {
              const id = event.features?.[0]?.properties?.["id"];
              const property = propsRef.current.items.find((item) => item.id === id);
              if (property) propsRef.current.onPreview(property);
            });
            for (const layer of ["province-fill", "clusters", "property-price"]) {
              instance.on("mouseenter", layer, () => { if (instance) instance.getCanvas().style.cursor = "pointer"; });
              instance.on("mouseleave", layer, () => { if (instance) instance.getCanvas().style.cursor = ""; });
            }
            setLoaded(true);
            if (propsRef.current.selectedProvince) await addDistricts(instance, propsRef.current.selectedProvince, propsRef, styleMode);
          } catch {
            if (!cancelled) setError(true);
          }
        });
        instance.on("error", (event) => {
          if (event?.error && /webgl|style|geojson/i.test(String(event.error.message))) setError(true);
        });
      } catch {
        setError(true);
      }
    }).catch(() => setError(true));

    return () => { cancelled = true; instance?.remove(); map.current = null; };
  }, [styleMode]);

  useEffect(() => {
    const instance = map.current;
    if (!instance || !loaded) return;
    (instance.getSource("properties") as GeoJSONSource | undefined)?.setData(featureCollection(props.items));
    instance.setFilter("province-selected", ["==", ["get", "pro_en"], props.selectedProvince || ""]);
    props.onPreview(null);
    if (props.selectedProvince) addDistricts(instance, props.selectedProvince, propsRef, styleMode);
    else {
      if (instance.getLayer("district-line")) instance.removeLayer("district-line");
      if (instance.getLayer("district-fill")) instance.removeLayer("district-fill");
      if (instance.getSource("districts")) instance.removeSource("districts");
    }
  }, [props.items, props.selectedProvince, props.selectedDistrict, loaded, styleMode]);

  return <div className="relative h-[600px] w-full overflow-hidden bg-secondary lg:h-[720px]">
    <div ref={container} className="absolute inset-0" aria-label="Interactive map of Thailand with 77 province boundaries and property price markers" />
    {!loaded && !error && <div className="absolute inset-0 grid place-items-center bg-secondary"><div className="text-center"><div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" /><p className="mt-3 text-xs font-semibold">Loading Thailand’s 77 provinces…</p></div></div>}
    {error && <div className="absolute inset-0 grid place-items-center bg-secondary p-8 text-center"><div><p className="font-display text-2xl">Interactive map unavailable</p><p className="mt-2 max-w-sm text-xs leading-5 text-muted-foreground">Your browser could not start the map or load its map tiles. The synchronised sample listing panel remains available.</p></div></div>}
    <div className="absolute left-3 top-3 flex gap-2">
      <button onClick={() => setStyleMode(styleMode === "standard" ? "satellite" : "standard")} className="flex items-center gap-2 rounded-lg bg-background px-3 py-2 text-xs font-semibold shadow-lg"><Layers className="h-4 w-4" />{styleMode === "standard" ? "Satellite" : "Standard"}</button>
      <button onClick={() => { const bounds = map.current?.getBounds(); if (bounds) props.onSearchArea({ north: bounds.getNorth(), south: bounds.getSouth(), east: bounds.getEast(), west: bounds.getWest() }); }} className="rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground shadow-lg">Search this area</button>
    </div>
    {props.selectedProvince && <button onClick={() => props.onProvince(null)} className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-background px-4 py-2 text-xs font-semibold shadow-lg">Show all Thailand</button>}
    {props.preview && <div className="absolute bottom-5 right-4 w-[310px] max-w-[calc(100%-2rem)] overflow-hidden rounded-xl bg-card shadow-2xl">
      <button onClick={() => props.onPreview(null)} aria-label="Close property preview" className="absolute right-2 top-2 z-10 grid h-8 w-8 place-items-center rounded-full bg-background/90"><X className="h-4 w-4" /></button>
      <img src={props.preview.images[0]} alt={props.preview.name} className="h-36 w-full object-cover" />
      <div className="p-4"><p className="text-[10px] uppercase tracking-wider text-gold">{props.preview.neighbourhood}</p><h3 className="mt-1 font-display text-xl">{props.preview.name}</h3><p className="mt-2 text-sm font-bold text-primary">{displayPrice(props.preview)}</p><p className="mt-1 text-xs text-muted-foreground">{props.preview.bedrooms} beds · {props.preview.bathrooms} baths · {props.preview.area} m²</p><Link to="/property/$id" params={{ id: props.preview.id }} className="mt-3 block rounded-lg bg-primary px-4 py-2 text-center text-xs font-semibold text-primary-foreground">View details</Link></div>
    </div>}
  </div>;
}

function featureCollection(items: Property[]) {
  return { type: "FeatureCollection" as const, features: items.map((property) => ({ type: "Feature" as const, geometry: { type: "Point" as const, coordinates: property.coordinates }, properties: { id: property.id, priceLabel: shortPrice(property) } })) };
}

async function addDistricts(instance: MapLibreMap, province: string, propsRef: { current: Props }, styleMode: string) {
  const response = await fetch("/geo/thailand-districts.geojson");
  if (!response.ok) return;
  const data = await response.json();
  const filtered = { ...data, features: data.features.filter((feature: { properties: { pro_en: string } }) => feature.properties.pro_en === province) };
  const existing = instance.getSource("districts") as GeoJSONSource | undefined;
  if (existing) existing.setData(filtered);
  else {
    instance.addSource("districts", { type: "geojson", data: filtered });
    instance.addLayer({ id: "district-fill", type: "fill", source: "districts", paint: { "fill-color": "#c7a45b", "fill-opacity": 0.08 } }, "property-price");
    instance.addLayer({ id: "district-line", type: "line", source: "districts", paint: { "line-color": styleMode === "satellite" ? "#ffffff" : "#876d36", "line-width": 0.8 } }, "property-price");
    instance.on("click", "district-fill", (event) => {
      const name = event.features?.[0]?.properties?.["amp_en"];
      if (name) propsRef.current.onDistrict(String(name));
    });
  }
  const first = filtered.features[0];
  if (first) {
    const coordinates: number[] = [];
    const collect = (value: unknown) => { if (Array.isArray(value) && typeof value[0] === "number") coordinates.push(value[0], value[1]); else if (Array.isArray(value)) value.forEach(collect); };
    filtered.features.forEach((feature: { geometry: { coordinates: unknown } }) => collect(feature.geometry.coordinates));
    const lngs = coordinates.filter((_, index) => index % 2 === 0);
    const lats = coordinates.filter((_, index) => index % 2 === 1);
    if (lngs.length && lats.length && instance.getZoom() < 7) instance.fitBounds([[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]], { padding: 45, maxZoom: 10 });
  }
}
