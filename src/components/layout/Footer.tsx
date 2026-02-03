'use client';

import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-10 border-t border-slate-800">
      <div className="container mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Coluna 1: Sobre */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white tracking-tighter">
              CNPEM<span className="text-blue-500">.Next</span>
            </h3>
            <p className="text-sm leading-relaxed text-slate-400">
              Uma Organização Social supervisionada pelo MCTI. Desenvolvendo a próxima geração da ciência brasileira através de tecnologia de ponta.
            </p>
          </div>

          {/* Coluna 2: Acesso Rápido */}
          <div>
            <h4 className="text-white font-semibold mb-6">Laboratórios</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Sirius (LNLS)</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Biociências (LNBio)</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Nanotecnologia (LNNano)</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Biorrenováveis (LNBR)</a></li>
            </ul>
          </div>

          {/* Coluna 3: Institucional */}
          <div>
            <h4 className="text-white font-semibold mb-6">Institucional</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Acesso à Informação</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Oportunidades</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Portal da Transparência</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Imprensa</a></li>
            </ul>
          </div>

          {/* Coluna 4: Contato */}
          <div>
            <h4 className="text-white font-semibold mb-6">Contato</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
                <span>Rua Giuseppe Máximo Scolfaro, 10.000<br/>Campinas - SP</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-500 shrink-0" />
                <span>+55 19 3512-1000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-500 shrink-0" />
                <span>contato@cnpem.br</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Linha Divisória */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">
            © 2026 CNPEM Concept. Developed by <span className="text-white">Luciano Dutra</span> as a Proof of Concept.
          </p>
          
          <div className="flex items-center gap-4">
            <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-blue-600 hover:text-white transition-all">
              <Linkedin size={18} />
            </a>
            <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-slate-700 hover:text-white transition-all">
              <Github size={18} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}