import { useEffect, useRef, useState } from "react";
import { Box, ChevronLeft, ChevronRight, Expand, Play, Scan, X } from "lucide-react";
import type { Property } from "@/data/properties";

export function PropertyGallery({ property }: { property: Property }) {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<"gallery" | "video" | "panorama" | "floorplan" | null>(null);
  const touchStart = useRef<number | null>(null);
  const dragStart = useRef<number | null>(null);
  const [panoramaPosition, setPanoramaPosition] = useState(50);
  const go = (next: number) => setIndex((next + property.images.length) % property.images.length);

  useEffect(() => {
    if (!mode) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMode(null);
      if (mode === "gallery" && event.key === "ArrowRight") go(index + 1);
      if (mode === "gallery" && event.key === "ArrowLeft") go(index - 1);
    };
    document.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [mode, index]);

  return <>
    <div className="grid gap-2 md:h-[540px] md:grid-cols-[2fr_1fr]">
      <button onClick={() => setMode("gallery")} className="group relative h-[360px] overflow-hidden rounded-l-2xl max-md:rounded-r-2xl md:h-full"><img src={property.images[index]!} alt={`${property.name} photograph ${index + 1}`} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.02]" onTouchStart={(e) => { touchStart.current = e.touches[0]!.clientX; }} onTouchEnd={(e) => { if (touchStart.current === null) return; const distance = e.changedTouches[0]!.clientX - touchStart.current; if (Math.abs(distance) > 45) go(index + (distance < 0 ? 1 : -1)); touchStart.current = null; }} /><span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-background/90 px-3 py-2 text-xs font-semibold"><Expand className="h-4 w-4" /> View gallery · {index + 1}/{property.images.length}</span></button>
      <div className="grid h-[320px] grid-cols-2 gap-2 md:h-full md:grid-cols-1 md:grid-rows-3">{property.images.slice(1, 4).map((image, i) => <button key={image} onClick={() => { setIndex(i + 1); setMode("gallery"); }} className="relative h-40 overflow-hidden last:rounded-br-2xl max-md:last:rounded-none md:h-auto"><img src={image} alt={`${property.name} thumbnail ${i + 2}`} className="h-full w-full object-cover transition hover:scale-105" /></button>)}</div>
    </div>
    <div className="mt-3 grid grid-cols-3 gap-2">
      <button onClick={() => setMode("video")} className="flex items-center justify-center gap-2 rounded-lg border bg-card px-3 py-3 text-xs font-semibold hover:bg-secondary"><Play className="h-4 w-4 text-gold" /> Video tour</button>
      <button onClick={() => setMode("panorama")} className="flex items-center justify-center gap-2 rounded-lg border bg-card px-3 py-3 text-xs font-semibold hover:bg-secondary"><Scan className="h-4 w-4 text-gold" /> 360° tour</button>
      <button onClick={() => setMode("floorplan")} className="flex items-center justify-center gap-2 rounded-lg border bg-card px-3 py-3 text-xs font-semibold hover:bg-secondary"><Box className="h-4 w-4 text-gold" /> Floor plan</button>
    </div>
    <div className="mt-2 flex gap-2 overflow-x-auto pb-2">{property.images.map((image, i) => <button key={image} onClick={() => setIndex(i)} aria-label={`Show photograph ${i + 1}`} className={`h-16 w-24 shrink-0 overflow-hidden rounded-md border-2 ${index === i ? "border-gold" : "border-transparent opacity-65"}`}><img src={image} alt="" className="h-full w-full object-cover" /></button>)}</div>

    {mode && <div role="dialog" aria-modal="true" aria-label={mode === "gallery" ? "Full-screen property gallery" : `${mode} viewer`} className="fixed inset-0 z-[80] bg-primary/98 p-4 text-primary-foreground md:p-8">
      <button onClick={() => setMode(null)} aria-label="Close viewer" className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-primary-foreground/25 bg-primary/50"><X className="h-5 w-5" /></button>
      {mode === "gallery" && <div className="flex h-full items-center justify-center"><button onClick={() => go(index - 1)} aria-label="Previous image" className="absolute left-4 z-10 grid h-12 w-12 place-items-center rounded-full bg-background/10"><ChevronLeft /></button><img src={property.images[index]!} alt={`${property.name}, image ${index + 1}`} className="max-h-full max-w-full object-contain" onTouchStart={(e) => { touchStart.current = e.touches[0]!.clientX; }} onTouchEnd={(e) => { if (touchStart.current === null) return; const distance = e.changedTouches[0]!.clientX - touchStart.current; if (Math.abs(distance) > 45) go(index + (distance < 0 ? 1 : -1)); touchStart.current = null; }} /><button onClick={() => go(index + 1)} aria-label="Next image" className="absolute right-4 z-10 grid h-12 w-12 place-items-center rounded-full bg-background/10"><ChevronRight /></button><p className="absolute bottom-5 rounded-full bg-primary/70 px-4 py-2 text-xs">{index + 1} / {property.images.length} · {property.name}</p></div>}
      {mode === "video" && <div className="mx-auto flex h-full max-w-5xl flex-col items-center justify-center"><video controls playsInline className="max-h-[75vh] w-full rounded-xl bg-primary" poster={property.images[0]}><source src="https://videos.pexels.com/video-files/7578544/7578544-hd_1920_1080_30fps.mp4" type="video/mp4" />Your browser does not support video.</video><p className="mt-4 text-xs text-primary-foreground/60">Royalty-safe demonstration footage · Not a survey of this sample property</p></div>}
      {mode === "panorama" && <div className="mx-auto flex h-full max-w-6xl flex-col justify-center"><div className="h-[65vh] cursor-grab select-none overflow-hidden rounded-xl active:cursor-grabbing" onPointerDown={(e) => { dragStart.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={(e) => { if (dragStart.current === null) return; const delta = e.clientX - dragStart.current; dragStart.current = e.clientX; setPanoramaPosition((value) => Math.max(0, Math.min(100, value - delta * 0.08))); }} onPointerUp={() => { dragStart.current = null; }}><img src={property.images[1]} alt="Draggable demonstration panorama" draggable={false} className="h-full w-full scale-[1.35] object-cover transition-[object-position] duration-100" style={{ objectPosition: `${panoramaPosition}% center` }} /></div><p className="mt-4 text-center text-xs text-primary-foreground/70">Drag left or right to look around · Demonstration 360-style viewer</p></div>}
      {mode === "floorplan" && <div className="mx-auto flex h-full max-w-4xl flex-col items-center justify-center"><FloorPlan /><p className="mt-4 text-center text-xs text-primary-foreground/60">Illustrative room arrangement only · Not to scale · {property.area} m² listed floor area</p></div>}
    </div>}
  </>;
}

function FloorPlan() {
  return <svg viewBox="0 0 700 480" className="max-h-[70vh] w-full rounded-xl bg-card p-6 text-primary" role="img" aria-label="Illustrative floor plan showing living, kitchen, bedrooms and terrace"><rect x="20" y="20" width="660" height="440" rx="4" fill="none" stroke="currentColor" strokeWidth="5" /><path d="M380 20V300M20 300H680M200 300V460M510 300V460M380 180H680M200 20V180H20" fill="none" stroke="currentColor" strokeWidth="3" /><g fill="currentColor" fontFamily="Manrope" fontSize="18" textAnchor="middle"><text x="190" y="120">LIVING / DINING</text><text x="530" y="105">KITCHEN</text><text x="530" y="240">PRIMARY SUITE</text><text x="110" y="385">BEDROOM 2</text><text x="350" y="385">BEDROOM 3</text><text x="595" y="385">TERRACE</text></g><g fill="none" stroke="currentColor" strokeWidth="2" opacity=".45"><rect x="70" y="75" width="150" height="60" rx="8" /><rect x="445" y="200" width="150" height="65" rx="8" /><rect x="55" y="340" width="110" height="65" rx="6" /><rect x="285" y="340" width="115" height="65" rx="6" /></g></svg>;
}
