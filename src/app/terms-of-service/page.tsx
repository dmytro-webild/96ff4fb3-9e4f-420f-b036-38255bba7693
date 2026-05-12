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
                  heading: "Terminos y condiciones",                  content: { type: "paragraph", text: "Al utilizar Cartagena Pet Delivery, usted acepta nuestras condiciones de servicio. Proporcionamos servicios de gestión y entrega para mascotas. Los pedidos se procesan según disponibilidad. Los precios y servicios pueden estar sujetos a cambios sin previo aviso." }
                },
                {
                  heading: "Política de Privacidad",                  content: { type: "list", items: ["Recopilamos datos básicos de entrega.", "Protegemos su información con cifrado.", "No vendemos datos a terceros.", "Utilizamos cookies para mejorar la experiencia.", "Usted tiene derecho de acceso a sus datos.", "La retención de datos es limitada.", "Implementamos medidas de seguridad físicas.", "Notificamos sobre cambios en políticas."] }
                },
                {
                  heading: "Devoluciones y cambios",                  content: { type: "numbered-list", items: ["Notificar en un plazo de 24 horas tras la recepción.", "Producto debe estar en empaque original y sin uso."] }
                },
                {
                  heading: "Condiciones",                  content: { type: "list", items: ["Sin costo adicional por error de entrega.", "No aplica para productos perecederos abiertos.", "Requiere comprobante de compra.", "Inspección de empaque requerida.", "Reembolso procesado en 5 días hábiles."] }
                }
              ]}
            />
          </div>
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}