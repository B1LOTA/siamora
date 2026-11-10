import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Building2, Crown, Eye, EyeOff, KeyRound, LockKeyhole, ShieldCheck, UserRound, UsersRound } from "lucide-react";
import { toast } from "sonner";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { enterDemo, saveDemoProfile, type DemoRole } from "@/lib/demo-store";
import { homepageGallery } from "@/data/homepage-gallery";

const portals: { role: DemoRole; title: string; description: string; icon: typeof UserRound; path: "/customer/dashboard" | "/owner/dashboard" | "/agent/dashboard" | "/admin/dashboard" | "/super-admin/dashboard" }[] = [
  { role: "customer", title: "Customer Demo", description: "Saved homes, searches, enquiries and viewings.", icon: UserRound, path: "/customer/dashboard" },
  { role: "owner", title: "Owner Demo", description: "List property, manage enquiries and performance.", icon: KeyRound, path: "/owner/dashboard" },
  { role: "agent", title: "Agent Demo", description: "Listings, leads, clients and appointments.", icon: UsersRound, path: "/agent/dashboard" },
  { role: "admin", title: "Admin Demo", description: "Marketplace operations and listing moderation.", icon: ShieldCheck, path: "/admin/dashboard" },
  { role: "super-admin", title: "Super Admin Demo", description: "Platform controls, permissions and audit logs.", icon: Crown, path: "/super-admin/dashboard" },
];

export function LoginPage() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [notice, setNotice] = useState("");
  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    enterDemo("customer");
    saveDemoProfile({ email: String(data.get("email")), remember: String(remember) });
    toast.success("Signed in to the clearly labelled customer demo");
    navigate({ to: "/customer/dashboard" });
  }
  return <div className="min-h-screen bg-background"><SiteHeader /><main><section className="grid min-h-[760px] lg:grid-cols-[0.85fr_1.15fr]"><div className="relative hidden lg:block"><img src={homepageGallery[2]!.src} alt="Bangkok skyline" className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-primary/65" /><div className="absolute inset-x-0 bottom-0 p-12 text-primary-foreground"><p className="text-xs uppercase tracking-[0.3em] text-gold">Your Thailand journey</p><h1 className="mt-4 font-display text-5xl leading-tight">Every exceptional home begins with a conversation.</h1></div></div><div className="px-5 py-14 md:px-12"><div className="mx-auto max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Welcome to SIAMORA</p><h2 className="mt-3 font-display text-4xl">Sign in or explore the demo.</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">No live authentication service is connected. The form below enters an isolated customer demonstration and never grants access to real accounts.</p><form onSubmit={signIn} className="mt-8 rounded-2xl border bg-card p-6"><div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold">Email<input name="email" type="email" required placeholder="you@example.com" className="mt-2 w-full rounded-lg border bg-background px-3 py-3 text-sm" /></label><label className="text-xs font-semibold">Password<div className="relative"><input name="password" type={show ? "text" : "password"} required minLength={6} placeholder="6+ characters" className="mt-2 w-full rounded-lg border bg-background px-3 py-3 pr-11 text-sm" /><button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute bottom-3 right-3">{show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div></label></div><div className="mt-4 flex items-center justify-between text-xs"><label className="flex items-center gap-2"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="accent-[var(--primary)]" /> Remember me</label><button type="button" onClick={() => setNotice("Password reset requires a production authentication connection. For this presentation, use any valid email and a 6+ character demo password.")} className="font-semibold text-primary">Forgot password?</button></div>{notice && <p role="status" className="mt-4 rounded-lg bg-secondary p-3 text-xs leading-5">{notice}</p>}<button className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"><LockKeyhole className="h-4 w-4" /> Sign in to customer demo</button><p className="mt-4 text-center text-xs text-muted-foreground">New to SIAMORA? <Link to="/register" className="font-semibold text-primary">Create a demo account</Link></p></form><div className="mb-5 mt-12 flex items-center gap-3"><span className="h-px flex-1 bg-border" /><p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">Explore SIAMORA demo portals</p><span className="h-px flex-1 bg-border" /></div><div className="grid gap-4 sm:grid-cols-2">{portals.map((portal) => <article key={portal.role} className={`rounded-2xl border bg-card p-5 ${portal.role === "super-admin" ? "sm:col-span-2" : ""}`}><portal.icon className="h-6 w-6 text-gold" /><h3 className="mt-3 font-display text-2xl">{portal.title}</h3><p className="mt-2 text-xs leading-5 text-muted-foreground">{portal.description}</p><button onClick={() => { enterDemo(portal.role); toast.success(`${portal.title} opened with isolated sample data`); navigate({ to: portal.path }); }} className="mt-4 w-full rounded-lg border border-primary px-4 py-2.5 text-xs font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground">Enter Demo</button></article>)}</div><p className="mt-5 text-center text-[10px] leading-5 text-muted-foreground">DEMO MODE · Fictional identities and records only · No production privileges or real user information.</p></div></div></section></main><SiteFooter /></div>;
}

export function RegisterPage() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  function register(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const selected = String(data.get("role"));
    const role: DemoRole = selected === "Agent" ? "agent" : selected === "Customer" ? "customer" : "owner";
    saveDemoProfile({ name: String(data.get("name")), email: String(data.get("email")), requestedRole: selected });
    enterDemo(role);
    toast.success("Demo profile created locally");
    navigate({ to: role === "agent" ? "/agent/dashboard" : role === "owner" ? "/owner/dashboard" : "/customer/dashboard" });
  }
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="mx-auto max-w-3xl px-5 py-16"><p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Join SIAMORA</p><h1 className="mt-3 font-display text-5xl">Create your demo profile.</h1><p className="mt-4 text-sm leading-7 text-muted-foreground">Choose how you would like to explore the marketplace. Registration stores only a local demo profile; it does not create a secure live account.</p><form onSubmit={register} className="mt-8 rounded-2xl border bg-card p-6 md:p-8"><div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold">Full name<input name="name" required className="mt-2 w-full rounded-lg border bg-background px-3 py-3 text-sm" /></label><label className="text-xs font-semibold">Email<input name="email" type="email" required className="mt-2 w-full rounded-lg border bg-background px-3 py-3 text-sm" /></label><label className="text-xs font-semibold">Password<div className="relative"><input name="password" type={show ? "text" : "password"} required minLength={8} className="mt-2 w-full rounded-lg border bg-background px-3 py-3 pr-10 text-sm" /><button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute bottom-3 right-3">{show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div></label><label className="text-xs font-semibold">I am registering as<select name="role" className="mt-2 w-full rounded-lg border bg-background px-3 py-3 text-sm">{["Customer", "Owner", "Agent", "Agency", "Developer"].map((role) => <option key={role}>{role}</option>)}</select></label></div><p className="mt-5 rounded-lg bg-secondary p-4 text-xs leading-5 text-muted-foreground">Agency and Developer selections open the Owner demo workspace. Administrative roles are never selectable and must only be assigned by authorised administrators in a production backend.</p><label className="mt-5 flex items-start gap-2 text-xs leading-5"><input type="checkbox" required className="mt-1 accent-[var(--primary)]" />I understand this is a demonstration profile stored in this browser, not a live account.</label><button className="mt-6 flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"><Building2 className="h-4 w-4" />Create demo profile</button></form><p className="mt-5 text-center text-xs text-muted-foreground">Already exploring? <Link to="/login" className="font-semibold text-primary">Return to sign in</Link></p></main><SiteFooter /></div>;
}
