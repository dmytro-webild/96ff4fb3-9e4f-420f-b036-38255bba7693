"use client";

import React from "react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import LegalSection from "@/components/legal/LegalSection";

export default function TermsAndConditionsPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="medium"
      background="circleGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="normal"
    >
      <LegalSection
        layout="page"
        title="Términos y Condiciones"
        sections={[
          {
            heading: "Términos y condiciones",            content: { type: "paragraph", text: "Bienvenido a Cartagena Pet Delivery. Al utilizar nuestros servicios, aceptas cumplir con los siguientes términos. Nos reservamos el derecho de modificar estos términos en cualquier momento." }
          },
          {
            heading: "Política de tratamiento de datos",            content: { type: "paragraph", text: "Tu privacidad es nuestra prioridad. Recopilamos datos estrictamente necesarios para la gestión de entregas y atención personalizada, cumpliendo con la normativa vigente de protección de datos." }
          },
          {
            heading: "Cambios y devoluciones",            content: { type: "paragraph", text: "Garantizamos la calidad de nuestros productos. Si el producto recibido presenta alguna novedad, tienes 24 horas para contactarnos y gestionar el cambio correspondiente de manera ágil." }
          }
        ]}
      />
    </ThemeProvider>
  );
}