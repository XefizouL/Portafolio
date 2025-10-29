
// app/layout.tsx
import type { Metadata } from "next";
import { Poppins } from "next/font/google"; // Importa Poppins
import "./globals.css";
// app/layout.tsx
import ParticleBackground from "./components/ParticleBackground"; // <-- ¿Está bien importado?

// ...

export default function RootLayout({ children }: { children: React.ReactNode; }) {
  return (
    <html lang="es">
      <body className={poppins.className}>
        <ParticleBackground /> {/* <-- ¿Está aquí? */}
        {children}
      </body>
    </html>
  );
}
// Configura la fuente
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-poppins", // Así la referenciamos en el CSS
});

export const metadata: Metadata = {
  title: "Mi Portafolio Profesional",
  description: "Un vistazo a mi trayectoria y proyectos",
};

