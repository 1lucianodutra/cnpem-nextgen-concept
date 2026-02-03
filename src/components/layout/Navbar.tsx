'use client';

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  // Efeito para detectar scroll e mudar a cor do menu
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        scrolled 
          ? "bg-slate-900/80 backdrop-blur-md border-white/10 py-3 shadow-lg" 
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        
        {/* Logo (Texto estilizado para não precisarmos de imagem agora) */}
        <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter text-white">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white">C</span>
          </div>
          CNPEM<span className="text-blue-400">.Next</span>
        </div>

        {/* Links Desktop (Escondido em Mobile) */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#" className="hover:text-white transition-colors">Sirius</a>
          <a href="#" className="hover:text-white transition-colors">Biociências</a>
          <a href="#" className="hover:text-white transition-colors">Nanotecnologia</a>
          <a href="#" className="hover:text-white transition-colors">Inovação</a>
        </div>

        {/* Ações da Direita */}
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-300 hover:text-white transition-colors rounded-full hover:bg-white/10">
            <Search size={20} />
          </button>
          
          <button className="hidden md:block px-5 py-2 bg-white text-slate-900 rounded-full text-sm font-bold hover:bg-blue-50 transition-colors">
            Portal do Usuário
          </button>

          {/* Menu Mobile Hamburguer */}
          <button className="md:hidden p-2 text-white">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </motion.nav>
  );
}