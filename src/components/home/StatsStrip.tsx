"use client";

import { motion } from "framer-motion";
import { Clock, Gauge, Globe2, Layers3 } from "lucide-react";

type Stat = {
  value: string;
  label: string;
  description: string;
  icon: typeof Clock;
  accent: string;
};

const stats: Stat[] = [
  {
    value: "4 ans",
    label: "d'expérience",
    description: "Produits web & mobile livrés en continu",
    icon: Clock,
    accent: "text-blue-700",
  },
  {
    value: "30+",
    label: "projets livrés",
    description: "Sites vitrines, e-commerce, applications",
    icon: Layers3,
    accent: "text-blue-700",
  },
  {
    value: "100 %",
    label: "responsive",
    description: "Optimisés mobile, tablette et desktop",
    icon: Gauge,
    accent: "text-blue-700",
  },
  {
    value: "< 24 h",
    label: "de réponse",
    description: "Un interlocuteur direct, sans intermédiaire",
    icon: Globe2,
    accent: "text-amber-600",
  },
];

export default function StatsStrip() {
  return (
    <section className="relative z-20 overflow-hidden border-b border-blue-100/70 bg-canvas">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 divide-x divide-y divide-blue-100/80 border-x border-blue-100/80 bg-white/70 backdrop-blur-sm lg:grid-cols-4 lg:divide-y-0">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group flex flex-col gap-2 p-5 sm:p-7 lg:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <p
                    className={`text-2xl font-black tracking-tight sm:text-3xl lg:text-4xl ${stat.accent}`}
                  >
                    {stat.value}
                  </p>
                  <Icon
                    size={20}
                    className="shrink-0 text-blue-300 transition-colors group-hover:text-amber-500"
                  />
                </div>
                <p className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-900">
                  {stat.label}
                </p>
                <p className="text-xs leading-relaxed text-gray-500">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
