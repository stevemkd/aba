import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { OrgRoleProvider } from "@/contexts/OrgRoleContext";
import Index from "./pages/Index";
import ABHARegistration from "./pages/ABHARegistration";
import Appointments from "./pages/Appointments";
import Patients from "./pages/Patients";
import Laboratory from "./pages/Laboratory";
import UpdateABHA from "./pages/UpdateABHA";
import FindABHA from "./pages/FindABHA";
import ScanAndShare from "./pages/ScanAndShare";
import PatientProfile from "./pages/PatientProfile";
import ABHAPatientRegistration from "./pages/ABHAPatientRegistration";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <OrgRoleProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/register-patient" element={<ABHARegistration />} />
            <Route path="/patient-registration" element={<ABHAPatientRegistration />} />
            <Route path="/update-abha" element={<UpdateABHA />} />
            <Route path="/find-abha" element={<FindABHA />} />
            <Route path="/scan-share" element={<ScanAndShare />} />
            <Route path="/patient-profile" element={<PatientProfile />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/laboratory" element={<Laboratory />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </OrgRoleProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
