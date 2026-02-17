import { AppLayout } from "@/components/AppLayout";
import { Search, Filter, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const testOrders = [
  { id: "LAB-2001", patient: "Amit Sharma", abha: "ABHA-1001", tests: "CBC, Lipid Profile", priority: "Urgent", status: "Sample Collected", date: "12 Feb 2026", doctor: "Dr. Rajesh K." },
  { id: "LAB-2002", patient: "Priya Patel", abha: "ABHA-1002", tests: "Thyroid Panel (T3, T4, TSH)", priority: "Normal", status: "In Progress", date: "12 Feb 2026", doctor: "Dr. Anita S." },
  { id: "LAB-2003", patient: "Raj Kumar", abha: "ABHA-1003", tests: "Blood Sugar (Fasting)", priority: "Normal", status: "Report Ready", date: "11 Feb 2026", doctor: "Dr. Meera R." },
  { id: "LAB-2004", patient: "Sunita Devi", abha: "ABHA-1004", tests: "Urine Analysis, Creatinine", priority: "Urgent", status: "Pending Collection", date: "12 Feb 2026", doctor: "Dr. Rajesh K." },
  { id: "LAB-2005", patient: "Vikram Singh", abha: "ABHA-1005", tests: "HbA1c, Liver Function", priority: "Normal", status: "Report Ready", date: "11 Feb 2026", doctor: "Dr. Anita S." },
  { id: "LAB-2006", patient: "Meena Kumari", abha: "ABHA-1006", tests: "Vitamin D, B12, Iron", priority: "Normal", status: "In Progress", date: "12 Feb 2026", doctor: "Dr. Meera R." },
  { id: "LAB-2007", patient: "Deepak Verma", abha: "ABHA-1007", tests: "ECG, Chest X-Ray", priority: "Urgent", status: "Sample Collected", date: "12 Feb 2026", doctor: "Dr. Rajesh K." },
];

const statusClass: Record<string, string> = {
  "Sample Collected": "status-pending",
  "In Progress": "status-pending",
  "Report Ready": "status-completed",
  "Pending Collection": "status-cancelled",
  "Delivered": "status-active",
};

const priorityClass: Record<string, string> = {
  Urgent: "bg-[hsl(var(--destructive)/0.12)] text-[hsl(var(--destructive))]",
  Normal: "bg-[hsl(var(--success)/0.12)] text-[hsl(var(--success))]",
};

const Laboratory = () => {
  return (
    <AppLayout>
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-base font-bold">Laboratory Management</h1>
        <Button size="sm" className="h-7 text-xs gap-1">
          <Plus className="h-3.5 w-3.5" /> New Test Order
        </Button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-3">
        {[
          { label: "Total Orders Today", value: "42", color: "text-primary" },
          { label: "Pending Collection", value: "8", color: "text-destructive" },
          { label: "Samples Collected", value: "12", color: "text-warning" },
          { label: "In Progress", value: "15", color: "text-info" },
          { label: "Reports Ready", value: "7", color: "text-success" },
        ].map((s, i) => (
          <div key={i} className="enterprise-card p-3">
            <div className={`text-lg font-bold ${s.color}`}>{s.value}</div>
            <div className="text-[11px] text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="enterprise-card mb-3">
        <div className="flex items-center gap-2 p-2">
          <div className="flex items-center gap-1.5 flex-1 max-w-xs">
            <Search className="h-3.5 w-3.5 text-muted-foreground" />
            <Input placeholder="Search by patient, test, or lab ID..." className="h-7 text-xs" />
          </div>
          <select className="h-7 text-xs border rounded px-2 bg-background">
            <option>All Status</option>
            <option>Pending Collection</option>
            <option>Sample Collected</option>
            <option>In Progress</option>
            <option>Report Ready</option>
          </select>
          <select className="h-7 text-xs border rounded px-2 bg-background">
            <option>All Priority</option>
            <option>Urgent</option>
            <option>Normal</option>
          </select>
          <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
            <Filter className="h-3 w-3" /> Filter
          </Button>
        </div>
      </div>

      {/* Test Orders Table */}
      <div className="enterprise-card">
        <div className="section-header px-3 pt-3 mx-3">
          <span>Test Orders</span>
          <span className="text-[11px] text-muted-foreground font-normal">Showing {testOrders.length} orders</span>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Lab ID</th>
                <th>Patient</th>
                <th>ABHA ID</th>
                <th>Tests</th>
                <th>Referred By</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {testOrders.map((t) => (
                <tr key={t.id}>
                  <td className="font-medium text-primary">{t.id}</td>
                  <td className="font-medium">{t.patient}</td>
                  <td className="text-muted-foreground">{t.abha}</td>
                  <td className="max-w-[200px] truncate">{t.tests}</td>
                  <td className="text-muted-foreground">{t.doctor}</td>
                  <td>
                    <span className={`status-badge ${priorityClass[t.priority] || ""}`}>{t.priority}</span>
                  </td>
                  <td>
                    <span className={`status-badge ${statusClass[t.status] || ""}`}>{t.status}</span>
                  </td>
                  <td className="text-muted-foreground">{t.date}</td>
                  <td>
                    <Button variant="ghost" size="sm" className="h-6 text-[11px] text-primary">
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
};

export default Laboratory;
