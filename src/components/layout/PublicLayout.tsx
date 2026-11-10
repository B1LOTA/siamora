import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function PublicLayout({ children, footer = true }: { children: ReactNode; footer?: boolean }) {
  return <div className="min-h-screen bg-background"><SiteHeader /><main>{children}</main>{footer && <SiteFooter />}</div>;
}
