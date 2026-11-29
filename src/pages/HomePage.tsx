import HeroParticleIsland from "@/components/sections/hero/HeroParticleIsland";
import CtaParticleRock from "@/components/sections/statement/CtaParticleRock";
import ServicesFieldCards from "@/components/sections/features/ServicesFieldCards";
import GalleryFieldRail from "@/components/sections/gallery/GalleryFieldRail";
import TestimonialCaseSlider from "@/components/sections/testimonial/TestimonialCaseSlider";
import FaqNumberedRows from "@/components/sections/faq/FaqNumberedRows";
import ContactTickForm from "@/components/sections/contact/ContactTickForm";
import LoaderSignalDot from "@/components/loaders/LoaderSignalDot";

export default function HomePage() {
  return (
    <>
      <LoaderSignalDot
        readout="Austin, TX"
        brand="Green Ridge Landscaping"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroParticleIsland" data-webild-section-id="HeroParticleIsland-1" data-section="hero" data-scene>
        <HeroParticleIsland
          title="Austin Landscape Design & Lawn Care"
          description="Custom landscape design, native gardens, and reliable lawn maintenance across Austin, Texas."
          primaryButton={{
            text: "Get a quote",
            href: "#contact"
          }}
          readoutValue={4.9}
          readoutUnit="Rating"
          readoutCaption="Over 500 Austin yards transformed"
          scrollHint="Scroll to explore"
          introDelay={1.4}
        />
      </div>

      <div id="cta" data-webild-section="CtaParticleRock" data-webild-section-id="CtaParticleRock-1" data-section="cta">
        <CtaParticleRock
          title="Built for Austin weather, designed for your home"
          description="For 12 years, we have crafted Central Texas outdoor spaces with native plants and reliable care."
          primaryButton={{
            text: "Request an estimate",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore services",
            href: "#services"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesFieldCards" data-webild-section-id="ServicesFieldCards-1" data-section="services">
        <ServicesFieldCards
          tag="Services"
          title="Care for every corner of your yard"
          items={[
            {
              label: "Lawn Maintenance",
              title: "Lawn Care & Upkeep",
              imageSrc: "https://img.b2bpic.net/free-photo/aerial-view-lush-green-lawn-bordered-by-dense-forest_1308-189497.jpg",
              imageAlt: "Aerial View of a Lush Green Lawn Bordered by Dense Forest",
              description: "Weekly mowing, edging, seasonal feeding, and organic weed control."
            },
            {
              label: "Custom Design",
              title: "Landscape & Stonework",
              imageSrc: "https://img.b2bpic.net/free-photo/cactus_23-2148013463.jpg",
              imageAlt: "Cactus",
              description: "Native Texas plants, patio stonework, and drought-tolerant xeriscaping."
            },
            {
              label: "Smart Irrigation",
              title: "Irrigation & Water Care",
              imageSrc: "https://img.b2bpic.net/free-photo/blue-watering-can-near-plants-growing-greenhouse_23-2147948319.jpg",
              imageAlt: "Blue watering can near plants growing in greenhouse",
              description: "Drip system installation, sprinkler repairs, and seasonal water audits."
            },
            {
              label: "Outdoor Living",
              title: "Patios & Living Spaces",
              imageSrc: "https://img.b2bpic.net/free-photo/rustic-patio-furniture-house-deck-with-vegetation_23-2150698294.jpg",
              imageAlt: "Rustic patio furniture on house deck with vegetation",
              description: "Custom stone walkways, garden seating, and outdoor dining features."
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryFieldRail" data-webild-section-id="GalleryFieldRail-1" data-section="gallery" data-scene>
        <GalleryFieldRail
          tag="Portfolio"
          title="Recent Austin yards"
          items={[
            {
              title: "Texas Limestone Path",
              readout: "180 sq ft",
              imageSrc: "https://img.b2bpic.net/free-photo/path-way_74190-3770.jpg",
              imageAlt: "Path way"
            },
            {
              title: "Flagstone Patio Area",
              readout: "450 sq ft",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-shot-pathway-park-surrounded-by-grasses-flowers_181624-20486.jpg",
              imageAlt: "Beautiful shot of a pathway in the park surrounded by grasses and flowers"
            },
            {
              title: "Native Bed Planting",
              readout: "24 species",
              imageSrc: "https://img.b2bpic.net/free-photo/outdoor-flowers_23-2148164063.jpg",
              imageAlt: "Outdoor flowers"
            },
            {
              title: "Accent Outdoor Lights",
              readout: "16 fixtures",
              imageSrc: "https://img.b2bpic.net/free-photo/glass-balls-with-candles-hang-before-window_1304-5598.jpg",
              imageAlt: "Glass balls with candles hang before the window"
            },
            {
              title: "Austin Xeriscape Yard",
              readout: "600 sq ft",
              imageSrc: "https://img.b2bpic.net/free-photo/color-detail-texture-sharp-grow_1232-3750.jpg",
              imageAlt: "color detail texture sharp grow"
            },
            {
              title: "Custom Outdoor Living",
              readout: "320 sq ft",
              imageSrc: "https://img.b2bpic.net/free-photo/rustic-deck-with-patio-furniture-vegetation_23-2150698456.jpg",
              imageAlt: "Rustic deck with patio furniture and vegetation"
            },
            {
              title: "Manicured Hedge Lines",
              readout: "150 linear ft",
              imageSrc: "https://img.b2bpic.net/free-photo/calm-place-prepared-desk-waiting-food-visitors-evening-time_146671-14404.jpg",
              imageAlt: "prepared outdoor dining table"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialCaseSlider" data-webild-section-id="TestimonialCaseSlider-1" data-section="testimonial">
        <TestimonialCaseSlider
          tag="Reviews"
          title="What Austin homeowners say"
          items={[
            {
              quote: "The team converted our patchy lawn into a drought-hardy native garden that looks great all summer.",
              name: "Chloe Carter",
              role: "Homeowner in South Austin",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-modern-house-cement-view-from-garden_1127-3209.jpg?_wi=1",
              imageAlt: "modern house exterior with garden"
            },
            {
              quote: "Reliable lawn maintenance every single week. They close gates and leave everything spotless.",
              name: "Ethan Turner",
              role: "Property Owner in Mueller",
              imageSrc: "https://img.b2bpic.net/free-photo/green-lizard-crawling-rocks_23-2148245187.jpg",
              imageAlt: "green lizard on stone wall"
            },
            {
              quote: "Our flagstone patio and fire pit are exactly what we wanted for weekend family cookouts.",
              name: "Katie Morales",
              role: "Homeowner in Westlake",
              imageSrc: "https://img.b2bpic.net/free-photo/old-wooden-dock-with-murky-water_181624-21560.jpg",
              imageAlt: "old wooden dock on water"
            },
            {
              quote: "Fast response, clear pricing, and high quality stone work. Easily the best crew in town.",
              name: "Daniel Hughes",
              role: "Homeowner in Crestview",
              imageSrc: "https://img.b2bpic.net/free-photo/garden-center_23-2148013459.jpg",
              imageAlt: "potted plants at garden center"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqNumberedRows" data-webild-section-id="FaqNumberedRows-1" data-section="faq">
        <FaqNumberedRows
          tag="Questions"
          title="Before you get started"
          items={[
            {
              title: "What areas of Austin do you serve?",
              description: "We cover all of Austin, including Westlake, South Austin, Mueller, Central Austin, and immediate surrounding neighborhoods with prompt local service."
            },
            {
              title: "Are your plant choices sustainable for Texas heat?",
              description: "Yes. We emphasize native Texas perennials, drought-tolerant grasses, and smart drip irrigation systems designed to thrive during hot Austin summers."
            },
            {
              title: "Do you offer seasonal yard cleanups?",
              description: "Yes, we provide seasonal leaf removal, mulch refreshes, garden bed edging, and spring cutbacks to keep your landscaping tidy year-round."
            },
            {
              title: "How do outdoor living space installations work?",
              description: "We start with an on-site consultation to discuss your vision, evaluate your yard's slope, and design custom stone patios, walkways, or fire pits."
            },
            {
              title: "How often should routine lawn care be scheduled?",
              description: "Most Austin properties benefit from weekly or bi-weekly maintenance visits during peak growing seasons to keep turf healthy and properly edged."
            },
            {
              title: "How can I get an estimate for my property?",
              description: "You can reach out through our contact form or call us directly. We will schedule a visit to review your yard and provide a clear written estimate."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactTickForm" data-webild-section-id="ContactTickForm-1" data-section="contact">
        <ContactTickForm
          title="Request Your Estimate"
          submitText="Request Quote"
          successText="Thank you! We will reach out to schedule your property visit."
          readout="30.26 N 97.74 W"
          sendingText="Sending request..."
          errorText="Could not send. Please try again."
          labels={{
            name: "Full Name",
            email: "Email Address",
            company: "Property Address",
            message: "Project Details"
          }}
        />
      </div>
    </>
  );
}
