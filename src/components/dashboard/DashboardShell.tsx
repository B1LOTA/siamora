import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { ExternalLink, LogOut, Menu, ShieldCheck, X } from "lucide-react";
import { toast } from "sonner";
import { dashboardLabels, dashboardNav } from "./dashboard-config";
import { demoNames, exitDemo, getDemoSession, type DemoRole } from "@/lib/demo-store";

export function DashboardShell({ role, section, title, children }: { role: DemoRole; section: string; title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const session = getDemoSession();
  const items = dashboardNav[role];
  useEffect(() => setOpen(false), [location.pathname]);
  function logout() { exitDemo(); toast.success("Demo session ended"); navigate({ to: "/login" }); }
  return <div className="min-h-screen bg-secondary/45">
    <aside className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-primary text-primary-foreground transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="flex h-20 items-center justify-between border-b border-primary-foreground/10 px-6"><Link to="/" className="font-display text-2xl tracking-[0.2em]">SIAMORA</Link><button onClick={() => setOpen(false)} className="lg:hidden" aria-label="Close dashboard navigation"><X className="h-5 w-5" /></button></div>
      <div className="border-b border-primary-foreground/10 px-6 py-4"><p className="text-[10px] uppercase tracking-[0.2em] text-gold">{dashboardLabels[role]} workspace</p><p className="mt-1 text-xs text-primary-foreground/60">Isolated demonstration</p></div>
      <nav className="flex-1 overflow-y-auto p-3" aria-label={`${dashboardLabels[role]} dashboard`}>{items.map((item) => <Link key={item.path} to={item.path} className={`mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs transition ${section === item.section ? "bg-gold font-semibold text-primary" : "text-primary-foreground/70 hover:bg-primary-foreground/10 hover:text-primary-foreground"}`}><item.icon className="h-4 w-4 shrink-0" />{item.label}</Link>)}</nav>
      <div className="border-t border-primary-foreground/10 p-4"><Link to="/" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-primary-foreground/70 hover:text-gold"><ExternalLink className="h-4 w-4" />View public website</Link><button onClick={logout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-primary-foreground/70 hover:text-gold"><LogOut className="h-4 w-4" />Logout demo</button></div>
    </aside>
    {open && <button aria-label="Close dashboard navigation" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-primary/50 lg:hidden" />}
    <div className="lg:pl-72">
      <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b bg-background/95 px-5 backdrop-blur md:px-8"><div className="flex items-center gap-3"><button onClick={() => setOpen(true)} aria-label="Open dashboard navigation" className="grid h-10 w-10 place-items-center rounded-lg border lg:hidden"><Menu className="h-5 w-5" /></button><div><p className="text-[10px] uppercase tracking-wider text-muted-foreground">{dashboardLabels[role]}</p><h1 className="font-display text-2xl">{title}</h1></div></div><div className="flex items-center gap-3"><span className="hidden items-center gap-1 rounded-full bg-secondary px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider text-primary sm:flex"><ShieldCheck className="h-3 w-3" />Demo mode</span><div className="grid h-10 w-10 place-items-center rounded-full bg-primary text-xs font-semibold text-gold">{demoNames[role].split(" ").map((word) => word[0]).join("").slice(0, 2)}</div><div className="hidden md:block"><p className="text-xs font-semibold">{session?.name || demoNames[role]}</p><p className="text-[10px] text-muted-foreground">Fictional profile</p></div></div></header>
      <main className="p-5 md:p-8">{children}</main>
    </div>
  </div>;
}
