import { Activity, BarChart3, Bell, Building2, CalendarDays, CheckSquare, Contact, FileBarChart, FileClock, Heart, Home, KeyRound, LayoutDashboard, ListChecks, MessageSquare, PlusCircle, Search, Settings, ShieldCheck, SlidersHorizontal, UserCog, UserRound, UsersRound, WalletCards, type LucideIcon } from "lucide-react";
import type { DemoRole } from "@/lib/demo-store";

export type DashboardItem = { label: string; path: string; section: string; icon: LucideIcon };

export const dashboardLabels: Record<DemoRole, string> = { customer: "Customer", owner: "Property Owner", agent: "Agent", admin: "Administrator", "super-admin": "Super Administrator" };

export const dashboardNav: Record<DemoRole, DashboardItem[]> = {
  customer: [
    { label: "Overview", path: "/customer/dashboard", section: "dashboard", icon: LayoutDashboard },
    { label: "Saved Properties", path: "/customer/saved", section: "saved", icon: Heart },
    { label: "Recently Viewed", path: "/customer/recently-viewed", section: "recently-viewed", icon: FileClock },
    { label: "Saved Searches", path: "/customer/searches", section: "searches", icon: Search },
    { label: "My Enquiries", path: "/customer/enquiries", section: "enquiries", icon: MessageSquare },
    { label: "Viewing Appointments", path: "/customer/appointments", section: "appointments", icon: CalendarDays },
    { label: "Notifications", path: "/customer/notifications", section: "notifications", icon: Bell },
    { label: "My Profile", path: "/customer/profile", section: "profile", icon: UserRound },
    { label: "Settings", path: "/customer/settings", section: "settings", icon: Settings },
  ],
  owner: [
    { label: "Overview", path: "/owner/dashboard", section: "dashboard", icon: LayoutDashboard },
    { label: "My Properties", path: "/owner/properties", section: "properties", icon: Building2 },
    { label: "Add New Property", path: "/owner/add-property", section: "add-property", icon: PlusCircle },
    { label: "Property Enquiries", path: "/owner/enquiries", section: "enquiries", icon: MessageSquare },
    { label: "Viewing Requests", path: "/owner/appointments", section: "appointments", icon: CalendarDays },
    { label: "Listing Performance", path: "/owner/analytics", section: "analytics", icon: BarChart3 },
    { label: "Verification", path: "/owner/verification", section: "verification", icon: ShieldCheck },
    { label: "Subscription", path: "/owner/subscription", section: "subscription", icon: WalletCards },
    { label: "Profile", path: "/owner/profile", section: "profile", icon: UserRound },
  ],
  agent: [
    { label: "Overview", path: "/agent/dashboard", section: "dashboard", icon: LayoutDashboard },
    { label: "My Listings", path: "/agent/listings", section: "listings", icon: Building2 },
    { label: "Add Listing", path: "/agent/add-listing", section: "add-listing", icon: PlusCircle },
    { label: "Leads", path: "/agent/leads", section: "leads", icon: Contact },
    { label: "Appointments", path: "/agent/appointments", section: "appointments", icon: CalendarDays },
    { label: "Clients", path: "/agent/clients", section: "clients", icon: UsersRound },
    { label: "Analytics", path: "/agent/analytics", section: "analytics", icon: BarChart3 },
    { label: "Profile", path: "/agent/profile", section: "profile", icon: UserRound },
  ],
  admin: [
    { label: "Overview", path: "/admin/dashboard", section: "dashboard", icon: LayoutDashboard },
    { label: "Users", path: "/admin/users", section: "users", icon: UsersRound },
    { label: "Properties", path: "/admin/properties", section: "properties", icon: Building2 },
    { label: "Listing Approvals", path: "/admin/approvals", section: "approvals", icon: CheckSquare },
    { label: "Agents", path: "/admin/agents", section: "agents", icon: UserCog },
    { label: "Agencies", path: "/admin/agencies", section: "agencies", icon: Building2 },
    { label: "Developers", path: "/admin/developers", section: "developers", icon: KeyRound },
    { label: "Enquiries", path: "/admin/enquiries", section: "enquiries", icon: MessageSquare },
    { label: "Reports", path: "/admin/reports", section: "reports", icon: FileBarChart },
    { label: "Subscriptions", path: "/admin/subscriptions", section: "subscriptions", icon: WalletCards },
    { label: "Content Management", path: "/admin/content", section: "content", icon: ListChecks },
    { label: "Settings", path: "/admin/settings", section: "settings", icon: Settings },
  ],
  "super-admin": [
    { label: "Platform Overview", path: "/super-admin/dashboard", section: "dashboard", icon: LayoutDashboard },
    { label: "Administrator Management", path: "/super-admin/administrators", section: "administrators", icon: UserCog },
    { label: "User Management", path: "/super-admin/users", section: "users", icon: UsersRound },
    { label: "Role Permissions", path: "/super-admin/permissions", section: "permissions", icon: ShieldCheck },
    { label: "Property Marketplace", path: "/super-admin/properties", section: "properties", icon: Building2 },
    { label: "Subscription Plans", path: "/super-admin/subscriptions", section: "subscriptions", icon: WalletCards },
    { label: "Financial Overview", path: "/super-admin/financial", section: "financial", icon: BarChart3 },
    { label: "API Integrations", path: "/super-admin/integrations", section: "integrations", icon: SlidersHorizontal },
    { label: "Security", path: "/super-admin/security", section: "security", icon: ShieldCheck },
    { label: "Audit Logs", path: "/super-admin/audit-logs", section: "audit-logs", icon: FileClock },
    { label: "Platform Configuration", path: "/super-admin/platform", section: "platform", icon: Activity },
    { label: "System Settings", path: "/super-admin/system-settings", section: "system-settings", icon: Settings },
  ],
};

export const dashboardStats: Record<DemoRole, { label: string; value: string; change: string }[]> = {
  customer: [{ label: "Saved properties", value: "3", change: "Your private collection" }, { label: "Active enquiries", value: "2", change: "1 sample response" }, { label: "Upcoming viewings", value: "1", change: "Demo appointment" }, { label: "Saved searches", value: "3", change: "Weekly alerts on" }],
  owner: [{ label: "Total properties", value: "6", change: "Sample portfolio" }, { label: "Active listings", value: "4", change: "2 pending review" }, { label: "Pending approval", value: "2", change: "Moderation queue" }, { label: "Total enquiries", value: "28", change: "+12% this month" }, { label: "Property views", value: "4,820", change: "Last 30 days" }],
  agent: [{ label: "Active listings", value: "8", change: "Across 4 provinces" }, { label: "New leads", value: "14", change: "This week" }, { label: "Appointments", value: "5", change: "Next 7 days" }, { label: "Clients", value: "32", change: "Fictional records" }, { label: "Listing views", value: "8,460", change: "Last 30 days" }],
  admin: [{ label: "Total users", value: "2,840", change: "Demo aggregate" }, { label: "Total properties", value: "1,264", change: "Demo aggregate" }, { label: "Active listings", value: "986", change: "78% of inventory" }, { label: "Pending approvals", value: "18", change: "6 need attention" }, { label: "Registered agents", value: "164", change: "12 this month" }, { label: "Registered agencies", value: "42", change: "Across Thailand" }, { label: "Total enquiries", value: "8,429", change: "Demo aggregate" }, { label: "New registrations", value: "86", change: "Last 7 days" }],
  "super-admin": [{ label: "Platform users", value: "2,840", change: "All demo roles" }, { label: "Total listings", value: "1,264", change: "Marketplace sample" }, { label: "Active agents", value: "164", change: "92% verified" }, { label: "Agencies", value: "42", change: "8 provinces" }, { label: "Developers", value: "18", change: "Demo aggregate" }, { label: "Subscriptions", value: "384", change: "Illustrative plans" }, { label: "Platform activity", value: "99.98%", change: "Demo system health" }, { label: "Admin actions", value: "148", change: "Last 30 days" }],
};
