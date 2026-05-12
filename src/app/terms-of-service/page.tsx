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
          <LegalSection
            layout="page"
            title="Términos de servicio"
            subtitle="Términos y condiciones"
            sections={[
              {
                heading: "Introducción",                content: [
                  {
                    type: "paragraph",                    text: "Bienvenido a Cartagena Pet Delivery. Al acceder a nuestro sitio y utilizar nuestros servicios de suscripción y entrega, usted reconoce haber leído, comprendido y aceptado quedar vinculado por los siguientes términos y condiciones."
                  },
                  {
                    type: "list",                    items: [
                      "Usted debe ser mayor de 18 años para contratar nuestros servicios.",                      "Proporcionar información de contacto verídica es obligatorio.",                      "Los pedidos se procesarán dentro de las 24 horas hábiles.",                      "Cualquier modificación requiere notificación previa de 48 horas.",                      "No nos hacemos responsables por errores en direcciones de entrega.",                      "Los precios están sujetos a cambios sin previo aviso.",                      "Las suscripciones pueden cancelarse en cualquier momento.",                      "El pago debe realizarse por los medios autorizados.",                      "Garantizamos la frescura de todos los alimentos entregados.",                      "Los tiempos de entrega pueden variar según condiciones logísticas.",                      "El uso de nuestra plataforma es exclusivamente personal.",                      "Respetamos la confidencialidad de sus datos personales.",                      "La disponibilidad de productos depende de nuestros proveedores.",                      "Cualquier disputa se resolverá de acuerdo a la ley local.",                      "Nos reservamos el derecho de admisión a usuarios frecuentes.",                      "Su satisfacción es nuestro compromiso principal."
                    ]
                  }
                ]
              },
              {
                heading: "Uso del Servicio",                content: [
                  {
                    type: "paragraph",                    text: "Nuestro servicio está diseñado para facilitar la gestión del bienestar de su mascota. Nos comprometemos a entregar productos de alta calidad en los tiempos acordados."
                  },
                  {
                    type: "list",                    items: [
                      "Usted se compromete a proporcionar información precisa para la entrega.",                      "Cualquier cambio en los pedidos debe realizarse con antelación.",                      "Nos reservamos el derecho de modificar los términos de servicio según las necesidades operativas.",                      "El horario de atención es de lunes a sábado de 8am a 6pm.",                      "Las devoluciones de productos serán evaluadas caso a caso.",                      "La propiedad intelectual del sitio pertenece exclusivamente a la empresa.",                      "Los cupones de descuento no son acumulables con otras promociones.",                      "El usuario es responsable de mantener la seguridad de su cuenta."
                    ]
                  },
                  {
                    type: "paragraph",                    text: "Procesos de seguridad y recuperación:"
                  },
                  {
                    type: "list",                    items: [
                      "Active la autenticación en dos pasos en el panel de usuario.",                      "Nunca comparta sus credenciales con terceros.",                      "Utilice una contraseña única y compleja.",                      "Actualice sus datos de contacto regularmente.",                      "Cierre sesión al utilizar dispositivos públicos.",                      "Monitoree sus notificaciones de inicio de sesión.",                      "Reporte actividades sospechosas de inmediato."
                    ]
                  }
                ]
              }
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}