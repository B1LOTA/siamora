import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Calculator, Info, TrendingUp } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageHero } from "@/components/layout/PageHero";
import { PropertyGrid } from "@/components/properties/PropertyGrid";
import { formatTHB, pricePerSqm, properties, provinces } from "@/data/properties";

export function InvestPage() {
  const [price, setPrice] = useState(15000000);
  const [deposit, setDeposit] = useState(30);
  const [rate, setRate] = useState(5.5);
  const [years, setYears] = useState(25);
  const [rent, setRent] = useState(65000);
  const [costs, setCosts] = useState(20);
  const calculation = useMemo(() => {
    const principal = price * (1 - deposit / 100);
    const months = years * 12;
    const monthlyRate = rate / 100 / 12;
    const mortgage = monthlyRate ? principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1) : principal / months;
    const annualRent = rent * 12;
    const netRent = annualRent * (1 - costs / 100);
    return { mortgage, grossYield: annualRent / price * 100, netYield: netRent / price * 100, cashFlow: netRent / 12 - mortgage };
  }, [price, deposit, rate, years, rent, costs]);
  const investments = properties.filter((property) => property.listingType === "buy" && property.indicativeYield).sort((a, b) => (b.indicativeYield || 0) - (a.indicativeYield || 0)).slice(0, 3);
  const field = "mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:border-gold";

  return <PublicLayout>
    <PageHero eyebrow="Property investment" title="See the Opportunity. Understand the Assumptions." description="Explore sample Thai property investments, compare price context and model illustrative rental scenarios. No guaranteed returns, no invented transaction history." />
    <section className="mx-auto max-w-7xl px-5 py-14 md:px-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">{provinces.slice(0, 4).map((province) => {
        const items = properties.filter((p) => p.province === province.name && p.listingType === "buy");
        const avgSqm = items.length ? Math.round(items.reduce((sum, p) => sum + pricePerSqm(p), 0) / items.length) : 0;
        const yields = items.map((p) => p.indicativeYield || 0).filter(Boolean);
        return <article key={province.name} className="rounded-2xl border bg-card p-6"><p className="text-xs uppercase tracking-widest text-gold">{province.region}</p><h2 className="mt-2 font-display text-2xl">{province.display}</h2><dl className="mt-5 space-y-3 text-xs"><div className="flex justify-between"><dt className="text-muted-foreground">Sample asking range</dt><dd className="font-semibold">{items.length ? `${Math.min(...items.map((p) => p.price)) / 1000000}–${Math.max(...items.map((p) => p.price)) / 1000000}m` : "—"}</dd></div><div className="flex justify-between"><dt className="text-muted-foreground">Average asking ฿/m²</dt><dd className="font-semibold">฿{avgSqm.toLocaleString()}</dd></div><div className="flex justify-between"><dt className="text-muted-foreground">Indicative gross yield</dt><dd className="font-semibold">{yields.length ? `${Math.min(...yields).toFixed(1)}–${Math.max(...yields).toFixed(1)}%` : "Not estimated"}</dd></div></dl><Link to="/locations/$province" params={{ province: province.name }} className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-primary">Compare listings <ArrowRight className="h-3 w-3" /></Link></article>;
      })}</div>
      <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-muted-foreground"><Info className="mt-0.5 h-4 w-4 shrink-0" />All figures are calculated from fictional sample asking prices and indicative assumptions, not actual transactions or independently verified market appraisals.</p>

      <div className="mt-14 grid overflow-hidden rounded-3xl border bg-card lg:grid-cols-[1.1fr_1fr]">
        <div className="p-7 md:p-10"><div className="flex items-center gap-3"><Calculator className="h-6 w-6 text-gold" /><h2 className="font-display text-3xl">Investment scenario calculator</h2></div><p className="mt-3 text-sm text-muted-foreground">Adjust every assumption to create an illustrative financing and rental scenario.</p><div className="mt-7 grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-semibold">Purchase price (THB)<input type="number" min="1" value={price} onChange={(e) => setPrice(Number(e.target.value))} className={field} /></label>
          <label className="text-xs font-semibold">Deposit (%)<input type="number" min="0" max="100" value={deposit} onChange={(e) => setDeposit(Number(e.target.value))} className={field} /></label>
          <label className="text-xs font-semibold">Interest rate (%)<input type="number" min="0" step="0.1" value={rate} onChange={(e) => setRate(Number(e.target.value))} className={field} /></label>
          <label className="text-xs font-semibold">Loan term (years)<input type="number" min="1" max="40" value={years} onChange={(e) => setYears(Number(e.target.value))} className={field} /></label>
          <label className="text-xs font-semibold">Assumed monthly rent (THB)<input type="number" min="0" value={rent} onChange={(e) => setRent(Number(e.target.value))} className={field} /></label>
          <label className="text-xs font-semibold">Operating cost allowance (%)<input type="number" min="0" max="100" value={costs} onChange={(e) => setCosts(Number(e.target.value))} className={field} /></label>
        </div></div>
        <div className="bg-primary p-7 text-primary-foreground md:p-10"><TrendingUp className="h-7 w-7 text-gold" /><h3 className="mt-5 font-display text-2xl text-gold">Your illustrative outcome</h3><dl className="mt-7 space-y-5"><div><dt className="text-xs text-primary-foreground/60">Estimated monthly financing</dt><dd className="mt-1 text-2xl font-semibold">{formatTHB(calculation.mortgage)}</dd></div><div className="grid grid-cols-2 gap-4"><div><dt className="text-xs text-primary-foreground/60">Gross rental yield</dt><dd className="mt-1 text-2xl font-semibold">{calculation.grossYield.toFixed(2)}%</dd></div><div><dt className="text-xs text-primary-foreground/60">Yield after cost allowance</dt><dd className="mt-1 text-2xl font-semibold">{calculation.netYield.toFixed(2)}%</dd></div></div><div className="border-t border-primary-foreground/15 pt-5"><dt className="text-xs text-primary-foreground/60">Monthly cash flow before tax & vacancies</dt><dd className={`mt-1 text-2xl font-semibold ${calculation.cashFlow < 0 ? "text-gold" : ""}`}>{formatTHB(calculation.cashFlow)}</dd></div></dl><p className="mt-7 text-[11px] leading-5 text-primary-foreground/55">Illustration only. Excludes tax, vacancy, furnishing, legal fees, exchange-rate changes and unexpected costs. Financing availability and rates require professional confirmation. This is not financial advice or a return guarantee.</p></div>
      </div>
    </section>
    <section className="bg-secondary/60 py-16"><div className="mx-auto max-w-7xl px-5 md:px-8"><h2 className="mb-8 font-display text-4xl">Compare sample opportunities.</h2><PropertyGrid items={investments} /></div></section>
  </PublicLayout>;
}
