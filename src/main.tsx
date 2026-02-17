import { createRoot } from "react-dom/client";
import { AbhaSaasApp } from "./AbhaSaasApp";
import { OrgRoleProvider } from "./contexts/OrgRoleContext";
import "./index.css";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <OrgRoleProvider>
    <AbhaSaasApp />
  </OrgRoleProvider>
);
