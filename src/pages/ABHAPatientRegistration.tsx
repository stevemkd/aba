import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { UserPlus, Search, CheckCircle2 } from "lucide-react";

const ABHARegistration = () => {
    const [step, setStep] = useState<"search" | "form">("search");
    const [abhaSearch, setAbhaSearch] = useState("");

    return (
        <AppLayout>
            <div className="section-header mb-0">
                <div className="flex items-center gap-2">
                    <UserPlus className="h-4 w-4 text-primary" />
                    <span>ABHA Patient Registration</span>
                </div>
            </div>

            {/* ABHA Search */}
            <div className="enterprise-card p-3 mt-3">
                <div className="text-xs font-semibold text-foreground mb-2">Search Existing ABHA</div>
                <div className="flex gap-2">
                    <Input
                        placeholder="Enter ABHA Number (14-digit) or ABHA Address"
                        value={abhaSearch}
                        onChange={(e) => setAbhaSearch(e.target.value)}
                        className="h-8 text-xs flex-1"
                    />
                    <Button size="sm" className="h-8 text-xs px-4" onClick={() => setStep("form")}>
                        <Search className="h-3 w-3 mr-1" /> Search
                    </Button>
                    <Button size="sm" variant="outline" className="h-8 text-xs px-4" onClick={() => setStep("form")}>
                        <UserPlus className="h-3 w-3 mr-1" /> New Registration
                    </Button>
                </div>
            </div>

            {/* Registration Form */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-3 mt-3">
                {/* ABHA Details */}
                <div className="enterprise-card p-3">
                    <div className="text-xs font-semibold text-foreground mb-3 flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        ABHA Information
                    </div>
                    <div className="form-compact space-y-2">
                        <div>
                            <label>ABHA Number</label>
                            <Input placeholder="XX-XXXX-XXXX-XXXX" />
                        </div>
                        <div>
                            <label>ABHA Address</label>
                            <Input placeholder="username@abdm" />
                        </div>
                        <div>
                            <label>Health ID</label>
                            <Input placeholder="Auto-generated" disabled />
                        </div>
                        <div>
                            <label>Verification Method</label>
                            <select className="w-full h-8 text-xs rounded-md border border-input bg-background px-2">
                                <option>Aadhaar OTP</option>
                                <option>Mobile OTP</option>
                                <option>Demographics</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Personal Details */}
                <div className="enterprise-card p-3">
                    <div className="text-xs font-semibold text-foreground mb-3 flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        Personal Details
                    </div>
                    <div className="form-compact space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <label>First Name *</label>
                                <Input placeholder="First name" />
                            </div>
                            <div>
                                <label>Last Name *</label>
                                <Input placeholder="Last name" />
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div>
                                <label>DOB *</label>
                                <Input type="date" />
                            </div>
                            <div>
                                <label>Gender *</label>
                                <select className="w-full h-8 text-xs rounded-md border border-input bg-background px-2">
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div>
                                <label>Blood Group</label>
                                <select className="w-full h-8 text-xs rounded-md border border-input bg-background px-2">
                                    <option>Select</option>
                                    <option>A+</option>
                                    <option>A-</option>
                                    <option>B+</option>
                                    <option>B-</option>
                                    <option>O+</option>
                                    <option>O-</option>
                                    <option>AB+</option>
                                    <option>AB-</option>
                                </select>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <label>Mobile *</label>
                                <Input placeholder="+91 XXXXX XXXXX" />
                            </div>
                            <div>
                                <label>Email</label>
                                <Input placeholder="email@example.com" type="email" />
                            </div>
                        </div>
                        <div>
                            <label>Aadhaar Number</label>
                            <Input placeholder="XXXX XXXX XXXX" />
                        </div>
                    </div>
                </div>

                {/* Address & Contact */}
                <div className="enterprise-card p-3">
                    <div className="text-xs font-semibold text-foreground mb-3 flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-warning" />
                        Address & Visit Info
                    </div>
                    <div className="form-compact space-y-2">
                        <div>
                            <label>Address Line 1</label>
                            <Input placeholder="House/Flat no., Building" />
                        </div>
                        <div>
                            <label>Address Line 2</label>
                            <Input placeholder="Street, Locality" />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <label>City / District</label>
                                <Input placeholder="City" />
                            </div>
                            <div>
                                <label>State</label>
                                <select className="w-full h-8 text-xs rounded-md border border-input bg-background px-2">
                                    <option>Select State</option>
                                    <option>Maharashtra</option>
                                    <option>Karnataka</option>
                                    <option>Tamil Nadu</option>
                                    <option>Delhi</option>
                                    <option>Uttar Pradesh</option>
                                    <option>Others</option>
                                </select>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <label>PIN Code</label>
                                <Input placeholder="XXXXXX" />
                            </div>
                            <div>
                                <label>Visit Type</label>
                                <select className="w-full h-8 text-xs rounded-md border border-input bg-background px-2">
                                    <option>OPD</option>
                                    <option>IPD</option>
                                    <option>Emergency</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label>Department</label>
                            <select className="w-full h-8 text-xs rounded-md border border-input bg-background px-2">
                                <option>General Medicine</option>
                                <option>Cardiology</option>
                                <option>Orthopedics</option>
                                <option>Gynecology</option>
                                <option>Pediatrics</option>
                                <option>ENT</option>
                                <option>Dermatology</option>
                                <option>Neurology</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Bar */}
            <div className="enterprise-card mt-3 p-3 flex items-center justify-between">
                <div className="text-[11px] text-muted-foreground">
                    All fields marked with * are mandatory. ABHA verification is required for final registration.
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="h-8 text-xs">
                        Cancel
                    </Button>
                    <Button variant="outline" size="sm" className="h-8 text-xs">
                        Save as Draft
                    </Button>
                    <Button size="sm" className="h-8 text-xs">
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        Verify & Register
                    </Button>
                </div>
            </div>
        </AppLayout>
    );
};

export default ABHARegistration;
