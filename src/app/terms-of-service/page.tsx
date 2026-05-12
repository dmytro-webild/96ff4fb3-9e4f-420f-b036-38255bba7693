"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import LegalSection from "@/components/legal/LegalSection";
import ReactLenis from "lenis/react";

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
        <div className="bg-[#E7DFD1] py-8">
            <NavbarLayoutFloatingInline
                brandName="Cartagena Pet Delivery"
                navItems={[
                  { name: "Home", id: "/" },
                ]}
                button={{ text: "WhatsApp ", href: "https://wa.me/573011471991" }}
            />
        </div>
        <div className="bg-[#E7DFD1] py-16">
          <div className="max-w-4xl mx-auto px-4">
            <h1 className="text-3xl font-bold mb-8">Términos de Servicio</h1>
            <textarea 
                className="w-full h-[600px] p-6 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                placeholder="Copia y pega toda tu información legal aquí..."
            />
          </div>
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
