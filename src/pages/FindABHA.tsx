import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import {
    Search,
    AtSign,
    Smartphone,
    CreditCard,
    Hash,
    PauseCircle,
    AlertCircle,
    LayoutGrid,
    Lightbulb,
    CircleCheck,
} from "lucide-react";

const FindABHA = () => {
    const [searchMethod, setSearchMethod] = useState<"id" | "address" | "mobile" | "aadhaar">("mobile");
    const [searchValue, setSearchValue] = useState("");

    return (
        <AppLayout>
            <div className="min-h-full w-full bg-slate-50/50 p-2 md:p-4 rounded-xl">
                <div className="mb-6 md:mb-8 px-1 md:px-0">
                    <h1 className="text-xl md:text-2xl font-bold text-slate-800">Find ABHA</h1>
                    <p className="text-slate-500 text-[11px] md:text-sm">Search for existing ABHA accounts using various identifiers</p>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 min-h-[600px] flex flex-col w-full">
                    <div className="enterprise-card p-6 mb-6">
                        <p className="text-xs font-bold text-slate-700 mb-4 tracking-tight uppercase">Search By</p>
                        <div className="grid grid-cols-4 gap-3 md:gap-4 mb-6">
                            {[
                                { id: 'id', label: 'ABHA Number', icon: Hash },
                                { id: 'address', label: 'ABHA Address', icon: AtSign },
                                { id: 'mobile', label: 'Mobile Number', icon: Smartphone },
                                { id: 'aadhaar', label: 'Aadhaar Number', icon: CreditCard },
                            ].map((item) => (
                                <div
                                    key={item.id}
                                    onClick={() => setSearchMethod(item.id as any)}
                                    className={`p-2 rounded-lg border flex flex-col md:flex-row items-center justify-center md:justify-start gap-2 md:gap-3 cursor-pointer transition-all ${searchMethod === item.id
                                        ? "border-[#1e3a8a] bg-[#1e3a8a]/5 ring-1 ring-[#1e3a8a]"
                                        : "border-slate-200 hover:border-slate-300 bg-white"
                                        }`}
                                >
                                    <item.icon className={`h-3.5 w-3.5 md:h-4 md:w-4 ${searchMethod === item.id ? "text-[#1e3a8a]" : "text-slate-400"}`} />
                                    <span className={`text-[9px] md:text-[11px] font-bold text-center md:text-left ${searchMethod === item.id ? "text-[#1e3a8a]" : "text-slate-600"}`}>
                                        {item.label}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="text-[11px] font-bold text-slate-700 block mb-2">{
                                    searchMethod === 'id' ? 'ABHA Number' :
                                        searchMethod === 'address' ? 'ABHA Address' :
                                            searchMethod === 'mobile' ? 'Mobile Number' : 'Aadhaar Number'
                                }</label>
                                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                                    <div className="flex-1 relative">
                                        <div className="absolute left-3 top-1/2 -translate-y-1/2">
                                            {searchMethod === 'id' && <Hash className="h-4 w-4 text-slate-300" />}
                                            {searchMethod === 'address' && <AtSign className="h-4 w-4 text-slate-300" />}
                                            {searchMethod === 'mobile' && <Smartphone className="h-4 w-4 text-slate-300" />}
                                            {searchMethod === 'aadhaar' && <CreditCard className="h-4 w-4 text-slate-300" />}
                                        </div>
                                        <input
                                            type="text"
                                            placeholder={`Enter detail...`}
                                            className="w-full h-10 pl-10 pr-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] text-sm"
                                            value={searchValue}
                                            onChange={(e) => setSearchValue(e.target.value)}
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            className="flex-1 bg-[#1e3a8a] hover:bg-[#1e3a8a]/90 text-white font-bold h-10 px-8 rounded-lg flex items-center gap-2"
                                        >
                                            <Search className="h-4 w-4" /> Search
                                        </Button>
                                        <Button
                                            variant="outline"
                                            className="flex-1 border-slate-200 text-slate-600 font-bold h-10 px-6 rounded-lg hover:bg-slate-50"
                                            onClick={() => {
                                                setSearchValue("");
                                            }}
                                        >
                                            Clear
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-blue-50/50 border border-blue-100/50 rounded-lg p-3 flex gap-3">
                                <Lightbulb className="h-4 w-4 text-[#1e3a8a] shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-[10px] font-bold text-[#1e3a8a] uppercase tracking-wide mb-1">Quick Tips</p>
                                    <p className="text-[10px] text-slate-500 leading-relaxed">
                                        Enter the 10-digit mobile number registered with the ABHA account
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
                        {[
                            { label: 'Results Found', count: '0', icon: LayoutGrid, color: 'blue' },
                            { label: 'Active', count: '0', icon: CircleCheck, color: 'emerald' },
                            { label: 'Inactive', count: '0', icon: PauseCircle, color: 'orange' },
                            { label: 'Suspended', count: '0', icon: AlertCircle, color: 'red' },
                        ].map((stat) => (
                            <div key={stat.label} className="bg-white border border-slate-100 rounded-xl p-3 md:p-4 flex items-center gap-3 md:gap-4">
                                <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg bg-${stat.color}-50 flex items-center justify-center shrink-0`}>
                                    <stat.icon className={`h-4 w-4 md:h-5 md:w-5 text-${stat.color}-500`} />
                                </div>
                                <div className="overflow-hidden">
                                    <p className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-tight mb-0.5 truncate">{stat.label}</p>
                                    <p className="text-lg md:text-xl font-black text-slate-800 leading-none">{stat.count}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Empty Results State */}
                    <div className="bg-white border border-slate-100 rounded-2xl p-16 flex flex-col items-center justify-center text-center">
                        <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-6">
                            <Search className="h-8 w-8 text-slate-200" />
                        </div>
                        <h3 className="text-base font-bold text-slate-800 mb-2">No records found</h3>
                        <p className="text-sm text-slate-400 mb-8 max-w-sm">
                            No ABHA records match your search criteria. Please try a different search.
                        </p>
                        <Button
                            variant="secondary"
                            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold h-10 px-6 rounded-lg border-none"
                        >
                            Try another search
                        </Button>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};

export default FindABHA;
