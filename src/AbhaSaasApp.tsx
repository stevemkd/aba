import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Dashboard } from '@/pages/Dashboard';
import ABHARegistration from '@/pages/ABHARegistration';
import ABHAPatientRegistration from '@/pages/ABHAPatientRegistration';
import UpdateABHA from '@/pages/UpdateABHA';
import FindABHA from '@/pages/FindABHA';
import ScanAndShare from '@/pages/ScanAndShare';
import PatientProfile from '@/pages/PatientProfile';
import { AppLayout } from '@/components/AppLayout';
import { Button } from '@/components/ui/button';
import { useOrgRole, OrgRole } from '@/contexts/OrgRoleContext';

type UserRole = 'admin' | 'distributor' | 'clinic' | 'laboratory';

interface TestUser {
  name: string;
  role: UserRole;
  orgRole: OrgRole;
}

const testUsers: TestUser[] = [
  { name: 'Admin User', role: 'admin', orgRole: 'both' },
  { name: 'Distributor User', role: 'distributor', orgRole: 'both' },
  { name: 'Clinic User', role: 'clinic', orgRole: 'clinic' },
  { name: 'Laboratory User', role: 'laboratory', orgRole: 'laboratory' },
];

const LoginPage: React.FC<{ onLogin: (user: TestUser) => void }> = ({ onLogin }) => {
  const navigate = useNavigate();
  const { setOrgRole } = useOrgRole();

  const handleLogin = (user: TestUser) => {
    setOrgRole(user.orgRole);
    onLogin(user);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-md bg-card border border-border rounded-md shadow-sm p-4 space-y-3">
        <div className="space-y-1">
          <h1 className="text-base font-semibold">Sign in to MedCare Console</h1>
          <p className="text-[11px] text-muted-foreground">
            Choose a test user to simulate different roles. You will be redirected to the dashboard after login.
          </p>
        </div>
        <div className="space-y-2 text-[11px]">
          {testUsers.map((user) => (
            <Button
              key={user.name}
              size="sm"
              variant="outline"
              className="w-full h-8 flex items-center justify-between text-xs"
              onClick={() => handleLogin(user)}
            >
              <span className="font-medium">{user.name}</span>
              <span className="text-muted-foreground capitalize">{user.role}</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

const Placeholder: React.FC<{ title: string }> = ({ title }) => (
  <AppLayout>
    <h1 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{title}</h1>
    <p style={{ fontSize: 12 }}>
      This is a placeholder page. You can now build out the full {title.toLowerCase()} workflow here.
    </p>
  </AppLayout>
);

export const AbhaSaasApp: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<TestUser | null>(null);

  return (
    <BrowserRouter>
      {currentUser ? (
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/register-patient" element={<ABHARegistration />} />
          <Route path="/patient-registration" element={<ABHAPatientRegistration />} />
          <Route path="/update-abha" element={<UpdateABHA />} />
          <Route path="/find-abha" element={<FindABHA />} />
          <Route path="/scan-share" element={<ScanAndShare />} />
          <Route path="/patient-profile" element={<PatientProfile />} />
          <Route path="/patients" element={<Placeholder title="Patients" />} />
          <Route path="/appointments" element={<Placeholder title="Appointments" />} />
          <Route path="/organizations" element={<Placeholder title="Organization Types" />} />
          <Route path="/distributors" element={<Placeholder title="Distributors" />} />
          <Route path="/billing" element={<Placeholder title="Billing" />} />
          <Route path="/settings" element={<Placeholder title="Settings" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      ) : (
        <Routes>
          <Route path="/login" element={<LoginPage onLogin={setCurrentUser} />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      )}
    </BrowserRouter>
  );
};
