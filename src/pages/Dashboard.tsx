import React from 'react';
import { AppLayout } from '@/components/AppLayout';
import { KpiCard } from '@/components/KpiCard';
import {
  Users,
  CalendarDays,
  UserPlus,
  IndianRupee,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
} from 'lucide-react';

const recentPatients = [
  { id: 'ABHA-1001', name: 'Amit Sharma', age: 34, gender: 'M', dept: 'Cardiology', status: 'Active', time: '10:30 AM' },
  { id: 'ABHA-1002', name: 'Priya Patel', age: 28, gender: 'F', dept: 'Gynecology', status: 'Pending', time: '10:15 AM' },
  { id: 'ABHA-1003', name: 'Raj Kumar', age: 52, gender: 'M', dept: 'Orthopedics', status: 'Completed', time: '09:45 AM' },
  { id: 'ABHA-1004', name: 'Sunita Devi', age: 41, gender: 'F', dept: 'ENT', status: 'Active', time: '09:30 AM' },
  { id: 'ABHA-1005', name: 'Vikram Singh', age: 65, gender: 'M', dept: 'Neurology', status: 'Cancelled', time: '09:00 AM' },
  { id: 'ABHA-1006', name: 'Meena Kumari', age: 38, gender: 'F', dept: 'Dermatology', status: 'Active', time: '08:45 AM' },
];

const todayAppointments = [
  { time: '11:00 AM', patient: 'Ramesh G.', doctor: 'Dr. Anita S.', dept: 'Cardiology', type: 'Follow-up', status: 'Scheduled' },
  { time: '11:30 AM', patient: 'Kavita M.', doctor: 'Dr. Rajesh K.', dept: 'General', type: 'New Visit', status: 'Scheduled' },
  { time: '12:00 PM', patient: 'Suresh P.', doctor: 'Dr. Meera R.', dept: 'Orthopedics', type: 'Consultation', status: 'Scheduled' },
  { time: '01:00 PM', patient: 'Lakshmi N.', doctor: 'Dr. Anita S.', dept: 'Cardiology', type: 'Check-up', status: 'Confirmed' },
  { time: '02:00 PM', patient: 'Deepak V.', doctor: 'Dr. Rajesh K.', dept: 'Pulmonology', type: 'Follow-up', status: 'Scheduled' },
];

const statusClass: Record<string, string> = {
  Active: 'status-active',
  Pending: 'status-pending',
  Completed: 'status-completed',
  Cancelled: 'status-cancelled',
  Scheduled: 'status-pending',
  Confirmed: 'status-active',
};

export const Dashboard: React.FC = () => {
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto w-full flex flex-col gap-3">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
          <KpiCard icon={Users} title="Total Patients" value="2,847" change="+12 today" changeType="positive" />
          <KpiCard icon={CalendarDays} title="Today's Appointments" value="38" change="5 pending" changeType="neutral" />
          <KpiCard icon={UserPlus} title="ABHA Registrations" value="1,256" change="+8 this week" changeType="positive" />
          <KpiCard icon={IndianRupee} title="Today's Revenue" value="₹1,24,500" change="+18% vs yesterday" changeType="positive" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-3">
          <div className="xl:col-span-2 enterprise-card">
            <div className="section-header px-3 pt-3 mx-3">
              <span>Recent Patients</span>
              <button className="text-[11px] text-primary hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ABHA ID</th>
                    <th>Patient Name</th>
                    <th>Age/Gender</th>
                    <th>Department</th>
                    <th>Status</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {recentPatients.map((p) => (
                    <tr key={p.id}>
                      <td className="font-medium text-primary">{p.id}</td>
                      <td className="font-medium">{p.name}</td>
                      <td>
                        {p.age}/{p.gender}
                      </td>
                      <td>{p.dept}</td>
                      <td>
                        <span className={`status-badge ${statusClass[p.status] || ''}`}>{p.status}</span>
                      </td>
                      <td className="text-muted-foreground">{p.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="enterprise-card">
            <div className="section-header px-3 pt-3 mx-3">
              <span>Today's Schedule</span>
              <button className="text-[11px] text-primary hover:underline">View All</button>
            </div>
            <div className="px-3 pb-3 space-y-2">
              {todayAppointments.map((a, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 p-2 rounded bg-muted/40 hover:bg-muted/70 transition-colors"
                >
                  <div className="text-[11px] text-muted-foreground font-medium w-16 shrink-0 pt-0.5">
                    <Clock className="h-3 w-3 inline mr-1" />
                    {a.time}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium truncate">{a.patient}</div>
                    <div className="text-[11px] text-muted-foreground truncate">
                      {a.doctor} · {a.dept}
                    </div>
                  </div>
                  <span className={`status-badge shrink-0 ${statusClass[a.status] || ''}`}>
                    {a.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
          <div className="enterprise-card p-3 flex items-center gap-3">
            <div className="h-8 w-8 rounded bg-success/10 flex items-center justify-center">
              <CheckCircle2 className="h-4 w-4 text-success" />
            </div>
            <div>
              <div className="text-lg font-bold">24</div>
              <div className="text-[11px] text-muted-foreground">Completed Today</div>
            </div>
          </div>
          <div className="enterprise-card p-3 flex items-center gap-3">
            <div className="h-8 w-8 rounded bg-warning/10 flex items-center justify-center">
              <AlertCircle className="h-4 w-4 text-warning" />
            </div>
            <div>
              <div className="text-lg font-bold">5</div>
              <div className="text-[11px] text-muted-foreground">Pending Review</div>
            </div>
          </div>
          <div className="enterprise-card p-3 flex items-center gap-3">
            <div className="h-8 w-8 rounded bg-destructive/10 flex items-center justify-center">
              <XCircle className="h-4 w-4 text-destructive" />
            </div>
            <div>
              <div className="text-lg font-bold">2</div>
              <div className="text-[11px] text-muted-foreground">Cancelled</div>
            </div>
          </div>
          <div className="enterprise-card p-3 flex items-center gap-3">
            <div className="h-8 w-8 rounded bg-info/10 flex items-center justify-center">
              <Users className="h-4 w-4 text-info" />
            </div>
            <div>
              <div className="text-lg font-bold">12</div>
              <div className="text-[11px] text-muted-foreground">In OPD Queue</div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};
