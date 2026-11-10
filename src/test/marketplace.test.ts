import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { readFileSync } from "node:fs";
import { beforeEach, describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { getFavourites, toggleFavourite } from "@/lib/demo-store";
import { getProperty, properties, provinces } from "@/data/properties";

const requiredRoutes = [
  "/", "/buy", "/rent", "/map", "/invest", "/luxury", "/developments", "/property/phuket-andaman-villa",
  "/locations", "/locations/Phuket", "/agents", "/agencies", "/insights", "/about", "/contact", "/login", "/register",
  "/customer/dashboard", "/customer/saved", "/customer/searches", "/customer/enquiries", "/customer/appointments", "/customer/profile",
  "/owner/dashboard", "/owner/properties", "/owner/add-property", "/owner/enquiries", "/owner/appointments", "/owner/analytics", "/owner/profile",
  "/agent/dashboard", "/agent/listings", "/agent/add-listing", "/agent/leads", "/agent/appointments", "/agent/clients", "/agent/analytics", "/agent/profile",
  "/admin/dashboard", "/admin/users", "/admin/properties", "/admin/approvals", "/admin/agents", "/admin/agencies", "/admin/developers", "/admin/reports", "/admin/settings",
  "/super-admin/dashboard", "/super-admin/administrators", "/super-admin/permissions", "/super-admin/platform", "/super-admin/audit-logs", "/super-admin/integrations", "/super-admin/system-settings",
];

describe("SIAMORA presentation requirements", () => {
  beforeEach(() => window.localStorage.clear());

  it("provides at least 15 varied sample properties across all seven requested destinations", () => {
    expect(properties.length).toBeGreaterThanOrEqual(15);
    expect(provinces.map((province) => province.display)).toEqual(expect.arrayContaining(["Bangkok", "Phuket", "Pattaya", "Chiang Mai", "Koh Samui", "Krabi", "Hua Hin"]));
    for (const property of properties) {
      expect(property.price).toBeGreaterThan(0);
      expect(property.images.length).toBeGreaterThanOrEqual(4);
      expect(property.description.length).toBeGreaterThan(80);
    }
    expect(getProperty("phuket-andaman-villa")?.price).toBe(59000000);
  });

  it("ships all 77 province and 928 district boundaries", () => {
    const provinceData = JSON.parse(readFileSync(`${process.cwd()}/public/geo/thailand-provinces.geojson`, "utf8"));
    const districtData = JSON.parse(readFileSync(`${process.cwd()}/public/geo/thailand-districts.geojson`, "utf8"));
    expect(provinceData.features).toHaveLength(77);
    expect(districtData.features).toHaveLength(928);
  });

  it("toggles demo favourites on and off in isolated browser storage", () => {
    expect(getFavourites()).toEqual([]);
    toggleFavourite("phuket-andaman-villa");
    expect(getFavourites()).toEqual(["phuket-andaman-villa"]);
    toggleFavourite("phuket-andaman-villa");
    expect(getFavourites()).toEqual([]);
  });

  it.each(requiredRoutes)("matches direct URL %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
