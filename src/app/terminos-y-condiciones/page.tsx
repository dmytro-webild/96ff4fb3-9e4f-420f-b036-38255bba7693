"use client";

import React from "react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import LegalSection from "@/components/legal/LegalSection";

export default function LegalPage() {
  return (
    <ThemeProvider defaultButtonVariant="text-stagger" defaultTextAnimation="entrance-slide" borderRadius="rounded" contentWidth="medium" sizing="medium" background="circleGradient" cardStyle="glass-elevated" primaryButtonStyle="gradient" secondaryButtonStyle="glass" headingFontWeight="normal">
      <LegalSection
        layout="page"
        title="Términos y Condiciones"
        sections={[
          {
            heading: "Política de tratamiento de datos",            content: { type: "paragraph", text: "En Cartagena Pet Delivery, protegemos tu información personal y la de tu mascota con los más altos estándares de seguridad, garantizando que nunca sea compartida con terceros sin autorización." }
          },
          {
            heading: "Cambios y devoluciones",            content: { type: "list", items: ["Cualquier producto con defecto de fábrica será reemplazado inmediatamente sin costo adicional.", "Las devoluciones se aceptan dentro de los 5 días hábiles posteriores a la recepción del pedido.", "No se aceptan cambios en productos de consumo abierto salvo que exista una condición específica acordada."] }
          }
        ]}
      />
    </ThemeProvider>
  );
}