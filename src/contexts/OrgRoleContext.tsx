import { createContext, useContext, useState, ReactNode } from "react";

export type OrgRole = "clinic" | "laboratory" | "both";

interface OrgRoleContextType {
  orgRole: OrgRole;
  setOrgRole: (role: OrgRole) => void;
  orgName: string;
}

const OrgRoleContext = createContext<OrgRoleContextType | undefined>(undefined);

export function OrgRoleProvider({ children }: { children: ReactNode }) {
  const [orgRole, setOrgRole] = useState<OrgRole>("both");

  const orgName = orgRole === "clinic" ? "MedCare Hospital" : orgRole === "laboratory" ? "MedCare Diagnostics" : "MedCare Healthcare";

  return (
    <OrgRoleContext.Provider value={{ orgRole, setOrgRole, orgName }}>
      {children}
    </OrgRoleContext.Provider>
  );
}

export function useOrgRole() {
  const context = useContext(OrgRoleContext);
  if (!context) throw new Error("useOrgRole must be used within OrgRoleProvider");
  return context;
}
