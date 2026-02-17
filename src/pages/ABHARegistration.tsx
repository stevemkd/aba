import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import {
  ChevronRight,
  ChevronLeft,
  CircleCheck,
  FileText,
  ShieldCheck,
  User,
  AtSign,
  Download,
  CreditCard,
  Eye,
  EyeOff,
  RefreshCw,
  Info,
  MessageSquare,
  Calendar,
  Printer,
  Plus,
  QrCode,
  Check,
} from "lucide-react";

const steps = [
  { id: 1, title: "Select Method", icon: CircleCheck },
  { id: 2, title: "Consent", icon: FileText },
  { id: 3, title: "Authentication", icon: ShieldCheck },
  { id: 4, title: "Details", icon: User },
  { id: 5, title: "ABHA Address", icon: AtSign },
  { id: 6, title: "Download", icon: Download },
];

const ABHARegistration = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [method, setMethod] = useState<"aadhaar" | "dl" | null>("aadhaar");

  // Step 2 State
  const [aadhaar, setAadhaar] = useState(["", "", ""]);
  const [showAadhaar, setShowAadhaar] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [authType, setAuthType] = useState<"otp" | "face">("otp");
  const [captchaInput, setCaptchaInput] = useState("");

  // Step 3 State
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [mobileNumber, setMobileNumber] = useState("");
  const [countryCode, setCountryCode] = useState("+91");

  // Step 4 State
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    dob: "",
    gender: "",
    email: "",
    address: "",
    pincode: "",
    state: "",
    district: "",
  });

  // Step 5 State
  const [abhaAddress, setAbhaAddress] = useState("");
  const [addressSuffix, setAddressSuffix] = useState("@sbx");

  const [errors, setErrors] = useState<string | null>(null);

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return method !== null;
      case 2:
        return (
          aadhaar.every((part) => part.length === 4) &&
          agreed &&
          captchaInput === "14"
        );
      case 3:
        return (
          otp.every((digit) => digit.length === 1) &&
          mobileNumber.length === 10
        );
      case 4:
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
      case 5:
        return abhaAddress.length >= 4;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (isStepValid()) {
      setErrors(null);
      if (currentStep < steps.length) {
        setCurrentStep(currentStep + 1);
      }
    } else {
      setErrors("Please fill all required fields correctly to proceed.");
    }
  };

  const resetFlow = () => {
    setCurrentStep(1);
    setAadhaar(["", "", ""]);
    setAgreed(false);
    setCaptchaInput("");
    setOtp(["", "", "", "", "", ""]);
    setMobileNumber("");
    setAbhaAddress("");
    setFormData({
      firstName: "",
      middleName: "",
      lastName: "",
      dob: "",
      gender: "",
      email: "",
      address: "",
      pincode: "",
      state: "",
      district: "",
    });
    setErrors(null);
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setErrors(null);
      setCurrentStep(currentStep - 1);
    }
  };

  const handleAadhaarChange = (index: number, value: string) => {
    if (value.length <= 4 && /^\d*$/.test(value)) {
      const newAadhaar = [...aadhaar];
      newAadhaar[index] = value;
      setAadhaar(newAadhaar);

      // Auto-focus next input
      if (value.length === 4 && index < 2) {
        const nextInput = document.getElementById(`aadhaar-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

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

  return (
    <AppLayout>
      <div className="min-h-full bg-slate-50/50 p-2 md:p-4 rounded-xl">
        <div className="mb-6 md:mb-8 px-1 md:px-0 max-w-5xl mx-auto w-full">
          <h1 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">Generate ABHA</h1>
          <p className="text-slate-500 text-[11px] md:text-sm">Create a new Ayushman Bharat Health Account</p>
        </div>

        {/* Stepper */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 md:p-6 mb-6 overflow-x-auto scrollbar-hide max-w-5xl mx-auto w-full">
          <div className="flex items-center justify-between relative w-full min-w-[550px] md:min-w-0">
            {steps.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center relative z-10 flex-1">
                <div
                  className={`w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-colors ${step.id <= currentStep
                    ? "bg-[#1e3a8a] text-white"
                    : "bg-slate-100 text-slate-400"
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
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 min-h-[500px] flex flex-col w-full max-w-5xl mx-auto relative">
          {errors && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm font-bold flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
              <Info className="h-4 w-4 shrink-0" />
              {errors}
            </div>
          )}
          {currentStep === 1 && (
            <div className="flex-1">
              <h2 className="text-xl font-bold text-slate-800 mb-1">Choose Creation Method</h2>
              <p className="text-slate-500 text-sm mb-8">Select how you want to create your ABHA account</p>

              <div className="grid grid-cols-2 gap-4 md:gap-6 max-w-3xl mx-auto">
                {/* Aadhaar Card */}
                <div
                  onClick={() => setMethod("aadhaar")}
                  className={`relative p-4 md:p-6 rounded-2xl border-2 cursor-pointer transition-all flex flex-col items-center text-center group ${method === "aadhaar"
                    ? "border-[#1e3a8a] bg-blue-50/30"
                    : "border-slate-100 hover:border-slate-200"
                    }`}
                >
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center mb-3 md:mb-4 transition-colors ${method === "aadhaar" ? "bg-blue-100" : "bg-slate-50"
                    }`}>
                    <CreditCard className={`h-5 w-5 md:h-6 md:w-6 ${method === "aadhaar" ? "text-[#1e3a8a]" : "text-slate-400"
                      }`} />
                  </div>
                  <h3 className="text-sm md:text-base font-bold text-slate-800 mb-1">Create Using Aadhaar</h3>
                  <p className="text-slate-500 text-[10px] md:text-xs">Use your 12-digit Aadhaar number</p>
                </div>

                {/* DL Card */}
                <div
                  className="relative p-4 md:p-6 rounded-2xl border-2 border-slate-100 bg-slate-50/50 flex flex-col items-center text-center opacity-70"
                >
                  <div className="absolute top-2 right-2 bg-orange-100 text-orange-600 text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                    Soon
                  </div>
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-slate-100 flex items-center justify-center mb-3 md:mb-4">
                    <CircleCheck className="h-5 w-5 md:h-6 md:w-6 text-slate-300" />
                  </div>
                  <h3 className="text-sm md:text-base font-bold text-slate-400 mb-1">Create Using DL</h3>
                  <p className="text-slate-400 text-[10px] md:text-xs">Use your Driving License</p>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-slate-800 mb-1">Consent Collection</h2>
              <p className="text-slate-500 text-sm mb-8">Please provide your consent and Aadhaar details to proceed</p>

              <div className="space-y-6">
                {/* Aadhaar Input Section */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-2 uppercase tracking-wide">Enter Aadhaar Number *</label>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 grid grid-cols-3 gap-3 md:gap-4">
                      {[0, 1, 2].map((i) => (
                        <div key={i} className="relative">
                          <input
                            id={`aadhaar-${i}`}
                            type={showAadhaar ? "text" : "password"}
                            value={aadhaar[i]}
                            onChange={(e) => handleAadhaarChange(i, e.target.value)}
                            placeholder="...."
                            className="w-full h-11 text-center text-base font-bold border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] tracking-widest placeholder:text-slate-300"
                          />
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => setShowAadhaar(!showAadhaar)}
                      className="p-3 border border-slate-200 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
                    >
                      {showAadhaar ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-2 uppercase tracking-wide">Terms and Conditions *</label>
                  <div className="border border-slate-200 rounded-lg bg-slate-50/50 p-4 h-auto mb-3">
                    <h4 className="text-xs font-bold text-slate-700 mb-2">ABHA Creation Terms</h4>
                    <ul className="text-xs text-slate-600 space-y-2 list-disc pl-4">
                      <li>I authorize the National Health Authority (NHA) to use my Aadhaar details for authentication.</li>
                      <li>I understand that my ABHA number will be used to uniquely identify me in the healthcare ecosystem.</li>
                      <li>I consent to the collection and processing of my personal health information as per ABDM guidelines.</li>
                      <li>I acknowledge that I can update or delete my ABHA account at any time through authorized channels.</li>
                      <li>I agree to receive communications related to my ABHA account on my registered mobile number and email.</li>
                    </ul>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-300 text-[#1e3a8a] focus:ring-[#1e3a8a]"
                    />
                    <span className="text-xs text-slate-600 group-hover:text-slate-900 transition-colors">I have read and agree to the terms and conditions *</span>
                  </label>
                </div>

                {/* Authentication Type */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-2 uppercase tracking-wide">Authentication Type *</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                    <div
                      onClick={() => setAuthType("otp")}
                      className={`p-3 md:p-4 border rounded-xl flex items-center gap-3 md:gap-4 cursor-pointer transition-all ${authType === "otp" ? "border-[#1e3a8a] bg-blue-50/30" : "border-slate-100 hover:border-slate-200"
                        }`}
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${authType === "otp" ? "bg-blue-100" : "bg-slate-50"}`}>
                        <MessageSquare className={`h-5 w-5 ${authType === "otp" ? "text-[#1e3a8a]" : "text-slate-400"}`} />
                      </div>
                      <div>
                        <div className="text-xs md:text-sm font-bold text-slate-800">Aadhaar OTP</div>
                        <div className="text-[9px] md:text-[10px] text-slate-500 uppercase tracking-tight font-bold">Verify via SMS OTP</div>
                      </div>
                    </div>
                    <div className="p-3 md:p-4 border border-slate-100 rounded-xl flex items-center gap-3 md:gap-4 opacity-50 bg-slate-50/50 cursor-not-allowed">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                        <User className="h-5 w-5 text-slate-300" />
                      </div>
                      <div>
                        <div className="text-xs md:text-sm font-bold text-slate-400">Face Authentication</div>
                        <div className="text-[9px] md:text-[10px] text-slate-400 font-bold uppercase tracking-tight">Coming soon</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Captcha */}
                <div className="pt-2">
                  <label className="text-xs font-bold text-slate-700 block mb-3 uppercase tracking-wide">Verify Captcha *</label>
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="bg-slate-50 border border-slate-200 px-6 md:px-8 h-10 md:h-11 flex items-center justify-center rounded-lg text-lg md:text-xl font-bold text-slate-700 tracking-wider min-w-[150px] md:min-w-[180px]">
                      13 + 1 = ?
                    </div>
                    <button className="h-10 w-10 md:h-11 md:w-11 flex items-center justify-center border border-slate-200 rounded-lg text-slate-400 hover:text-[#1e3a8a] hover:bg-slate-50 transition-colors shrink-0">
                      <RefreshCw className="h-4 w-4 md:h-5 md:w-5" />
                    </button>
                    <input
                      type="text"
                      className="flex-1 h-10 md:h-11 px-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] text-sm font-bold"
                      placeholder="Answer"
                      value={captchaInput}
                      onChange={(e) => setCaptchaInput(e.target.value)}
                    />
                  </div>
                </div>

                {/* Important Alert */}
                <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                    <Info className="h-4 w-4 text-[#1e3a8a]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800 mb-1">Important Information</div>
                    <p className="text-[10px] text-slate-600 leading-relaxed">
                      An OTP will be sent to your Aadhaar-registered mobile number for verification. Please ensure you have access to receive the OTP. Your Aadhaar details will be used solely for authentication purposes as per ABDM guidelines.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="flex-1 w-full">
              <h2 className="text-2xl font-bold text-slate-800 mb-1">Aadhaar Authentication</h2>
              <p className="text-slate-500 text-sm mb-8">Verify your identity using Aadhaar OTP</p>

              <div className="space-y-8">
                {/* Success Alert */}
                <div className="bg-emerald-50/50 border-l-4 border-emerald-500 rounded-r-xl p-4 flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                    <CircleCheck className="h-4 w-4 text-emerald-600" />
                  </div>
                  <p className="text-sm font-medium text-slate-700">
                    OTP sent to mobile number ending with <span className="font-bold">****3210</span>
                  </p>
                </div>

                {/* OTP Section */}
                <div className="mb-2">
                  <label className="text-xs font-bold text-slate-700 block mb-4 uppercase tracking-wide">Enter Aadhaar OTP *</label>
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
                    <div className="flex justify-end">
                      <button className="text-xs font-medium text-slate-400 hover:text-[#1e3a8a] transition-colors">
                        Resend OTP in 13s
                      </button>
                    </div>
                  </div>
                </div>

                {/* Mobile Number Section */}
                <div className="mt-8">
                  <label className="text-xs font-bold text-slate-700 block mb-4 uppercase tracking-wide">Mobile Number for ABHA *</label>
                  <div className="grid grid-cols-1 sm:grid-cols-[120px,1fr] gap-3 md:gap-4 max-w-lg">
                    <div className="relative">
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="w-full h-11 md:h-12 px-4 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] text-sm font-medium appearance-none"
                      >
                        <option value="+91">IN +91</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        <ChevronLeft className="h-4 w-4 text-slate-400 -rotate-90" />
                      </div>
                    </div>
                    <input
                      type="tel"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="Enter 10-digit mobile number"
                      className="w-full h-11 md:h-12 px-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] text-sm md:text-base placeholder:text-slate-300 font-bold"
                    />
                  </div>
                </div>

                {/* Info Alert */}
                <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                    <Info className="h-4 w-4 text-[#1e3a8a]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800 mb-1">Mobile Number Preference</div>
                    <p className="text-[10px] text-slate-600 leading-relaxed">
                      It is preferable to use your Aadhaar-linked mobile number. If you choose to use a different mobile number, it will need to be validated again and will be used for all communication related to ABHA.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="flex-1 w-full">
              <h2 className="text-2xl font-bold text-slate-800 mb-1">Communication Details</h2>
              <p className="text-slate-500 text-sm mb-8">Please provide your personal and contact information</p>

              <div className="space-y-6">
                {/* Names Row (3 columns) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* First Name */}
                  <div>
                    <label className="text-xs md:text-sm font-bold text-slate-700 block mb-1.5">First Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      placeholder="Enter first name"
                      className="w-full h-11 px-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] text-sm placeholder:text-slate-300"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    />
                  </div>

                  {/* Middle Name */}
                  <div>
                    <label className="text-xs md:text-sm font-bold text-slate-700 block mb-1.5">Middle Name</label>
                    <input
                      type="text"
                      placeholder="Enter middle name"
                      className="w-full h-11 px-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] text-sm placeholder:text-slate-300"
                      value={formData.middleName}
                      onChange={(e) => setFormData({ ...formData, middleName: e.target.value })}
                    />
                  </div>

                  {/* Last Name */}
                  <div>
                    <label className="text-xs md:text-sm font-bold text-slate-700 block mb-1.5">Last Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      placeholder="Enter last name"
                      className="w-full h-11 px-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] text-sm placeholder:text-slate-300"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    />
                  </div>
                </div>

                {/* DOB & Gender Row (2 columns) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Date of Birth */}
                  <div>
                    <label className="text-xs md:text-sm font-bold text-slate-700 block mb-1.5">Date of Birth <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="dd/mm/yyyy"
                        className="w-full h-11 px-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] text-sm placeholder:text-slate-300"
                        value={formData.dob}
                        onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                      />
                      <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Gender */}
                  <div>
                    <label className="text-xs md:text-sm font-bold text-slate-700 block mb-1.5">Gender <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <select
                        className="w-full h-11 px-4 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] text-sm appearance-none font-medium"
                        value={formData.gender}
                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                      <ChevronLeft className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none -rotate-90" />
                    </div>
                  </div>
                </div>

                {/* Email (Full Width) */}
                <div>
                  <label className="text-xs md:text-sm font-bold text-slate-700 block mb-1.5">Email Address</label>
                  <input
                    type="email"
                    placeholder="Enter email address"
                    className="w-full h-11 px-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] text-sm placeholder:text-slate-300"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                {/* Address (Full Width) */}
                <div>
                  <label className="text-xs md:text-sm font-bold text-slate-700 block mb-1.5">Address <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <textarea
                      placeholder="Enter complete address"
                      rows={2}
                      maxLength={500}
                      className="w-full p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] text-sm placeholder:text-slate-300 resize-none"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                    <div className="text-[10px] text-slate-400 text-right mt-1">
                      {formData.address.length}/500
                    </div>
                  </div>
                </div>

                {/* Location Row (3 columns) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Pincode */}
                  <div>
                    <label className="text-xs md:text-sm font-bold text-slate-700 block mb-1.5">Pincode <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      maxLength={6}
                      placeholder="Enter 6-digit pincode"
                      className="w-full h-11 px-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] text-sm placeholder:text-slate-300"
                      value={formData.pincode}
                      onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    />
                  </div>

                  {/* State */}
                  <div>
                    <label className="text-xs md:text-sm font-bold text-slate-700 block mb-1.5">State <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <select
                        className="w-full h-11 px-4 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] text-sm appearance-none font-medium"
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      >
                        <option value="">Select State</option>
                        <option value="state1">State 1</option>
                      </select>
                      <ChevronLeft className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none -rotate-90" />
                    </div>
                  </div>

                  {/* District */}
                  <div>
                    <label className="text-xs md:text-sm font-bold text-slate-700 block mb-1.5">District <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      placeholder="Enter district"
                      className="w-full h-11 px-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] text-sm placeholder:text-slate-300 font-medium"
                      value={formData.district}
                      onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="flex-1 w-full">
              <h2 className="text-2xl font-bold text-slate-800 mb-1">Create Your ABHA Address</h2>
              <p className="text-slate-500 text-sm mb-8">Choose a unique ABHA address for your health account</p>

              <div className="space-y-8">
                {/* Format Rules */}
                <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Info className="h-4 w-4 text-[#1e3a8a]" />
                    <span className="text-sm font-bold text-slate-800 uppercase tracking-wide">ABHA Address Format Rules</span>
                  </div>
                  <ul className="space-y-2">
                    {[
                      "Must be 4-18 characters long",
                      "Can only contain lowercase letters (a-z), numbers (0-9), dots (.) and underscores (_)",
                      "Cannot start or end with a dot or underscore",
                      "Must be unique across the ABDM network",
                    ].map((rule, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-slate-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                        {rule}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Input Section */}
                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-3">Create Your Unique ABHA Address <span className="text-red-500">*</span></label>
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                      <div className="flex-1 relative">
                        <input
                          type="text"
                          placeholder="yourname"
                          className={`w-full h-12 md:h-14 px-4 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] text-base md:text-lg font-bold transition-all ${abhaAddress.length >= 4
                            ? "border-emerald-500 bg-emerald-50/10"
                            : "border-slate-200"
                            }`}
                          value={abhaAddress}
                          onChange={(e) => setAbhaAddress(e.target.value.toLowerCase())}
                        />
                        {abhaAddress.length >= 4 && (
                          <CircleCheck className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-emerald-500" />
                        )}
                      </div>
                      <div className="relative min-w-[120px]">
                        <select
                          className="w-full h-12 md:h-14 px-4 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e3a8a] text-base md:text-lg font-bold appearance-none"
                          value={addressSuffix}
                          onChange={(e) => setAddressSuffix(e.target.value)}
                        >
                          <option value="@sbx">@sbx</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                          <ChevronLeft className="h-4 w-4 md:h-5 md:w-5 text-slate-400 -rotate-90" />
                        </div>
                      </div>
                    </div>
                    {abhaAddress.length >= 4 && (
                      <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
                        <CircleCheck className="h-4 w-4" />
                        This ABHA address is available!
                      </div>
                    )}
                  </div>
                </div>

                {/* Preview Box */}
                {abhaAddress.length >= 4 && (
                  <div className="bg-slate-50/50 border border-slate-100 rounded-xl p-4 md:p-8 transition-all animate-in fade-in slide-in-from-top-4">
                    <div className="text-[11px] md:text-sm text-slate-500 mb-2">Your ABHA Address will be:</div>
                    <div className="text-xl md:text-3xl font-bold text-[#1e3a8a] tracking-tight truncate">
                      {abhaAddress}{addressSuffix}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {currentStep === 6 && (
            <div className="flex-1 w-full flex flex-col items-center">
              {/* Success Header */}
              <div className="flex flex-col items-center text-center mt-4 mb-12">
                <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mb-6">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center">
                    <Check className="h-6 w-6 text-white" />
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-slate-800 mb-2">ABHA Generated Successfully!</h2>
                <p className="text-slate-500">Your Ayushman Bharat Health Account has been created successfully</p>
              </div>

              {/* Digital ABHA Card */}
              <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-2xl md:rounded-3xl overflow-hidden shadow-sm mb-8 md:mb-10">
                <div className="p-4 md:p-8">
                  {/* Card Header */}
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-6 mb-8 md:mb-10">
                    <div className="space-y-3 md:space-y-4">
                      <div className="inline-flex items-center gap-2 bg-[#1e3a8a] text-white px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-[10px] md:text-sm font-bold uppercase tracking-wider">
                        <div className="w-4 h-4 md:w-5 md:h-5 flex items-center justify-center border border-white/30 rounded-full">
                          <Check className="h-2.5 w-2.5 md:h-3 md:w-3" />
                        </div>
                        Ayushman Bharat
                      </div>
                      <div className="text-[11px] md:text-sm font-medium text-slate-400">Digital Health Mission</div>
                    </div>
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100 self-end sm:self-auto">
                      <QrCode className="h-6 w-6 md:h-8 md:w-8 text-[#1e3a8a]" />
                    </div>
                  </div>

                  {/* Main Identifiers */}
                  <div className="space-y-4 md:space-y-6 mb-6 md:mb-8">
                    <div>
                      <div className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">ABHA Number</div>
                      <div className="text-lg md:text-2xl font-bold text-[#1e3a8a] tracking-widest">22-4548-1366-0618</div>
                    </div>
                    <div>
                      <div className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">ABHA Address</div>
                      <div className="text-base md:text-xl font-bold text-slate-800 truncate">{abhaAddress || "njhgi"}{addressSuffix}</div>
                    </div>
                  </div>

                  <div className="h-px bg-slate-100 w-full mb-6 md:mb-8" />

                  {/* Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 md:gap-y-6 gap-x-8 md:gap-x-12">
                    <div className="flex justify-between sm:block border-b border-slate-50 sm:border-none pb-2 sm:pb-0">
                      <div className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase mb-0.5">Name</div>
                      <div className="text-[11px] md:text-sm font-bold text-slate-800">
                        {formData.firstName || "Rajesh"} {formData.lastName || "Kumar"}
                      </div>
                    </div>
                    <div className="flex justify-between sm:block border-b border-slate-50 sm:border-none pb-2 sm:pb-0">
                      <div className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase mb-0.5">Date of Birth</div>
                      <div className="text-[11px] md:text-sm font-bold text-slate-800">{formData.dob || "01/01/1990"}</div>
                    </div>
                    <div className="flex justify-between sm:block border-b border-slate-50 sm:border-none pb-2 sm:pb-0">
                      <div className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase mb-0.5">Gender</div>
                      <div className="text-[11px] md:text-sm font-bold text-slate-800 capitalize">{formData.gender || "Male"}</div>
                    </div>
                    <div className="flex justify-between sm:block">
                      <div className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase mb-0.5">Mobile</div>
                      <div className="text-[11px] md:text-sm font-bold text-slate-800">{countryCode} {mobileNumber || "9876543210"}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col items-center gap-4 md:gap-6 w-full">
                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <Button className="flex-1 bg-[#1e3a8a] hover:bg-[#1e3a8a]/90 h-11 md:h-12 font-bold gap-2 text-white rounded-lg">
                    <Download className="h-4 w-4" />
                    Download Card
                  </Button>
                  <Button variant="outline" className="flex-1 bg-white border-slate-200 text-slate-600 h-11 md:h-12 font-bold gap-2 rounded-lg">
                    <Printer className="h-4 w-4" />
                    Print Card
                  </Button>
                </div>
                <Button
                  onClick={resetFlow}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg h-11 md:h-12 px-8 md:px-10 font-bold gap-2 w-full sm:w-fit transition-all shadow-sm"
                >
                  <Plus className="h-4 w-4" />
                  Generate Another ABHA
                </Button>
              </div>
            </div>
          )}

          {currentStep < 6 && (
            <div className="mt-8 md:mt-12 flex items-center justify-between border-t border-slate-100 pt-6">
              <Button
                variant="secondary"
                onClick={handleBack}
                disabled={currentStep === 1}
                className="bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold px-4 md:px-8 h-10 md:h-11 rounded-lg border-none"
              >
                <ChevronLeft className="h-4 w-4 mr-1 md:mr-2" />
                Back
              </Button>
              <Button
                onClick={handleNext}
                disabled={currentStep === steps.length}
                className="bg-[#1e3a8a] hover:bg-[#1e3a8a]/90 text-white font-bold px-6 md:px-10 h-10 md:h-11 rounded-lg shadow-sm"
              >
                {currentStep === 5 ? "Create ABHA" : "Continue"}
                <ChevronRight className="h-4 w-4 ml-1 md:ml-2" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </AppLayout >
  );
};

export default ABHARegistration;
