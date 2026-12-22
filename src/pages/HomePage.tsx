import MazdaCX5StudioHero from "@/components/sections/hero/MazdaCX5StudioHero";
import AboutCentredStatementLogos from "@/components/sections/about/AboutCentredStatementLogos";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import BookingAndLookupSection from "@/components/sections/booking/BookingAndLookupSection";
import MetricsNotchOdometer from "@/components/sections/metrics/MetricsNotchOdometer";
import TestimonialNotchVideo from "@/components/sections/testimonial/TestimonialNotchVideo";
import FaqLimeAccordion from "@/components/sections/faq/FaqLimeAccordion";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <LoaderNotchSplit
        brand="MSMT Independent Mazda Specialist"
      />

      <div id="home" data-webild-section="MazdaCX5StudioHero" data-webild-section-id="MazdaCX5StudioHero-1" data-section="home" data-scene className="scroll-mt-28 lg:scroll-mt-36">
        <MazdaCX5StudioHero
          label="Expert Care"
          title="Mazda Specialist, Delivered to Your Door"
          primaryButton={{
            text: "Book an Appointment",
            href: "#booking"
          }}
          secondaryButton={{
            text: "Call Now",
            href: "tel:+447911123456"
          }}
        />
      </div>

      <div id="about" data-webild-section="AboutCentredStatementLogos" data-webild-section-id="AboutCentredStatementLogos-1" data-section="about" className="scroll-mt-28 lg:scroll-mt-36">
        <AboutCentredStatementLogos
          label="About MSMT"
          title="Independent Mazda Specialists with Years of Experience"
          description="Equipped with dealer-level Mazda diagnostic software, genuine Skyactiv components, and official Digital Service Record logging delivered directly to your location."
          items={[
            {
              name: "OEM Diagnostics",
              tagline: "Dealer-Level Electronic Diagnostics",
              description: "Full electronic OBD-II diagnostic scans, module adaptation, electronic fault-finding, and live sensor telemetry performed on-location with official Mazda diagnostic software.",
              badge: "Dealer Diagnostic Protocol",
              imageSrc: "https://img.b2bpic.net/free-photo/focused-manly-woman-is-doing-car-diagnostic-with-computer-help-auto-service_613910-17106.jpg?_wi=1",
              imageAlt: "Mazda electronic diagnostic scan in progress",
              highlights: ["Real-Time Sensor Telemetry", "ECU Fault Code Clearing", "On-Site Module Adaptation"],
              iconName: "Cpu"
            },
            {
              name: "Genuine Parts",
              tagline: "100% Mazda Original Equipment",
              description: "We exclusively fit authentic Mazda Skyactiv filters, synthetic oils, spark plugs, belts, and factory brake pads to ensure optimum performance and complete vehicle warranty protection.",
              badge: "100% Genuine Mazda",
              imageSrc: "https://img.b2bpic.net/free-photo/car-being-taking-care-workshop_23-2149580564.jpg?_wi=1",
              imageAlt: "Genuine Mazda Skyactiv oil and parts replacement",
              highlights: ["Genuine Skyactiv Oils", "Preserves Warranty", "OEM Brakes & Filters"],
              iconName: "ShieldCheck"
            },
            {
              name: "Skyactiv Tech",
              tagline: "Skyactiv Engine Specialist",
              description: "Specialized tuning, DPF maintenance, and mechanical care for Skyactiv-G, Skyactiv-D, and e-Skyactiv-X engine platforms.",
              badge: "G, D & X Architecture",
              highlights: ["G, D & X Platforms", "DPF System Care", "Engine Calibration"],
              iconName: "Zap"
            },
            {
              name: "Mobile Repairs",
              tagline: "We Come Directly To You",
              description: "Skip garage waiting rooms. Our fully equipped mobile unit brings dealership-grade tools and service to your home or office.",
              badge: "Doorstep Convenience",
              highlights: ["At Home or Work", "Zero Towing Needed", "Garage-Quality On-Site"],
              iconName: "Wrench"
            },
            {
              name: "Digital Record",
              tagline: "Official Mazda DSR Logging",
              description: "Every service is officially logged directly onto Mazda's central Digital Service Record portal to maintain full history and resale value.",
              badge: "Official Mazda Database",
              highlights: ["Mazda DSR Registry", "Protects Resale Value", "Full History Kept"],
              iconName: "FileCheck"
            },
            {
              name: "Warranty Preserved",
              tagline: "Block Exemption Compliant",
              description: "Dealer-standard servicing and authentic Skyactiv components fully protect manufacturer warranty under EU Block Exemption regulations.",
              badge: "Warranty Protection",
              highlights: ["Block Exemption", "100% Legal Rights", "Manufacturer Spec"],
              iconName: "Award"
            }
          ]}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery className="scroll-mt-28 lg:scroll-mt-36">
        <FeaturesExpandCards
          label="Our Services"
          title="Comprehensive Mazda Solutions"
          description="Mobile service built for your busy schedule."
          items={[
            {
              label: "Diagnostics",
              title: "Engine Diagnostics",
              description: "Full electronic scan and performance check delivered directly to your location.",
              imageSrc: "https://img.b2bpic.net/free-photo/focused-manly-woman-is-doing-car-diagnostic-with-computer-help-auto-service_613910-17106.jpg?_wi=2",
              imageAlt: "Focused manly woman is doing car diagnostic with computer help at auto service.",
              cta: {
                text: "Book service",
                href: "#contact"
              }
            },
            {
              label: "Servicing",
              title: "Regular Servicing",
              description: "Manufacturer-spec interval service using genuine Mazda parts and approved oils.",
              imageSrc: "https://img.b2bpic.net/free-photo/car-being-taking-care-workshop_23-2149580564.jpg?_wi=2",
              imageAlt: "Car being taking care of in workshop",
              cta: {
                text: "Book service",
                href: "#contact"
              }
            },
            {
              label: "Brakes",
              title: "Brake Systems",
              description: "Expert pad replacement, disc fitting, and complete brake fluid service on-site.",
              imageSrc: "https://img.b2bpic.net/free-photo/mechanic-changing-brake-discs-car-service_1303-26910.jpg",
              imageAlt: "Mechanic changing brake discs in car service",
              cta: {
                text: "Book service",
                href: "#contact"
              }
            },
            {
              label: "Electrical",
              title: "Electrical Repairs",
              description: "Advanced electronic fault finding, battery testing, and wiring troubleshooting.",
              imageSrc: "https://img.b2bpic.net/free-photo/composition-with-digital-tablet-electrician-work-items_169016-24255.jpg",
              imageAlt: "Composition with digital tablet and electrician work items",
              cta: {
                text: "Book service",
                href: "#booking"
              }
            }
          ]}
        />
      </div>

      <div id="booking" data-webild-section="BookingAndLookupSection" data-webild-section-id="BookingAndLookupSection-1" data-section="booking" className="scroll-mt-28 lg:scroll-mt-36">
        <BookingAndLookupSection />
      </div>

      <div id="metrics-notch-odometer" data-webild-section="MetricsNotchOdometer" data-webild-section-id="MetricsNotchOdometer-1" data-section="metrics-notch-odometer" className="scroll-mt-28 lg:scroll-mt-36">
        <MetricsNotchOdometer
          label="Our Impact"
          title="Trusted by Local Drivers"
          context="Reliable mobile service statistics across our local area."
          items={[
            {
              value: 15,
              suffix: "+",
              label: "Years of Mazda expertise"
            },
            {
              value: 2,
              suffix: "k+",
              label: "Cars serviced locally"
            },
            {
              value: 99,
              suffix: "%",
              label: "Customer satisfaction rate"
            }
          ]}
          ariaLabel="MSMT key metrics and statistics"
        />
      </div>

      <div id="testimonial-notch-video-1" data-webild-section="TestimonialNotchVideo" data-webild-section-id="TestimonialNotchVideo-1" data-section="testimonial-notch-video-1" className="scroll-mt-28 lg:scroll-mt-36">
        <TestimonialNotchVideo
          label="Customer Voice"
          quote="The mobile service saved me a day at the dealership. Fantastic results."
          name="Sarah L."
          role="CX-5 Owner"
          company="Mazda Owner"
          avatarSrc="https://img.b2bpic.net/free-photo/beautiful-young-woman-driving-her-new-car-sunset-woman-car-close-up-portrait-pleasant-looking-female-with-glad-positive-expression-woman-casual-wear-driving-car_657921-581.jpg"
          imageSrc="https://img.b2bpic.net/free-photo/mechanic-explaining-quotation-customer_1170-1560.jpg"
          imageAlt="Mechanic explaining quotation to a customer"
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1" className="scroll-mt-28 lg:scroll-mt-36">
        <FaqLimeAccordion
          label="Common Questions"
          title="Everything You Need to Know"
          description="Questions about our mobile Mazda repair and diagnostic services."
          contactLabel="Still Have Questions?"
          contactTitle="Speak directly with our independent Mazda specialist."
          contactButton={{
            text: "Get in Touch",
            href: "#contact"
          }}
          items={[
            {
              title: "Are you mobile?",
              description: "Yes, we bring our fully-equipped workshop to you."
            },
            {
              title: "What models do you cover?",
              description: "We specialize in all modern Mazda passenger and SUV models."
            },
            {
              title: "How do I book a mobile Mazda repair?",
              description: "Call our team directly or submit an inquiry using our online contact form to arrange a visit at your location."
            },
            {
              title: "Do you use specialized Mazda diagnostic equipment?",
              description: "Yes, we use professional Mazda diagnostic tools to accurately troubleshoot engine codes, electrical faults, and routine maintenance."
            },
            {
              title: "What areas do you serve for mobile visits?",
              description: "We provide mobile Mazda servicing and diagnostics directly to your home or office throughout our regional service area."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact" className="scroll-mt-28 lg:scroll-mt-36">
        <ContactDarkFormCardTerminal
          label="Ready to Start?"
          title="Get an expert Mazda mobile mechanic today"
          description="Professional mobile Mazda repairs and diagnostics delivered directly to your location."
          itemsTitle="What happens next"
          items={[
            "Submit your vehicle details and location",
            "We confirm your quote and arrival time",
            "Our mobile mechanic arrives at your door"
          ]}
          note="Mobile service to your door"
          topics={[
            "Mobile Diagnostics",
            "Routine Servicing",
            "Brake & Engine Repairs",
            "General Inquiry"
          ]}
          submitText="Book Now"
          labels={{
            name: "Full name",
            role: "Mazda model & year",
            phone: "Phone number",
            email: "Email address",
            company: "Location / postcode",
            topic: "Service needed"
          }}
          placeholders={{
            name: "Your name",
            role: "e.g. Mazda 3 (2018)",
            phone: "07700 900123",
            email: "you@example.com",
            company: "Your postcode",
            topic: "Select service needed"
          }}
          successText="Thank you. Our mobile Mazda specialist will contact you shortly."
          sendingText="Sending inquiry..."
          errorText="Unable to send. Please call us directly."
        />
      </div>
    </>
  );
}
