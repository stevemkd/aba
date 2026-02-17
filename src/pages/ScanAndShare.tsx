import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import {
    QrCode,
    History,
    ChevronRight,
    CircleCheck,
    User,
    Share2,
    Check,
    Info,
    Smartphone,
    LayoutGrid,
    Search,
    Building2,
    MapPin,
    FileBarChart,
    TestTubes,
    ClipboardList,
    FileText,
    PlusCircle,
    Download,
    Pencil,
} from "lucide-react";

const steps = [
    { id: 1, title: "Scan/Enter HIP", icon: QrCode },
    { id: 2, title: "Select Patient", icon: User },
    { id: 3, title: "Share Records", icon: Share2 },
    { id: 4, title: "Complete", icon: Check },
];

const ScanAndShare = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [activeTab, setActiveTab] = useState<"scan" | "history">("scan");
    const [scanMethod, setScanMethod] = useState<"qr" | "id">("qr");
    const [selectedPatient, setSelectedPatient] = useState<string | null>(null);

    const patients = [
        { id: '1', name: "Rajesh Kumar", abha: "91-1234-5678-9012", initials: "RK", color: "orange" },
        { id: '2', name: "Sunita Devi", abha: "91-2345-6789-0123", initials: "SD", color: "orange" },
        { id: '3', name: "Amit Singh", abha: "91-3456-7890-1234", initials: "AS", color: "orange" },
        { id: '4', name: "Priya Sharma", abha: "91-4567-8901-2345", initials: "PS", color: "orange" },
        { id: '5', name: "Mohan Patel", abha: "91-5678-9012-3456", initials: "MP", color: "orange" },
        { id: '6', name: "Anita Reddy", abha: "91-6789-0123-4567", initials: "AR", color: "orange" },
    ];

    const recordTypes = [
        { id: 'pres', label: "Prescriptions", count: 1, icon: FileBarChart },
        { id: 'lab', label: "Lab Reports", count: 1, icon: TestTubes },
        { id: 'dis', label: "Discharge Summaries", count: 1, icon: ClipboardList },
        { id: 'imm', label: "Immunizations", count: 0, icon: Pencil },
    ];

    return (
        <AppLayout>
            <div className="min-h-full w-full bg-slate-50/50 p-2 md:p-4 rounded-xl">
                <div className="mb-6 flex flex-col gap-1 px-1 md:px-0 max-w-5xl mx-auto w-full">
                    <h1 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">Scan & Share</h1>
                    <p className="text-slate-500 text-[11px] md:text-sm">Scan facility QR code or enter HIP ID to share patient health records</p>
                </div>

                {/* Main Tabs */}
                {currentStep === 1 && (
                    <div className="flex items-center gap-2 mb-6 px-1 md:px-0 max-w-5xl mx-auto w-full">
                        <button
                            onClick={() => setActiveTab("scan")}
                            className={`px-3 md:px-4 py-2 rounded-lg text-[10px] md:text-xs font-bold flex items-center gap-2 transition-all ${activeTab === "scan"
                                ? "bg-[#1e3a8a] text-white shadow-md shadow-blue-900/10"
                                : "bg-white text-slate-500 hover:bg-slate-100 border border-slate-200"
                                }`}
                        >
                            <QrCode className="h-3.5 w-3.5" />
                            Scan & Share
                        </button>
                        <button
                            onClick={() => setActiveTab("history")}
                            className={`px-3 md:px-4 py-2 rounded-lg text-[10px] md:text-xs font-bold flex items-center gap-2 transition-all ${activeTab === "history"
                                ? "bg-[#1e3a8a] text-white shadow-md shadow-blue-900/10"
                                : "bg-white text-slate-500 hover:bg-slate-100 border border-slate-200"
                                }`}
                        >
                            <History className="h-3.5 w-3.5" />
                            Share History
                        </button>
                    </div>
                )}

                {/* Stepper */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 md:p-6 mb-6 overflow-x-auto scrollbar-hide max-w-5xl mx-auto w-full">
                    <div className="flex items-center justify-between relative w-full min-w-[500px] md:min-w-0 md:max-w-4xl mx-auto">
                        {steps.map((step, index) => (
                            <div key={step.id} className="flex flex-col items-center relative z-10 flex-1">
                                <div
                                    className={`w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center transition-colors ${step.id <= currentStep ? "bg-[#1e3a8a] text-white" : "bg-slate-100 text-slate-400"
                                        }`}
                                >
                                    {step.id < currentStep ? <Check className="h-3.5 w-3.5 md:h-4 md:w-4" /> : <step.icon className="h-3.5 w-3.5 md:h-4 md:w-4" />}
                                </div>
                                <span
                                    className={`mt-2 text-[9px] md:text-[10px] font-bold text-center tracking-tight ${step.id <= currentStep ? "text-slate-700" : "text-slate-400"
                                        }`}
                                >
                                    {step.title}
                                </span>
                                {index < steps.length - 1 && (
                                    <div
                                        className={`absolute top-[16px] md:top-[18px] left-[calc(50%+16px)] right-[calc(-50%+16px)] h-[1px] -z-10 ${step.id < currentStep ? "bg-emerald-500" : "bg-slate-100"
                                            }`}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Facility Verified Header (Steps 2 & 3) */}
                {currentStep > 1 && currentStep < 4 && (
                    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden mb-6 max-w-5xl mx-auto w-full">
                        <div className="p-4 border-b border-slate-50 flex items-center justify-between bg-emerald-50/20">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center border border-emerald-200 shadow-sm">
                                    <Building2 className="h-4 w-4 text-emerald-600" />
                                </div>
                                <div>
                                    <h2 className="text-sm font-bold text-slate-800">Facility Verified</h2>
                                    <p className="text-[11px] text-slate-400">Healthcare provider details</p>
                                </div>
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400" onClick={() => setCurrentStep(1)}>
                                <History className="h-4 w-4" />
                            </Button>
                        </div>

                        <div className="p-4 bg-slate-50/50 m-4 rounded-xl border border-slate-100">
                            <div className="flex justify-between items-start">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-lg bg-white border border-slate-200 flex items-center justify-center">
                                        <Building2 className="h-6 w-6 text-blue-900" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="text-sm font-bold text-slate-800">LifeCare Diagnostics</h3>
                                            <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[9px] font-bold rounded-full flex items-center gap-1">
                                                <CircleCheck className="h-2.5 w-2.5" /> Verified
                                            </span>
                                        </div>
                                        <p className="text-[10px] text-slate-400 mb-3">Diagnostic Center</p>
                                        <div className="flex items-center gap-6">
                                            <div className="flex flex-col gap-0.5">
                                                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">HIP ID:</span>
                                                <span className="text-[11px] font-bold text-slate-700">IN0410000003</span>
                                            </div>
                                            <div className="flex flex-col gap-0.5">
                                                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Reg:</span>
                                                <span className="text-[11px] font-bold text-slate-700">KA/DIAG/2021/002345</span>
                                            </div>
                                        </div>
                                        <div className="mt-2 flex items-center gap-6">
                                            <div className="flex items-center gap-1">
                                                <MapPin className="h-3 w-3 text-slate-300" />
                                                <span className="text-[10px] text-slate-500">Bangalore, Karnataka</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Smartphone className="h-3 w-3 text-slate-300" />
                                                <span className="text-[10px] text-slate-500">080-41234567</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 1 Content */}
                {currentStep === 1 && (
                    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden mb-6 max-w-5xl mx-auto w-full">
                        <div className="p-4 border-b border-slate-50 flex items-center gap-3 bg-slate-50/30">
                            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center border border-slate-100 shadow-sm">
                                <QrCode className="h-4 w-4 text-[#1e3a8a]" />
                            </div>
                            <div>
                                <h2 className="text-sm font-bold text-slate-800">Identify Healthcare Facility</h2>
                                <p className="text-[11px] text-slate-400">Scan QR code or enter HIP ID manually</p>
                            </div>
                        </div>

                        <div className="p-8">
                            <div className="flex items-center bg-slate-100 p-1 rounded-xl w-full mb-10">
                                <button
                                    onClick={() => setScanMethod("qr")}
                                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-[11px] font-bold transition-all ${scanMethod === "qr" ? "bg-white text-[#1e3a8a] shadow-sm" : "text-slate-500 hover:text-slate-700"
                                        }`}
                                >
                                    <QrCode className="h-3.5 w-3.5" />
                                    Scan QR Code
                                </button>
                                <button
                                    onClick={() => setScanMethod("id")}
                                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-[11px] font-bold transition-all ${scanMethod === "id" ? "bg-white text-[#1e3a8a] shadow-sm" : "text-slate-500 hover:text-slate-700"
                                        }`}
                                >
                                    <LayoutGrid className="h-3.5 w-3.5" />
                                    Enter HIP ID
                                </button>
                            </div>

                            <div className="flex flex-col items-center justify-center">
                                <div className="w-full max-w-sm aspect-square border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/50 flex flex-col items-center justify-center gap-4 mb-8">
                                    <div className="w-16 h-16 rounded-2xl bg-[#1e3a8a]/5 flex items-center justify-center text-[#1e3a8a]">
                                        <QrCode className="h-8 w-8" />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-sm font-bold text-slate-700 mb-1">Ready to Scan</p>
                                        <p className="text-[11px] text-slate-400">Click the button below to start scanning the facility QR code</p>
                                    </div>
                                </div>

                                <Button
                                    className="bg-[#1e3a8a] hover:bg-[#1e3a8a]/90 text-white font-bold h-11 px-10 rounded-xl flex items-center gap-2 shadow-lg shadow-blue-900/20"
                                    onClick={() => setCurrentStep(2)}
                                >
                                    <QrCode className="h-4 w-4" />
                                    Start Scanning
                                </Button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 2 Content: Select Patient */}
                {currentStep === 2 && (
                    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 mb-6 max-w-5xl mx-auto w-full">
                        <div className="flex items-center gap-2 mb-6">
                            <User className="h-4 w-4 text-blue-900" />
                            <h2 className="text-sm font-bold text-slate-800">Select Patient to Share Records</h2>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                            {patients.map((p) => (
                                <div
                                    key={p.id}
                                    onClick={() => {
                                        setSelectedPatient(p.name);
                                        setCurrentStep(3);
                                    }}
                                    className="p-3 md:p-4 rounded-xl border border-slate-100 hover:border-[#1e3a8a]/30 hover:bg-[#1e3a8a]/5 cursor-pointer transition-all flex items-center gap-3 md:gap-4 group"
                                >
                                    <div className={`w-9 h-9 md:w-10 md:h-10 rounded-full bg-orange-500 flex items-center justify-center text-white text-[10px] md:text-xs font-bold shrink-0`}>
                                        {p.initials}
                                    </div>
                                    <div>
                                        <h3 className="text-xs md:text-sm font-bold text-slate-800 mb-0.5 group-hover:text-[#1e3a8a] transition-colors">{p.name}</h3>
                                        <p className="text-[10px] md:text-[11px] text-slate-400 font-medium tracking-tight font-mono">{p.abha}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Step 3 Content: Share Records */}
                {currentStep === 3 && (
                    <div className="space-y-6">
                        {/* Patient Detail Summary */}
                        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 max-w-5xl mx-auto w-full">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-2 text-slate-800">
                                    <User className="h-4 w-4" />
                                    <h2 className="text-sm font-bold">Patient Profile</h2>
                                </div>
                                <button
                                    onClick={() => setCurrentStep(2)}
                                    className="text-[10px] font-bold text-red-500 hover:underline flex items-center gap-1"
                                >
                                    <History className="h-3 w-3" /> Change Patient
                                </button>
                            </div>

                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center text-white text-base font-bold shrink-0">
                                    RK
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold text-slate-800 mb-1">Rajesh Kumar</h3>
                                    <div className="flex items-center gap-3 text-[11px] text-slate-400 font-medium mb-3">
                                        <span>Male, 39 years</span>
                                        <span className="w-1 h-1 rounded-full bg-slate-300" />
                                        <span>Blood Group: O+</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="px-3 py-1 bg-slate-100 text-slate-700 text-[10px] font-bold rounded-full font-mono">
                                            91-1234-5678-9012
                                        </span>
                                        <span className="px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded-full flex items-center gap-1 font-mono">
                                            @ rajesh.kumar@abdm
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Record Type Cards */}
                        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 pb-20 relative max-w-5xl mx-auto w-full">
                            <div className="flex items-center gap-2 mb-6">
                                <FileText className="h-4 w-4 text-blue-900" />
                                <h2 className="text-sm font-bold text-slate-800">Select Records to Share</h2>
                            </div>

                            <div className="grid grid-cols-4 gap-3 md:gap-4 mb-4">
                                {recordTypes.map((rt) => (
                                    <div key={rt.id} className="p-3 md:p-4 border border-slate-100 rounded-xl bg-white hover:border-[#1e3a8a]/20 flex flex-col items-center justify-center gap-2 cursor-pointer group transition-all">
                                        <div className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-white shadow-sm border border-slate-50 flex items-center justify-center text-slate-400 group-hover:text-[#1e3a8a] transition-colors">
                                            <rt.icon className="h-4 w-4 md:h-5 md:w-5" />
                                        </div>
                                        <div className="text-center">
                                            <p className="text-[9px] md:text-[10px] font-bold text-slate-700 mb-0.5">{rt.label}</p>
                                            <p className="text-[8px] md:text-[9px] text-slate-400">{rt.count} records</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Sticky Share Bar */}
                            <div className="absolute bottom-0 left-0 right-0 p-4 bg-[#1e3a8a]/10 border-t border-[#1e3a8a]/10">
                                <Button
                                    className="w-full bg-[#1e3a8a] hover:bg-[#1e3a8a]/90 text-white font-bold h-10 rounded-lg flex items-center justify-center gap-2 tracking-tight"
                                    onClick={() => setCurrentStep(4)}
                                >
                                    <Share2 className="h-4 w-4" />
                                    Share 0 Record Types with LifeCare Diagnostics
                                </Button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 4 Content: Complete */}
                {currentStep === 4 && (
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 pt-12 max-w-5xl mx-auto w-full">
                        <div className="flex flex-col items-center justify-center text-center mb-10">
                            <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center mb-6">
                                <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                                    <Check className="h-6 w-6" />
                                </div>
                            </div>
                            <h2 className="text-2xl font-black text-slate-800 mb-2">Records Shared Successfully!</h2>
                            <p className="text-sm text-slate-500">Health records have been securely shared with the facility</p>
                        </div>

                        {/* Receipt Card */}
                        <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-6 mb-10 text-left">
                            <div className="flex justify-between items-start mb-8 pb-6 border-b border-slate-100">
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Receipt ID</p>
                                    <h3 className="text-lg font-bold text-slate-700">RCP-2026-409836</h3>
                                </div>
                                <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-full flex items-center gap-1 border border-emerald-100">
                                    <CircleCheck className="h-3 w-3" /> Success
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 sm:gap-y-8 gap-x-12">
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-2">Patient</p>
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-[10px] font-bold">RK</div>
                                        <div>
                                            <p className="text-xs font-bold text-slate-700">Rajesh Kumar</p>
                                            <p className="text-[10px] text-slate-400 font-mono">91-1234-5678-9012</p>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-2">Shared With</p>
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-blue-900/5 border border-blue-900/10 flex items-center justify-center text-blue-900">
                                            <Building2 className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-slate-700">LifeCare Diagnostics</p>
                                            <p className="text-[10px] text-slate-400 font-mono">IN0410000003</p>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-2">Records Shared</p>
                                    <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-bold rounded border border-blue-100">
                                        Prescription
                                    </span>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-2">Valid Until</p>
                                    <p className="text-xs font-bold text-slate-700">19 Mar 2026</p>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Actions */}
                        <div className="flex items-center gap-4">
                            <Button
                                variant="outline"
                                className="flex-1 bg-white border-slate-200 text-slate-600 font-bold h-12 rounded-xl flex items-center gap-2"
                                onClick={() => setCurrentStep(2)}
                            >
                                <PlusCircle className="h-4 w-4" /> Share More Records
                            </Button>
                            <Button
                                className="flex-1 bg-[#1e3a8a] hover:bg-[#1e3a8a]/90 text-white font-bold h-12 rounded-xl flex items-center gap-2 shadow-lg shadow-blue-900/10"
                            >
                                <Download className="h-4 w-4" /> Download Receipt
                            </Button>
                        </div>
                    </div>
                )}

                {/* Step 1 How it works (Conditional) */}
                {currentStep === 1 && (
                    <div className="bg-blue-50/40 border border-blue-100/50 rounded-xl p-4 flex gap-4 max-w-5xl mx-auto w-full">
                        <div className="w-8 h-8 rounded-full bg-blue-100/50 flex items-center justify-center text-[#1e3a8a] shrink-0">
                            <Info className="h-4 w-4" />
                        </div>
                        <div className="text-left">
                            <h3 className="text-xs font-bold text-[#1e3a8a] uppercase tracking-wide mb-1">How it works</h3>
                            <ul className="space-y-1">
                                <li className="text-[11px] text-slate-500 flex items-start gap-2">
                                    <span className="w-1 h-1 rounded-full bg-slate-300 mt-1.5 shrink-0" />
                                    Scan the QR code displayed at the healthcare facility reception
                                </li>
                                <li className="text-[11px] text-slate-500 flex items-start gap-2">
                                    <span className="w-1 h-1 rounded-full bg-slate-100 mt-1.5 shrink-0" />
                                    Or ask the facility staff for their HIP ID and enter it manually
                                </li>
                                <li className="text-[11px] text-slate-500 flex items-start gap-2">
                                    <span className="w-1 h-1 rounded-full bg-slate-100 mt-1.5 shrink-0" />
                                    Once verified, you can select patient records to share securely
                                </li>
                            </ul>
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
};

export default ScanAndShare;
