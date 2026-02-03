'use client'; // Indica que este componente tem interatividade (animações)

import { motion } from "framer-motion"; // Biblioteca de animação
import { ArrowRight, Microscope, Zap } from "lucide-react"; // Ícones leves

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-slate-900">
      
      {/* 1. Camada de Fundo (Sua Imagem PNG) */}
      <div className="absolute inset-0 z-0">
        {/* Overlay gradiente para garantir leitura do texto sobre a imagem */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-slate-900/30 z-10" />
        
        <img 
            src="/hero-bg.png" 
            alt="Interior Futurista do Laboratório Sirius" 
            className="w-full h-full object-cover opacity-80" 
            // opacity-80 deixa a imagem levemente escura para destacar o texto branco
        />
      </div>

      {/* 2. Conteúdo Principal (Texto e Botões) */}
      <div className="relative z-20 container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Coluna da Esquerda: Texto */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-white space-y-8"
        >
          {/* Badge (Etiqueta) Animada */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-sm font-semibold backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            Edital Sirius 2026 Aberto
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
            A Ciência do <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
              Invisível
            </span>
          </h1>
          
          <p className="text-lg text-slate-300 max-w-xl leading-relaxed border-l-4 border-cyan-500 pl-4">
            Acelere sua pesquisa no maior complexo de infraestrutura científica da América Latina. Onde átomos revelam o futuro da energia e saúde.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="group flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-lg font-bold transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)]">
              Submeter Projeto
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white px-8 py-4 rounded-lg font-semibold transition-all">
              <Microscope className="w-5 h-5" />
              Conhecer Linhas de Luz
            </button>
          </div>
        </motion.div>

        {/* Coluna da Direita: Dashboard Flutuante */}
        <motion.div
           initial={{ opacity: 0, x: 50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ delay: 0.4, duration: 0.8 }}
           className="hidden lg:block glass-panel p-8 rounded-2xl shadow-2xl"
        >
            <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
                <h3 className="text-white text-xl font-bold">Monitoramento em Tempo Real</h3>
                <Zap className="text-yellow-400 w-5 h-5" />
            </div>
            
            <div className="space-y-6">
                {/* Status Item 1 */}
                <div className="flex justify-between text-slate-300 items-center">
                    <span className="text-sm uppercase tracking-wider font-medium">Anel Sirius</span>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        OPERACIONAL
                    </span>
                </div>
                {/* Status Item 2 */}
                <div className="flex justify-between text-slate-300 items-center">
                    <span className="text-sm uppercase tracking-wider font-medium">Corrente do Feixe</span>
                    <span className="text-white font-mono">100.2 mA</span>
                </div>
                 {/* Status Item 3 */}
                 <div className="flex justify-between text-slate-300 items-center">
                    <span className="text-sm uppercase tracking-wider font-medium">Projeto Orion</span>
                    <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold border border-amber-500/30">
                        EM CONSTRUÇÃO
                    </span>
                </div>
                
                <div className="mt-6 pt-6 border-t border-white/10">
                    <p className="text-xs text-slate-400 mb-1 uppercase tracking-widest">Próxima Manutenção</p>
                    <p className="text-xl font-mono text-cyan-300">12 MAR 2026</p>
                </div>
            </div>
        </motion.div>

      </div>
    </section>
  );
}