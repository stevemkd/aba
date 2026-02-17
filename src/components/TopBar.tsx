import { Bell, Search, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useOrgRole, OrgRole } from "@/contexts/OrgRoleContext";

export function TopBar() {
  const { orgRole, setOrgRole } = useOrgRole();

  return (
    <header className="h-11 bg-card border-b border-border flex items-center justify-between px-4 shrink-0">
      <div className="flex items-center gap-2 flex-1 max-w-md">
        <Search className="h-3.5 w-3.5 text-muted-foreground" />
        <Input
          placeholder={orgRole === "laboratory" ? "Search tests, samples, patients..." : "Search patients, appointments..."}
          className="h-7 text-xs border-0 bg-muted/50 focus-visible:ring-1"
        />
      </div>
      <div className="flex items-center gap-3">
        {/* Org Role Switcher */}
        <select
          value={orgRole}
          onChange={(e) => setOrgRole(e.target.value as OrgRole)}
          className="h-7 text-xs border rounded px-2 bg-muted/50 text-foreground"
        >
          <option value="both">🏥 Clinic + Laboratory</option>
          <option value="clinic">🏥 Clinic / Hospital</option>
          <option value="laboratory">🔬 Laboratory Only</option>
        </select>

        <button className="relative text-muted-foreground hover:text-foreground transition-colors">
          <Bell className="h-4 w-4" />
          <span className="absolute -top-1 -right-1 h-3 w-3 bg-destructive rounded-full text-[8px] text-destructive-foreground flex items-center justify-center">
            3
          </span>
        </button>
        <div className="flex items-center gap-2 text-xs">
          <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-[10px] font-semibold">
            DR
          </div>
          <span className="text-muted-foreground hidden sm:inline">Dr. Rajesh K.</span>
        </div>
        <button
          type="button"
          className="text-[11px] px-2 py-1 border border-border rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          onClick={() => {
            window.location.href = "/login";
          }}
        >
          Logout
        </button>
      </div>
    </header>
  );
}
