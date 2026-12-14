"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Eye,
  Github,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import CtaSection from "@/components/home/CtaSection";
import { allProjects } from "@/lib/portfolio";

type FilterKey = "all" | "client" | "debuts";

const filters: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Tout" },
  { key: "client", label: "Clients" },
  { key: "debuts", label: "Mes débuts" },
];

const categoryLabel: Record<string, string> = {
  client: "Client",
  freelance: "Freelance remote",
  academique: "Projet perso",
};

const isLegacyProject = (category?: string) =>
  category !== undefined && category !== "client";

export default function RealisationsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const filteredProjects =
    activeFilter === "all"
      ? allProjects
      : activeFilter === "client"
        ? allProjects.filter(
            (project) => (project.category ?? "client") === "client",
          )
        : allProjects.filter((project) => isLegacyProject(project.category));

  const clientCount = allProjects.filter(
    (project) => (project.category ?? "client") === "client",
  ).length;
  const legacyCount = allProjects.filter((project) =>
    isLegacyProject(project.category),
  ).length;

  return (
    <main className="bg-canvas">
      <section className="relative flex min-h-[65vh] items-center justify-center overflow-hidden bg-ink md:h-[70vh]">
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src="/assets/portfolio/portfolio-hero.jpg"
            alt="Hero réalisations"
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
          <div className="absolute inset-0 bg-grid-dark opacity-30" />
        </div>
        <div className="blob -left-24 top-24 z-0 h-80 w-80 bg-blue-600/20 blur-3xl" />
        <div className="blob -right-20 bottom-0 z-0 h-80 w-80 bg-amber-500/10 blur-3xl" />

        <div className="container relative z-10 mx-auto px-4 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-300">
              <Sparkles size={14} className="text-amber-300" />
              Réalisations & débuts
            </span>
            <h1 className="mb-6 text-4xl font-black leading-none tracking-tighter text-white sm:text-5xl md:mb-8 md:text-8xl">
              Toutes les <br />
              <span className="text-gradient">réalisations.</span>
            </h1>
            <p className="mx-auto max-w-2xl text-base font-light leading-relaxed text-gray-300 md:text-xl">
              Les réalisations clients de Niryva, et mes premiers projets menés en
              freelance à distance : sites vitrines, e-commerce et applications.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
              <span className="rounded-full border border-blue-400/40 bg-blue-500/20 px-4 py-1.5 text-[11px] font-bold text-blue-100">
                {clientCount} réalisations clients
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-4 py-1.5 text-[11px] font-bold text-amber-100">
                <Sparkles size={13} className="text-amber-300" />
                {legacyCount} premiers projets
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-bold text-white">
                Next.js · WordPress · Shopify
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden py-14 md:py-20">
        <div className="blob -right-24 top-24 h-72 w-72 bg-blue-100/40 blur-3xl" />
        <div className="container relative z-10 mx-auto px-4 sm:px-6">
          <div className="mb-10 flex flex-col items-center justify-between gap-5 border-b border-gray-200 pb-6 sm:flex-row">
            <div className="flex flex-wrap justify-center gap-2">
              {filters.map((filter) => {
                const count =
                  filter.key === "all"
                    ? allProjects.length
                    : filter.key === "client"
                      ? clientCount
                      : legacyCount;

                const isActive = activeFilter === filter.key;

                return (
                  <button
                    key={filter.key}
                    onClick={() => setActiveFilter(filter.key)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                      isActive
                        ? "border-gray-950 bg-gray-950 text-white shadow-md"
                        : "border-gray-200 bg-white text-gray-600 hover:border-blue-300 hover:text-blue-700"
                    }`}
                  >
                    {filter.label}
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                        isActive
                          ? "bg-white/15 text-white"
                          : "bg-canvas text-gray-500"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium uppercase tracking-[0.2em] text-gray-400">
              {filteredProjects.length} projet
              {filteredProjects.length > 1 ? "s" : ""} affiché
              {filteredProjects.length > 1 ? "s" : ""}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12 lg:grid-cols-3">
            {filteredProjects.map((project, index) => {
              const category = project.category ?? "client";
              const hasDemo =
                project.linkView.startsWith("http") &&
                project.linkView !== project.github;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: (index % 6) * 0.04 }}
                  viewport={{ once: true, amount: 0.15 }}
                  className="group flex flex-col"
                >
                  <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-[2rem] border border-gray-100 bg-white p-4 shadow-xl transition-all duration-500 group-hover:-translate-y-1.5 group-hover:border-blue-200 group-hover:shadow-2xl">
                    <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-gray-50">
                      <div className="flex h-7 items-center gap-1 border-b bg-gray-100 px-3">
                        <div className="h-2 w-2 rounded-full bg-red-400" />
                        <div className="h-2 w-2 rounded-full bg-yellow-400" />
                        <div className="h-2 w-2 rounded-full bg-green-400" />
                      </div>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-[calc(100%-1.75rem)] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    {project.hasMobile !== false ? (
                      <div className="absolute bottom-3 right-3 z-20 h-28 w-[17%] max-w-[72px] overflow-hidden rounded-[1rem] border-[3px] border-white bg-ink shadow-2xl sm:h-32">
                        <div className="absolute left-1/2 top-0 z-10 h-2.5 w-1/2 -translate-x-1/2 rounded-b-md bg-black" />
                        <img
                          src={project.mobileImg}
                          alt={`${project.title} mobile`}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    ) : null}

                    <div className="absolute left-6 top-6 z-20 flex flex-wrap gap-2">
                      <span className="rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-gray-950 shadow-sm">
                        {categoryLabel[category]}
                      </span>
                      {project.year ? (
                        <span className="rounded-full bg-blue-700 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow-sm">
                          {project.year}
                        </span>
                      ) : null}
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                      <Link
                        href={`/realisations/${project.id}`}
                        className="rounded-full bg-white p-4 text-black shadow-xl transition-all hover:bg-blue-600 hover:text-white"
                      >
                        <Eye size={24} />
                      </Link>
                    </div>
                  </div>

                  <div className="px-1 text-center sm:px-2">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-blue-600">
                      {category === "client"
                        ? `Réalisation ${String(project.order).padStart(2, "0")}`
                        : `${categoryLabel[category]} · ${project.year}`}
                    </p>
                    <h3 className="mb-2 text-xl font-bold text-gray-950 sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mb-2 text-sm text-gray-500">
                      {project.subtitle}
                    </p>
                    <p className="mb-4 line-clamp-2 text-sm text-gray-500 md:mb-5">
                      {project.description}
                    </p>

                    <div className="mb-5 flex flex-wrap justify-center gap-1.5">
                      {(project.stack ?? project.tags).slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-gray-200 bg-white px-2 py-1 text-[10px] font-semibold text-gray-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <Link
                        href={`/realisations/${project.id}`}
                        className="flex-1 rounded-2xl bg-gray-950 py-3.5 text-sm font-bold text-white transition-colors hover:bg-blue-600"
                      >
                        Voir détails
                      </Link>
                      {hasDemo || project.github ? (
                        <a
                          href={hasDemo ? project.linkView : project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white py-3.5 text-sm font-bold text-gray-900 transition-all hover:border-blue-600 hover:text-blue-600"
                        >
                          {hasDemo ? "Voir le site" : "Voir le code"}
                          {hasDemo ? (
                            <ExternalLink size={16} />
                          ) : (
                            <Github size={16} />
                          )}
                        </a>
                      ) : (
                        <Link
                          href="/contact"
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white py-3.5 text-sm font-bold text-gray-900 transition-all hover:border-blue-600 hover:text-blue-600"
                        >
                          En parler
                          <ExternalLink size={16} />
                        </Link>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaSection />
    </main>
  );
}
