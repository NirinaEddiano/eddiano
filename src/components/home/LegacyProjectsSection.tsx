"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Sparkles,
} from "lucide-react";
import { legacyProjects } from "@/lib/portfolio";

const categoryLabel: Record<string, string> = {
  academique: "Projet perso",
  freelance: "Freelance remote",
  client: "Client",
};

export default function LegacyProjectsSection() {
  return (
    <section
      id="parcours-projets"
      className="relative overflow-hidden border-y border-gray-100 bg-white py-20 md:py-28"
    >
      <div className="blob -right-32 top-10 h-80 w-80 bg-blue-100/60 blur-3xl" />
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-12 grid grid-cols-1 items-end gap-8 md:mb-16 lg:grid-cols-[1.4fr_0.6fr]"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-1.5 text-xs font-black uppercase tracking-[0.24em] text-white shadow-lg shadow-blue-600/20">
              <Sparkles size={15} className="text-amber-300" />
              Mes débuts
            </span>
            <h2 className="mt-5 max-w-2xl text-3xl font-black tracking-tight text-gray-950 sm:text-4xl md:text-5xl">
              Mes premiers projets,{" "}
              <span className="text-gradient-dark">livrés à distance.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-gray-600 md:text-lg">
              Avant Niryva, mes premières missions : sites vitrines, boutiques et
              applications menés en freelance à distance pour des entreprises en
              France et à Madagascar. De vrais clients, de vraies contraintes —
              et déjà la même exigence.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-bold text-blue-800">
              <Sparkles size={13} className="text-amber-500" />
              7 premiers projets
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-xs font-bold text-amber-800">
              2023 – 2024 · à distance
            </span>
            <Link
              href="/realisations"
              className="inline-flex items-center gap-2 rounded-full bg-gray-950 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-blue-600"
            >
              Tout voir
              <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {legacyProjects.map((project, index) => {
            const hasDemo =
              project.linkView.startsWith("http") &&
              project.linkView !== project.github;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (index % 4) * 0.05 }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-xl"
              >
                <Link
                  href={`/realisations/${project.id}`}
                  className="relative block aspect-[16/10] overflow-hidden bg-blue-50"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-70" />
                  <div className="absolute left-3 top-3 flex items-center gap-2">
                    <span className="rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-gray-950 shadow-sm">
                      {categoryLabel[project.category ?? "academique"]}
                    </span>
                    <span className="rounded-full bg-blue-700 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow-sm">
                      {project.year}
                    </span>
                  </div>
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold text-gray-950 transition-colors group-hover:text-blue-700">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-amber-600">
                    {project.subtitle}
                  </p>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-500">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(project.stack ?? project.tags).slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-gray-100 bg-canvas px-2 py-1 text-[10px] font-semibold text-gray-600"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                    <Link
                      href={`/realisations/${project.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-900 transition-colors hover:text-blue-700"
                    >
                      Étude de cas
                      <ArrowRight
                        size={13}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>

                    <div className="flex items-center gap-2">
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Code source de ${project.title}`}
                          className="rounded-full border border-gray-200 p-2 text-gray-500 transition-colors hover:border-gray-900 hover:bg-gray-950 hover:text-white"
                        >
                          <Github size={14} />
                        </a>
                      ) : null}
                      {hasDemo ? (
                        <a
                          href={project.linkView}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Voir ${project.title}`}
                          className="rounded-full border border-gray-200 p-2 text-gray-500 transition-colors hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                        >
                          <ExternalLink size={14} />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-dashed border-blue-200 bg-blue-50/40 px-6 py-5 text-center sm:flex-row sm:text-left"
        >
          <p className="max-w-2xl text-sm leading-relaxed text-gray-600">
            <strong className="font-semibold text-gray-900">Et après ?</strong> Ces
            premiers projets ont posé les bases de la méthode Niryva : livrer à
            distance, cadrer un besoin, tenir les délais. Je les présente comme ce
            qu&apos;ils sont — mes débuts, avec la même exigence.
          </p>
          <Link
            href="/realisations"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-blue-700 hover:underline"
          >
            Voir les réalisations clients
            <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
