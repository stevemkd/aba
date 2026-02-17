import React from "react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    UserPlus,
    Search,
    Plus,
    Calendar,
    ChevronDown,
} from "lucide-react";

export const ABHAPatientRegistration: React.FC = () => {
    return (
        <AppLayout>
            <div className="flex flex-col gap-4 max-w-6xl mx-auto w-full">
                {/* Page Header */}
                <div className="flex items-center gap-2 px-1">
                    <UserPlus className="h-4 w-4 text-primary" />
                    <h1 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
                        ABHA Patient Registration
                    </h1>
                </div>

                {/* Search Section */}
                <div className="enterprise-card p-2">
                    <h2 className="text-[11px] font-bold text-slate-800 mb-1.5 px-1 truncate">Search Existing ABHA</h2>
                    <div className="flex items-center gap-2">
                        <div className="flex-1 relative">
                            <Input
                                placeholder="Enter ABHA Number (14-digit) or ABHA Address"
                                className="h-7 pl-3 pr-10 text-[10px]"
                            />
                        </div>
                        <Button size="sm" className="h-7 px-4 text-[10px] bg-[#006699] hover:bg-[#005577] text-white">
                            <Search className="h-3 w-3 mr-2" /> Search
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            className="h-7 px-4 text-[10px] border-slate-200 text-slate-700 hover:bg-slate-50"
                        >
                            <Plus className="h-3 w-3 mr-2 text-primary" /> New Registration
                        </Button>
                    </div>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {/* ABHA Information */}
                    <div className="enterprise-card p-4">
                        <div className="flex items-center gap-2 mb-4 border-b border-slate-50 pb-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-tight">ABHA Information</h3>
                        </div>
                        <div className="space-y-3">
                            <div>
                                <label className="text-[10px] font-semibold text-slate-500 block mb-1">ABHA Number</label>
                                <Input placeholder="XX-XXXX-XXXX-XXXX" className="h-8 text-[11px] bg-slate-50/50" />
                            </div>
                            <div>
                                <label className="text-[10px] font-semibold text-slate-500 block mb-1">ABHA Address</label>
                                <Input placeholder="username@abdm" className="h-8 text-[11px]" />
                            </div>
                            <div>
                                <label className="text-[10px] font-semibold text-slate-500 block mb-1">Health ID</label>
                                <Input placeholder="Auto-generated" className="h-8 text-[11px] bg-slate-50/50" readOnly />
                            </div>
                            <div>
                                <label className="text-[10px] font-semibold text-slate-500 block mb-1">Verification Method</label>
                                <div className="relative">
                                    <select className="w-full h-8 rounded-md border border-input bg-background px-2 text-[11px] appearance-none outline-none focus:border-primary">
                                        <option>Aadhaar OTP</option>
                                    </select>
                                    <ChevronDown className="absolute right-2 top-2 h-4 w-4 text-slate-400 pointer-events-none" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Personal Details */}
                    <div className="enterprise-card p-4">
                        <div className="flex items-center gap-2 mb-4 border-b border-slate-50 pb-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-tight">Personal Details</h3>
                        </div>
                        <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[10px] font-semibold text-slate-500 block mb-1">First Name *</label>
                                    <Input placeholder="First name" className="h-8 text-[11px]" />
                                </div>
                                <div>
                                    <label className="text-[10px] font-semibold text-slate-500 block mb-1">Last Name *</label>
                                    <Input placeholder="Last name" className="h-8 text-[11px]" />
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-3">
                                <div>
                                    <label className="text-[10px] font-semibold text-slate-500 block mb-1">DOB *</label>
                                    <div className="relative">
                                        <Input placeholder="dd/mm/yyyy" className="h-8 text-[11px] pr-8" />
                                        <Calendar className="absolute right-2 top-2 h-3.5 w-3.5 text-slate-400" />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-[10px] font-semibold text-slate-500 block mb-1">Gender *</label>
                                    <div className="relative">
                                        <select className="w-full h-8 rounded-md border border-input bg-background px-2 text-[11px] appearance-none outline-none">
                                            <option>Male</option>
                                            <option>Female</option>
                                            <option>Other</option>
                                        </select>
                                        <ChevronDown className="absolute right-2 top-2 h-4 w-4 text-slate-400" />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-[10px] font-semibold text-slate-500 block mb-1">Blood Group</label>
                                    <div className="relative">
                                        <select className="w-full h-8 rounded-md border border-input bg-background px-2 text-[11px] appearance-none outline-none">
                                            <option>Select</option>
                                        </select>
                                        <ChevronDown className="absolute right-2 top-2 h-4 w-4 text-slate-400" />
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[10px] font-semibold text-slate-500 block mb-1">Mobile *</label>
                                    <Input placeholder="+91 XXXXX XXXXX" className="h-8 text-[11px]" />
                                </div>
                                <div>
                                    <label className="text-[10px] font-semibold text-slate-500 block mb-1">Email</label>
                                    <Input placeholder="email@example.com" className="h-8 text-[11px]" />
                                </div>
                            </div>
                            <div>
                                <label className="text-[10px] font-semibold text-slate-500 block mb-1">Aadhaar Number</label>
                                <Input placeholder="XXXX XXXX XXXX" className="h-8 text-[11px]" />
                            </div>
                        </div>
                    </div>

                    {/* Address & Visit Info */}
                    <div className="enterprise-card p-4">
                        <div className="flex items-center gap-2 mb-4 border-b border-slate-50 pb-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-tight">Address & Visit Info</h3>
                        </div>
                        <div className="space-y-3">
                            <div>
                                <label className="text-[10px] font-semibold text-slate-500 block mb-1">Address Line 1</label>
                                <Input placeholder="House/Flat no, Building" className="h-8 text-[11px]" />
                            </div>
                            <div>
                                <label className="text-[10px] font-semibold text-slate-500 block mb-1">Address Line 2</label>
                                <Input placeholder="Street, Locality" className="h-8 text-[11px]" />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[10px] font-semibold text-slate-500 block mb-1">City / District</label>
                                    <Input placeholder="City" className="h-8 text-[11px]" />
                                </div>
                                <div>
                                    <label className="text-[10px] font-semibold text-slate-500 block mb-1">State</label>
                                    <div className="relative">
                                        <select className="w-full h-8 rounded-md border border-input bg-background px-2 text-[11px] appearance-none outline-none">
                                            <option>Select State</option>
                                        </select>
                                        <ChevronDown className="absolute right-2 top-2 h-4 w-4 text-slate-400" />
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[10px] font-semibold text-slate-500 block mb-1">PIN Code</label>
                                    <Input placeholder="XXXXXX" className="h-8 text-[11px]" />
                                </div>
                                <div>
                                    <label className="text-[10px] font-semibold text-slate-500 block mb-1">Visit Type</label>
                                    <div className="relative">
                                        <select className="w-full h-8 rounded-md border border-input bg-background px-2 text-[11px] appearance-none outline-none">
                                            <option>OPD</option>
                                        </select>
                                        <ChevronDown className="absolute right-2 top-2 h-4 w-4 text-slate-400" />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="text-[10px] font-semibold text-slate-500 block mb-1">Department</label>
                                <div className="relative">
                                    <select className="w-full h-8 rounded-md border border-input bg-background px-2 text-[11px] appearance-none outline-none">
                                        <option>General Medicine</option>
                                    </select>
                                    <ChevronDown className="absolute right-2 top-2 h-4 w-4 text-slate-400" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-2 flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-slate-100 pt-4">
                    <p className="text-[10px] text-slate-500 italic">
                        All fields marked with * are mandatory. ABHA verification is required for final registration.
                    </p>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="h-8 px-4 text-xs border-slate-200 text-slate-700 hover:bg-slate-50">
                            Cancel
                        </Button>
                        <Button variant="outline" size="sm" className="h-8 px-4 text-xs border-slate-200 text-slate-700 hover:bg-slate-50">
                            Save as Draft
                        </Button>
                        <Button size="sm" className="h-8 px-4 text-xs bg-[#006699] hover:bg-[#005577] text-white font-semibold">
                            <span className="flex items-center gap-2">
                                <span className="w-3.5 h-3.5 rounded-full border border-white/30 flex items-center justify-center">
                                    <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                                </span>
                                Verify & Register
                            </span>
                        </Button>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};

export default ABHAPatientRegistration;
