import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import ProjectsShowcase from "@/components/sections/ProjectsShowcase";
import Footer from "@/components/layout/Footer"; // <--- Importe o novo Footer

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <Hero />
      <ProjectsShowcase />
      <Footer /> {/* <--- Use aqui */}
    </main>
  );
}