"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import LegalSection from "@/components/legal/LegalSection";
import ReactLenis from "lenis/react";

export default function TermsPage() {
  return (
    <ThemeProvider defaultButtonVariant="text-stagger" defaultTextAnimation="entrance-slide" borderRadius="rounded" contentWidth="medium" sizing="medium" background="circleGradient" cardStyle="glass-elevated" primaryButtonStyle="gradient" secondaryButtonStyle="glass" headingFontWeight="normal">
      <ReactLenis root>
        <NavbarLayoutFloatingInline
          brandName="Cartagena Pet Delivery"
          navItems={[
            { name: "Home", id: "/" },
            { name: "Terminos y Condiciones", id: "/terminos-y-condiciones" },
          ]}
          button={{ text: "WhatsApp ", href: "https://wa.me/573011471991" }}
          animateOnLoad={false}
        />
        <LegalSection
          layout="page"
          title="Términos y Condiciones"
          sections={[
            {
              heading: "Términos y Condiciones Generales",              content: { type: "paragraph", text: "Bienvenido a Cartagena Pet Delivery. Al utilizar nuestro servicio, aceptas cumplir con los términos detallados aquí para garantizar la mejor experiencia para tu mascota y tu hogar." }
            },
            {
              heading: "Política de Tratamiento de Datos",              content: { type: "paragraph", text: "Valoramos tu privacidad. Tus datos se utilizan exclusivamente para gestionar las entregas de los productos de tu mascota y personalizar nuestras recomendaciones de cuidado." }
            },
            {
              heading: "Cambios y Devoluciones",              content: { type: "paragraph", text: "Si algún producto no cumple con lo esperado, comunícate con nosotros por WhatsApp en las primeras 24 horas para gestionar la revisión o cambio correspondiente según el estado del empaque." }
            }
          ]}
        />
      </ReactLenis>
    </ThemeProvider>
  );
}