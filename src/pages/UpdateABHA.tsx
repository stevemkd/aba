import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import {
    ChevronRight,
    ChevronLeft,
    CircleCheck,
    Search,
    ShieldCheck,
    User,
    Check,
    Pencil,
    Info,
    AtSign,
    Smartphone,
    QrCode,
    Calendar,
    Download,
    Printer,
    Plus,
    Camera,
    MapPin,
    Mail,
    Home,
} from "lucide-react";

const steps = [
    { id: 1, title: "Search ABHA", icon: Search },
    { id: 2, title: "Verify OTP", icon: ShieldCheck },
    { id: 3, title: "Update Details", icon: Pencil },
    { id: 4, title: "Complete", icon: Check },
];

const UpdateABHA = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [updateType, setUpdateType] = useState<"mobile" | "email" | "address" | "photo">("mobile");
    const [searchMethod, setSearchMethod] = useState<"id" | "address" | "mobile">("id");
    const [searchValue, setSearchValue] = useState("");
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [mobileNumber, setMobileNumber] = useState("****3210");
    const [formData, setFormData] = useState({
        firstName: "Nima",
        middleName: "",
        lastName: "F.",
        dob: "01/01/1990",
        gender: "male",
        email: "nima@example.com",
        address: "123 Healthcare Ave",
        pincode: "110001",
        state: "Delhi",
        district: "New Delhi",
    });
    const [errors, setErrors] = useState<string | null>(null);

    const handleOtpChange = (index: number, value: string) => {
        if (value.length <= 1 && /^\d*$/.test(value)) {
            const newOtp = [...otp];
            newOtp[index] = value;
            setOtp(newOtp);

            // Auto-focus next input
            if (value.length === 1 && index < 5) {
                const nextInput = document.getElementById(`otp-${index + 1}`);
                nextInput?.focus();
            }
        }
    };

    const isStepValid = () => {
        switch (currentStep) {
            case 1:
                return searchValue.trim() !== "";
            case 2:
                return otp.every((digit) => digit.length === 1);
            case 3:
                return (
                    formData.firstName.trim() !== "" &&
                    formData.lastName.trim() !== "" &&
                    formData.dob.trim() !== "" &&
                    formData.gender !== "" &&
                    formData.address.trim() !== "" &&
                    formData.pincode.length === 6 &&
                    formData.state !== "" &&
                    formData.district.trim() !== ""
                );
            default:
                return true;
        }
    };

    const handleNext = () => {
        if (currentStep === 1 && searchValue.trim() === "") {
            setErrors(`Please enter your ${searchMethod === 'id' ? 'ABHA ID' : searchMethod === 'address' ? 'ABHA Address' : 'Mobile Number'} to search.`);
            return;
        }

        if (isStepValid()) {
            setErrors(null);
            if (currentStep < steps.length) {
                setCurrentStep(currentStep + 1);
            }
        } else {
            setErrors("Please fill all required fields correctly to proceed.");
        }
    };

    const handleBack = () => {
        setErrors(null);
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    return (
        <AppLayout>
            <div className="min-h-full w-full bg-slate-50/50 p-2 md:p-4 rounded-xl">
                <div className="mb-6 md:mb-8 px-1 md:px-0 max-w-5xl mx-auto w-full">
                    <h1 className="text-xl md:text-2xl font-bold text-slate-800">Update ABHA</h1>
                    <p className="text-slate-500 text-[11px] md:text-sm">Search and update existing ABHA profile details</p>
                </div>

                {/* Stepper */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 md:p-6 mb-6 overflow-x-auto scrollbar-hide max-w-5xl mx-auto w-full">
                    <div className="flex items-center justify-between relative w-full min-w-[450px] md:min-w-0">
                        {steps.map((step, index) => (
                            <div key={step.id} className="flex flex-col items-center relative z-10 flex-1">
                                <div
                                    className={`w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-colors ${step.id <= currentStep ? "bg-[#1e3a8a] text-white" : "bg-slate-100 text-slate-400"
                                        }`}
                                >
                                    <step.icon className="h-4 w-4 md:h-5 md:w-5" />
                                </div>
                                <span
                                    className={`mt-2 text-[9px] md:text-[10px] font-medium text-center ${step.id <= currentStep ? "text-slate-700" : "text-slate-400"
                                        }`}
                                >
                                    {step.title}
                                </span>
                                {index < steps.length - 1 && (
                                    <div
                                        className={`absolute top-[18px] md:top-5 left-[calc(50%+18px)] right-[calc(-50%+18px)] h-[1px] md:h-[2px] -z-10 ${step.id < currentStep ? "bg-[#1e3a8a]" : "bg-slate-200"
                                            }`}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Form Content */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 min-h-[500px] flex flex-col w-full relative max-w-5xl mx-auto w-full">
                    {errors && (
                        <div className="mb-6 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm font-bold flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
                            <Info className="h-4 w-4 shrink-0" />
                            {errors}
                        </div>
                    )}

                    {currentStep === 1 && (
                        <div className="flex-1 w-full">
                            <h2 className="text-xl font-bold text-slate-800 mb-1">Search ABHA Profile</h2>
                            <p className="text-slate-500 text-sm mb-10">Enter ABHA ID, ABHA Address, or Mobile Number to find the profile</p>

                            <div className="grid grid-cols-3 gap-3 md:gap-4 mb-8">
                                {/* Search by ABHA ID */}
                                <div
                                    onClick={() => setSearchMethod("id")}
                                    className={`relative p-2 md:p-3 rounded-xl border cursor-pointer transition-all flex flex-col md:flex-row items-center gap-2 md:gap-3 group ${searchMethod === "id" ? "border-[#1e3a8a] bg-[#1e3a8a]/5 ring-1 ring-[#1e3a8a]" : "border-slate-200 hover:border-slate-300 bg-white"
                                        }`}
                                >
                                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                                        <QrCode className="h-4 w-4 md:h-5 md:w-5 text-slate-400" />
                                    </div>
                                    <div className="text-center md:text-left">
                                        <h3 className="text-[10px] md:text-xs font-bold text-slate-800">ABHA ID</h3>
                                        <p className="hidden md:block text-[9px] text-slate-400">14-digit ID</p>
                                    </div>
                                </div>

                                {/* Search by ABHA Address */}
                                <div
                                    onClick={() => setSearchMethod("address")}
                                    className={`relative p-2 md:p-3 rounded-xl border cursor-pointer transition-all flex flex-col md:flex-row items-center gap-2 md:gap-3 group ${searchMethod === "address" ? "border-[#1e3a8a] bg-[#1e3a8a]/5 ring-1 ring-[#1e3a8a]" : "border-slate-200 hover:border-slate-300 bg-white"
                                        }`}
                                >
                                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                                        <AtSign className="h-4 w-4 md:h-5 md:w-5 text-slate-400" />
                                    </div>
                                    <div className="text-center md:text-left">
                                        <h3 className="text-[10px] md:text-xs font-bold text-slate-800">Address</h3>
                                        <p className="hidden md:block text-[9px] text-slate-400">@domain</p>
                                    </div>
                                </div>

                                {/* Search by Mobile */}
                                <div
                                    onClick={() => setSearchMethod("mobile")}
                                    className={`relative p-2 md:p-3 rounded-xl border cursor-pointer transition-all flex flex-col md:flex-row items-center gap-2 md:gap-3 group ${searchMethod === "mobile" ? "border-[#1e3a8a] bg-[#1e3a8a]/5 ring-1 ring-[#1e3a8a]" : "border-slate-200 hover:border-slate-300 bg-white"
                                        }`}
                                >
                                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                                        <Smartphone className="h-4 w-4 md:h-5 md:w-5 text-slate-400" />
                                    </div>
                                    <div className="text-center md:text-left">
                                        <h3 className="text-[10px] md:text-xs font-bold text-slate-800">Mobile</h3>
                                        <p className="hidden md:block text-[9px] text-slate-400">Phone</p>
                                    </div>
                                </div>
                            </div>

                            {/* Logic to show input and button */}
                            <div className="space-y-6 max-w-lg">
                                <div>
                                    <div className="relative">
                                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                        <input
                                            type="text"
                                            placeholder={
                                                searchMethod === "id" ? "Enter 14-digit ABHA ID" :
                                                    searchMethod === "address" ? "Enter ABHA Address (e.g. name@sbx)" :
                                                        "Enter 10-digit mobile number"
                                            }
                                            className="w-full h-10 md:h-11 pl-11 pr-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] text-sm transition-all bg-white font-bold"
                                            value={searchValue}
                                            onChange={(e) => setSearchValue(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <Button
                                    type="button"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleNext();
                                    }}
                                    className="bg-[#1e3a8a] hover:bg-[#1e3a8a]/90 text-white font-bold h-10 md:h-11 px-8 rounded-lg flex items-center gap-2 transition-all shadow-sm"
                                >
                                    <Search className="h-4 w-4" />
                                    Search ABHA
                                </Button>
                            </div>
                        </div>
                    )}

                    {currentStep === 2 && (
                        <div className="flex-1 w-full">
                            <h2 className="text-2xl font-bold text-slate-800 mb-1">Verify OTP</h2>
                            <p className="text-slate-500 text-sm mb-8">Enter the 6-digit OTP sent to your registered mobile number</p>

                            <div className="space-y-8">
                                {/* Success Alert */}
                                <div className="bg-emerald-50/50 border-l-4 border-emerald-500 rounded-r-xl p-4 flex items-center gap-4">
                                    <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                                        <CircleCheck className="h-4 w-4 text-emerald-600" />
                                    </div>
                                    <p className="text-sm font-medium text-slate-700">
                                        OTP sent to mobile number ending with <span className="font-bold">{mobileNumber}</span>
                                    </p>
                                </div>

                                {/* OTP Section */}
                                <div className="mb-4">
                                    <label className="text-xs font-bold text-slate-700 block mb-4 uppercase tracking-wide">Enter OTP *</label>
                                    <div className="flex flex-col gap-3">
                                        <div className="grid grid-cols-6 gap-2 md:gap-3 max-w-sm">
                                            {[0, 1, 2, 3, 4, 5].map((i) => (
                                                <input
                                                    key={i}
                                                    id={`otp-${i}`}
                                                    type="text"
                                                    maxLength={1}
                                                    value={otp[i]}
                                                    onChange={(e) => handleOtpChange(i, e.target.value)}
                                                    className="w-full h-11 md:h-12 text-center text-lg md:text-xl font-bold border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] placeholder:text-slate-200"
                                                    placeholder="-"
                                                />
                                            ))}
                                        </div>
                                        <div className="flex justify-end max-w-sm">
                                            <button className="text-[10px] md:text-xs font-bold text-slate-400 hover:text-[#1e3a8a] transition-colors">
                                                Resend OTP in 13s
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Info Alert */}
                                <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                                        <Info className="h-4 w-4 text-[#1e3a8a]" />
                                    </div>
                                    <div>
                                        <div className="text-xs font-bold text-slate-800 mb-1">Authenticating for Profile Update</div>
                                        <p className="text-[10px] text-slate-600 leading-relaxed">
                                            For security reasons, we need to verify your identity before allowing any changes to your ABHA profile. This OTP is valid for 10 minutes.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {currentStep === 3 && (
                        <div className="flex-1 w-full text-left">
                            <h2 className="text-xl font-bold text-slate-800 mb-1">Update ABHA Profile</h2>
                            <p className="text-slate-500 text-sm mb-6">Select what you want to update and make changes</p>

                            <div className="space-y-6">
                                {/* Profile Preview Card */}
                                <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-4 md:p-6 flex flex-col sm:flex-row items-center gap-4 md:gap-6 text-center sm:text-left">
                                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-[#1e3a8a] flex items-center justify-center bg-white overflow-hidden shrink-0">
                                        <div className="w-full h-full flex items-center justify-center bg-slate-100">
                                            <User className="h-8 w-8 md:h-10 md:w-10 text-slate-300" />
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-0.5">Rajesh Kumar Sharma</h3>
                                        <p className="text-[11px] md:text-sm font-medium text-slate-400 mb-2">ABHA: 91-2345-6789-0123</p>
                                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                                            <span className="px-3 py-1 bg-blue-100 text-[#1e3a8a] text-[10px] md:text-[11px] font-bold rounded-full">
                                                rajesh.kumar@sbx
                                            </span>
                                            <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] md:text-[11px] font-bold rounded-full flex items-center gap-1">
                                                <CircleCheck className="h-3 w-3" />
                                                Verified
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Update Selection Tabs */}
                                <div>
                                    <p className="text-sm font-bold text-slate-700 mb-4">What would you like to update?</p>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
                                        {[
                                            { id: 'mobile', label: 'Mobile', icon: Smartphone },
                                            { id: 'email', label: 'Email', icon: Mail },
                                            { id: 'address', label: 'Address', icon: MapPin },
                                            { id: 'photo', label: 'Photo', icon: Camera },
                                        ].map((item) => (
                                            <div
                                                key={item.id}
                                                onClick={() => setUpdateType(item.id as any)}
                                                className={`p-3 md:p-4 rounded-xl border flex flex-col items-center justify-center gap-2 md:gap-3 cursor-pointer transition-all ${updateType === item.id
                                                    ? "border-[#1e3a8a] bg-[#1e3a8a]/5 ring-1 ring-[#1e3a8a]"
                                                    : "border-slate-200 hover:border-slate-300 bg-white"
                                                    }`}
                                            >
                                                <item.icon className={`h-4 w-4 md:h-5 md:w-5 ${updateType === item.id ? "text-[#1e3a8a]" : "text-slate-400"}`} />
                                                <span className={`text-[10px] md:text-xs font-bold ${updateType === item.id ? "text-[#1e3a8a]" : "text-slate-400"}`}>
                                                    {item.label}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Specific Update Card */}
                                <div className="border border-slate-100 rounded-2xl p-6 bg-white shadow-sm">
                                    <h4 className="text-sm font-bold text-slate-800 mb-6">Update {updateType.charAt(0).toUpperCase() + updateType.slice(1)} Number</h4>

                                    {updateType === 'mobile' && (
                                        <div className="grid grid-cols-2 gap-8">
                                            <div>
                                                <label className="text-xs font-bold text-slate-500 block mb-2">Current Mobile</label>
                                                <input
                                                    type="text"
                                                    disabled
                                                    value="9876543210"
                                                    className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 font-medium"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs font-bold text-slate-500 block mb-2">New Mobile Number <span className="text-red-500">*</span></label>
                                                <input
                                                    type="text"
                                                    placeholder="Enter new mobile number"
                                                    value="9876543210"
                                                    className="w-full h-12 px-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] text-sm font-medium"
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {updateType === 'email' && (
                                        <div className="grid grid-cols-2 gap-8">
                                            <div>
                                                <label className="text-xs font-bold text-slate-500 block mb-2">Current Email</label>
                                                <input
                                                    type="text"
                                                    disabled
                                                    value="rajesh.kumar@example.com"
                                                    className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 font-medium"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs font-bold text-slate-500 block mb-2">New Email Address <span className="text-red-500">*</span></label>
                                                <input
                                                    type="email"
                                                    placeholder="Enter new email address"
                                                    className="w-full h-12 px-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] text-sm font-medium"
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {updateType === 'address' && (
                                        <div className="space-y-6">
                                            <div>
                                                <label className="text-xs font-bold text-slate-500 block mb-2">Current Address</label>
                                                <textarea
                                                    disabled
                                                    rows={2}
                                                    value="123 Healthcare Ave, New Delhi, 110001"
                                                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 font-medium resize-none"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs font-bold text-slate-500 block mb-2">New Address <span className="text-red-500">*</span></label>
                                                <textarea
                                                    placeholder="Enter new complete address"
                                                    rows={3}
                                                    className="w-full p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] text-sm font-medium resize-none"
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {updateType === 'photo' && (
                                        <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl p-12 bg-slate-50/30">
                                            <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4">
                                                <Camera className="h-8 w-8 text-slate-400" />
                                            </div>
                                            <p className="text-sm font-bold text-slate-700 mb-1">Click to upload photo</p>
                                            <p className="text-xs text-slate-400">PNG, JPG up to 2MB</p>
                                            <Button variant="outline" size="sm" className="mt-6 border-slate-200 text-slate-600 font-bold hover:bg-white">
                                                Browse Files
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {currentStep === 4 && (
                        <div className="flex-1 w-full flex flex-col items-center">
                            {/* Success Header */}
                            <div className="flex flex-col items-center text-center mt-4 mb-8">
                                <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mb-6">
                                    <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                                        <Check className="h-8 w-8 text-emerald-600" />
                                    </div>
                                </div>
                                <h2 className="text-2xl font-bold text-slate-800 mb-2">Profile Updated Successfully!</h2>
                                <p className="text-slate-500 text-sm">Your ABHA profile has been updated with the new information</p>
                            </div>

                            {/* Info Summary Card */}
                            <div className="w-full max-w-xl bg-slate-50/50 border border-slate-100 rounded-2xl overflow-hidden mb-10 text-left">
                                <div className="p-6">
                                    <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-100">
                                        <div className="w-16 h-16 rounded-full border-2 border-white shadow-sm flex items-center justify-center bg-white overflow-hidden shrink-0">
                                            <div className="w-full h-full flex items-center justify-center bg-slate-100">
                                                <User className="h-8 w-8 text-slate-300" />
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-800">Rajesh Sharma</h3>
                                            <p className="text-xs font-medium text-slate-400">91-2345-6789-0123</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-400 font-medium tracking-tight">Mobile:</span>
                                            <span className="text-slate-800 font-bold">9876543210</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-400 font-medium tracking-tight">Email:</span>
                                            <span className="text-slate-800 font-bold">rajesh.kumar@email.com</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-400 font-medium tracking-tight">Address:</span>
                                            <span className="text-slate-800 font-bold">New Delhi, Delhi</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Final Action Buttons */}
                            <div className="flex items-center gap-4 w-full justify-center max-w-lg">
                                <Button
                                    onClick={() => {
                                        setSearchValue("");
                                        setCurrentStep(1);
                                    }}
                                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 h-12 font-bold gap-2 rounded-xl border-none"
                                >
                                    <Search className="h-4 w-4" />
                                    Search Another ABHA
                                </Button>
                                <Button
                                    className="flex-1 bg-[#1e3a8a] hover:bg-[#1e3a8a]/90 h-12 font-bold gap-2 text-white rounded-xl shadow-md"
                                >
                                    <Home className="h-4 w-4" />
                                    Go to Dashboard
                                </Button>
                            </div>
                        </div>
                    )}

                    {currentStep < 4 && (
                        <div className="mt-12 flex items-center justify-between border-t border-slate-100 pt-6">
                            <Button
                                type="button"
                                variant="secondary"
                                onClick={handleBack}
                                disabled={currentStep === 1}
                                className="bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold px-8 h-12 rounded-xl flex items-center gap-2 border-none"
                            >
                                <ChevronLeft className="h-4 w-4" />
                                {currentStep === 3 ? "Cancel" : "Back"}
                            </Button>

                            {currentStep > 1 && (
                                <Button
                                    type="button"
                                    onClick={handleNext}
                                    className="bg-[#1e3a8a] hover:bg-[#1e3a8a]/90 text-white font-bold h-12 px-10 rounded-xl flex items-center gap-2 transition-all shadow-md group"
                                >
                                    {currentStep === 3 ? (
                                        <>
                                            <CircleCheck className="h-4 w-4 group-hover:scale-110 transition-transform" />
                                            Save Changes
                                        </>
                                    ) : (
                                        <>
                                            Next
                                            <ChevronRight className="h-4 w-4" />
                                        </>
                                    )}
                                </Button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
};

export default UpdateABHA;
