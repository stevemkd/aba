import { useState } from "react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import { useOrgRole } from "@/contexts/OrgRoleContext";
import {
  LayoutDashboard,
  UserPlus,
  CalendarDays,
  Users,
  FileText,
  Stethoscope,
  Building2,
  ChevronLeft,
  ChevronRight,
  Heart,
  ClipboardList,
  FlaskConical,
  TestTubes,
  FileBarChart,
  Package,
  PlusCircle,
  Pencil,
  Search,
  ScanLine,
  UserRound,
} from "lucide-react";

const clinicNavGroups = [
  {
    label: "MAIN",
    items: [
      { title: "Dashboard", url: "/", icon: LayoutDashboard },
    ],
  },
  {
    label: "ABHA SERVICES",
    items: [
      { title: "Generate ABHA", url: "/register-patient", icon: PlusCircle },
      { title: "Update ABHA", url: "/update-abha", icon: Pencil },
      { title: "Find ABHA", url: "/find-abha", icon: Search },
      { title: "Scan & Share", url: "/scan-share", icon: ScanLine },
      { title: "Patient Profile", url: "/patient-profile", icon: UserRound },
    ],
  },
  {
    label: "CLINIC SERVICES",
    items: [
      { title: "ABHA Registration", url: "/patient-registration", icon: UserPlus },
      { title: "Appointments", url: "/appointments", icon: CalendarDays },
    ],
  },
  {
    label: "MANAGEMENT",
    items: [
      { title: "Patients", url: "/patients", icon: Users },
      { title: "Doctors", url: "/doctors", icon: Stethoscope },
      { title: "Departments", url: "/departments", icon: Building2 },
    ],
  },
  {
    label: "LABORATORY",
    items: [
      { title: "Lab Orders", url: "/laboratory", icon: FlaskConical },
      { title: "Test Catalog", url: "/lab/test-catalog", icon: TestTubes },
      { title: "Lab Reports", url: "/lab/reports", icon: FileBarChart },
    ],
  },
  {
    label: "RECORDS",
    items: [
      { title: "Prescriptions", url: "/prescriptions", icon: ClipboardList },
      { title: "Reports", url: "/reports", icon: FileText },
    ],
  },
  {
    label: "ORGANIZATIONS",
    items: [
      { title: "Organization Types", url: "/organizations", icon: Building2 },
      { title: "Distributors", url: "/distributors", icon: Users },
    ],
  },
];

const labNavGroups = [
  {
    label: "MAIN",
    items: [
      { title: "Dashboard", url: "/", icon: LayoutDashboard },
    ],
  },
  {
    label: "ABHA SERVICES",
    items: [
      { title: "Generate ABHA", url: "/register-patient", icon: PlusCircle },
      { title: "Update ABHA", url: "/update-abha", icon: Pencil },
      { title: "Find ABHA", url: "/find-abha", icon: Search },
      { title: "Scan & Share", url: "/scan-share", icon: ScanLine },
      { title: "Patient Profile", url: "/patient-profile", icon: UserRound },
    ],
  },
  {
    label: "LABORATORY",
    items: [
      { title: "Lab Orders", url: "/laboratory", icon: FlaskConical },
      { title: "Test Catalog", url: "/lab/test-catalog", icon: TestTubes },
      { title: "Sample Tracking", url: "/lab/samples", icon: Package },
      { title: "Lab Reports", url: "/lab/reports", icon: FileBarChart },
    ],
  },
  {
    label: "MANAGEMENT",
    items: [
      { title: "Patients", url: "/patients", icon: Users },
    ],
  },
  {
    label: "ORGANIZATIONS",
    items: [
      { title: "Organization Types", url: "/organizations", icon: Building2 },
      { title: "Distributors", url: "/distributors", icon: Users },
    ],
  },
];

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { orgRole, orgName } = useOrgRole();

  const navGroups = orgRole === "laboratory" ? labNavGroups : clinicNavGroups;

  return (
    <aside
      className={`${collapsed ? "w-14" : "w-52"
        } bg-sidebar text-sidebar-foreground flex flex-col border-r border-sidebar-border transition-all duration-200 shrink-0 h-screen sticky top-0`}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 px-3 h-11 border-b border-sidebar-border shrink-0">
        {orgRole === "laboratory" ? (
          <FlaskConical className="h-5 w-5 text-sidebar-primary shrink-0" />
        ) : (
          <Heart className="h-5 w-5 text-sidebar-primary shrink-0" />
        )}
        {!collapsed && (
          <span className="text-sm font-bold text-sidebar-primary-foreground truncate">
            {orgName}
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-2 px-2">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-3">
            {!collapsed && (
              <div className="text-[10px] font-semibold text-sidebar-muted uppercase tracking-wider px-2 mb-1">
                {group.label}
              </div>
            )}
            {group.items.map((item) => {
              const isActive = location.pathname === item.url;
              return (
                <NavLink
                  key={item.url}
                  to={item.url}
                  end
                  className={`flex items-center gap-2 px-2 py-1.5 rounded text-xs transition-colors mb-0.5 ${isActive
                    ? "bg-sidebar-accent text-sidebar-primary"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    }`}
                  activeClassName=""
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span className="truncate">{item.title}</span>}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center h-9 border-t border-sidebar-border text-sidebar-muted hover:text-sidebar-foreground transition-colors"
      >
        {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </button>
    </aside>
  );
}
