import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search, MapPin } from "lucide-react";

const PROVINCES = ["Bangkok", "Phuket", "Chiang Mai", "Pattaya", "Koh Samui", "Krabi", "Hua Hin", "Chonburi", "Rayong", "Nonthaburi"];

export function PropertySearchBar() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"buy" | "rent">("buy");
  const [q, setQ] = useState("");
  const [type, setType] = useState("any");

  return (
    <div className="w-full max-w-3xl">
      <div className="mb-3 flex gap-1">
        {(["buy", "rent"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`rounded-full px-5 py-1.5 text-sm font-semibold capitalize transition ${
              mode === m ? "bg-background text-primary" : "text-hero-foreground hover:bg-hero-foreground/10"
            }`}
          >
            {m}
          </button>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate({ to: mode === "buy" ? "/buy" : "/rent", search: { q, category: type } });
        }}
        className="flex flex-col gap-2 rounded-2xl bg-background p-2 shadow-2xl md:flex-row md:items-center"
      >
        <label className="flex flex-1 items-center gap-3 px-4 py-2">
          <MapPin className="h-5 w-5 shrink-0 text-gold" />
          <input
            list="th-provinces"
            suppressHydrationWarning
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Province, district or neighbourhood in Thailand"
            className="w-full bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <datalist id="th-provinces">
            {PROVINCES.map((p) => <option key={p} value={p} />)}
          </datalist>
        </label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          aria-label="Property type"
          className="rounded-xl bg-secondary px-4 py-3 text-sm text-foreground focus:outline-none md:w-40"
        >
          <option value="any">Any type</option>
          <option value="Condominium">Condominium</option>
          <option value="Villa">Villa</option>
          <option value="House">House</option>
          <option value="Penthouse">Penthouse</option>
          <option value="Land">Land</option>
        </select>
        <button type="submit" className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:bg-primary/90">
          <Search className="h-4 w-4" /> Search
        </button>
      </form>
    </div>
  );
}
