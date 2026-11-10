import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, ImagePlus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { saveSubmission } from "@/lib/demo-store";

type Draft = { title: string; listingType: string; category: string; province: string; district: string; price: string; bedrooms: string; bathrooms: string; area: string; description: string; amenities: string[]; images: string[] };
const empty: Draft = { title: "", listingType: "buy", category: "Condominium", province: "Bangkok", district: "", price: "", bedrooms: "2", bathrooms: "2", area: "", description: "", amenities: [], images: [] };
const steps = ["Property details", "Location & pricing", "Photographs", "Review & submit"];
const amenities = ["Private pool", "Sea view", "Furnished", "Pet-friendly", "Gym", "Concierge", "Parking", "Garden"];

export function ListingWizard({ role }: { role: "owner" | "agent" }) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>(empty);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setDraft((old) => ({ ...old, [key]: value }));
  const input = "mt-2 w-full rounded-lg border bg-background px-3 py-3 text-sm outline-none focus:border-gold";

  async function addImages(files: FileList | null) {
    if (!files) return;
    const selected = Array.from(files).slice(0, 8 - draft.images.length);
    const resized = await Promise.all(selected.map(resizeImage));
    set("images", [...draft.images, ...resized]);
    toast.success(`${resized.length} demo photograph${resized.length === 1 ? "" : "s"} added`);
  }

  function validate() {
    if (step === 0 && (!draft.title || !draft.area || !draft.description)) { toast.error("Add a title, floor area and description"); return false; }
    if (step === 1 && (!draft.district || !draft.price)) { toast.error("Add a district and asking price"); return false; }
    if (step === 2 && draft.images.length === 0) { toast.error("Add at least one photograph"); return false; }
    return true;
  }

  function save(status: "Draft" | "Pending approval") {
    setSubmitting(true);
    try {
      saveSubmission({ title: draft.title || "Untitled demo property", province: draft.province, listingType: draft.listingType, price: Number(draft.price) || 0, status, images: draft.images });
      toast.success(status === "Draft" ? "Draft saved in this browser" : "Demo property submitted for moderation");
      if (status === "Pending approval") navigate({ to: role === "owner" ? "/owner/properties" : "/agent/listings" });
    } catch { toast.error("Browser storage is full. Try fewer or smaller images."); }
    finally { setSubmitting(false); }
  }

  function moveImage(index: number, direction: number) {
    const images = [...draft.images];
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    [images[index], images[target]] = [images[target]!, images[index]!];
    set("images", images);
  }

  return <div className="mx-auto max-w-5xl">
    <div className="mb-8 grid grid-cols-4 gap-2">{steps.map((label, index) => <button key={label} onClick={() => { if (index < step) setStep(index); }} className={`border-t-2 pt-3 text-left ${index <= step ? "border-gold" : "border-border"}`}><span className={`grid h-6 w-6 place-items-center rounded-full text-[10px] ${index < step ? "bg-primary text-primary-foreground" : index === step ? "bg-gold text-primary" : "bg-secondary"}`}>{index < step ? <Check className="h-3 w-3" /> : index + 1}</span><span className="mt-2 hidden text-[10px] font-semibold sm:block">{label}</span></button>)}</div>
    <div className="rounded-2xl border bg-card p-6 md:p-8">
      <h2 className="font-display text-3xl">{steps[step]}</h2><p className="mt-2 text-xs text-muted-foreground">Demonstration listing wizard · Saves only to this browser</p>
      {step === 0 && <div className="mt-7 grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold sm:col-span-2">Property title<input value={draft.title} onChange={(e) => set("title", e.target.value)} placeholder="e.g. Riverside Garden Residence" className={input} /></label><label className="text-xs font-semibold">Listing type<select value={draft.listingType} onChange={(e) => set("listingType", e.target.value)} className={input}><option value="buy">For sale</option><option value="rent">For rent</option></select></label><label className="text-xs font-semibold">Category<select value={draft.category} onChange={(e) => set("category", e.target.value)} className={input}>{["Condominium", "Villa", "House", "Penthouse", "Land"].map((item) => <option key={item}>{item}</option>)}</select></label><label className="text-xs font-semibold">Bedrooms<input type="number" min="0" value={draft.bedrooms} onChange={(e) => set("bedrooms", e.target.value)} className={input} /></label><label className="text-xs font-semibold">Bathrooms<input type="number" min="0" value={draft.bathrooms} onChange={(e) => set("bathrooms", e.target.value)} className={input} /></label><label className="text-xs font-semibold">Floor area (m²)<input type="number" min="1" value={draft.area} onChange={(e) => set("area", e.target.value)} className={input} /></label><div><p className="text-xs font-semibold">Amenities</p><div className="mt-2 flex flex-wrap gap-2">{amenities.map((amenity) => <button key={amenity} type="button" onClick={() => set("amenities", draft.amenities.includes(amenity) ? draft.amenities.filter((item) => item !== amenity) : [...draft.amenities, amenity])} className={`rounded-full border px-3 py-1.5 text-[10px] ${draft.amenities.includes(amenity) ? "bg-primary text-primary-foreground" : ""}`}>{amenity}</button>)}</div></div><label className="text-xs font-semibold sm:col-span-2">Description<textarea rows={5} value={draft.description} onChange={(e) => set("description", e.target.value)} placeholder="Describe the home, its setting and what makes it distinctive…" className={input} /></label></div>}
      {step === 1 && <div className="mt-7 grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold">Province<select value={draft.province} onChange={(e) => set("province", e.target.value)} className={input}>{["Bangkok", "Phuket", "Chonburi", "Chiang Mai", "Surat Thani", "Krabi", "Prachuap Khiri Khan"].map((item) => <option key={item}>{item}</option>)}</select></label><label className="text-xs font-semibold">District / neighbourhood<input value={draft.district} onChange={(e) => set("district", e.target.value)} placeholder="e.g. Watthana / Thong Lo" className={input} /></label><label className="text-xs font-semibold">Asking price (THB{draft.listingType === "rent" ? " / month" : ""})<input type="number" min="1" value={draft.price} onChange={(e) => set("price", e.target.value)} className={input} /></label><label className="text-xs font-semibold">Available from<input type="date" min="2026-11-10" className={input} /></label><div className="rounded-lg bg-secondary p-4 text-xs leading-5 text-muted-foreground sm:col-span-2">Location will remain an unverified demonstration until a production moderation workflow is connected.</div></div>}
      {step === 2 && <div className="mt-7"><label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed bg-secondary/40 p-10 text-center hover:border-gold"><ImagePlus className="h-8 w-8 text-gold" /><span className="mt-3 text-sm font-semibold">Upload property photographs</span><span className="mt-2 text-xs text-muted-foreground">Up to 8 images · resized for browser storage · first image is the cover</span><input type="file" accept="image/*" multiple onChange={(e) => addImages(e.target.files)} className="sr-only" /></label>{draft.images.length > 0 && <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{draft.images.map((image, index) => <div key={`${image.slice(0, 30)}-${index}`} className="relative overflow-hidden rounded-xl border"><img src={image} alt={`Upload preview ${index + 1}`} className="h-44 w-full object-cover" /><span className="absolute left-2 top-2 rounded bg-primary px-2 py-1 text-[9px] text-primary-foreground">{index === 0 ? "Cover" : `#${index + 1}`}</span><div className="flex justify-between bg-card p-2"><div><button onClick={() => moveImage(index, -1)} disabled={index === 0} aria-label="Move image earlier" className="p-1 disabled:opacity-30"><ArrowUp className="h-4 w-4" /></button><button onClick={() => moveImage(index, 1)} disabled={index === draft.images.length - 1} aria-label="Move image later" className="p-1 disabled:opacity-30"><ArrowDown className="h-4 w-4" /></button></div><button onClick={() => set("images", draft.images.filter((_, i) => i !== index))} aria-label="Remove image" className="p-1 text-destructive"><Trash2 className="h-4 w-4" /></button></div></div>)}</div>}</div>}
      {step === 3 && <div className="mt-7 grid gap-6 md:grid-cols-[240px_1fr]">{draft.images[0] && <img src={draft.images[0]} alt="Listing cover preview" className="h-52 w-full rounded-xl object-cover" />}<div><p className="text-[10px] uppercase tracking-wider text-gold">{draft.listingType === "buy" ? "For sale" : "For rent"} · {draft.category}</p><h3 className="mt-2 font-display text-3xl">{draft.title}</h3><p className="mt-2 text-xs text-muted-foreground">{draft.district}, {draft.province}</p><p className="mt-4 text-xl font-bold text-primary">฿{Number(draft.price).toLocaleString()}</p><p className="mt-3 text-xs">{draft.bedrooms} bedrooms · {draft.bathrooms} bathrooms · {draft.area} m²</p><p className="mt-4 text-sm leading-6 text-muted-foreground">{draft.description}</p><p className="mt-4 text-xs">{draft.images.length} photographs · {draft.amenities.length} amenities selected</p></div></div>}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t pt-5"><button onClick={() => save("Draft")} disabled={submitting} className="rounded-lg border px-4 py-2.5 text-xs font-semibold">Save Draft</button><div className="flex gap-2">{step > 0 && <button onClick={() => setStep(step - 1)} className="flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold"><ArrowLeft className="h-4 w-4" />Back</button>}{step < 3 ? <button onClick={() => { if (validate()) setStep(step + 1); }} className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground">Continue<ArrowRight className="h-4 w-4" /></button> : <button onClick={() => save("Pending approval")} disabled={submitting} className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground"><Check className="h-4 w-4" />Submit for Approval</button>}</div></div>
    </div>
  </div>;
}

async function resizeImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Only image files are supported");
  const data = await new Promise<string>((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = reject; reader.readAsDataURL(file); });
  const image = await new Promise<HTMLImageElement>((resolve, reject) => { const element = new Image(); element.onload = () => resolve(element); element.onerror = reject; element.src = data; });
  const scale = Math.min(1, 1000 / image.width);
  const canvas = document.createElement("canvas"); canvas.width = Math.round(image.width * scale); canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.72);
}
