"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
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
        <div id="nav" data-section="nav" className="bg-[#E7DFD1] py-8">
          <NavbarStyleCentered
            brandName="Cartagena Pet Delivery"
            navItems={[
              { name: "Home", id: "/" },
              { name: "Services", id: "/#services" },
              { name: "Contacto", id: "/#contact" },
            ]}
            button={{ text: "WhatsApp", href: "https://wa.me/573011471991" }}
          />
        </div>
        <div id="legal" data-section="legal" className="bg-[#E7DFD1] py-16">
          <div className="max-w-4xl mx-auto px-4">
            <LegalSection
              layout="page"
              title="Términos Legales"
              subtitle="Términos de Servicio, Privacidad y Devoluciones"
              sections={[
                {
                  heading: "Terminos y condiciones",                  content: { type: "paragraph", text: "Los términos y condiciones establecen el marco legal que regula la relación entre Cartagena Pet Delivery y nuestros usuarios. Al acceder a nuestros servicios, usted acepta cumplir con nuestras políticas internas, garantizando un servicio de calidad para el cuidado y gestión de las necesidades de su mascota. Estos términos pueden ser actualizados para asegurar el cumplimiento con las normativas locales y la mejora continua de nuestra logística." }
                },
                {
                  heading: "Política de Privacidad",                  content: { type: "list", items: ["Recopilamos información básica de contacto para optimizar la logística de entregas.", "Sus datos de pago son procesados a través de pasarelas seguras y no almacenamos información financiera sensible.", "Utilizamos cookies funcionales para mejorar la experiencia de navegación en nuestro portal virtual.", "Nunca compartimos datos personales con terceros para fines comerciales sin su aprobación expresa.", "Los registros de mascotas se utilizan exclusivamente para personalizar su experiencia y plan de nutrición.", "Derecho de acceso: Usted puede solicitar la eliminación o modificación de su información en cualquier momento.", "Implementamos protocolos de seguridad estándar en la industria para proteger su información contra accesos no autorizados.", "Su privacidad es nuestra prioridad para construir una relación de confianza duradera."] }
                },
                {
                  heading: "Devoluciones y cambios",                  content: { type: "numbered-list", items: ["Solicite cambios dentro de las primeras 24 horas posteriores a la recepción del pedido para garantizar la frescura del producto.", "El empaque original debe estar intacto y el producto sin signos de manipulación o uso indebido."] }
                },
                {
                  heading: "Condiciones",                  content: { type: "list", items: ["Las devoluciones por errores logísticos externos están cubiertas por nuestra garantía de satisfacción.", "Los productos perecederos abiertos no pueden ser objeto de cambio por políticas de higiene animal.", "Cualquier incidencia debe ser documentada con fotografía o video al momento de la entrega.", "El reembolso se gestiona bajo los términos de la pasarela utilizada en la transacción original.", "La disponibilidad de productos está sujeta a existencias en inventario al momento de procesar su solicitud."] }
                }
              ]}
            />
          </div>
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}