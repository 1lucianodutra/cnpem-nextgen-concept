'use client';

import { motion } from "framer-motion";
import { Atom, Dna, Leaf, Cpu, FlaskConical, Globe } from "lucide-react";

// Dados "Mocados" (Fictícios baseados na realidade) para o Loop
const projects = [
  {
    title: "Luz Síncrotron",
    description: "Analise a estrutura da matéria em escala atômica com o Sirius.",
    icon: <Atom size={40} />,
    color: "from-blue-600 to-cyan-500",
    stats: "6 Linhas de Luz"
  },
  {
    title: "Biociências",
    description: "Descoberta de novos fármacos e combate a vírus emergentes.",
    icon: <Dna size={40} />,
    color: "from-emerald-500 to-teal-400",
    stats: "20+ Patentes"
  },
  {
    title: "Biorrenováveis",
    description: "Engenharia genética para biocombustíveis avançados.",
    icon: <Leaf size={40} />,
    color: "from-green-600 to-lime-500",
    stats: "Sustentabilidade"
  },
  {
    title: "Nanotecnologia",
    description: "Materiais do futuro, grafeno e microscopia eletrônica.",
    icon: <Cpu size={40} />,
    color: "from-purple-600 to-indigo-500",
    stats: "Escala Nano"
  },
];

export default function ProjectsShowcase() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Cabeçalho da Seção */}
        <div className="mb-16 max-w-2xl">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Laboratórios Nacionais
          </h2>
          <p className="text-lg text-slate-600">
            Uma infraestrutura integrada e aberta para resolver os desafios mais complexos da ciência mundial.
          </p>
        </div>

        {/* Grid de Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-2xl p-8 shadow-xl border border-slate-100 overflow-hidden cursor-pointer"
            >
              {/* Efeito de Gradiente no Hover */}
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${project.color}`} />
              
              <div className={`mb-6 p-4 rounded-2xl bg-gradient-to-br ${project.color} bg-opacity-10 text-white w-fit shadow-lg`}>
                {project.icon}
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Status
                </span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                  {project.stats}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}