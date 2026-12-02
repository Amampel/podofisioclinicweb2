import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import FloatingActions from "@/src/components/FloatingActions";

// Estructura común de la web: menú, pie y botones flotantes.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">{children}</main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
