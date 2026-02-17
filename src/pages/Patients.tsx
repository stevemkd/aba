import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, Plus, Search, Download } from "lucide-react";

const patients = [
  { id: "ABHA-1001", name: "Amit Sharma", age: 34, gender: "M", mobile: "9876543210", city: "Mumbai", lastVisit: "12 Feb 2026", visits: 5, status: "Active" },
  { id: "ABHA-1002", name: "Priya Patel", age: 28, gender: "F", mobile: "9876543211", city: "Delhi", lastVisit: "11 Feb 2026", visits: 3, status: "Active" },
  { id: "ABHA-1003", name: "Raj Kumar", age: 52, gender: "M", mobile: "9876543212", city: "Bangalore", lastVisit: "10 Feb 2026", visits: 8, status: "Active" },
  { id: "ABHA-1004", name: "Sunita Devi", age: 41, gender: "F", mobile: "9876543213", city: "Chennai", lastVisit: "09 Feb 2026", visits: 2, status: "Inactive" },
  { id: "ABHA-1005", name: "Vikram Singh", age: 65, gender: "M", mobile: "9876543214", city: "Pune", lastVisit: "08 Feb 2026", visits: 12, status: "Active" },
  { id: "ABHA-1006", name: "Meena Kumari", age: 38, gender: "F", mobile: "9876543215", city: "Hyderabad", lastVisit: "07 Feb 2026", visits: 4, status: "Active" },
  { id: "ABHA-1007", name: "Deepak Verma", age: 45, gender: "M", mobile: "9876543216", city: "Jaipur", lastVisit: "06 Feb 2026", visits: 6, status: "Active" },
  { id: "ABHA-1008", name: "Lakshmi N.", age: 32, gender: "F", mobile: "9876543217", city: "Kolkata", lastVisit: "05 Feb 2026", visits: 1, status: "Active" },
];

const statusClass: Record<string, string> = {
  Active: "status-active",
  Inactive: "status-cancelled",
};

const Patients = () => {
  return (
    <AppLayout>
      <div className="section-header mb-0">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-primary" />
          <span>Patient Directory</span>
          <span className="text-[11px] text-muted-foreground font-normal ml-1">2,847 total</span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="h-7 text-xs">
            <Download className="h-3 w-3 mr-1" /> Export
          </Button>
          <Button size="sm" className="h-7 text-xs" asChild>
            <a href="/register-patient">
              <Plus className="h-3 w-3 mr-1" /> Register Patient
            </a>
          </Button>
        </div>
      </div>

      <div className="enterprise-card p-2 mt-3 flex items-center gap-2">
        <Search className="h-3.5 w-3.5 text-muted-foreground" />
        <Input placeholder="Search by name, ABHA ID, mobile..." className="h-7 text-xs border-0 bg-transparent flex-1" />
        <select className="h-7 text-xs rounded border border-input bg-background px-2">
          <option>All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>

      <div className="enterprise-card mt-3 overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              <th>ABHA ID</th>
              <th>Patient Name</th>
              <th>Age/Gender</th>
              <th>Mobile</th>
              <th>City</th>
              <th>Last Visit</th>
              <th>Total Visits</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id}>
                <td className="font-medium text-primary">{p.id}</td>
                <td className="font-medium">{p.name}</td>
                <td>{p.age}/{p.gender}</td>
                <td>{p.mobile}</td>
                <td>{p.city}</td>
                <td className="text-muted-foreground">{p.lastVisit}</td>
                <td className="text-center">{p.visits}</td>
                <td><span className={`status-badge ${statusClass[p.status]}`}>{p.status}</span></td>
                <td>
                  <div className="flex gap-1">
                    <button className="text-[11px] text-primary hover:underline">View</button>
                    <span className="text-border">|</span>
                    <button className="text-[11px] text-primary hover:underline">Edit</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
};

export default Patients;
