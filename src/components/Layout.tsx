import { Outlet } from "react-router-dom";
import NavbarHudBar from "@/components/navbars/NavbarHudBar";
import FooterFieldWordmark from "@/components/sections/footer/FooterFieldWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-particles="earth" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHudBar
          brand="Green Ridge Landscaping"
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "About",
              href: "#contact"
            },
            {
              name: "Gallery",
              href: "#gallery"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Get an Estimate",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-particles="earth" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterFieldWordmark
          brand="Green Ridge Landscaping"
          offices={[
            "4201 S Congress Ave",
            "Austin, TX 78745"
          ]}
          columns={[
            {
              title: "Company",
              links: [
                {
                  text: "About Us",
                  href: "#contact"
                },
                {
                  text: "Project Gallery",
                  href: "#gallery"
                },
                {
                  text: "Contact",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Services",
              links: [
                {
                  text: "Lawn Care & Maintenance",
                  href: "#services"
                },
                {
                  text: "Native Garden Design",
                  href: "#services"
                },
                {
                  text: "Outdoor Living Installation",
                  href: "#services"
                }
              ]
            },
            {
              title: "Resources",
              links: [
                {
                  text: "Client Reviews",
                  href: "#testimonial"
                },
                {
                  text: "FAQs",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Get in Touch",
              links: [
                {
                  text: "hello@greenridgelandscaping.com",
                  href: "mailto:hello@greenridgelandscaping.com"
                },
                {
                  text: "Request a Quote",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 Green Ridge Landscaping. All rights reserved."
          backToTop="Back to top"
          imageSrc="https://img.b2bpic.net/free-photo/beautiful-modern-house-cement-view-from-garden_1127-3209.jpg?_wi=2"
          imageAlt="Austin home exterior featuring freshly installed native landscaping"
          ariaLabel="Footer navigation"
        />
      </footer>
    </div>
  );
}
