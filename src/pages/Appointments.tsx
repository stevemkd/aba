import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CalendarDays, Plus, Filter, Search } from "lucide-react";

const appointments = [
  { id: "APT-001", time: "09:00 AM", patient: "Amit Sharma", abha: "ABHA-1001", doctor: "Dr. Anita S.", dept: "Cardiology", type: "Follow-up", status: "Completed" },
  { id: "APT-002", time: "09:30 AM", patient: "Priya Patel", abha: "ABHA-1002", doctor: "Dr. Rajesh K.", dept: "Gynecology", type: "New Visit", status: "Completed" },
  { id: "APT-003", time: "10:00 AM", patient: "Raj Kumar", abha: "ABHA-1003", doctor: "Dr. Meera R.", dept: "Orthopedics", type: "Consultation", status: "In Progress" },
  { id: "APT-004", time: "10:30 AM", patient: "Sunita Devi", abha: "ABHA-1004", doctor: "Dr. Anita S.", dept: "ENT", type: "Follow-up", status: "Scheduled" },
  { id: "APT-005", time: "11:00 AM", patient: "Vikram Singh", abha: "ABHA-1005", doctor: "Dr. Rajesh K.", dept: "Neurology", type: "New Visit", status: "Scheduled" },
  { id: "APT-006", time: "11:30 AM", patient: "Meena Kumari", abha: "ABHA-1006", doctor: "Dr. Meera R.", dept: "Dermatology", type: "Check-up", status: "Scheduled" },
  { id: "APT-007", time: "12:00 PM", patient: "Deepak Verma", abha: "ABHA-1007", doctor: "Dr. Anita S.", dept: "Cardiology", type: "Consultation", status: "Confirmed" },
  { id: "APT-008", time: "01:00 PM", patient: "Lakshmi N.", abha: "ABHA-1008", doctor: "Dr. Rajesh K.", dept: "General", type: "Follow-up", status: "Cancelled" },
  { id: "APT-009", time: "02:00 PM", patient: "Ganesh R.", abha: "ABHA-1009", doctor: "Dr. Meera R.", dept: "Pediatrics", type: "New Visit", status: "Scheduled" },
  { id: "APT-010", time: "02:30 PM", patient: "Fatima B.", abha: "ABHA-1010", doctor: "Dr. Anita S.", dept: "Gynecology", type: "Check-up", status: "Scheduled" },
];

const statusClass: Record<string, string> = {
  Completed: "status-completed",
  "In Progress": "status-active",
  Scheduled: "status-pending",
  Confirmed: "status-active",
  Cancelled: "status-cancelled",
};

const Appointments = () => {
  return (
    <AppLayout>
      <div className="section-header mb-0">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-primary" />
          <span>Appointments</span>
          <span className="text-[11px] text-muted-foreground font-normal ml-1">Today, 12 Feb 2026</span>
        </div>
        <Button size="sm" className="h-7 text-xs">
          <Plus className="h-3 w-3 mr-1" /> New Appointment
        </Button>
      </div>

      {/* Filters */}
      <div className="enterprise-card p-2 mt-3 flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 flex-1 min-w-[200px]">
          <Search className="h-3.5 w-3.5 text-muted-foreground" />
          <Input placeholder="Search appointments..." className="h-7 text-xs border-0 bg-transparent" />
        </div>
        <select className="h-7 text-xs rounded border border-input bg-background px-2">
          <option>All Departments</option>
          <option>Cardiology</option>
          <option>Orthopedics</option>
          <option>Gynecology</option>
          <option>General</option>
        </select>
        <select className="h-7 text-xs rounded border border-input bg-background px-2">
          <option>All Status</option>
          <option>Scheduled</option>
          <option>Confirmed</option>
          <option>In Progress</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </select>
        <select className="h-7 text-xs rounded border border-input bg-background px-2">
          <option>All Doctors</option>
          <option>Dr. Anita S.</option>
          <option>Dr. Rajesh K.</option>
          <option>Dr. Meera R.</option>
        </select>
        <Button variant="outline" size="sm" className="h-7 text-xs">
          <Filter className="h-3 w-3 mr-1" /> More Filters
        </Button>
      </div>

      {/* Table */}
      <div className="enterprise-card mt-3 overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              <th>Apt ID</th>
              <th>Time</th>
              <th>Patient</th>
              <th>ABHA ID</th>
              <th>Doctor</th>
              <th>Department</th>
              <th>Type</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a.id}>
                <td className="font-medium">{a.id}</td>
                <td className="text-muted-foreground">{a.time}</td>
                <td className="font-medium">{a.patient}</td>
                <td className="text-primary">{a.abha}</td>
                <td>{a.doctor}</td>
                <td>{a.dept}</td>
                <td>{a.type}</td>
                <td>
                  <span className={`status-badge ${statusClass[a.status] || ""}`}>{a.status}</span>
                </td>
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

      {/* Pagination */}
      <div className="flex items-center justify-between mt-2 text-[11px] text-muted-foreground">
        <span>Showing 1-10 of 38 appointments</span>
        <div className="flex gap-1">
          <Button variant="outline" size="sm" className="h-6 text-[11px] px-2" disabled>Prev</Button>
          <Button variant="outline" size="sm" className="h-6 text-[11px] px-2 bg-primary text-primary-foreground">1</Button>
          <Button variant="outline" size="sm" className="h-6 text-[11px] px-2">2</Button>
          <Button variant="outline" size="sm" className="h-6 text-[11px] px-2">3</Button>
          <Button variant="outline" size="sm" className="h-6 text-[11px] px-2">4</Button>
          <Button variant="outline" size="sm" className="h-6 text-[11px] px-2">Next</Button>
        </div>
      </div>
    </AppLayout>
  );
};

export default Appointments;
