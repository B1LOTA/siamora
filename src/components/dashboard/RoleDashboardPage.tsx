import { useMemo, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDownUp, ArrowRight, Bell, Check, CheckCircle2, ChevronLeft, ChevronRight, Eye, FileText, Pencil, PlusCircle, Search, ShieldCheck, Trash2, X, XCircle } from "lucide-react";
import { toast } from "sonner";
import { DashboardShell } from "./DashboardShell";
import { dashboardLabels, dashboardNav, dashboardStats } from "./dashboard-config";
import { ListingWizard } from "./ListingWizard";
import { PropertyGrid } from "@/components/properties/PropertyGrid";
import { displayPrice, getProperty, properties } from "@/data/properties";
import { getAppointments, getDemoProfile, getEnquiries, getFavourites, getSubmissions, saveDemoProfile, saveEnquiry, type DemoRole } from "@/lib/demo-store";

type Row = { id: string; name: string; detail: string; category: string; status: string; propertyId?: string | undefined };

export function RoleDashboardPage({ role, section }: { role: DemoRole; section: string }) {
  const nav = dashboardNav[role].find((item) => item.section === section) || dashboardNav[role][0]!;
  return <DashboardShell role={role} section={section} title={nav.label}>{section === "add-property" || section === "add-listing" ? <ListingWizard role={role === "agent" ? "agent" : "owner"} /> : section === "dashboard" ? <Overview role={role} /> : <Section role={role} section={section} />}</DashboardShell>;
}

function Overview({ role }: { role: DemoRole }) {
  const stats = dashboardStats[role];
  const name = role === "customer" ? "Alex" : role === "agent" ? "Maya" : role === "owner" ? "Nadia" : "SIAMORA team";
  return <div className="space-y-7"><div className="rounded-2xl bg-primary p-6 text-primary-foreground md:p-8"><p className="text-xs uppercase tracking-[0.2em] text-gold">Presentation workspace</p><h2 className="mt-2 font-display text-3xl">Welcome back, {name}.</h2><p className="mt-3 max-w-2xl text-xs leading-6 text-primary-foreground/65">Everything in this {dashboardLabels[role].toLowerCase()} workspace is fictional demonstration data. Changes stay in this session or browser and never affect a production system.</p></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map((stat) => <article key={stat.label} className="rounded-xl border bg-card p-5"><p className="text-[10px] uppercase tracking-wider text-muted-foreground">{stat.label}</p><p className="mt-3 text-3xl font-bold text-primary">{stat.value}</p><p className="mt-2 text-[10px] text-muted-foreground">{stat.change}</p></article>)}</div><div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]"><Analytics role={role} /><RecentActivity role={role} /></div>{role === "customer" && <section><div className="mb-5 flex items-center justify-between"><h2 className="font-display text-2xl">Recommended for you</h2><Link to="/buy" className="text-xs font-semibold text-primary">Explore more →</Link></div><PropertyGrid items={properties.filter((p) => p.listingType === "buy").slice(0, 3)} /></section>}</div>;
}

function Analytics({ role }: { role: DemoRole }) {
  const values = role === "customer" ? [28, 42, 34, 55, 48, 67, 74] : role === "super-admin" ? [48, 62, 58, 76, 68, 88, 94] : [35, 52, 46, 68, 61, 79, 86];
  return <section className="rounded-xl border bg-card p-6"><div className="flex items-center justify-between"><div><p className="text-[10px] uppercase tracking-wider text-muted-foreground">Last 7 demo periods</p><h2 className="mt-1 font-display text-2xl">{role === "customer" ? "Property discovery" : role === "admin" ? "Marketplace activity" : "Performance overview"}</h2></div><span className="rounded-full bg-secondary px-3 py-1 text-[10px] font-semibold text-primary">+18.4% sample</span></div><div className="mt-8 flex h-48 items-end gap-3">{values.map((value, index) => <div key={index} className="flex h-full flex-1 flex-col items-center justify-end gap-2"><div className="w-full shrink-0 rounded-t bg-primary/85 transition hover:bg-gold" style={{ height: `${value}%` }} /><span className="text-[9px] text-muted-foreground">{["M", "T", "W", "T", "F", "S", "S"][index]}</span></div>)}</div></section>;
}

function RecentActivity({ role }: { role: DemoRole }) {
  const activities = role === "super-admin" ? ["Administrator role reviewed", "Integration health check passed", "Audit log exported (demo)", "Platform setting updated"] : role === "admin" ? ["Listing #D-104 approved", "Agent profile verification", "New agency registered", "Enquiry assigned to advisor"] : ["New sample enquiry received", "Property view milestone reached", "Viewing request updated", "Weekly performance report ready"];
  return <section className="rounded-xl border bg-card p-6"><h2 className="font-display text-2xl">Recent activity</h2><div className="mt-5 space-y-5">{activities.map((activity, index) => <div key={activity} className="flex gap-3"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold" /><div><p className="text-xs font-semibold">{activity}</p><p className="mt-1 text-[10px] text-muted-foreground">{index * 2 + 1} hours ago · Demo record</p></div></div>)}</div><button onClick={() => toast.info("All demonstration activity is already visible")} className="mt-6 text-xs font-semibold text-primary">View all activity →</button></section>;
}

function Section({ role, section }: { role: DemoRole; section: string }) {
  if (section === "saved") return <SavedProperties />;
  if (section === "recently-viewed") return <RecentlyViewed />;
  if (section === "searches") return <SavedSearches />;
  if (section === "profile") return <ProfileForm role={role} />;
  if (section === "settings" || section === "system-settings" || section === "platform") return <SettingsPanel section={section} />;
  if (section === "analytics" || section === "reports" || section === "financial") return <div className="space-y-6"><Analytics role={role} /><RecordsTable role={role} section={section} /></div>;
  if (section === "verification") return <Verification />;
  if (section === "subscription" || section === "subscriptions") return <Subscriptions admin={role !== "owner"} />;
  if (section === "permissions") return <Permissions />;
  if (section === "integrations") return <Integrations />;
  if (section === "content") return <ContentManagement />;
  if (section === "notifications") return <Notifications />;
  return <RecordsTable role={role} section={section} />;
}

function SavedProperties() {
  const [ids, setIds] = useState(getFavourites());
  const items = properties.filter((property) => ids.includes(property.id));
  return <section><div className="mb-6 flex items-center justify-between"><p className="text-xs text-muted-foreground">{items.length} properties saved in this browser</p><Link to="/buy" className="text-xs font-semibold text-primary">Discover more →</Link></div>{items.length ? <PropertyGrid items={items} /> : <Empty title="Your collection is waiting." copy="Save a property using the heart on any listing." action="Browse properties" to="/buy" />}<button onClick={() => setIds(getFavourites())} className="mt-5 text-xs font-semibold text-primary">Refresh saved collection</button></section>;
}

function RecentlyViewed() {
  const ids = JSON.parse(window.localStorage.getItem("siamora.demo.recent") || "[]") as string[];
  const items = ids.map((id) => getProperty(id)).filter((item) => item !== undefined);
  return items.length ? <PropertyGrid items={items} /> : <Empty title="No recently viewed homes yet." copy="Open a property detail page and it will appear here." action="Start exploring" to="/buy" />;
}

function SavedSearches() {
  const [searches, setSearches] = useState([{ id: 1, name: "Phuket sea-view villas", query: "Phuket · Villas · ฿30m–฿60m" }, { id: 2, name: "Bangkok two-bedroom homes", query: "Bangkok · 2+ bedrooms · For sale" }, { id: 3, name: "Chiang Mai monthly rentals", query: "Chiang Mai · Furnished · Up to ฿50,000" }]);
  return <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{searches.map((search) => <article key={search.id} className="rounded-xl border bg-card p-5"><Search className="h-5 w-5 text-gold" /><h2 className="mt-4 font-display text-xl">{search.name}</h2><p className="mt-2 text-xs text-muted-foreground">{search.query}</p><label className="mt-4 flex items-center gap-2 text-xs"><input type="checkbox" defaultChecked className="accent-[var(--primary)]" />Weekly demo alerts</label><div className="mt-5 flex gap-2"><Link to="/buy" className="rounded-lg bg-primary px-3 py-2 text-xs text-primary-foreground">Run search</Link><button onClick={() => { setSearches(searches.filter((item) => item.id !== search.id)); toast.success("Demo search deleted"); }} aria-label={`Delete ${search.name}`} className="rounded-lg border p-2"><Trash2 className="h-4 w-4" /></button></div></article>)}</div>;
}

function ProfileForm({ role }: { role: DemoRole }) {
  const profile = getDemoProfile();
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); const data = new FormData(event.currentTarget); saveDemoProfile(Object.fromEntries(Array.from(data.entries()).map(([key, value]) => [key, String(value)]))); toast.success("Demo profile saved in this browser"); }
  return <form onSubmit={submit} className="max-w-3xl rounded-xl border bg-card p-6"><div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold">Full name<input name="name" defaultValue={profile["name"] || ""} placeholder="Demo name" className="mt-2 w-full rounded-lg border bg-background px-3 py-3 text-sm" /></label><label className="text-xs font-semibold">Email<input name="email" type="email" defaultValue={profile["email"] || `${role}@demo.siamora.local`} className="mt-2 w-full rounded-lg border bg-background px-3 py-3 text-sm" /></label><label className="text-xs font-semibold">Phone (fictional)<input name="phone" defaultValue={profile["phone"] || ""} placeholder="Not a live contact" className="mt-2 w-full rounded-lg border bg-background px-3 py-3 text-sm" /></label><label className="text-xs font-semibold">Preferred location<select name="location" defaultValue={profile["location"] || "Bangkok"} className="mt-2 w-full rounded-lg border bg-background px-3 py-3 text-sm">{["Bangkok", "Phuket", "Chiang Mai", "Koh Samui", "Hua Hin"].map((item) => <option key={item}>{item}</option>)}</select></label></div><label className="mt-4 block text-xs font-semibold">About<textarea name="about" rows={4} defaultValue={profile["about"] || "Fictional demonstration profile."} className="mt-2 w-full rounded-lg border bg-background px-3 py-3 text-sm" /></label><button className="mt-5 rounded-lg bg-primary px-5 py-3 text-xs font-semibold text-primary-foreground">Save profile</button></form>;
}

function SettingsPanel({ section }: { section: string }) {
  const [saved, setSaved] = useState(false);
  return <section className="max-w-3xl rounded-xl border bg-card p-6"><h2 className="font-display text-2xl">{section === "platform" ? "Platform configuration" : "Demonstration preferences"}</h2><p className="mt-2 text-xs text-muted-foreground">These controls illustrate settings workflows only; they do not change a live service.</p><div className="mt-6 space-y-5">{["Email notifications", "Weekly property insights", "Appointment reminders", section === "platform" ? "New listing submissions" : "Product updates"].map((label, index) => <label key={label} className="flex items-center justify-between border-b pb-4 text-xs"><span>{label}</span><input type="checkbox" defaultChecked={index !== 3} onChange={() => setSaved(false)} className="h-4 w-4 accent-[var(--primary)]" /></label>)}<label className="block text-xs font-semibold">Language<select className="mt-2 w-full rounded-lg border bg-background px-3 py-3 text-sm"><option>English</option><option>ไทย (interface preview)</option></select></label><button onClick={() => { setSaved(true); toast.success("Demo settings saved"); }} className="rounded-lg bg-primary px-5 py-3 text-xs font-semibold text-primary-foreground">Save settings</button>{saved && <p role="status" className="text-xs text-primary">Preferences updated for this demo view.</p>}</div></section>;
}

function Verification() {
  const [status, setStatus] = useState("Not submitted");
  return <section className="max-w-3xl rounded-xl border bg-card p-6"><ShieldCheck className="h-8 w-8 text-gold" /><h2 className="mt-4 font-display text-2xl">Ownership verification</h2><p className="mt-2 text-xs leading-5 text-muted-foreground">Upload a fictional document to preview the workflow. Files are not uploaded or stored by a server.</p><p className="mt-4 rounded-lg bg-secondary p-3 text-xs">Demo status: <strong>{status}</strong></p><input type="file" accept=".pdf,image/*" className="mt-5 block w-full text-xs" /><button onClick={() => { setStatus("Pending demo review"); toast.success("Verification request marked for demo review"); }} className="mt-5 rounded-lg bg-primary px-5 py-3 text-xs font-semibold text-primary-foreground">Submit demo verification</button></section>;
}

function Subscriptions({ admin }: { admin: boolean }) {
  const [current, setCurrent] = useState("Professional");
  const plans = [{ name: "Essential", price: "฿0", features: "3 active sample listings" }, { name: "Professional", price: "฿1,490", features: "15 listings · performance insights" }, { name: "Signature", price: "฿3,900", features: "Unlimited demo listings · placement" }];
  return <div><p className="mb-5 rounded-lg bg-secondary p-3 text-xs">Illustrative plan names and sample prices only. No payment service is connected.</p><div className="grid gap-5 md:grid-cols-3">{plans.map((plan) => <article key={plan.name} className={`rounded-xl border bg-card p-6 ${current === plan.name ? "border-gold ring-1 ring-gold" : ""}`}><p className="text-xs uppercase tracking-wider text-gold">{plan.name}</p><p className="mt-4 text-3xl font-bold text-primary">{plan.price}<span className="text-xs font-normal text-muted-foreground"> / month</span></p><p className="mt-4 text-xs leading-5 text-muted-foreground">{plan.features}</p><button onClick={() => { setCurrent(plan.name); toast.success(admin ? `${plan.name} marked as featured demo plan` : `${plan.name} selected as your demo plan`); }} className="mt-6 w-full rounded-lg border px-4 py-2.5 text-xs font-semibold">{admin ? "Feature demo plan" : current === plan.name ? "Current demo plan" : "Select demo plan"}</button></article>)}</div></div>;
}

function Permissions() {
  const [matrix, setMatrix] = useState<Record<string, boolean>>({ "Admin—Approve listings": true, "Admin—Manage users": true, "Admin—Assign admins": false, "Owner—Submit listings": true, "Owner—Manage users": false, "Agent—Manage leads": true });
  return <section className="max-w-4xl rounded-xl border bg-card p-6"><h2 className="font-display text-2xl">Role permission matrix</h2><p className="mt-2 text-xs leading-5 text-muted-foreground">Interactive demonstration only. Production permissions must be checked on the server for every protected operation.</p><div className="mt-6 space-y-4">{Object.entries(matrix).map(([key, enabled]) => <label key={key} className="flex items-center justify-between rounded-lg border p-4 text-xs"><span>{key.replace("—", " · ")}</span><input type="checkbox" checked={enabled} onChange={() => setMatrix({ ...matrix, [key]: !enabled })} className="h-4 w-4 accent-[var(--primary)]" /></label>)}<button onClick={() => toast.success("Demo permission matrix updated locally")} className="mt-5 rounded-lg bg-primary px-5 py-3 text-xs font-semibold text-primary-foreground">Save demo permissions</button></div></section>;
}

function Integrations() {
  const [checked, setChecked] = useState<string[]>([]);
  const items = [{ name: "MapLibre + OpenGISData", status: "Active in demo" }, { name: "Lovable Cloud", status: "Not connected" }, { name: "Transactional email", status: "Not configured" }, { name: "Payment provider", status: "Not configured" }];
  return <div className="grid gap-4 md:grid-cols-2">{items.map((item) => <article key={item.name} className="rounded-xl border bg-card p-6"><h2 className="font-display text-xl">{item.name}</h2><p className="mt-2 text-xs text-muted-foreground">{item.status}</p><button onClick={() => { setChecked([...checked, item.name]); toast.info(`${item.name}: ${item.status}`); }} className="mt-5 rounded-lg border px-4 py-2 text-xs font-semibold">{checked.includes(item.name) ? "Status checked" : "Check demo status"}</button></article>)}</div>;
}

function ContentManagement() {
  const [title, setTitle] = useState("A considered approach to buying a Thai home");
  return <section className="max-w-3xl rounded-xl border bg-card p-6"><FileText className="h-6 w-6 text-gold" /><h2 className="mt-4 font-display text-2xl">Insights editor</h2><label className="mt-5 block text-xs font-semibold">Article title<input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-2 w-full rounded-lg border bg-background px-3 py-3 text-sm" /></label><label className="mt-4 block text-xs font-semibold">Summary<textarea rows={5} defaultValue="General demonstration editorial about property discovery in Thailand." className="mt-2 w-full rounded-lg border bg-background px-3 py-3 text-sm" /></label><button onClick={() => toast.success("Demo content saved locally in this view")} className="mt-5 rounded-lg bg-primary px-5 py-3 text-xs font-semibold text-primary-foreground">Save demo article</button></section>;
}

function Notifications() {
  const [read, setRead] = useState<number[]>([]);
  return <div className="max-w-3xl space-y-3">{["Your saved villa has new photography", "Demo viewing request recorded", "Weekly Phuket sample search is ready", "Welcome to your SIAMORA demo"].map((notice, index) => <article key={notice} className={`flex items-center gap-4 rounded-xl border bg-card p-5 ${read.includes(index) ? "opacity-55" : ""}`}><Bell className="h-5 w-5 text-gold" /><div className="flex-1"><p className="text-xs font-semibold">{notice}</p><p className="mt-1 text-[10px] text-muted-foreground">Demonstration notification</p></div><button onClick={() => setRead([...read, index])} className="text-xs font-semibold text-primary">{read.includes(index) ? "Read" : "Mark read"}</button></article>)}</div>;
}

function RecordsTable({ role, section }: { role: DemoRole; section: string }) {
  const initialRows = useMemo(() => makeRows(role, section), [role, section]);
  const [rows, setRows] = useState<Row[]>(initialRows);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [ascending, setAscending] = useState(true);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Row | null>(null);
  const filtered = rows.filter((row) => `${row.name} ${row.detail} ${row.category}`.toLowerCase().includes(query.toLowerCase()) && (filter === "all" || row.status === filter)).sort((a, b) => ascending ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));
  const pages = Math.max(1, Math.ceil(filtered.length / 5));
  const visible = filtered.slice((page - 1) * 5, page * 5);
  const statuses = Array.from(new Set(rows.map((row) => row.status)));
  function update(id: string, status: string) { setRows(rows.map((row) => row.id === id ? { ...row, status } : row)); toast.success(`Demo record ${status.toLowerCase()}`); }
  const moderation = section === "approvals";
  return <section className="rounded-xl border bg-card"><div className="flex flex-col gap-3 border-b p-4 md:flex-row"><label className="relative flex-1"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Search demonstration records…" className="w-full rounded-lg border bg-background py-2.5 pl-10 pr-3 text-xs" /></label><select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-lg border bg-background px-3 py-2.5 text-xs"><option value="all">All statuses</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select><button onClick={() => setAscending(!ascending)} className="flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-xs"><ArrowDownUp className="h-4 w-4" />Sort {ascending ? "A–Z" : "Z–A"}</button></div>
    <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left text-xs"><thead className="bg-secondary/60 text-[10px] uppercase tracking-wider text-muted-foreground"><tr><th className="px-5 py-3">Record</th><th className="px-5 py-3">Details</th><th className="px-5 py-3">Category</th><th className="px-5 py-3">Status</th><th className="px-5 py-3 text-right">Actions</th></tr></thead><tbody className="divide-y">{visible.map((row) => <tr key={row.id}><td className="px-5 py-4"><div className="flex items-center gap-3">{row.propertyId && <img src={getProperty(row.propertyId)?.images[0]} alt="" className="h-12 w-16 rounded object-cover" />}<div><p className="font-semibold">{row.name}</p><p className="mt-1 text-[9px] text-muted-foreground">{row.id}</p></div></div></td><td className="px-5 py-4 text-muted-foreground">{row.detail}</td><td className="px-5 py-4">{row.category}</td><td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-[9px] font-semibold ${row.status === "Approved" || row.status === "Active" || row.status === "Confirmed" ? "bg-primary text-primary-foreground" : row.status === "Rejected" || row.status === "Suspended" ? "bg-destructive text-destructive-foreground" : "bg-secondary"}`}>{row.status}</span></td><td className="px-5 py-4"><div className="flex justify-end gap-1"><button onClick={() => setSelected(row)} aria-label={`View ${row.name}`} title="View details" className="grid h-8 w-8 place-items-center rounded hover:bg-secondary"><Eye className="h-4 w-4" /></button><button onClick={() => update(row.id, "Updated")} aria-label={`Edit ${row.name}`} title="Mark edited" className="grid h-8 w-8 place-items-center rounded hover:bg-secondary"><Pencil className="h-4 w-4" /></button>{(moderation || role === "admin" || role === "super-admin") && <><button onClick={() => update(row.id, "Approved")} aria-label={`Approve ${row.name}`} title="Approve" className="grid h-8 w-8 place-items-center rounded text-primary hover:bg-secondary"><Check className="h-4 w-4" /></button><button onClick={() => update(row.id, "Rejected")} aria-label={`Reject ${row.name}`} title="Reject" className="grid h-8 w-8 place-items-center rounded text-destructive hover:bg-secondary"><X className="h-4 w-4" /></button><button onClick={() => update(row.id, "Suspended")} className="rounded px-2 py-1 text-[9px] font-semibold text-destructive hover:bg-secondary">Suspend</button></>}</div></td></tr>)}</tbody></table>{visible.length === 0 && <p className="p-10 text-center text-xs text-muted-foreground">No demonstration records match these filters.</p>}</div>
    <div className="flex items-center justify-between border-t p-4 text-xs"><span className="text-muted-foreground">{filtered.length} records · Page {Math.min(page, pages)} of {pages}</span><div className="flex gap-2"><button disabled={page <= 1} onClick={() => setPage(page - 1)} aria-label="Previous table page" className="rounded border p-2 disabled:opacity-30"><ChevronLeft className="h-4 w-4" /></button><button disabled={page >= pages} onClick={() => setPage(page + 1)} aria-label="Next table page" className="rounded border p-2 disabled:opacity-30"><ChevronRight className="h-4 w-4" /></button></div></div>
    {selected && <div className="fixed inset-0 z-[70] grid place-items-center bg-primary/60 p-4"><div role="dialog" aria-modal="true" className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-card p-6"><button onClick={() => setSelected(null)} className="float-right grid h-8 w-8 place-items-center rounded-full border" aria-label="Close record"><X className="h-4 w-4" /></button><p className="text-[10px] uppercase tracking-wider text-gold">Demo record inspection</p><h2 className="mt-2 font-display text-3xl">{selected.name}</h2>{selected.propertyId && <><img src={getProperty(selected.propertyId)?.images[0]} alt={selected.name} className="mt-5 h-64 w-full rounded-xl object-cover" /><div className="mt-2 flex gap-2">{getProperty(selected.propertyId)?.images.slice(1).map((image) => <img key={image} src={image} alt="Submitted property thumbnail" className="h-16 w-20 rounded object-cover" />)}</div></>}<dl className="mt-5 grid gap-3 text-xs sm:grid-cols-2"><div><dt className="text-muted-foreground">Record ID</dt><dd className="mt-1 font-semibold">{selected.id}</dd></div><div><dt className="text-muted-foreground">Status</dt><dd className="mt-1 font-semibold">{selected.status}</dd></div><div><dt className="text-muted-foreground">Category</dt><dd className="mt-1 font-semibold">{selected.category}</dd></div><div><dt className="text-muted-foreground">Details</dt><dd className="mt-1 font-semibold">{selected.detail}</dd></div></dl>{selected.propertyId && <p className="mt-4 text-xs leading-6 text-muted-foreground">{getProperty(selected.propertyId)?.description}</p>}<div className="mt-6 flex gap-2"><button onClick={() => { update(selected.id, "Approved"); setSelected(null); }} className="rounded-lg bg-primary px-4 py-2 text-xs text-primary-foreground">Approve</button><button onClick={() => { update(selected.id, "Rejected"); setSelected(null); }} className="rounded-lg border px-4 py-2 text-xs">Reject</button></div></div></div>}
  </section>;
}

function makeRows(role: DemoRole, section: string): Row[] {
  if (["properties", "listings", "approvals"].includes(section)) {
    const submissions = getSubmissions().map((item) => ({ id: item.id, name: item.title, detail: `${item.province} · ฿${item.price.toLocaleString()}`, category: item.listingType, status: item.status }));
    return [...submissions, ...properties.map((property, index) => ({ id: `PROP-${100 + index}`, name: property.name, detail: `${property.province} · ${displayPrice(property)}`, category: property.category, status: section === "approvals" ? index < 4 ? "Pending" : "Approved" : index % 5 === 0 ? "Pending" : "Active", propertyId: property.id }))];
  }
  if (section === "enquiries" || section === "leads") {
    const saved = getEnquiries().map((item) => ({ id: item.id, name: item.name, detail: `${item.email} · ${item.message.slice(0, 45)}`, category: "Enquiry", status: item.status, propertyId: item.propertyId }));
    return [...saved, { id: "ENQ-2041", name: "Daniel Moore (Demo)", detail: "Viewing request · Villa Andaman Horizon", category: "New lead", status: "New", propertyId: "phuket-andaman-villa" }, { id: "ENQ-2038", name: "Priya Shah (Demo)", detail: "Availability · Sukhumvit Garden Residence", category: "Buyer", status: "Replied", propertyId: "bangkok-sukhumvit-residence" }, { id: "ENQ-2032", name: "James Wilson (Demo)", detail: "Lease terms · Thonglor Sky Residence", category: "Tenant", status: "New", propertyId: "bangkok-thonglor-sky-rent" }];
  }
  if (section === "appointments") {
    const saved = getAppointments().map((item) => ({ id: item.id, name: item.name, detail: `${item.date} at ${item.time}`, category: getProperty(item.propertyId)?.name || "Property viewing", status: item.status, propertyId: item.propertyId }));
    return [...saved, { id: "VIEW-108", name: "Alex Chen (Demo)", detail: "14 Nov 2026 · 11:00", category: "Villa Andaman Horizon", status: "Confirmed", propertyId: "phuket-andaman-villa" }, { id: "VIEW-109", name: "Sara Lim (Demo)", detail: "16 Nov 2026 · 14:00", category: "Riverine Sky Penthouse", status: "Requested", propertyId: "bangkok-river-penthouse" }];
  }
  if (section === "audit-logs") return ["Administrator login", "Listing approved", "Role matrix reviewed", "Agency suspended", "Platform setting updated", "Audit export requested"].map((name, index) => ({ id: `AUD-${900 + index}`, name, detail: `2026-11-${10 - index} · Demo actor`, category: index % 2 ? "Marketplace" : "Security", status: "Logged" }));
  if (["users", "administrators", "clients", "agents", "agencies", "developers"].includes(section)) return ["Alex Chen", "Nadia Owners", "Maya Thompson", "Arun Chen", "Nok Siriwat", "Priya Shah", "Daniel Moore"].slice(0, section === "administrators" ? 4 : 7).map((name, index) => ({ id: `USER-${300 + index}`, name: `${name} (Demo)`, detail: `${(name.split(" ")[0] ?? "demo").toLowerCase()}@demo.siamora.local`, category: section === "administrators" ? index === 0 ? "Super admin" : "Admin" : section === "agencies" ? "Agency" : section === "developers" ? "Developer" : index % 3 === 0 ? "Owner" : "Customer", status: index === 5 ? "Suspended" : "Active" }));
  return ["Marketplace overview", "Subscription performance", "Registration summary", "Listing quality review", "Enquiry response report", "Provincial inventory"].map((name, index) => ({ id: `REC-${500 + index}`, name: `${name} (Demo)`, detail: `Updated ${index + 1} days ago`, category: section, status: index % 2 ? "Active" : "Approved" }));
}

function Empty({ title, copy, action, to }: { title: string; copy: string; action: string; to: "/buy" }) {
  return <div className="rounded-2xl border border-dashed bg-card py-16 text-center"><PlusCircle className="mx-auto h-7 w-7 text-gold" /><h2 className="mt-4 font-display text-2xl">{title}</h2><p className="mt-2 text-xs text-muted-foreground">{copy}</p><Link to={to} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-xs font-semibold text-primary-foreground">{action}<ArrowRight className="h-4 w-4" /></Link></div>;
}
