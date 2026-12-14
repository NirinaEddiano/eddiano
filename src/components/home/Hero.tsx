"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  GraduationCap,
  LayoutDashboard,
  Sparkles,
  Star,
} from "lucide-react";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/NirinaEddiano" },
  { label: "GitLab", href: "https://gitlab.com/anoeddi84" },
  { label: "ComeUp", href: "https://comeup.com/en/@eddiano-devweb" },
  { label: "Facebook", href: "https://www.facebook.com/eddian.radic" },
];

const typingWords = ["Next.js", "WordPress", "Shopify", "React"];

type TechCardProps = {
  title: string;
  sub: string;
  icon: string;
  colorClass: string;
  borderClass: string;
  isImage?: boolean;
};

function TechCard({
  title,
  sub,
  icon,
  colorClass,
  borderClass,
  isImage = false,
}: TechCardProps) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-1.5 rounded-2xl border bg-white/[0.06] p-2 shadow-2xl backdrop-blur-md md:flex-row md:justify-start md:gap-3 md:py-2 md:pl-2 md:pr-4 ${borderClass}`}
    >
      {isImage ? (
        <img
          src={icon}
          alt={title}
          className="h-6 w-6 object-contain drop-shadow-md md:h-10 md:w-10"
        />
      ) : (
        <div className="rounded-lg bg-blue-500/20 p-1 md:p-1.5">
          <Code2 className="h-4 w-4 text-blue-300 md:h-6 md:w-6" />
        </div>
      )}
      <div className="text-center md:text-left">
        <p className="mb-0.5 text-[9px] font-bold leading-none text-white md:text-xs">
          {title}
        </p>
        <p className={`${colorClass} font-mono text-[8px] leading-none md:text-[10px]`}>
          {sub}
        </p>
      </div>
    </div>
  );
}

export default function Hero() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleTyping = () => {
      const fullText = typingWords[currentWordIndex];

      if (isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      } else {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      }

      if (!isDeleting && currentText === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && currentText === "") {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % typingWords.length);
      }
    };

    const timer = setTimeout(handleTyping, isDeleting ? 50 : 100);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-ink md:min-h-screen">
      {/* DÉCORS */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/hero-bg.jpg"
          alt=""
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/40" />
        <div className="absolute inset-0 bg-grid-dark opacity-40" />
      </div>

      <div className="blob -left-24 top-24 z-0 h-80 w-80 bg-blue-600/25 blur-3xl" />
      <div className="blob -right-20 bottom-10 z-0 h-96 w-96 bg-amber-500/10 blur-3xl" />
      <div className="absolute left-1/2 top-0 z-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />

      <div className="absolute right-[12%] top-28 z-10 hidden animate-float-fast lg:block">
        <TechCard
          title="E-Commerce"
          sub="Shopify Expert"
          icon="/assets/logos/shopify.png"
          colorClass="text-green-400"
          borderClass="border-white/10"
          isImage
        />
      </div>

      <div className="absolute bottom-28 left-[8%] z-10 hidden animate-float-medium lg:block">
        <TechCard
          title="Site Vitrine"
          sub="WordPress Pro"
          icon="/assets/logos/wordpress.png"
          colorClass="text-blue-300"
          borderClass="border-white/10"
          isImage
        />
      </div>

      <div className="absolute bottom-36 right-[7%] z-10 hidden animate-float-slow lg:block">
        <TechCard
          title="Sur Mesure"
          sub="Next.js / React"
          icon=""
          colorClass="text-amber-300"
          borderClass="border-l-4 border-l-amber-400 border-white/10"
        />
      </div>

      {/* CONTENU */}
      <div className="container relative z-20 mt-0 flex flex-grow flex-col items-center justify-center px-5 pb-12 pt-28 text-center md:pb-0 md:pt-0 sm:px-6">
        <div className="mb-7 flex flex-wrap items-center justify-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 shadow-2xl backdrop-blur-md">
          <Sparkles size={14} className="text-amber-300" />
          <p className="text-xs font-medium text-white/90">
            Niryva Studio — le studio web d&apos;Eddiano
          </p>
          <span className="h-3 w-px bg-white/20" />
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-300">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            Disponible
          </span>
        </div>

        <h2 className="mb-5 text-[11px] font-bold uppercase tracking-[0.3em] text-blue-300 sm:text-xs">
          Développement web · Design · E-commerce
        </h2>

        <h1 className="mb-6 max-w-4xl text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl md:mb-7 md:text-7xl">
          Le web sur mesure,
          <br />
          <span className="text-gradient">avec une exigence d&apos;ingénieur.</span>
        </h1>

        <p className="mb-4 font-mono text-sm text-gray-300 sm:text-base">
          Je développe en{" "}
          <span
            translate="no"
            className="notranslate cursor-blink font-semibold text-amber-300"
          >
            {currentText}
          </span>
        </p>

        <p className="mx-auto mb-8 max-w-2xl text-sm font-light leading-relaxed text-gray-300 sm:text-base md:mb-9 md:text-lg">
          Des clients en France aux marques internationales : je conçois des sites
          rapides, élégants et durables. Design premium, performance mesurée,
          accompagnement direct.
        </p>

        <div className="mb-7 flex flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/40 bg-blue-500/20 px-3.5 py-1.5 text-[11px] font-bold text-blue-100">
            <GraduationCap size={14} className="text-amber-300" />
            Ingénieur informatique · Master
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-3.5 py-1.5 text-[11px] font-bold text-amber-100">
            <Star size={13} className="text-amber-300" fill="currentColor" />
            4 ans d&apos;expérience
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold text-white">
            <LayoutDashboard size={13} className="text-blue-300" />
            30+ projets livrés
          </span>
        </div>

        <div className="mb-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/devis"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-[0_0_30px_rgba(79,70,229,0.45)] transition-all hover:scale-[1.03] hover:bg-blue-500 sm:w-auto"
          >
            <span className="uppercase tracking-wide">Demander mon devis</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/#a-propos"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10 sm:w-auto"
          >
            <GraduationCap className="h-4 w-4 text-amber-300" />
            <span>Découvrir mon parcours</span>
          </Link>

          <Link
            href="/realisations"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-6 py-3.5 text-sm font-semibold text-gray-200 transition-colors hover:border-blue-400/40 hover:text-white sm:w-auto"
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>Nos projets</span>
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-widest text-gray-400 transition-colors hover:text-white"
            >
              {link.label}
              <ArrowUpRight
                size={12}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          ))}
          <a
            href="https://wa.me/261334334846"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-widest text-gray-400 transition-colors hover:text-white"
          >
            WhatsApp
            <ExternalLink size={11} />
          </a>
        </div>
      </div>

      <div className="relative z-30 mt-auto w-full px-3 pb-5 lg:hidden">
        <div className="grid grid-cols-3 gap-2">
          <TechCard
            title="Shopify"
            sub="E-Commerce"
            icon="/assets/logos/shopify.png"
            colorClass="text-green-400"
            borderClass="border-white/10"
            isImage
          />
          <TechCard
            title="WordPress"
            sub="Vitrine"
            icon="/assets/logos/wordpress.png"
            colorClass="text-blue-300"
            borderClass="border-white/10"
            isImage
          />
          <TechCard
            title="Next.js"
            sub="Sur Mesure"
            icon=""
            colorClass="text-amber-300"
            borderClass="border-white/10"
          />
        </div>
      </div>
    </section>
  );
}
