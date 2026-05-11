"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import LegalSection from "@/components/legal/LegalSection";

export default function TermsPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="medium"
      sizing="medium"
      background="aurora"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav" className="bg-[#E7DFD1]">
          <NavbarLayoutFloatingInline
            brandName="Cartagena Pet Delivery"
            navItems={[
              { name: "Services", id: "/" },
              { name: "Parque virtual", id: "/" },
              { name: "Contact", id: "/" },
            ]}
            button={{ text: "WhatsApp ", href: "https://wa.me/573011471991" }}
            animateOnLoad={false}
          />
        </div>

        <div className="py-20 bg-[#E7DFD1]">
          <LegalSection
            layout="page"
            title="Terms and Conditions"
            subtitle="Last updated: May 2025"
            sections={[
              {
                heading: "1. Acceptance of Terms",                content: { type: "paragraph", text: "By accessing and using our pet delivery services, you agree to comply with and be bound by these terms. If you do not agree to any part of these terms, please do not use our services." }
              },
              {
                heading: "2. Service Provision",                content: { type: "list", items: ["We strive to provide timely delivery of pet supplies.", "Availability of products may vary based on market conditions.", "We reserve the right to refuse service for any reason."] }
              },
              {
                heading: "3. User Responsibilities",                content: { type: "numbered-list", items: ["Provide accurate delivery information.", "Ensure someone is available to receive the delivery.", "Inform us of any specific delivery instructions."] }
              }
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}