import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-primary pb-16 pt-32 text-primary-foreground md:pb-20 md:pt-40">
      <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-gold/20" />
      <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full border border-gold/10" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-gold">{eyebrow}</p>
        <h1 className="max-w-4xl font-display text-4xl leading-tight md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-sm leading-7 text-primary-foreground/75 md:text-base">{description}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
