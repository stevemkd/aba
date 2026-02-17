import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Users,
    UserCheck,
    FileText,
    Building2,
    Search,
    Filter,
    Download,
    Eye,
    ChevronLeft,
    ChevronRight,
    MapPin,
    ArrowRight,
    LayoutGrid,
} from "lucide-react";

const stats = [
    { label: "Total Patients", value: "8", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Active Patients", value: "8", icon: UserCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Health Records", value: "22", icon: FileText, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "Linked Facilities", value: "13", icon: Building2, color: "text-orange-600", bg: "bg-orange-50" },
];

const patients = [
    {
        name: "Rajesh Kumar",
        details: "Male, 39 yrs • O+",
        abhaId: "91-1234-5678-9012",
        abhaAddress: "rajesh.kumar@abdm",
        city: "Bangalore",
        state: "Karnataka",
        lastUpdated: "10 Jun 2024",
        status: "Active",
        initials: "RK",
    },
    {
        name: "Sunita Devi",
        details: "Female, 34 yrs • A-",
        abhaId: "91-2345-6789-0123",
        abhaAddress: "sunita.devi@abdm",
        city: "Delhi",
        state: "Delhi",
        lastUpdated: "05 Jun 2024",
        status: "Active",
        initials: "SD",
    },
    {
        name: "Amit Singh",
        details: "Male, 48 yrs • B+",
        abhaId: "91-3456-7890-1234",
        abhaAddress: "amit.singh@abdm",
        city: "Lucknow",
        state: "Uttar Pradesh",
        lastUpdated: "12 Jun 2024",
        status: "Active",
        initials: "AS",
    },
    {
        name: "Priya Sharma",
        details: "Female, 28 yrs • AB+",
        abhaId: "91-4567-8901-2345",
        abhaAddress: "priya.sharma@abdm",
        city: "Kolkata",
        state: "West Bengal",
        lastUpdated: "08 Jun 2024",
        status: "Active",
        initials: "PS",
    },
    {
        name: "Mohan Patel",
        details: "Male, 52 yrs • O-",
        abhaId: "91-5678-9012-3456",
        abhaAddress: "mohan.patel@abdm",
        city: "Ahmedabad",
        state: "Gujarat",
        lastUpdated: "01 Jun 2024",
        status: "Active",
        initials: "MP",
    },
    {
        name: "Anita Reddy",
        details: "Female, 36 yrs • A+",
        abhaId: "91-6789-0123-4567",
        abhaAddress: "anita.reddy@abdm",
        city: "Hyderabad",
        state: "Telangana",
        lastUpdated: "15 Jun 2024",
        status: "Active",
        initials: "AR",
    },
    {
        name: "Vikram Joshi",
        details: "Male, 45 yrs • B-",
        abhaId: "91-7890-1234-5678",
        abhaAddress: "vikram.joshi@abdm",
        city: "Pune",
        state: "Maharashtra",
        lastUpdated: "18 Jun 2024",
        status: "Active",
        initials: "VJ",
    },
    {
        name: "Lakshmi Nair",
        details: "Female, 42 yrs • O+",
        abhaId: "91-8091-2345-6789",
        abhaAddress: "lakshmi.nair@abdm",
        city: "Kochi",
        state: "Kerala",
        lastUpdated: "20 Jun 2024",
        status: "Active",
        initials: "LN",
    },
];

const PatientProfile = () => {
    const [searchTab, setSearchTab] = useState("abha-id");

    return (
        <AppLayout>
            <div className="w-full bg-slate-50/30 p-2 md:p-4 rounded-xl min-h-full">
                <div className="max-w-6xl mx-auto w-full flex flex-col gap-6">
                    {/* Header */}
                    <div className="mb-6 px-1 md:px-0">
                        <h1 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">Patient Profile</h1>
                        <p className="text-slate-500 text-[11px] md:text-sm">Search and view patient profiles with ABHA details and health records</p>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-4 gap-3 md:gap-4 mb-6">
                        {stats.map((stat, i) => (
                            <div key={i} className="bg-white p-3 md:p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center gap-2 md:gap-3 transition-all hover:border-[#1e3a8a]/20">
                                <div className={`${stat.bg} w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center shrink-0`}>
                                    <stat.icon className={`h-5 w-5 md:h-6 md:w-6 ${stat.color}`} />
                                </div>
                                <div className="text-center">
                                    <p className="text-[10px] md:text-[11px] font-bold text-slate-400 uppercase tracking-tight mb-1">{stat.label}</p>
                                    <p className="text-xl md:text-2xl font-black text-slate-800 leading-none">{stat.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Search Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 mb-6">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100 shadow-sm">
                                <Search className="h-4 w-4 text-blue-900" />
                            </div>
                            <h2 className="text-sm font-bold text-slate-800 uppercase tracking-tight">Search Patient</h2>
                        </div>

                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-2">
                                {["ABHA ID", "ABHA Address", "Mobile", "Name"].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setSearchTab(tab.toLowerCase().replace(" ", "-"))}
                                        className={`px-4 py-1.5 rounded-lg text-[11px] font-bold transition-all ${searchTab === tab.toLowerCase().replace(" ", "-")
                                            ? "bg-blue-900 text-white shadow-md shadow-blue-900/10"
                                            : "bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-200/60"
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>

                            <div className="flex flex-col sm:flex-row gap-2">
                                <div className="relative flex-1">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <Input
                                        className="pl-10 h-10 md:h-11 bg-slate-50/50 border-slate-200 text-[11px] md:text-xs font-medium placeholder:text-slate-400"
                                        placeholder="Enter search detail..."
                                    />
                                </div>
                                <Button className="h-10 md:h-11 px-6 md:px-8 bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs rounded-lg gap-2 shrink-0">
                                    <Search className="h-4 w-4" />
                                    Search
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Filters and Search Table */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between mb-4 gap-3 md:gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                            <Input
                                className="h-10 pl-9 bg-white border-slate-200 text-xs text-slate-600 rounded-lg"
                                placeholder="Search patients..."
                            />
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" className="flex-1 sm:flex-none h-10 border-slate-200 text-slate-500 text-[11px] font-bold gap-2 px-4 rounded-lg">
                                <Filter className="h-3.5 w-3.5" />
                                Filters
                            </Button>
                            <Button variant="outline" className="flex-1 sm:flex-none h-10 border-slate-200 text-slate-500 text-[11px] font-bold gap-2 px-4 rounded-lg">
                                <Download className="h-3.5 w-3.5" />
                                Export
                            </Button>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden mb-6">
                        <div className="p-4 border-b border-slate-50 flex items-center bg-slate-50/30">
                            <h2 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">Recent Patients</h2>
                        </div>

                        <div className="overflow-x-auto scrollbar-hide">
                            <table className="w-full text-left min-w-[700px] md:min-w-0">
                                <thead>
                                    <tr className="border-b border-slate-50 bg-slate-50/10">
                                        <th className="px-4 md:px-6 py-3 text-[10px] font-black text-slate-400 uppercase tracking-tighter">Patient</th>
                                        <th className="px-4 md:px-6 py-3 text-[10px] font-black text-slate-400 uppercase tracking-tighter">ABHA Details</th>
                                        <th className="px-4 md:px-6 py-3 text-[10px] font-black text-slate-400 uppercase tracking-tighter">Location</th>
                                        <th className="px-4 md:px-6 py-3 text-[10px] font-black text-slate-400 uppercase tracking-tighter">Last Updated</th>
                                        <th className="px-4 md:px-6 py-3 text-[10px] font-black text-slate-400 uppercase tracking-tighter text-center">Status</th>
                                        <th className="px-4 md:px-6 py-3 text-[10px] font-black text-slate-400 uppercase tracking-tighter text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {patients.map((p, i) => (
                                        <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors group">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 rounded-full bg-orange-500 flex items-center justify-center text-white text-[11px] font-black shrink-0">
                                                        {p.initials}
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-bold text-slate-800 group-hover:text-blue-900 transition-colors">{p.name}</p>
                                                        <p className="text-[10px] text-slate-400 font-medium tracking-tight whitespace-nowrap">{p.details}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div>
                                                    <p className="text-[11px] font-bold text-slate-700 font-mono mb-0.5">{p.abhaId}</p>
                                                    <p className="text-[10px] text-slate-400 font-medium">{p.abhaAddress}</p>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div>
                                                    <p className="text-[11px] font-bold text-slate-700 mb-0.5">{p.city}</p>
                                                    <p className="text-[10px] text-slate-400 font-medium">{p.state}</p>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-[11px] font-bold text-slate-700">{p.lastUpdated}</span>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 text-[9px] font-black rounded-full border border-emerald-100 uppercase tracking-tighter">
                                                    {p.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-blue-900 hover:bg-blue-50 rounded-lg">
                                                    <Eye className="h-4 w-4" />
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="px-4 md:px-6 py-3 border-t border-slate-50 bg-slate-50/20 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Showing 1 - 8 of 8</span>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1">
                                    <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-300 pointer-events-none">
                                        <ChevronLeft className="h-4 w-4" />
                                    </Button>
                                    <Button className="h-7 w-7 p-0 bg-blue-900 border-none text-white text-[11px] font-bold rounded-lg shadow-sm">1</Button>
                                    <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-300 pointer-events-none">
                                        <ChevronRight className="h-4 w-4" />
                                    </Button>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="h-7 px-2 bg-white border border-slate-200 rounded-lg flex items-center gap-2 cursor-pointer shadow-sm">
                                        <span className="text-[10px] font-bold text-slate-700">10</span>
                                        <ChevronRight className="h-3 w-3 text-slate-400 rotate-90" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};

export default PatientProfile;
