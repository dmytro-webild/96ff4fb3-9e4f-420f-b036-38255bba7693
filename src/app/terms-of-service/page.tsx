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
        <div id="terms" data-section="terms" className="bg-[#E7DFD1] py-16">
          <LegalSection 
            layout="page"
            title="Términos de servicio"
            subtitle="Términos y condiciones"
            sections={[
              {
                heading: "Introducción",                content: { 
                  type: "paragraph", 
                  text: "Al utilizar nuestro servicio de suscripción y entrega a domicilio, aceptas cumplir con nuestras políticas de gestión de pedidos y tiempos de respuesta. Nos comprometemos a garantizar la calidad de los productos entregados y la puntualidad en nuestros recorridos. Cualquier modificación en los servicios debe notificarse con antelación para asegurar la continuidad operativa sin inconvenientes."
                }
              },
              {
                heading: "Política de Envíos",                content: {
                  type: "list",                  items: [
                    "Entregas diarias de 8am a 6pm.",                    "Seguimiento continuo de pedidos.",                    "Prioridad en caso de escasez de productos."
                  ]
                }
              }
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}