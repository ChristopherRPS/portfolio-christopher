import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://christopherperez.dev"),
  title: {
    default: "Christopher Pérez Silva — Data Analyst Jr.",
    template: "%s — Christopher Pérez Silva",
  },
  description:
    "Data Analyst Jr. con foundations en Data Engineering y BI. Pipelines ETL/ELT, arquitectura lakehouse y modelos predictivos de fraude, riesgo crediticio y churn.",
  openGraph: {
    title: "Christopher Pérez Silva — Data Analyst Jr.",
    description:
      "Pipelines ETL/ELT, arquitectura lakehouse y modelos predictivos traducidos en decisiones de negocio.",
    locale: "es_PE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
