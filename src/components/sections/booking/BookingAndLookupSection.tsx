"use client";

import { useState, useId } from "react";
import { motion, AnimatePresence, useMotionValue } from "motion/react";
import { Search, CheckCircle2, Car, ShieldCheck, Wrench, Calendar, AlertCircle, RefreshCw } from "lucide-react";
import FloatingModelScene from "@/components/kit/FloatingModelScene";
import ExampleSportsCar from "@/components/models/ExampleSportsCar";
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
    engine: "Skyactiv Turbo Diesel",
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
    engine: "Skyactiv Petrol M-Hybrid",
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
    engine: "Skyactiv High-Rev Petrol",
    fuel: "Petrol",
    transmission: "Short-Shift Manual",
    color: "Soul Red Metallic",
    motStatus: "VALID",
    dsrStatus: "Verified Services Recorded",
    recommendedServiceId: "interim-service"
  }
};

const CAR_PAINTS = [
  { name: "Soul Red Crystal", hex: "rgb(180, 20, 30)", desc: "Signature Mazda tri-coat metallic red" },
  { name: "Machine Grey", hex: "rgb(80, 85, 95)", desc: "High-density metallic finish" },
  { name: "Jet Black", hex: "rgb(25, 25, 30)", desc: "Deep mica obsidian black" },
  { name: "Snowflake White", hex: "rgb(235, 238, 242)", desc: "Multi-layer pearl white" },
  { name: "Deep Crystal Blue", hex: "rgb(15, 35, 75)", desc: "Rich mica navy metallic" }
];

export default function BookingAndLookupSection() {
  const form = useSiteForm();
  const formId = useId();

  // State for Vehicle Lookup
  const [lookupInput, setLookupInput] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchedVehicle, setSearchedVehicle] = useState<VehicleRecord | null>(PRESET_VEHICLES["MAZDA CX5"]);

  // State for Selected Services (IDs)
  const [selectedServices, setSelectedServices] = useState<string[]>(["interim-service", "dsr-update"]);

  // State for 3D Paint Color
  const [selectedPaint, setSelectedPaint] = useState(CAR_PAINTS[0]);

  // State for Booking Date / Time Slot
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("Morning");

  // Motion values for 3D Canvas
  const progress = useMotionValue(0.2);
  const spin = useMotionValue(0.1);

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
          engine: "Skyactiv Engine",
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
    <section id="booking" aria-label="Vehicle Lookup & Booking" className="relative bg-background py-[var(--section-space)] text-foreground">
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="mx-auto flex max-w-[58rem] flex-col items-center text-center mb-[clamp(2.5rem,5vw,4rem)]">
          <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">
            Vehicle Lookup & Service Booking
          </p>
          <TerminalTitleSweep
            text="Mazda Vehicle Lookup & Service Booking"
            className="mt-[clamp(0.75rem,1.4vw,1.25rem)] max-w-[18em] text-balance text-[length:var(--text-h1)] leading-none tracking-[-0.05em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          />
          <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.45] tracking-[0.02em] text-muted-foreground">
            Inspect Mazda specs with our vehicle lookup feature, select required mobile services, view 3D vehicle effects, and schedule an expert visit to your location.
          </p>
        </div>

        {/* 3D Car Visualizer Terminal Notch Banner */}
        <div className="relative mb-[clamp(3rem,6vw,5rem)] rounded-[calc(var(--radius-card)*0.85)] bg-deep text-deep-foreground p-[clamp(1.5rem,3.5vw,3rem)] shadow-2xl">
          <div aria-hidden="true" className="absolute bottom-[calc(100%-1px)] left-[16%] right-[16%] h-[0.875rem] bg-deep [clip-path:polygon(0.875rem_0,calc(100%-0.875rem)_0,100%_100%,0_100%)]" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-accent">
                <Car className="w-4 h-4 text-accent" />
                <span>Interactive 3D Mazda Visualizer</span>
              </div>
              <h3 className="text-[length:var(--text-h2)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] text-white">
                Independent Mazda Mobile Specialist
              </h3>
              <p className="text-[length:var(--text-body)] text-white/80 leading-[1.45]">
                We bring specialized OEM Mazda diagnostic equipment, genuine Skyactiv oils, brake systems, and Digital Service Record updates straight to your driveway.
              </p>

              {/* Paint Finish Selector */}
              <div className="pt-3 border-t border-white/15">
                <span className="block font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-white/70 mb-3">
                  Select 3D Vehicle Paint Finish:
                </span>
                <div className="flex flex-wrap gap-3 items-center">
                  {CAR_PAINTS.map((paint) => (
                    <button
                      key={paint.name}
                      type="button"
                      onClick={() => setSelectedPaint(paint)}
                      title={`${paint.name} - ${paint.desc}`}
                      className={`w-9 h-9 rounded-full transition-transform flex items-center justify-center border-2 ${
                        selectedPaint.name === paint.name
                          ? "border-accent scale-110 shadow-[0_0_12px_var(--accent)]"
                          : "border-white/30 hover:scale-105"
                      }`}
                      style={{ backgroundColor: paint.hex }}
                    >
                      {selectedPaint.name === paint.name && (
                        <CheckCircle2 className="w-4 h-4 text-white drop-shadow-md" />
                      )}
                    </button>
                  ))}
                </div>
                <p className="font-mono text-xs text-white/60 mt-2">
                  Active Finish: <span className="text-accent font-semibold">{selectedPaint.name}</span>
                </p>
              </div>
            </div>

            {/* 3D Stage Viewport */}
            <div className="lg:col-span-7 h-[280px] sm:h-[340px] lg:h-[380px] relative rounded-[calc(var(--radius-card)*0.7)] bg-gradient-to-b from-black/50 to-black/90 border border-white/10 overflow-hidden flex items-center justify-center">
              <FloatingModelScene
                model={<ExampleSportsCar color={selectedPaint.hex} />}
                progress={progress}
                spin={spin}
                started={true}
                active={true}
                reduce={false}
                env="studio"
                scale={1.05}
                shadow={true}
                reflect={true}
              />

              <div className="absolute top-4 left-4 z-20 pointer-events-none bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-xs text-white/90 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="font-mono uppercase tracking-wider text-[11px]">3D Interactive Mazda Model</span>
              </div>

              <div className="absolute bottom-4 right-4 z-20 pointer-events-none bg-black/60 backdrop-blur-md px-3.5 py-2 rounded-[var(--radius-button)] border border-white/15 text-xs text-white/90 font-mono text-right">
                <div className="text-accent font-bold text-sm">{searchedVehicle?.model || "MAZDA CX-5"}</div>
                <div className="text-[11px] text-white/70">Genuine Mazda Specialist</div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Grid: Lookup & Services */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-[var(--gap)] gap-y-[clamp(2rem,5vw,3rem)] mb-[clamp(3rem,6vw,5rem)]">
          
          {/* Column 1: Vehicle Lookup */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-[calc(var(--radius-card)*0.7)] bg-card p-[clamp(1.5rem,2.6vw,2rem)] text-card-foreground border border-border shadow-sm">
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
                  <div className="absolute left-3 bg-[gold] text-black font-bold text-xs px-2 py-1 rounded font-mono border border-black/20">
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
                    className="btn-primary absolute right-2 py-1.5 px-3 min-h-[2.25rem] tracking-wider text-xs"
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
                      className={`px-2.5 py-1 rounded-[var(--radius-button)] text-xs font-mono border transition-all ${
                        searchedVehicle?.reg === reg
                          ? "bg-accent text-accent-foreground border-accent font-semibold"
                          : "bg-background text-muted-foreground border-border hover:border-accent/60"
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
                    className="p-4 rounded-[calc(var(--radius-card)*0.6)] bg-deep text-deep-foreground border border-border/30 space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="bg-[gold] text-black font-mono font-bold px-2 py-0.5 rounded text-xs">
                          {searchedVehicle.reg}
                        </span>
                        <span className="font-semibold text-white text-sm [font-family:var(--font-heading)]">
                          {searchedVehicle.make} {searchedVehicle.model}
                        </span>
                      </div>
                      <span className="text-xs bg-emerald-500/20 text-emerald-300 font-mono px-2 py-0.5 rounded border border-emerald-500/30">
                        {searchedVehicle.motStatus} MOT
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="block text-white/50 font-mono">Specification:</span>
                        <span className="text-white/90 font-medium">{searchedVehicle.variant}</span>
                      </div>
                      <div>
                        <span className="block text-white/50 font-mono">Engine & Fuel:</span>
                        <span className="text-white/90 font-medium">{searchedVehicle.engine} ({searchedVehicle.fuel})</span>
                      </div>
                      <div>
                        <span className="block text-white/50 font-mono">Transmission:</span>
                        <span className="text-white/90 font-medium">{searchedVehicle.transmission}</span>
                      </div>
                      <div>
                        <span className="block text-white/50 font-mono">MOT Status:</span>
                        <span className="text-white/90 font-medium">{searchedVehicle.motStatus}</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 text-accent font-mono text-[11px]">
                        <ShieldCheck className="w-3.5 h-3.5" />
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
                        className="text-[11px] text-accent hover:underline font-mono"
                      >
                        + Add Recommended Service
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Specialist Callout */}
            <div className="rounded-[calc(var(--radius-card)*0.7)] bg-muted/50 p-5 border border-border space-y-3">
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
          </div>

          {/* Column 2: Service Selection Catalog */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="rounded-[calc(var(--radius-card)*0.7)] bg-card p-[clamp(1.5rem,2.6vw,2rem)] text-card-foreground border border-border shadow-sm flex-1 flex flex-col">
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

              {/* Service Cards Grid */}
              <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                {MAZDA_SERVICES.map((service) => {
                  const isSelected = selectedServices.includes(service.id);
                  return (
                    <div
                      key={service.id}
                      onClick={() => toggleService(service.id)}
                      className={`p-4 rounded-[calc(var(--radius-card)*0.6)] border cursor-pointer transition-all ${
                        isSelected
                          ? "bg-background border-accent shadow-sm ring-1 ring-accent"
                          : "bg-background/60 border-border hover:border-accent/40"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-5 h-5 rounded border mt-0.5 flex items-center justify-center transition-colors ${
                              isSelected
                                ? "bg-accent border-accent text-accent-foreground"
                                : "border-muted-foreground/40 bg-background"
                            }`}
                          >
                            {isSelected && <CheckCircle2 className="w-4 h-4 stroke-[3]" />}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-semibold text-foreground text-sm [font-family:var(--font-heading)]">
                                {service.name}
                              </h4>
                              {service.popular && (
                                <span className="px-2 py-0.5 rounded-full bg-accent/20 text-foreground font-mono text-[10px] uppercase tracking-wider font-semibold">
                                  Popular
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1 leading-normal">
                              {service.description}
                            </p>

                            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground font-mono">
                              {service.included.slice(0, 3).map((item, idx) => (
                                <span key={idx} className="flex items-center gap-1">
                                  <span className="w-1 h-1 rounded-full bg-accent" />
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="block text-xs font-semibold text-accent font-mono">
                            Select Service
                          </span>
                          <span className="block text-[11px] text-muted-foreground font-mono">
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
                    className="btn-primary min-h-[2.75rem] px-5 tracking-[0.1125rem]"
                  >
                    <span className="btn-label flex items-center gap-2">
                      <span>Proceed to Book</span>
                      <Calendar className="w-4 h-4" />
                    </span>
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Interactive Booking Form Dark Card */}
        <div id={`booking-form-${formId}`} className="relative mt-[clamp(2.5rem,5vw,4rem)] min-w-0 rounded-[calc(var(--radius-card)*0.7)] bg-deep px-[clamp(1.25rem,3.4vw,3rem)] py-[clamp(1.75rem,3.4vw,3rem)] text-deep-foreground shadow-[0_2.5rem_6rem_-1.5rem_color-mix(in_srgb,var(--foreground)_30%,transparent)]">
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
                    className="btn-primary min-h-[3.6875rem] w-full sm:w-auto sm:min-w-[20rem] tracking-[0.12375rem] before:bg-deep-foreground hover:text-deep focus-visible:text-deep disabled:opacity-60"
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
        </div>

      </div>
    </section>
  );
}
