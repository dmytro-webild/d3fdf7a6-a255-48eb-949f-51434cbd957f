"use client";

import { useState, useId } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, CheckCircle2, ShieldCheck, Wrench, Calendar, AlertCircle, RefreshCw, Cpu, Activity, Zap, FileCheck, Gauge } from "lucide-react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { useSiteForm } from "@/components/kit/submitForm";

export type ServiceOption = {
  id: string;
  name: string;
  category: "servicing" | "repairs" | "diagnostics" | "official";
  duration: string;
  description: string;
  included: string[];
  recommendedInterval?: string;
  popular?: boolean;
};

const MAZDA_SERVICES: ServiceOption[] = [
  {
    id: "interim-service",
    name: "Skyactiv Interim Service",
    category: "servicing",
    duration: "Standard duration",
    description: "Essential interval service using genuine Mazda Skyactiv oil and OEM filter replacement.",
    included: [
      "Skyactiv Synthetic Oil",
      "Genuine Mazda Oil Filter Replacement",
      "Mobile Health & Safety Check",
      "Fluid Level Top-ups & Pressure Check",
      "Digital Service Record (DSR) Logging"
    ],
    recommendedInterval: "Regular service interval",
    popular: true
  },
  {
    id: "full-service",
    name: "Skyactiv Major Full Service",
    category: "servicing",
    duration: "Extended service",
    description: "Complete manufacturer-spec service covering all major consumables, spark plugs, and filters.",
    included: [
      "Everything in Interim Service",
      "Genuine Mazda Air & Pollen Filter Renewal",
      "Spark Plugs / Fuel Filter Renewal",
      "Full Brake System Inspection & Clean",
      "OEM Electronic Fault Code Diagnostic Scan",
      "Battery Telemetry & Health Test"
    ],
    recommendedInterval: "Major service interval",
    popular: true
  },
  {
    id: "oem-diagnostics",
    name: "OEM Mazda Diagnostic Scan",
    category: "diagnostics",
    duration: "Express scan",
    description: "Dealer-grade electronic readout using specialized Mazda diagnostic software.",
    included: [
      "Full Engine & Transmission DTC Code Readout",
      "ABS / SRS / i-ACTIVESENSE Radar Calibration Scan",
      "Live Sensor Telemetry & DPF Soot Level Readout",
      "Printed / Digital Diagnostic Report",
      "Fault Reset & Adaptations Cleared"
    ],
    recommendedInterval: "When engine light or fault warning appears"
  },
  {
    id: "brakes-front",
    name: "Front Brake Discs & Pads",
    category: "repairs",
    duration: "Mobile repair",
    description: "Replacement of front brake discs and pads with high-grade low-dust Mazda spec components.",
    included: [
      "Vented Front Brake Discs Replacement",
      "Low-Dust Performance Pads Fitted",
      "Caliper Slider Pin Clean & Lubrication",
      "Brake Fluid Boiling Point & Moisture Test"
    ]
  },
  {
    id: "brakes-rear",
    name: "Rear Brake Discs & Pads (EPB)",
    category: "repairs",
    duration: "Mobile repair",
    description: "Rear brake replacement including Electronic Park Brake (EPB) service mode reset.",
    included: [
      "Solid/Vented Rear Brake Discs",
      "Rear Brake Pads Replacement",
      "EPB Electronic Calibration & Reset",
      "Handbrake Function Test"
    ]
  },
  {
    id: "dsr-update",
    name: "Digital Service Record (DSR) Entry",
    category: "official",
    duration: "Instant update",
    description: "Official online recording directly into Mazda UK's centralized Digital Service Register.",
    included: [
      "Official Mazda UK Portal Entry",
      "Preserves Full Dealer Service History & Resale Value",
      "Official DSR Certificate PDF Emailed to You"
    ],
    recommendedInterval: "With every service completed"
  },
  {
    id: "dpf-clean",
    name: "DPF Chemical Clean & Static Regen",
    category: "repairs",
    duration: "Deep clean",
    description: "On-site chemical flush of clogged Diesel Particulate Filter to restore power & fuel economy.",
    included: [
      "Direct Injector DPF Chemical Wash",
      "Differential Pressure Sensor Check",
      "On-site Forced Static Regeneration Cycle",
      "Post-Clean Test Drive & Telemetry Verification"
    ]
  },
  {
    id: "pre-purchase-inspection",
    name: "Mobile Pre-Purchase Inspection",
    category: "diagnostics",
    duration: "Comprehensive",
    description: "Comprehensive inspection before buying a used Mazda anywhere in our service area.",
    included: [
      "Mechanical & Bodywork Checks",
      "Full Computer Diagnostic Fault Scan",
      "Road Test & Suspension Test",
      "DSR History & Mileage Verification Check"
    ]
  }
];

type VehicleRecord = {
  reg: string;
  make: string;
  model: string;
  variant: string;
  engine: string;
  fuel: string;
  transmission: string;
  color: string;
  motStatus: "VALID" | "EXPIRED" | "DUE SOON";
  dsrStatus: string;
  recommendedServiceId: string;
};

const PRESET_VEHICLES: Record<string, VehicleRecord> = {
  "MAZDA CX5": {
    reg: "MAZDA CX5",
    make: "MAZDA",
    model: "CX-5",
    variant: "SKYACTIV-D Sport Nav AWD",
    engine: "2.2 Skyactiv Turbo Diesel",
    fuel: "Diesel",
    transmission: "Skyactiv-Drive Automatic",
    color: "Soul Red Crystal",
    motStatus: "VALID",
    dsrStatus: "Verified Dealer Services Recorded",
    recommendedServiceId: "interim-service"
  },
  "MAZDA 3": {
    reg: "MAZDA 3",
    make: "MAZDA",
    model: "MAZDA3",
    variant: "SKYACTIV-G GT Sport Tech",
    engine: "2.0 Skyactiv Petrol M-Hybrid",
    fuel: "Petrol",
    transmission: "Manual Transmission",
    color: "Machine Grey Metallic",
    motStatus: "VALID",
    dsrStatus: "Verified Services Recorded",
    recommendedServiceId: "full-service"
  },
  "MAZDA MX5": {
    reg: "MAZDA MX5",
    make: "MAZDA",
    model: "MX-5",
    variant: "SKYACTIV-G Sport Convertible",
    engine: "2.0 Skyactiv High-Rev Petrol",
    fuel: "Petrol",
    transmission: "Short-Shift Manual",
    color: "Soul Red Metallic",
    motStatus: "VALID",
    dsrStatus: "Verified Services Recorded",
    recommendedServiceId: "interim-service"
  }
};

type DiagnosticMode = "ecu" | "brakes" | "dpf" | "battery" | "dsr";

export default function BookingAndLookupSection() {
  const form = useSiteForm();
  const formId = useId();

  // State for Vehicle Lookup
  const [lookupInput, setLookupInput] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchedVehicle, setSearchedVehicle] = useState<VehicleRecord | null>(PRESET_VEHICLES["MAZDA CX5"]);

  // State for Selected Services (IDs)
  const [selectedServices, setSelectedServices] = useState<string[]>(["interim-service", "dsr-update"]);

  // State for Interactive Diagnostic Telemetry Inspector
  const [diagMode, setDiagMode] = useState<DiagnosticMode>("ecu");
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [scanComplete, setScanComplete] = useState(false);

  // State for Booking Date / Time Slot
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("Morning");

  // Handle Vehicle Lookup search
  const handlePerformLookup = (regToSearch: string) => {
    const cleanReg = regToSearch.trim().toUpperCase();
    if (!cleanReg) return;

    setIsSearching(true);
    setLookupInput(cleanReg);

    setTimeout(() => {
      setIsSearching(false);
      if (PRESET_VEHICLES[cleanReg]) {
        setSearchedVehicle(PRESET_VEHICLES[cleanReg]);
      } else {
        const models = ["CX-5", "MAZDA3", "CX-30", "MAZDA6", "MX-5", "CX-60"];
        const pickedModel = models[cleanReg.length % models.length];
        setSearchedVehicle({
          reg: cleanReg,
          make: "MAZDA",
          model: pickedModel,
          variant: `${pickedModel} SKYACTIV Tech Package`,
          engine: "2.0 Skyactiv Engine",
          fuel: "Petrol",
          transmission: "Manual / Auto",
          color: "Soul Red Metallic",
          motStatus: "VALID",
          dsrStatus: "Digital Service Log Verified",
          recommendedServiceId: "interim-service"
        });
      }
    }, 600);
  };

  const handleRunDiagnosticScan = () => {
    setIsScanning(true);
    setScanComplete(false);
    setScanStep(1);

    const timer1 = setTimeout(() => setScanStep(2), 600);
    const timer2 = setTimeout(() => setScanStep(3), 1200);
    const timer3 = setTimeout(() => {
      setScanStep(4);
      setIsScanning(false);
      setScanComplete(true);
    }, 1800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  };

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const selectedServiceNames = selectedServices
    .map((id) => MAZDA_SERVICES.find((s) => s.id === id)?.name)
    .filter(Boolean)
    .join(", ");

  return (
    <section id="booking" aria-label="Vehicle Lookup & Booking" className="relative bg-background py-[var(--section-space)] text-foreground overflow-hidden">
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header with Scroll Trigger */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          className="mx-auto flex max-w-[58rem] flex-col items-center text-center mb-[clamp(2.5rem,5vw,4rem)]"
        >
          <p className="text-[length:var(--text-body-lg)] leading-[1.3] font-mono text-accent uppercase tracking-[var(--label-tracking)] font-medium">
            Vehicle Lookup & Diagnostic Booking
          </p>
          <TerminalTitleSweep
            text="Mazda Vehicle Lookup & Service Booking"
            className="mt-[clamp(0.75rem,1.4vw,1.25rem)] max-w-[18em] text-balance text-[length:var(--text-h1)] leading-none tracking-[-0.05em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          />
          <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.45] tracking-[0.02em] text-muted-foreground">
            Check Mazda specs with our reg lookup, test live diagnostic telemetry, choose required mobile services, and book a specialist visit directly to your location.
          </p>
        </motion.div>

        {/* Creative Interactive Mazda Diagnostic & Telemetry Inspector (Replaces old paint 3D model) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          className="relative mb-[clamp(3rem,6vw,5rem)] rounded-[calc(var(--radius-card)*0.85)] bg-deep text-deep-foreground p-[clamp(1.5rem,3.5vw,3rem)] shadow-2xl border border-white/10"
        >
          <div aria-hidden="true" className="absolute bottom-[calc(100%-1px)] left-[16%] right-[16%] h-[0.875rem] bg-deep [clip-path:polygon(0.875rem_0,calc(100%-0.875rem)_0,100%_100%,0_100%)]" />

          {/* Top Banner Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5 mb-6">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-accent/20 text-accent border border-accent/40 shadow-[0_0_15px_rgba(167,139,250,0.3)]">
                <Cpu className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-accent font-semibold">
                  OEM Mazda Diagnostic & Telemetry Console
                </span>
                <h3 className="text-lg font-semibold font-[family-name:var(--font-heading)] text-white">
                  Live OBD-II Telemetry Simulator — {searchedVehicle?.model || "MAZDA CX-5"}
                </h3>
              </div>
            </div>

            {/* Run Diagnostic Scan Button with Hover Glow */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleRunDiagnosticScan}
                disabled={isScanning}
                className="btn-primary min-h-[2.625rem] px-4 tracking-wider text-xs shadow-lg hover:shadow-[0_0_20px_rgba(167,139,250,0.5)] transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <span className="btn-label flex items-center gap-2">
                  {isScanning ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-accent-foreground" />
                      <span>Scanning OBD-II Protocol...</span>
                    </>
                  ) : (
                    <>
                      <Activity className="w-3.5 h-3.5 text-accent-foreground" />
                      <span>Run Diagnostic Health Scan</span>
                    </>
                  )}
                </span>
              </button>
            </div>
          </div>

          {/* Main Grid: Interactive Mode Selector + Telemetry Screen */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Mode Selection Navigation Buttons */}
            <div className="lg:col-span-4 flex flex-col gap-2.5">
              <span className="font-mono text-xs text-white/60 uppercase tracking-wider mb-1 font-semibold">
                Select Telemetry Subsystem:
              </span>

              <button
                type="button"
                onClick={() => setDiagMode("ecu")}
                className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all duration-300 ${
                  diagMode === "ecu"
                    ? "bg-accent/20 border-accent text-white shadow-[0_0_15px_rgba(167,139,250,0.25)] translate-x-1"
                    : "bg-black/30 border-white/10 text-white/70 hover:bg-white/5 hover:border-white/20 hover:text-white"
                }`}
              >
                <div className={`p-2 rounded-lg ${diagMode === "ecu" ? "bg-accent text-accent-foreground" : "bg-white/10 text-white/70"}`}>
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-sm font-[family-name:var(--font-heading)]">ECU & Engine Telemetry</div>
                  <div className="text-[11px] opacity-70 font-mono">Live Sensors & Compression</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDiagMode("brakes")}
                className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all duration-300 ${
                  diagMode === "brakes"
                    ? "bg-accent/20 border-accent text-white shadow-[0_0_15px_rgba(167,139,250,0.25)] translate-x-1"
                    : "bg-black/30 border-white/10 text-white/70 hover:bg-white/5 hover:border-white/20 hover:text-white"
                }`}
              >
                <div className={`p-2 rounded-lg ${diagMode === "brakes" ? "bg-accent text-accent-foreground" : "bg-white/10 text-white/70"}`}>
                  <Wrench className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-sm font-[family-name:var(--font-heading)]">Brake Telemetry & EPB</div>
                  <div className="text-[11px] opacity-70 font-mono">Pad Thickness & Fluid Boiling</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDiagMode("dpf")}
                className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all duration-300 ${
                  diagMode === "dpf"
                    ? "bg-accent/20 border-accent text-white shadow-[0_0_15px_rgba(167,139,250,0.25)] translate-x-1"
                    : "bg-black/30 border-white/10 text-white/70 hover:bg-white/5 hover:border-white/20 hover:text-white"
                }`}
              >
                <div className={`p-2 rounded-lg ${diagMode === "dpf" ? "bg-accent text-accent-foreground" : "bg-white/10 text-white/70"}`}>
                  <Gauge className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-sm font-[family-name:var(--font-heading)]">Skyactiv DPF & Filter</div>
                  <div className="text-[11px] opacity-70 font-mono">Soot Level & Pressure</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDiagMode("battery")}
                className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all duration-300 ${
                  diagMode === "battery"
                    ? "bg-accent/20 border-accent text-white shadow-[0_0_15px_rgba(167,139,250,0.25)] translate-x-1"
                    : "bg-black/30 border-white/10 text-white/70 hover:bg-white/5 hover:border-white/20 hover:text-white"
                }`}
              >
                <div className={`p-2 rounded-lg ${diagMode === "battery" ? "bg-accent text-accent-foreground" : "bg-white/10 text-white/70"}`}>
                  <Activity className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-sm font-[family-name:var(--font-heading)]">Battery & i-Stop Charging</div>
                  <div className="text-[11px] opacity-70 font-mono">Charging Output OK</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDiagMode("dsr")}
                className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all duration-300 ${
                  diagMode === "dsr"
                    ? "bg-accent/20 border-accent text-white shadow-[0_0_15px_rgba(167,139,250,0.25)] translate-x-1"
                    : "bg-black/30 border-white/10 text-white/70 hover:bg-white/5 hover:border-white/20 hover:text-white"
                }`}
              >
                <div className={`p-2 rounded-lg ${diagMode === "dsr" ? "bg-accent text-accent-foreground" : "bg-white/10 text-white/70"}`}>
                  <FileCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-sm font-[family-name:var(--font-heading)]">Digital Service Register</div>
                  <div className="text-[11px] opacity-70 font-mono">Mazda Central Portal Sync</div>
                </div>
              </button>
            </div>

            {/* Right: Live Interactive Telemetry HUD Display */}
            <div className="lg:col-span-8 rounded-2xl bg-black/70 border border-white/15 p-5 flex flex-col justify-between relative overflow-hidden min-h-[340px]">
              {/* Scan Overlay animation */}
              <AnimatePresence>
                {isScanning && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-30 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center space-y-4"
                  >
                    <div className="relative size-16 flex items-center justify-center">
                      <div className="absolute inset-0 rounded-full border-2 border-accent border-t-transparent animate-spin" />
                      <Cpu className="w-8 h-8 text-accent animate-pulse" />
                    </div>
                    <div className="font-mono space-y-1">
                      <div className="text-accent font-bold text-base">OBD-II DIAGNOSTIC SCANNING IN PROGRESS</div>
                      <div className="text-white/70 text-xs">
                        {scanStep === 1 && "Connecting to Mazda ECU & PCM Modules..."}
                        {scanStep === 2 && "Reading i-ACTIVESENSE Radar & ABS Telemetry..."}
                        {scanStep === 3 && "Analyzing Skyactiv DPF Pressure & DSR Database..."}
                        {scanStep === 4 && "Finalizing Diagnostic Telemetry Report..."}
                      </div>
                    </div>
                    <div className="w-full max-w-xs h-2 bg-white/10 rounded-full overflow-hidden border border-white/20">
                      <motion.div
                        className="h-full bg-accent"
                        initial={{ width: "0%" }}
                        animate={{ width: `${(scanStep / 4) * 100}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Top HUD Telemetry Status */}
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-emerald-400 animate-ping" />
                    <span className="font-mono text-xs text-white/90 font-medium">LIVE SYSTEM STREAM</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    <span className="bg-emerald-500/15 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30">
                      STATUS: ONLINE
                    </span>
                    <span className="bg-white/10 text-white/80 px-2 py-0.5 rounded">
                      VIN: MAZDA-{searchedVehicle?.reg || "CX5"}
                    </span>
                  </div>
                </div>

                {/* Subsystem Telemetry Details depending on active tab */}
                <AnimatePresence mode="wait">
                  {diagMode === "ecu" && (
                    <motion.div
                      key="ecu"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">PCM Fault Codes</span>
                          <span className="text-emerald-400 font-bold text-sm">0 DTCs</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">Clear & Healthy</span>
                        </div>
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">Fuel Compression</span>
                          <span className="text-accent font-bold text-sm">OPTIMAL</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">Skyactiv High Ratio</span>
                        </div>
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">Engine Idle RPM</span>
                          <span className="text-white font-bold text-sm">SMOOTH</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">Smooth Telemetry</span>
                        </div>
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">Coolant Temp</span>
                          <span className="text-emerald-400 font-bold text-sm">NORMAL</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">Optimal Range</span>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono space-y-2">
                        <div className="flex items-center justify-between text-white/80">
                          <span>Real-Time Diagnostic Scanner Readout:</span>
                          <span className="text-accent font-semibold">Dealer Protocol M-MDS</span>
                        </div>
                        <p className="text-white/60 leading-relaxed font-sans text-xs">
                          Full electronic control module diagnostic scan covering PCM, TCM, BCM, and i-ACTIVESENSE radar safety suite. On-site clearing of historical engine codes and adaptions.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {diagMode === "brakes" && (
                    <motion.div
                      key="brakes"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">Front Brake Pads</span>
                          <span className="text-emerald-400 font-bold text-sm">GOOD</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">OEM Mazda Spec</span>
                        </div>
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">Rear Brake Discs</span>
                          <span className="text-emerald-400 font-bold text-sm">GOOD</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">EPB Calibrated</span>
                        </div>
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">EPB Service Mode</span>
                          <span className="text-accent font-bold text-sm">READY</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">Electronic Reset</span>
                        </div>
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">Brake Fluid Temp</span>
                          <span className="text-emerald-400 font-bold text-sm">OPTIMAL</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">Moisture OK</span>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono space-y-2">
                        <div className="flex items-center justify-between text-white/80">
                          <span>Brake Diagnostic Capability:</span>
                          <span className="text-accent font-semibold">Mobile EPB Reset Included</span>
                        </div>
                        <p className="text-white/60 leading-relaxed font-sans text-xs">
                          Electronic Park Brake (EPB) service mode activation, caliper piston retract, low-dust brake pad replacement, and brake fluid moisture testing completed at your home or workplace.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {diagMode === "dpf" && (
                    <motion.div
                      key="dpf"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">DPF Soot Level</span>
                          <span className="text-emerald-400 font-bold text-sm">CLEAN</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">Low / Clean</span>
                        </div>
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">Diff Pressure</span>
                          <span className="text-emerald-400 font-bold text-sm">NORMAL</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">Exhaust Flow OK</span>
                        </div>
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">Static Regen</span>
                          <span className="text-accent font-bold text-sm">AVAILABLE</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">On-Site Chemical Clean</span>
                        </div>
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">AdBlue / Eolys</span>
                          <span className="text-emerald-400 font-bold text-sm">NORMAL</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">Top-Up Checked</span>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono space-y-2">
                        <div className="flex items-center justify-between text-white/80">
                          <span>Skyactiv-D Diesel Maintenance:</span>
                          <span className="text-accent font-semibold">Specialist Regeneration</span>
                        </div>
                        <p className="text-white/60 leading-relaxed font-sans text-xs">
                          Specialized Skyactiv-D diesel particulate filter (DPF) diagnostic telemetry, direct chemical injection flush, and forced static regeneration cycles to clear engine warning lights.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {diagMode === "battery" && (
                    <motion.div
                      key="battery"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">Battery Health</span>
                          <span className="text-emerald-400 font-bold text-sm">HEALTHY</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">Good Condition</span>
                        </div>
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">Output Voltage</span>
                          <span className="text-accent font-bold text-sm">NORMAL</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">Alternator Active</span>
                        </div>
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">i-Stop Battery</span>
                          <span className="text-emerald-400 font-bold text-sm">CALIBRATED</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">Q85 / T110 AGM</span>
                        </div>
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">Cranking Amps</span>
                          <span className="text-emerald-400 font-bold text-sm">TESTED</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">Cold Start OK</span>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono space-y-2">
                        <div className="flex items-center justify-between text-white/80">
                          <span>Battery & i-Stop Smart Charging:</span>
                          <span className="text-accent font-semibold">Mazda AGM Specialist</span>
                        </div>
                        <p className="text-white/60 leading-relaxed font-sans text-xs">
                          Digital battery conductance testing, AGM battery initialization, and i-Stop start-stop sensor recalibration on all Skyactiv gasoline and diesel vehicles.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {diagMode === "dsr" && (
                    <motion.div
                      key="dsr"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">Mazda Portal</span>
                          <span className="text-emerald-400 font-bold text-sm">CONNECTED</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">Official Registry</span>
                        </div>
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">Service History</span>
                          <span className="text-accent font-bold text-sm">VERIFIED</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">Digital Stamp Log</span>
                        </div>
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">Warranty Status</span>
                          <span className="text-emerald-400 font-bold text-sm">PROTECTED</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">Genuine Parts Used</span>
                        </div>
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <span className="text-white/50 text-[10px] block uppercase">Certificate</span>
                          <span className="text-emerald-400 font-bold text-sm">INSTANT PDF</span>
                          <span className="text-[10px] text-white/60 block mt-0.5">Sent Via Email</span>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono space-y-2">
                        <div className="flex items-center justify-between text-white/80">
                          <span>Digital Service Register (DSR):</span>
                          <span className="text-accent font-semibold">Official Mazda UK Access</span>
                        </div>
                        <p className="text-white/60 leading-relaxed font-sans text-xs">
                          As an independent specialist, we record all service work directly onto Mazda's official online portal so your vehicle keeps its full dealer history and maximum resale value.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom HUD Confirmation Footer */}
              <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {scanComplete
                      ? "SCAN COMPLETE: ALL SYSTEM DIAGNOSTIC CHECKS PASSED 100%"
                      : "TELEMETRY SYNCHRONIZED — READY FOR MOBILE SERVICE"}
                  </span>
                </div>
                <span className="text-white/50 text-[11px]">
                  Independent Mazda Mobile Unit
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Feature Grid: Lookup & Services */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-[var(--gap)] gap-y-[clamp(2rem,5vw,3rem)] mb-[clamp(3rem,6vw,5rem)]">

          {/* Column 1: Vehicle Lookup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="rounded-[calc(var(--radius-card)*0.7)] bg-card p-[clamp(1.5rem,2.6vw,2rem)] text-card-foreground border border-border shadow-sm hover:border-accent/40 transition-all duration-300">
              <div className="flex items-center gap-2 mb-2 text-muted-foreground font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)]">
                <Search className="w-4 h-4 text-accent" />
                <span>Vehicle Lookup</span>
              </div>
              <h3 className="text-[length:var(--text-h3)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] mb-2">
                Check Vehicle Specs & DSR
              </h3>
              <p className="text-[length:var(--text-body)] text-muted-foreground mb-4 leading-relaxed">
                Enter your registration to look up vehicle specifications, engine details, MOT status, and Digital Service Record logging.
              </p>

              {/* Lookup Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handlePerformLookup(lookupInput);
                }}
                className="space-y-3 mb-5"
              >
                <div className="relative flex items-center">
                  <div className="absolute left-3 bg-[gold] text-black font-bold text-xs px-2 py-1 rounded font-mono border border-black/20 shadow-sm">
                    GB
                  </div>
                  <input
                    type="text"
                    value={lookupInput}
                    onChange={(e) => setLookupInput(e.target.value.toUpperCase())}
                    placeholder="ENTER REG (e.g. MAZDA CX5)"
                    className="w-full pl-14 pr-24 py-3 bg-background text-foreground uppercase font-mono font-bold text-base rounded-[var(--radius-button)] border border-border focus:border-accent focus:outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={isSearching}
                    className="btn-primary absolute right-2 py-1.5 px-3 min-h-[2.25rem] tracking-wider text-xs shadow-md hover:scale-105 transition-transform"
                  >
                    <span className="btn-label flex items-center gap-1.5">
                      {isSearching ? (
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <>
                          <span>Check</span>
                          <Search className="w-3.5 h-3.5" />
                        </>
                      )}
                    </span>
                  </button>
                </div>
              </form>

              {/* Preset Badges */}
              <div className="mb-5">
                <span className="block font-mono text-xs text-muted-foreground mb-2 uppercase tracking-wider">
                  Sample Registrations (Click to test):
                </span>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(PRESET_VEHICLES).map((reg) => (
                    <button
                      key={reg}
                      type="button"
                      onClick={() => handlePerformLookup(reg)}
                      className={`px-2.5 py-1 rounded-[var(--radius-button)] text-xs font-mono border transition-all duration-200 ${
                        searchedVehicle?.reg === reg
                          ? "bg-accent text-accent-foreground border-accent font-semibold shadow-sm scale-105"
                          : "bg-background text-muted-foreground border-border hover:border-accent/60 hover:scale-105"
                      }`}
                    >
                      {reg}
                    </button>
                  ))}
                </div>
              </div>

              {/* Searched Result Box */}
              <AnimatePresence mode="wait">
                {searchedVehicle && (
                  <motion.div
                    key={searchedVehicle.reg}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="p-4 rounded-[calc(var(--radius-card)*0.6)] bg-deep text-deep-foreground border border-border/30 space-y-3 shadow-md"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="bg-[gold] text-black font-mono font-bold px-2.5 py-1 rounded text-sm shadow-sm">
                          {searchedVehicle.reg}
                        </span>
                        <span className="font-semibold text-white text-base sm:text-lg [font-family:var(--font-heading)]">
                          {searchedVehicle.make} {searchedVehicle.model}
                        </span>
                      </div>
                      <span className="text-sm bg-emerald-500/20 text-emerald-300 font-mono px-2.5 py-1 rounded border border-emerald-500/30 font-semibold">
                        {searchedVehicle.motStatus} MOT
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-base">
                      <div>
                        <span className="block text-white/70 font-mono text-sm uppercase tracking-wider font-semibold">Specification:</span>
                        <span className="text-white font-bold text-base sm:text-lg">{searchedVehicle.variant}</span>
                      </div>
                      <div>
                        <span className="block text-white/70 font-mono text-sm uppercase tracking-wider font-semibold">Engine & Fuel:</span>
                        <span className="text-white font-bold text-base sm:text-lg">{searchedVehicle.engine} ({searchedVehicle.fuel})</span>
                      </div>
                      <div>
                        <span className="block text-white/70 font-mono text-sm uppercase tracking-wider font-semibold">Transmission:</span>
                        <span className="text-white font-bold text-base sm:text-lg">{searchedVehicle.transmission}</span>
                      </div>
                      <div>
                        <span className="block text-white/70 font-mono text-sm uppercase tracking-wider font-semibold">MOT Status:</span>
                        <span className="text-white font-bold text-base sm:text-lg">{searchedVehicle.motStatus}</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between text-base">
                      <div className="flex items-center gap-2 text-accent font-mono text-sm sm:text-base font-semibold">
                        <ShieldCheck className="w-4.5 h-4.5" />
                        <span>{searchedVehicle.dsrStatus}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (searchedVehicle.recommendedServiceId) {
                            setSelectedServices((prev) =>
                              prev.includes(searchedVehicle.recommendedServiceId)
                                ? prev
                                : [...prev, searchedVehicle.recommendedServiceId]
                            );
                          }
                        }}
                        className="text-sm sm:text-base text-accent hover:underline font-mono font-bold"
                      >
                        + Add Recommended Service
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Specialist Callout */}
            <div className="rounded-[calc(var(--radius-card)*0.7)] bg-muted/50 p-5 border border-border space-y-3 hover:border-accent/40 transition-colors">
              <div className="flex items-center gap-2 text-foreground font-semibold text-sm font-[family-name:var(--font-heading)]">
                <Wrench className="w-4 h-4 text-accent" />
                <span>Mobile Specialist Advantages</span>
              </div>
              <ul className="space-y-2 text-xs text-muted-foreground font-sans">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                  <span>No need to leave your car at a main dealer all day.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                  <span>Official Mazda Digital Service Record (DSR) updated instantly.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                  <span>Genuine Mazda Skyactiv approved oils & parts used.</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Column 2: Service Selection Catalog */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1], delay: 0.15 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="rounded-[calc(var(--radius-card)*0.7)] bg-card p-[clamp(1.5rem,2.6vw,2rem)] text-card-foreground border border-border shadow-sm flex-1 flex flex-col hover:border-accent/30 transition-colors">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
                <div>
                  <h3 className="text-[length:var(--text-h3)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                    Select Mazda Services
                  </h3>
                  <p className="text-[length:var(--text-small)] text-muted-foreground">
                    Click any service to select it for your booking request.
                  </p>
                </div>
                <div className="text-right">
                  <span className="block font-mono text-[11px] text-muted-foreground uppercase tracking-wider">Selected Services</span>
                  <span className="text-xl font-bold font-mono text-accent">{selectedServices.length} Selected</span>
                </div>
              </div>

              {/* Service Cards Grid with Rich Hover Effects */}
              <div className="space-y-3.5 max-h-[560px] overflow-y-auto pr-1">
                {MAZDA_SERVICES.map((service) => {
                  const isSelected = selectedServices.includes(service.id);
                  return (
                    <div
                      key={service.id}
                      onClick={() => toggleService(service.id)}
                      className={`p-4 sm:p-5 rounded-[calc(var(--radius-card)*0.6)] border cursor-pointer transition-all duration-300 transform hover:-translate-y-0.5 ${
                        isSelected
                          ? "bg-background border-accent shadow-md ring-1 ring-accent"
                          : "bg-background/60 border-border hover:border-accent/60 hover:shadow-sm"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <div
                            className={`w-6 h-6 rounded border mt-0.5 flex items-center justify-center transition-colors shrink-0 ${
                              isSelected
                                ? "bg-accent border-accent text-accent-foreground"
                                : "border-muted-foreground/40 bg-background"
                            }`}
                          >
                            {isSelected && <CheckCircle2 className="w-4 h-4 stroke-[3]" />}
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-bold text-foreground text-lg sm:text-xl [font-family:var(--font-heading)]">
                                {service.name}
                              </h4>
                              {service.popular && (
                                <span className="px-2.5 py-0.5 rounded-full bg-accent/20 text-foreground font-mono text-xs uppercase tracking-wider font-semibold">
                                  Popular
                                </span>
                              )}
                            </div>
                            <p className="text-base text-muted-foreground mt-1.5 leading-relaxed font-normal">
                              {service.description}
                            </p>

                            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm sm:text-base text-muted-foreground font-mono">
                              {service.included.slice(0, 3).map((item, idx) => (
                                <span key={idx} className="flex items-center gap-1.5 font-medium text-foreground/90">
                                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="block text-sm sm:text-base font-bold text-accent font-mono">
                            Select Service
                          </span>
                          <span className="block text-xs sm:text-sm text-muted-foreground font-mono mt-0.5">
                            {service.duration}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Summary Bar */}
              <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4 bg-background p-4 rounded-[calc(var(--radius-card)*0.5)] border border-border">
                <div>
                  <span className="text-xs font-mono text-muted-foreground block uppercase">
                    Selected Services ({selectedServices.length}):
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {selectedServices.length === 0
                      ? "No services selected yet"
                      : selectedServiceNames}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href={`#booking-form-${formId}`}
                    className="btn-primary min-h-[2.75rem] px-5 tracking-[0.1125rem] shadow-md hover:scale-105 transition-transform"
                  >
                    <span className="btn-label flex items-center gap-2">
                      <span>Proceed to Book</span>
                      <Calendar className="w-4 h-4" />
                    </span>
                  </a>
                </div>
              </div>

            </div>
          </motion.div>

        </div>

        {/* Interactive Booking Form Dark Card with Scroll Trigger */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          id={`booking-form-${formId}`}
          className="relative mt-[clamp(2.5rem,5vw,4rem)] min-w-0 rounded-[calc(var(--radius-card)*0.7)] bg-deep px-[clamp(1.25rem,3.4vw,3rem)] py-[clamp(1.75rem,3.4vw,3rem)] text-deep-foreground shadow-[0_2.5rem_6rem_-1.5rem_color-mix(in_srgb,var(--foreground)_30%,transparent)] border border-white/10"
        >
          <div aria-hidden="true" className="absolute bottom-[calc(100%-1px)] left-[16%] right-[16%] h-[0.875rem] bg-deep [clip-path:polygon(0.875rem_0,calc(100%-0.875rem)_0,100%_100%,0_100%)]" />

          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent mb-2">
                <Calendar className="w-3.5 h-3.5" />
                <span>Confirm Your Mobile Visit</span>
              </div>
              <h3 className="text-[length:var(--text-h2)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] text-white">
                Book Your Mobile Mazda Specialist
              </h3>
              <p className="text-[length:var(--text-body)] text-white/70 mt-2">
                We'll bring our equipped mobile workshop to your location. Complete your booking details below.
              </p>
            </div>

            {form.sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 rounded-[calc(var(--radius-card)*0.6)] bg-emerald-950/60 border border-emerald-500/40 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/40">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-semibold text-white [font-family:var(--font-heading)]">
                  Booking Inquiry Confirmed!
                </h4>
                <p className="text-white/80 max-w-xl mx-auto text-sm leading-relaxed">
                  Thank you! Our independent Mazda mobile technician will contact you shortly to confirm your booking details.
                </p>

                <div className="p-4 rounded-lg bg-black/40 border border-white/10 max-w-md mx-auto text-left text-xs font-mono text-white/90 space-y-1.5">
                  <div><span className="text-white/50">Vehicle:</span> {searchedVehicle ? `${searchedVehicle.reg} (${searchedVehicle.model})` : "Mazda Specialist Visit"}</div>
                  <div><span className="text-white/50">Services:</span> {selectedServiceNames || "Custom Repair & Diagnostic"}</div>
                  <div><span className="text-white/50">Preferred Slot:</span> {bookingDate || "Earliest Available"} • {bookingTime}</div>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={form.onSubmit} className="flex flex-col gap-[clamp(1.25rem,2.6vw,2.25rem)]">
                {form.honeypot}

                <input type="hidden" name="selected_services" value={selectedServiceNames} />
                <input type="hidden" name="vehicle_reg" value={searchedVehicle?.reg || lookupInput || "N/A"} />

                {/* Form Summary Banner */}
                <div className="p-4 rounded-[calc(var(--radius-card)*0.5)] bg-white/5 border border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
                  <div>
                    <span className="text-white/50 block">Target Vehicle:</span>
                    <span className="text-accent font-bold text-sm">
                      {searchedVehicle ? `${searchedVehicle.reg} - ${searchedVehicle.model} ${searchedVehicle.variant}` : "Vehicle To Be Confirmed"}
                    </span>
                  </div>
                  <div>
                    <span className="text-white/50 block">Chosen Services:</span>
                    <span className="text-white font-medium">{selectedServices.length} Service(s) Selected</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(1.25rem,2.6vw,2.25rem)]">
                  {/* Name */}
                  <div className="flex min-w-0 flex-col gap-2">
                    <label className="text-[length:var(--text-body)] text-white/90">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your Full Name"
                      disabled={form.sent}
                      className="w-full min-w-0 border-0 border-b border-deep-foreground/25 bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/50 focus:border-accent disabled:opacity-60"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex min-w-0 flex-col gap-2">
                    <label className="text-[length:var(--text-body)] text-white/90">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="Phone Number"
                      disabled={form.sent}
                      className="w-full min-w-0 border-0 border-b border-deep-foreground/25 bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/50 focus:border-accent disabled:opacity-60"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex min-w-0 flex-col gap-2">
                    <label className="text-[length:var(--text-body)] text-white/90">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="Email Address"
                      disabled={form.sent}
                      className="w-full min-w-0 border-0 border-b border-deep-foreground/25 bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/50 focus:border-accent disabled:opacity-60"
                    />
                  </div>

                  {/* Location / Postcode */}
                  <div className="flex min-w-0 flex-col gap-2">
                    <label className="text-[length:var(--text-body)] text-white/90">
                      Mobile Address / Postcode *
                    </label>
                    <input
                      type="text"
                      name="company"
                      required
                      placeholder="Location / Postcode"
                      disabled={form.sent}
                      className="w-full min-w-0 border-0 border-b border-deep-foreground/25 bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/50 focus:border-accent disabled:opacity-60"
                    />
                  </div>

                  {/* Preferred Date */}
                  <div className="flex min-w-0 flex-col gap-2">
                    <label className="text-[length:var(--text-body)] text-white/90">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      name="preferred_date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      disabled={form.sent}
                      className="w-full min-w-0 border-0 border-b border-deep-foreground/25 bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-deep-foreground outline-none transition-colors duration-300 focus:border-accent disabled:opacity-60"
                    />
                  </div>

                  {/* Time Slot */}
                  <div className="flex min-w-0 flex-col gap-2">
                    <label className="text-[length:var(--text-body)] text-white/90">
                      Preferred Time Window
                    </label>
                    <select
                      name="time_window"
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      disabled={form.sent}
                      className="w-full min-w-0 cursor-pointer appearance-none border-0 border-b border-deep-foreground/25 bg-transparent bg-[linear-gradient(45deg,transparent_50%,currentColor_50%),linear-gradient(135deg,currentColor_50%,transparent_50%)] bg-[length:0.35rem_0.35rem,0.35rem_0.35rem] bg-[position:calc(100%-0.6rem)_50%,calc(100%-0.25rem)_50%] bg-no-repeat pb-3 pr-8 pt-1 text-[length:var(--text-body)] text-deep-foreground outline-none transition-colors duration-300 focus:border-accent disabled:opacity-60 [&>option]:bg-deep [&>option]:text-deep-foreground"
                    >
                      <option value="Morning">Morning</option>
                      <option value="Afternoon">Afternoon</option>
                      <option value="Late Afternoon">Late Afternoon</option>
                    </select>
                  </div>
                </div>

                {/* Additional Notes */}
                <div className="flex min-w-0 flex-col gap-2">
                  <label className="text-[length:var(--text-body)] text-white/90">
                    Additional Notes / Fault Description
                  </label>
                  <textarea
                    name="topic"
                    rows={3}
                    placeholder="Tell us about any specific warnings, symptoms, or parking access instructions..."
                    disabled={form.sent}
                    className="w-full min-w-0 resize-none border-0 border-b border-deep-foreground/25 bg-transparent pb-3 pt-1 text-[length:var(--text-body)] leading-[1.4] text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/50 focus:border-accent disabled:opacity-60"
                  />
                </div>

                {/* Error Alert */}
                {form.failed && (
                  <div className="p-4 rounded-lg bg-red-950/80 border border-red-500/50 text-red-200 text-sm flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>{form.error || "Unable to send. Please call our mobile specialist directly."}</span>
                  </div>
                )}

                {/* Submit Action */}
                <div className="mt-[clamp(0.5rem,1vw,1rem)] flex flex-col items-center gap-3">
                  <button
                    type="submit"
                    disabled={form.sending}
                    className="btn-primary min-h-[3.6875rem] w-full sm:w-auto sm:min-w-[20rem] tracking-[0.12375rem] before:bg-deep-foreground hover:text-deep focus-visible:text-deep disabled:opacity-60 shadow-lg hover:shadow-[0_0_20px_rgba(167,139,250,0.5)] transition-all duration-300 transform hover:-translate-y-0.5"
                  >
                    <span className="btn-label flex items-center justify-center gap-2">
                      {form.sending ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Sending Booking Request...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Booking Request</span>
                          <Calendar className="w-4 h-4" />
                        </>
                      )}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
