import { useState, type FormEvent } from "react";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageHero } from "@/components/layout/PageHero";
import { saveEnquiry } from "@/lib/demo-store";

export function ContactPage() {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    saveEnquiry({ name: String(data.get("name")), email: String(data.get("email")), phone: String(data.get("phone")), message: String(data.get("message")) });
    setSent(true);
    event.currentTarget.reset();
    toast.success("Your demo enquiry has been saved in this browser");
  }
  return <PublicLayout><PageHero eyebrow="Contact SIAMORA" title="Let’s Find Your Place in Thailand." description="Tell us what you are looking for. In this presentation environment, enquiries are saved locally as demonstration records rather than sent to a live team." /><section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_1.5fr] md:px-8"><div><h2 className="font-display text-3xl">A conversation starts here.</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">Whether you are searching for a city home, an island retreat or a new investment perspective, the SIAMORA experience begins with your priorities.</p><div className="mt-8 space-y-5 text-sm"><p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-gold" />Bangkok, Thailand</p><p className="flex items-center gap-3"><Mail className="h-5 w-5 text-gold" />marc@kalikaestate.org</p><a href="tel:+66839854191" className="flex items-center gap-3 hover:text-gold"><Phone className="h-5 w-5 text-gold" />+66- 839854191</a><a href="https://wa.me/66839854191" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-gold"><MessageCircle className="h-5 w-5 text-gold" />WhatsApp: +66- 839854191</a></div></div><form onSubmit={submit} className="rounded-2xl border bg-card p-6 md:p-8"><h2 className="font-display text-2xl">Send a demo enquiry</h2>{sent && <p role="status" className="mt-4 rounded-lg bg-secondary p-3 text-xs text-primary">Saved. View this record in Customer → My Enquiries.</p>}<div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold">Full name<input name="name" required className="mt-2 w-full rounded-lg border bg-background px-3 py-3 text-sm" /></label><label className="text-xs font-semibold">Email<input name="email" type="email" required className="mt-2 w-full rounded-lg border bg-background px-3 py-3 text-sm" /></label></div><label className="mt-4 block text-xs font-semibold">Phone (optional)<input name="phone" type="tel" className="mt-2 w-full rounded-lg border bg-background px-3 py-3 text-sm" /></label><label className="mt-4 block text-xs font-semibold">How can we help?<textarea name="message" required minLength={10} rows={5} placeholder="Tell us your preferred location, budget and timing…" className="mt-2 w-full rounded-lg border bg-background px-3 py-3 text-sm" /></label><button className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"><Send className="h-4 w-4" />Save demo enquiry</button></form></section></PublicLayout>;
}
