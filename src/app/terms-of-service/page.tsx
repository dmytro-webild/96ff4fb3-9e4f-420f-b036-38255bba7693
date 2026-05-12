"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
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
            <h1 className="text-4xl font-bold mb-8 text-slate-900 opacity-100">Términos y condiciones</h1>
            <div className="p-8 bg-white/50 rounded-2xl shadow-sm border border-white/20 opacity-100">
              <p className="text-lg leading-relaxed text-slate-800">
                Al utilizar nuestro servicio de suscripción y entrega a domicilio, aceptas cumplir con nuestras políticas de gestión de pedidos y tiempos de respuesta. Nos comprometemos a garantizar la calidad de los productos entregados y la puntualidad en nuestros recorridos. Cualquier modificación en los servicios debe notificarse con antelación para asegurar la continuidad operativa sin inconvenientes.
              </p>
            </div>
          </div>
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}