import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  return <div className="grid min-h-screen place-items-center bg-background px-5"><div className="max-w-md text-center"><p className="text-xs uppercase tracking-[0.2em] text-gold">SIAMORA</p><h1 className="mt-4 font-display text-4xl">This page didn’t load.</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">{error instanceof Error ? error.message : "An unexpected error interrupted this view."}</p><div className="mt-6 flex justify-center gap-2"><button onClick={() => { router.invalidate(); reset(); }} className="rounded-lg bg-primary px-5 py-3 text-xs font-semibold text-primary-foreground">Try again</button><Link to="/" className="rounded-lg border px-5 py-3 text-xs font-semibold">Go home</Link></div></div></div>;
}
