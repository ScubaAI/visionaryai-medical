import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WhatsAppFab from '@/components/WhatsAppFab';
import GlobalErrorBoundary from "@/components/error-boundaries/GlobalErrorBoundary";
import TestErrorButton from "@/components/error-testing/TestErrorButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: 'swap',
});

// Footer/Contacto
const CONTACT = {
  whatsapp: "+52 5616 737467",
  email: "aisynths@proton.me",
  domain: "medical.visionaryai.lat",
  company: "Visionary AI Labs"
};

// Viewport optimizado para UX médica (agendadores, formularios, telemedicina)
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" }, // clinical-bg
    { media: "(prefers-color-scheme: dark)", color: "#0F172A" },  // clinical-dark
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5, // Permitido para accesibilidad, pero recomendado 1 para apps médicas
  userScalable: true, // Cambiado a true por accesibilidad (WCAG), controlar via CSS si es necesario
  viewportFit: "cover", // Para notch en móviles
};

export const metadata: Metadata = {
  title: "Visionary AI Medical | Ecosistema Médico Integral",
  description: "Tecnología médica avanzada: Agenda, Telemedicina, Dr7 AI y Expedientes. Visionary AI Labs - aisynths@proton.me",
  keywords: [
    "Agenda Médica", 
    "Dr7 AI", 
    "Telemedicina", 
    "Inteligencia Artificial Médica", 
    "Expedientes Clínicos",
    "Diagnóstico Asistido por IA",
    "Helena AI", 
    "Visionary AI Labs"
  ],
  authors: [{ name: "Visionary AI Labs" }],
  creator: "Visionary AI Labs",
  publisher: "Visionary AI Labs",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://helena-ai.com", // Ajusta a tu dominio real
    siteName: "Helena AI",
    title: "Helena AI | Ecosistema Médico Integral",
    description: "Tecnología médica sin límites: Agenda, Telemedicina, Dr7 AI y Expedientes en una sola plataforma.",
    images: [{
      url: "/og-image.jpg", // Asegúrate de tener esta imagen en public/
      width: 1200,
      height: 630,
      alt: "Helena AI - Ecosistema Médico Integral"
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Helena AI | Ecosistema Médico Integral",
    description: "Desde agendamiento básico hasta IA de diagnóstico avanzada.",
    images: ["/og-image.jpg"],
  },
  verification: {
    // google: "tu-código-verificación",
  },
  alternates: {
    canonical: "https://helena-ai.com",
  },
  // Metadatos específicos para apps médicas/PWA
  applicationName: "Helena AI",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Helena AI",
  },
  formatDetection: {
    telephone: true,
    date: true,
    address: true,
    email: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.NODE_ENV === 'development';

  return (
    <html 
      lang="es" 
      className="scroll-smooth"
      suppressHydrationWarning // Útil si agregas theme switching después
    >
      <body
        className={`
          ${geistSans.variable} 
          ${geistMono.variable} 
          font-sans 
          antialiased 
          text-slate-900 
          bg-clinical-bg 
          selection:bg-blue-100 
          selection:text-blue-900
          min-h-screen 
          flex 
          flex-col
        `}
      >
        <GlobalErrorBoundary>
          {/* Skip Link para accesibilidad */}
          <a 
            href="#main-content" 
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-lg"
          >
            Saltar al contenido principal
          </a>

          {/* Header/Nav podría ir aquí si es global */}
          
          {/* Main Content Area */}
          <main 
            id="main-content"
            className="flex-1 relative z-0 w-full"
          >
            {children}
          </main>
          
          {/* Footer podría ir aquí si es global */}
          
          {/* Capas de Interacción Flotantes */}
          <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
            <div className="pointer-events-auto">
              <WhatsAppFab />
            </div>
          </div>
          
          {/* Dev Tools - Solo desarrollo */}
          {isDev && (
            <div className="fixed bottom-4 left-4 z-[100]">
              <TestErrorButton />
            </div>
          )}
        </GlobalErrorBoundary>
      </body>
    </html>
  );
}