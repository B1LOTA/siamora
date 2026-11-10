import { useEffect, useState } from "react";

export type DemoRole = "customer" | "owner" | "agent" | "admin" | "super-admin";
export type DemoSession = { role: DemoRole; name: string; email: string };

const KEYS = {
  favourites: "siamora.demo.favourites",
  session: "siamora.demo.session",
  enquiries: "siamora.demo.enquiries",
  appointments: "siamora.demo.appointments",
  submissions: "siamora.demo.submissions",
  profile: "siamora.demo.profile",
};

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(key));
}

export function getFavourites() {
  return read<string[]>(KEYS.favourites, []);
}

export function toggleFavourite(id: string) {
  const current = getFavourites();
  const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
  write(KEYS.favourites, next);
  return next;
}

export function useFavourites() {
  const [favourites, setFavourites] = useState<string[]>([]);
  useEffect(() => {
    const update = () => setFavourites(getFavourites());
    update();
    window.addEventListener(KEYS.favourites, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(KEYS.favourites, update);
      window.removeEventListener("storage", update);
    };
  }, []);
  return { favourites, toggle: toggleFavourite };
}

export const demoNames: Record<DemoRole, string> = {
  customer: "Alex Chen",
  owner: "Nadia Owners",
  agent: "Maya Thompson",
  admin: "Operations Demo",
  "super-admin": "Platform Demo",
};

export function enterDemo(role: DemoRole) {
  const session = { role, name: demoNames[role], email: `${role}@demo.siamora.local` };
  write(KEYS.session, session);
  return session;
}

export function getDemoSession() {
  return read<DemoSession | null>(KEYS.session, null);
}

export function exitDemo() {
  if (typeof window !== "undefined") window.localStorage.removeItem(KEYS.session);
}

export type DemoEnquiry = {
  id: string;
  propertyId?: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  createdAt: string;
  status: "New" | "Replied";
};

export function saveEnquiry(input: Omit<DemoEnquiry, "id" | "createdAt" | "status">) {
  const current = read<DemoEnquiry[]>(KEYS.enquiries, []);
  const next = [
    { ...input, id: `ENQ-${Date.now()}`, createdAt: new Date().toISOString(), status: "New" as const },
    ...current,
  ];
  write(KEYS.enquiries, next);
  return next[0];
}

export function getEnquiries() {
  return read<DemoEnquiry[]>(KEYS.enquiries, []);
}

export type DemoAppointment = {
  id: string;
  propertyId: string;
  date: string;
  time: string;
  name: string;
  email: string;
  status: "Requested" | "Confirmed";
};

export function saveAppointment(input: Omit<DemoAppointment, "id" | "status">) {
  const current = read<DemoAppointment[]>(KEYS.appointments, []);
  const next = [{ ...input, id: `VIEW-${Date.now()}`, status: "Requested" as const }, ...current];
  write(KEYS.appointments, next);
  return next[0];
}

export function getAppointments() {
  return read<DemoAppointment[]>(KEYS.appointments, []);
}

export type DemoSubmission = {
  id: string;
  title: string;
  province: string;
  listingType: string;
  price: number;
  status: "Draft" | "Pending approval";
  images: string[];
  updatedAt: string;
};

export function saveSubmission(input: Omit<DemoSubmission, "id" | "updatedAt"> & { id?: string }) {
  const current = read<DemoSubmission[]>(KEYS.submissions, []);
  const id = input.id || `DEMO-${Date.now()}`;
  const record = { ...input, id, updatedAt: new Date().toISOString() };
  const next = [record, ...current.filter((item) => item.id !== id)];
  write(KEYS.submissions, next);
  return record;
}

export function getSubmissions() {
  return read<DemoSubmission[]>(KEYS.submissions, []);
}

export function saveDemoProfile(profile: Record<string, string>) {
  write(KEYS.profile, profile);
}

export function getDemoProfile() {
  return read<Record<string, string>>(KEYS.profile, {});
}
