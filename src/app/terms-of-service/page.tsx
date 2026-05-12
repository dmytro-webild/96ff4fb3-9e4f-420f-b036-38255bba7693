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
        <div className="bg-[#E7DFD1] pb-20">
            <NavbarLayoutFloatingInline
                brandName="Cartagena Pet Delivery"
                navItems={[
                  { name: "Home", id: "/" },
                ]}
                button={{ text: "WhatsApp ", href: "https://wa.me/573011471991" }}
            />
        </div>
        <LegalSection
          layout="page"
          title="Términos de Servicio"
          sections={[
            {
              heading: "Términos y Condiciones",              content: [
                { type: "paragraph", text: "Bienvenido a Cartagena Pet Delivery. Al utilizar nuestros servicios, usted acepta los siguientes términos que rigen nuestra relación comercial." },
                { type: "list", items: ["El servicio está disponible exclusivamente en la ciudad de Cartagena.", "Los pedidos deben realizarse con al menos 24 horas de antelación para asegurar disponibilidad.", "Nos reservamos el derecho de ajustar los precios según las condiciones del mercado y proveedores."] }
              ]
            },
            {
              heading: "Política de Privacidad",              content: [
                { type: "paragraph", text: "Su información personal es tratada con la máxima confidencialidad. Recopilamos datos básicos de contacto y preferencias de sus mascotas solo para mejorar la eficiencia del servicio." },
                { type: "list", items: ["No compartimos datos con terceros sin su consentimiento explícito.", "Los pagos son gestionados mediante pasarelas seguras.", "Usted tiene derecho a solicitar la eliminación de sus datos en cualquier momento."] }
              ]
            },
            {
              heading: "Devoluciones y Cambios",              content: [
                { type: "paragraph", text: "Garantizamos la satisfacción con los productos entregados. Si recibe un producto en mal estado, procederemos con el cambio de manera inmediata." },
                { type: "numbered-list", items: ["Notifique cualquier irregularidad en el producto dentro de las primeras 12 horas tras la recepción.", "El producto debe conservar su empaque original.", "Los cambios están sujetos a disponibilidad de inventario."] }
              ]
            }
          ]}
        />
      </ReactLenis>
    </ThemeProvider>
  );
}