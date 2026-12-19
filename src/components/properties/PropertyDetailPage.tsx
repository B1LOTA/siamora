import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Bath, BedDouble, CalendarDays, CheckCircle2, Flag, Heart, MapPin, Maximize2, MessageCircle, Phone, Share2, ShieldCheck, X } from "lucide-react";
import { toast } from "sonner";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PropertyGallery } from "@/components/properties/PropertyGallery";
import { PropertyGrid } from "@/components/properties/PropertyGrid";
import { displayPrice, formatTHB, getAgent, getProperty, pricePerSqm, properties, type Property } from "@/data/properties";
import { saveAppointment, saveEnquiry, useFavourites } from "@/lib/demo-store";

type Modal = "enquiry" | "viewing" | "report" | null;

export function PropertyDetailPage({ id }: { id: string }) {
  const property = getProperty(id);
  if (!property) return <PublicLayout><section className="mx-auto max-w-3xl px-5 py-32 text-center"><h1 className="font-display text-5xl">Property not found</h1><p className="mt-4 text-sm text-muted-foreground">This sample property may have moved or the link is incorrect.</p><Link to="/buy" className="mt-6 inline-block rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Browse properties</Link></section></PublicLayout>;
  return <PropertyContent property={property} />;
}

function PropertyContent({ property }: { property: Property }) {
  const [modal, setModal] = useState<Modal>(null);
  const { favourites, toggle } = useFavourites();
  const saved = favourites.includes(property.id);
  const [shareUrl, setShareUrl] = useState(`/property/${property.id}`);
  const agent = getAgent(property.agentId);
  const similar = properties.filter((item) => item.id !== property.id && (item.province === property.province || item.category === property.category) && item.listingType === property.listingType).slice(0, 3);

  useEffect(() => {
    setShareUrl(window.location.href);
    const current = JSON.parse(window.localStorage.getItem("siamora.demo.recent") || "[]") as string[];
    window.localStorage.setItem("siamora.demo.recent", JSON.stringify([property.id, ...current.filter((item) => item !== property.id)].slice(0, 6)));
  }, [property.id]);

  async function share() {
    const data = { title: property.name, text: `${property.name} · ${displayPrice(property)}`, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(window.location.href); toast.success("Property link copied"); }
    } catch { /* Share sheet dismissed. */ }
  }

  function enquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    saveEnquiry({ propertyId: property.id, name: String(data.get("name")), email: String(data.get("email")), phone: String(data.get("phone")), message: String(data.get("message")) });
    setModal(null);
    toast.success("Demo enquiry saved — view it in your customer dashboard");
  }

  function viewing(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    saveAppointment({ propertyId: property.id, date: String(data.get("date")), time: String(data.get("time")), name: String(data.get("name")), email: String(data.get("email")) });
    setModal(null);
    toast.success("Viewing request saved in demo appointments");
  }

  function report(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    saveEnquiry({ propertyId: property.id, name: "Demo listing report", email: String(data.get("email")), message: `REPORT: ${String(data.get("reason"))} — ${String(data.get("message"))}` });
    setModal(null);
    toast.success("Demo report recorded for moderation review");
  }

  const input = "mt-2 w-full rounded-lg border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-gold";
  return <PublicLayout>
    <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-6 md:px-8">
      <Link to={property.listingType === "buy" ? "/buy" : "/rent"} className="mb-5 inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" /> Back to {property.listingType === "buy" ? "properties for sale" : "rentals"}</Link>
      <PropertyGallery property={property} />
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-secondary px-3 py-1 text-[10px] font-semibold uppercase tracking-wider">{property.category}</span>{property.verified && <span className="flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-[10px] font-semibold text-primary-foreground"><CheckCircle2 className="h-3 w-3" /> Verification reviewed</span>}<span className="rounded-full border px-3 py-1 text-[10px] uppercase tracking-wider text-muted-foreground">Sample property</span></div>
          <h1 className="mt-4 font-display text-4xl leading-tight md:text-5xl">{property.name}</h1>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="h-4 w-4 text-gold" />{property.neighbourhood}, {property.district}, {property.province}, Thailand</p>
          <div className="mt-7 grid grid-cols-3 gap-3 border-y py-6 sm:grid-cols-4">{[{ icon: BedDouble, value: property.bedrooms, label: "Bedrooms" }, { icon: Bath, value: property.bathrooms, label: "Bathrooms" }, { icon: Maximize2, value: `${property.area} m²`, label: "Floor area" }, ...(property.landArea ? [{ icon: Maximize2, value: `${property.landArea} m²`, label: "Land area" }] : [])].map((item) => <div key={item.label}><item.icon className="h-5 w-5 text-gold" /><p className="mt-2 font-semibold">{item.value}</p><p className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">{item.label}</p></div>)}</div>
          <section className="mt-9"><h2 className="font-display text-3xl">About this home</h2><p className="mt-4 text-sm leading-8 text-muted-foreground">{property.description}</p></section>
          <section className="mt-9"><h2 className="font-display text-3xl">Amenities & details</h2><div className="mt-5 grid gap-3 sm:grid-cols-2">{property.amenities.map((amenity) => <p key={amenity} className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-gold" />{amenity}</p>)}</div><dl className="mt-7 grid gap-4 rounded-xl bg-secondary/60 p-5 text-xs sm:grid-cols-2"><div className="flex justify-between"><dt className="text-muted-foreground">Furnishing</dt><dd className="font-semibold">{property.furnished ? "Furnished" : "Unfurnished"}</dd></div><div className="flex justify-between"><dt className="text-muted-foreground">Pet policy</dt><dd className="font-semibold">{property.petFriendly ? "Pet-friendly" : "No pets"}</dd></div><div className="flex justify-between"><dt className="text-muted-foreground">Availability</dt><dd className="font-semibold">{property.availableFrom}</dd></div>{property.leaseMonths && <div className="flex justify-between"><dt className="text-muted-foreground">Indicative lease</dt><dd className="font-semibold">{property.leaseMonths} months</dd></div>}</dl></section>
          <section className="mt-10"><h2 className="font-display text-3xl">Location & neighbourhood</h2><p className="mt-2 text-xs text-muted-foreground">Approximate demonstration marker · Exact address available after a genuine enquiry in a production system.</p><iframe title={`Map of ${property.neighbourhood}`} className="mt-5 h-80 w-full rounded-2xl border" src={`https://www.openstreetmap.org/export/embed.html?bbox=${property.coordinates[0] - 0.025}%2C${property.coordinates[1] - 0.018}%2C${property.coordinates[0] + 0.025}%2C${property.coordinates[1] + 0.018}&layer=mapnik&marker=${property.coordinates[1]}%2C${property.coordinates[0]}`} /><div className="mt-5 grid gap-3 sm:grid-cols-3">{[{ label: "Everyday essentials", value: "Local shops & markets nearby" }, { label: "Getting around", value: "Road & local transport connections" }, { label: "Neighbourhood", value: "Dining, wellness & recreation" }].map((item) => <div key={item.label} className="rounded-xl border p-4"><p className="text-xs font-semibold">{item.label}</p><p className="mt-2 text-xs leading-5 text-muted-foreground">{item.value}</p></div>)}</div></section>
          <section className="mt-10 rounded-2xl border bg-card p-6"><div className="flex items-center gap-4"><div className="grid h-16 w-16 place-items-center rounded-full bg-primary font-display text-xl text-gold">{agent.initials}</div><div><p className="text-[10px] uppercase tracking-wider text-muted-foreground">Your demo advisor</p><h2 className="font-display text-2xl">{agent.name}</h2><p className="text-xs text-muted-foreground">{agent.role} · {agent.languages}</p></div></div><p className="mt-4 text-xs leading-5 text-muted-foreground">{agent.agency}. Fictional demonstration identity. For SIAMORA enquiries, call or WhatsApp +66- 839854191.</p><div className="mt-5 flex gap-2"><button onClick={() => setModal("enquiry")} className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">Contact agent</button><button onClick={() => setModal("viewing")} className="rounded-lg border px-4 py-2 text-xs font-semibold">Request viewing</button></div></section>
        </div>

        <aside className="lg:relative"><div className="space-y-4 lg:sticky lg:top-5"><div className="rounded-2xl border bg-card p-6 shadow-lg"><p className="text-xs uppercase tracking-wider text-muted-foreground">{property.listingType === "buy" ? "Asking price" : "Monthly rent"}</p><p className="mt-2 text-3xl font-bold text-primary">{formatTHB(property.price)}</p>{property.listingType === "rent" && <p className="text-xs text-muted-foreground">per month</p>}<p className="mt-2 text-xs text-muted-foreground">{formatTHB(pricePerSqm(property))} / m²{property.listingType === "rent" ? " per month" : ""}</p>{property.dailyPrice && <p className="mt-2 text-xs">Selected daily stays: {formatTHB(property.dailyPrice)}</p>}<div className="mt-6 grid gap-2"><button onClick={() => setModal("viewing")} className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"><CalendarDays className="h-4 w-4" /> Request a viewing</button><button onClick={() => setModal("enquiry")} className="flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-semibold"><Phone className="h-4 w-4" /> Contact agent</button><a href="tel:+66839854191" className="flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-semibold"><Phone className="h-4 w-4" /> +66- 839854191</a><a href={`https://wa.me/66839854191?text=${encodeURIComponent(`SIAMORA demo enquiry: ${property.name} — ${shareUrl}`)}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-semibold"><MessageCircle className="h-4 w-4" /> WhatsApp enquiry</a></div><div className="mt-4 grid grid-cols-2 gap-2"><button onClick={() => { toggle(property.id); toast(saved ? "Removed from saved properties" : "Saved to your demo collection"); }} className="flex items-center justify-center gap-2 rounded-lg bg-secondary px-3 py-2.5 text-xs font-semibold"><Heart className={`h-4 w-4 ${saved ? "fill-destructive text-destructive" : ""}`} />{saved ? "Saved" : "Save"}</button><button onClick={share} className="flex items-center justify-center gap-2 rounded-lg bg-secondary px-3 py-2.5 text-xs font-semibold"><Share2 className="h-4 w-4" /> Share</button></div><p className="mt-4 flex items-start gap-2 text-[10px] leading-4 text-muted-foreground"><ShieldCheck className="h-4 w-4 shrink-0 text-gold" />Demonstration listing. Verification badges show sample workflow status, not a live legal review.</p></div><button onClick={() => setModal("report")} className="mx-auto flex items-center gap-2 text-[10px] text-muted-foreground hover:text-destructive"><Flag className="h-3 w-3" /> Report this listing</button></div></aside>
      </div>
      {similar.length > 0 && <section className="mt-20"><h2 className="mb-7 font-display text-4xl">You may also like</h2><PropertyGrid items={similar} /></section>}
    </div>

    {modal && <ModalShell title={modal === "enquiry" ? "Contact your demo advisor" : modal === "viewing" ? "Request a property viewing" : "Report this sample listing"} onClose={() => setModal(null)}>
      {modal === "enquiry" && <form onSubmit={enquiry}><p className="text-xs leading-5 text-muted-foreground">Ask about {property.name}. This saves a local demonstration record; no message is sent to a real agent.</p><div className="mt-5 grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold">Name<input name="name" required className={input} /></label><label className="text-xs font-semibold">Email<input name="email" type="email" required className={input} /></label></div><label className="mt-4 block text-xs font-semibold">Phone (optional)<input name="phone" className={input} /></label><label className="mt-4 block text-xs font-semibold">Message<textarea name="message" required minLength={10} rows={4} defaultValue={`I would like to know more about ${property.name}.`} className={input} /></label><button className="mt-5 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Save demo enquiry</button></form>}
      {modal === "viewing" && <form onSubmit={viewing}><p className="text-xs text-muted-foreground">Choose a preferred date and time. The demo appointment will appear in your customer dashboard.</p><div className="mt-5 grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold">Preferred date<input name="date" type="date" min="2026-11-11" required className={input} /></label><label className="text-xs font-semibold">Preferred time<select name="time" className={input}><option>09:00</option><option>11:00</option><option>14:00</option><option>16:00</option></select></label><label className="text-xs font-semibold">Name<input name="name" required className={input} /></label><label className="text-xs font-semibold">Email<input name="email" type="email" required className={input} /></label></div><button className="mt-5 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Schedule demo appointment</button></form>}
      {modal === "report" && <form onSubmit={report}><label className="text-xs font-semibold">Reason<select name="reason" className={input}><option>Incorrect property details</option><option>Photography concern</option><option>Pricing concern</option><option>Suspected duplicate</option><option>Other</option></select></label><label className="mt-4 block text-xs font-semibold">Your email<input name="email" type="email" required className={input} /></label><label className="mt-4 block text-xs font-semibold">Details<textarea name="message" required rows={4} className={input} /></label><button className="mt-5 rounded-lg bg-destructive px-5 py-3 text-sm font-semibold text-destructive-foreground">Submit demo report</button></form>}
    </ModalShell>}
  </PublicLayout>;
}

function ModalShell({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return <div className="fixed inset-0 z-[90] grid place-items-center overflow-y-auto bg-primary/70 p-4 backdrop-blur-sm" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}><div role="dialog" aria-modal="true" aria-label={title} className="relative my-8 w-full max-w-xl rounded-2xl bg-card p-6 text-card-foreground shadow-2xl md:p-8"><button onClick={onClose} aria-label="Close dialog" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border"><X className="h-4 w-4" /></button><h2 className="pr-10 font-display text-3xl">{title}</h2><div className="mt-4">{children}</div></div></div>;
}
