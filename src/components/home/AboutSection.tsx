"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Quote,
  Sparkles,
} from "lucide-react";

const timeline = [
  {
    year: "2022",
    title: "Développeur web & mobile",
    place: "Premières missions freelance · à distance",
    description:
      "Sites vitrines et applications livrés en remote pour des clients en France et à Madagascar : le terrain comme accélérateur.",
  },
  {
    year: "2023",
    title: "Développeur web",
    place: "ZOB Madagascar",
    description:
      "Refonte du site, applications métier et accompagnement des équipes sur les outils digitaux, à distance.",
  },
  {
    year: "2023 — 2025",
    title: "Missions pour des clients français",
    place: "ComeUp · Remotask · agences",
    description:
      "E-commerce, refontes et intégrations sur mesure, menées en remote avec des donneurs d'ordre en France.",
  },
  {
    year: "Aujourd'hui",
    title: "Niryva Studio",
    place: "Next.js · WordPress · Shopify",
    description:
      "Un studio qui réunit l'exigence technique, le design soigné et un suivi client direct.",
  },
];

const values = [
  "Ingénierie rigoureuse",
  "Design orienté conversion",
  "Performance mesurée",
  "Relation directe",
];

export default function AboutSection() {
  return (
    <section
      id="a-propos"
      className="relative overflow-hidden bg-canvas py-20 md:py-28"
    >
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="blob -left-24 top-24 h-80 w-80 bg-blue-300/30 blur-3xl" />
      <div className="blob -right-24 bottom-0 h-96 w-96 bg-amber-200/30 blur-3xl" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto mb-14 max-w-3xl text-center md:mb-20"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-1.5 text-xs font-black uppercase tracking-[0.24em] text-white shadow-lg shadow-blue-600/25">
            <Sparkles size={14} className="text-amber-300" />
            Le parcours derrière le studio
          </span>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-gray-950 sm:text-4xl md:text-5xl">
            Un ingénieur, pas seulement <br className="hidden sm:block" />
            <span className="text-gradient-dark">une agence.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base font-light leading-relaxed text-gray-600 md:text-lg">
            Je m&apos;appelle Eddiano, ingénieur informatique et fondateur de Niryva.
            Depuis 4 ans, je conçois et livre des sites et applications pour des
            entreprises en France et à l&apos;international.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* PORTRAIT */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-sm lg:sticky lg:top-28"
          >
            <div className="absolute -inset-3 rounded-[2.6rem] bg-gradient-to-br from-blue-500/25 via-transparent to-amber-400/25 blur-xl" />
            <div className="relative overflow-hidden rounded-[2.2rem] border border-white bg-white p-3 shadow-2xl">
              <div className="relative aspect-square overflow-hidden rounded-[1.7rem] bg-blue-50">
                <img
                  src="/assets/legacy/eddiano-portrait.webp"
                  alt="Eddiano, ingénieur informatique et développeur web"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-200">
                    Fondateur de Niryva
                  </p>
                  <p className="mt-1 text-2xl font-black tracking-tight">Eddiano</p>
                  <p className="text-xs text-white/75">
                    Ingénieur informatique · Développeur web & mobile
                  </p>
                </div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-3 top-6 rounded-2xl border border-blue-700 bg-blue-600 px-4 py-3 text-white shadow-xl shadow-blue-600/30 sm:-right-5"
            >
              <p className="text-[10px] font-bold uppercase tracking-widest text-blue-100">
                Diplôme
              </p>
              <p className="text-sm font-bold">Ingénieur · Master</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-5 -left-3 rounded-2xl border border-amber-300 bg-amber-400 px-4 py-3 shadow-xl shadow-amber-500/30 sm:-left-5"
            >
              <p className="text-2xl font-black text-gray-950">4+</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-900">
                années d&apos;expérience
              </p>
            </motion.div>
          </motion.div>

          {/* RÉCIT + TIMELINE */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="space-y-5 text-base font-light leading-relaxed text-gray-600 md:text-lg"
            >
              <p>
                Ingénieur informatique de formation, j&apos;ai choisi le web parce
                qu&apos;il se mesure : vitesse, clarté, résultats. Depuis 4 ans, je
                travaille avec des <strong className="font-semibold text-gray-900">clients
                français</strong> et des entreprises à l&apos;international, en remote ou
                en direct.
              </p>
              <p>
                Chez Niryva, je garde ce qui fait la différence sur le terrain : un
                interlocuteur unique, des délais tenus et un site qui{" "}
                <strong className="font-semibold text-gray-900">convertit</strong>. Pas de
                couche inutile, pas de jargon : du code propre, du design utile, des
                performances mesurées.
              </p>
            </motion.div>

            <div className="mt-8 flex flex-wrap gap-2">
              {values.map((value) => (
                <span
                  key={value}
                  className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-bold text-blue-800"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  {value}
                </span>
              ))}
            </div>

            <div className="mt-10 rounded-3xl border border-blue-100 bg-white p-6 shadow-sm md:p-8">
              <Quote size={28} className="mb-3 fill-blue-50 text-blue-300" />
              <p className="text-lg font-medium leading-relaxed text-gray-900 md:text-xl">
                « La technique ne vaut que si elle sert une expérience claire. Le reste,
                c&apos;est de la décoration. »
              </p>
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.25em] text-gray-400">
                Eddiano — fondateur de Niryva
              </p>
            </div>

            <div className="mt-10">
              <h3 className="mb-6 flex items-center gap-2 text-sm font-black uppercase tracking-[0.24em] text-gray-500">
                <BriefcaseBusiness size={16} className="text-blue-600" />
                Les étapes clés
              </h3>
              <ol className="relative space-y-6 border-l border-blue-100 pl-6">
                {timeline.map((item, index) => (
                  <motion.li
                    key={item.year}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.45, delay: index * 0.07 }}
                    className="relative"
                  >
                    <span className="absolute -left-[1.9rem] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-blue-600 shadow-[0_0_0_4px_rgba(79,70,229,0.12)]" />
                    <p className="text-[10px] font-black uppercase tracking-[0.24em] text-blue-600">
                      {item.year}
                    </p>
                    <p className="mt-1 text-base font-bold text-gray-900">
                      {item.title}
                    </p>
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-600">
                      {item.place}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-gray-500">
                      {item.description}
                    </p>
                  </motion.li>
                ))}
              </ol>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gray-950 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-blue-600"
              >
                Travailler avec moi
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/realisations"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-6 py-3.5 text-sm font-bold text-blue-800 transition-colors hover:border-blue-400 hover:bg-blue-100"
              >
                Voir tous les projets
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
