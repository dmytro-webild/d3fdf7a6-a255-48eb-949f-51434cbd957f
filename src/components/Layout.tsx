import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="lime" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="MSMT Mazda Specialist"
          navItems={[
            {
              name: "Services",
              href: "#platform"
            },
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Reviews",
              href: "#testimonial-notch-video-1"
            },
            {
              name: "FAQ",
              href: "#faq-lime-accordion-1"
            }
          ]}
          primaryButton={{
            text: "Enquire Now",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Our Services",
            href: "#platform"
          }}
        />
      </header>
      <main className="flex-grow" data-button="lime" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="MSMT Independent Mazda Specialist"
          note="Professional mobile Mazda repairs, servicing, and diagnostics delivered directly to your door."
          columns={[
            {
              title: "Services & About",
              links: [
                {
                  text: "Mobile Services",
                  href: "#platform"
                },
                {
                  text: "About MSMT",
                  href: "#about"
                },
                {
                  text: "Customer Reviews",
                  href: "#testimonial-notch-video-1"
                }
              ]
            },
            {
              title: "Help & Contact",
              links: [
                {
                  text: "Frequently Asked Questions",
                  href: "#faq-lime-accordion-1"
                },
                {
                  text: "Get in Touch",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "Facebook",
              href: "#"
            },
            {
              text: "Instagram",
              href: "#"
            }
          ]}
          copyright="© 2026 MSMT Independent Mazda Specialist. All rights reserved."
          legal="Privacy Policy, Terms of Service"
        />
      </footer>
    </div>
  );
}
