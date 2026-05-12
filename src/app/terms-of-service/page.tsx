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
              { name: "Services", id: "/#services" },
              { name: "Contacto", id: "/#contact" },
            ]}
            button={{ text: "WhatsApp ", href: "https://wa.me/573011471991" }}
          />
        </div>
        <div className="bg-[#E7DFD1] py-16">
          <div className="max-w-4xl mx-auto px-4">
            <LegalSection
              layout="page"
              title="Términos Legales"
              subtitle="Términos de Servicio, Privacidad y Devoluciones"
              sections={[
                {
                  heading: "Términos y Condiciones",                  content: {
                    type: "paragraph",                    text: "Al utilizar Cartagena Pet Delivery, usted acepta nuestras condiciones de servicio. Proporcionamos servicios de gestión y entrega para mascotas. Los pedidos se procesan según disponibilidad. Los precios y servicios pueden estar sujetos a cambios sin previo aviso."
                  }
                },
                {
                  heading: "Política de Privacidad",                  content: {
                    type: "paragraph",                    text: "Nos tomamos muy en serio la privacidad de sus datos. Recopilamos información necesaria para la logística de entrega y comunicación efectiva. No compartimos sus datos personales con terceros sin su consentimiento explícito."
                  }
                },
                {
                  heading: "Devoluciones y Cambios",                  content: {
                    type: "numbered-list",                    items: [
                      "Los cambios de productos deben notificarse en un plazo de 24 horas tras la recepción.",                      "El producto debe estar en su empaque original y sin signos de uso.",                      "En caso de error en la entrega por nuestra parte, el cambio no tendrá costo adicional.",                      "No se aceptan devoluciones de productos perecederos o abiertos, salvo defecto de fábrica."
                    ]
                  }
                }
              ]}
            />
          </div>
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}