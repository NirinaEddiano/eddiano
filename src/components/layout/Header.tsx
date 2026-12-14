"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, Send } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import LanguageToggle from "@/components/layout/LanguageToggle";
import { useLang } from "@/lib/i18n/LanguageContext";

export default function Header() {
  const pathname = usePathname();
  const { lang } = useLang();
  const isEnglish = lang === "en";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  // Pages légales qui doivent toujours avoir le style sombre (texte blanc)
  const legalPages = ['/mentions-legales', '/confidentialite', '/cgv'];
  const isLegalPage = legalPages.includes(pathname);

  const navLinks = [
    { name: isEnglish ? "Home" : "Accueil", href: "/" },
    { name: isEnglish ? "Journey" : "Parcours", href: "/#a-propos" },
    { name: isEnglish ? "Services" : "Nos Services", href: "/services" },
    { name: isEnglish ? "Work" : "Réalisations", href: "/realisations" },
    { name: isEnglish ? "Contact" : "Contact", href: "/contact" },
  ];

  const quoteLabel = isEnglish ? "Free quote" : "Devis Gratuit";
  const experienceLabel = isEnglish
    ? "Computer engineer · 4 years of experience"
    : "Ingénieur informatique · 4 ans d'expérience";

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 80);
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Classes de base dynamiques
  // Pour les pages légales, on force toujours le style sombre (texte blanc, fond noir)
  // Pour les autres pages, on garde le comportement original (transparent en haut, blanc quand scrollé)
  const isLegalPageForced = isLegalPage;
  const toggleVariant = isLegalPageForced || !isScrolled ? 'light' : 'dark'

  const navBgClass = isLegalPageForced
    ? "bg-black py-6"
    : isScrolled 
      ? "bg-white/90 backdrop-blur-md shadow-sm py-4" 
      : "bg-transparent py-6";
  
  const textColorClass = isLegalPageForced
    ? "text-white"
    : isScrolled 
      ? "text-gray-900" 
      : "text-white";
  
  const buttonClass = isLegalPageForced
    ? "bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-sm"
    : isScrolled
      ? "bg-black text-white border-black hover:bg-blue-600 hover:border-blue-600"
      : "bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-sm";

  const logoPrimaryClass = isMobileMenuOpen ? "text-white" : textColorClass;
  const mobileIconClass = isMobileMenuOpen ? "text-white" : textColorClass;
  const mobileNavBgClass = isMobileMenuOpen
    ? "bg-transparent py-4"
    : navBgClass;

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("/#") || pathname !== "/") {
      return;
    }

    const targetId = href.slice(2);
    const target = document.getElementById(targetId);

    if (!target) {
      return;
    }

    event.preventDefault();
    setIsMobileMenuOpen(false);

    window.setTimeout(() => {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", href);
    }, 120);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${mobileNavBgClass} ${isVisible ? "translate-y-0" : "-translate-y-full"}`}>
        <motion.div
          style={{ scaleX: progress }}
          className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-blue-500 via-indigo-400 to-amber-400"
        />
        <div className="container mx-auto px-4 sm:px-6 md:px-12 flex items-center justify-between gap-4">
        
        {/* LOGO */}
        <Link href="/" className="z-50 flex items-center gap-2">
          <span className="flex items-baseline gap-1">
            <span className={`text-xl font-black tracking-tighter sm:text-2xl ${logoPrimaryClass}`}>
              Niryva
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          </span>
          <span
            className={`hidden text-[9px] font-bold uppercase tracking-[0.22em] opacity-60 sm:inline ${logoPrimaryClass}`}
          >
            by Eddiano
          </span>
        </Link>

        {/* MENU DESKTOP / TABLETTE LARGE */}
        <nav
          translate="no"
          aria-label={isEnglish ? "Main navigation" : "Navigation principale"}
          className="notranslate hidden items-center gap-6 lg:flex xl:gap-9"
        >
          {navLinks.map((link) => {
            // Vérification si le lien est actif
            const isActive = pathname === link.href;

            return (
              <Link 
                key={link.name} 
                href={link.href}
                onClick={(event) => handleNavClick(event, link.href)}
                className={`relative text-sm font-bold transition-all duration-300 group
                  ${isActive 
                    ? (isLegalPageForced ? "text-blue-400" : (isScrolled ? "text-blue-600" : "text-blue-400")) 
                    : (isLegalPageForced ? "text-gray-300 hover:text-white" : (isScrolled ? "text-gray-600 hover:text-black" : "text-gray-300 hover:text-white"))
                  }
                `}
              >
                {link.name}
                
                {/* Petite barre d'indication active (Animation Framer Motion) */}
                {isActive && (
                  <motion.div 
                    layoutId="activeNav"
                    className={`absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full ${isLegalPageForced ? "bg-blue-400" : (isScrolled ? "bg-blue-600" : "bg-blue-400")}`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* LANGUE + BOUTON DEVIS */}
        <div className="hidden lg:flex items-center gap-4">
          <LanguageToggle variant={toggleVariant} />
          <Link 
            href="/devis"
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full border text-xs font-black uppercase tracking-widest transition-all duration-300 ${buttonClass} ${pathname === '/devis' ? 'ring-2 ring-blue-500' : ''}`}
          >
            <span translate="no" className="notranslate">{quoteLabel}</span>
            <Send size={14} /> 
          </Link>
        </div>

        {/* LANGUE MOBILE + BOUTON BURGER */}
          <div className="lg:hidden flex items-center gap-2">
            <LanguageToggle variant={toggleVariant} />
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="z-50 relative shrink-0">
              {isMobileMenuOpen ? <X className="text-white" /> : <Menu className={mobileIconClass} />}
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black lg:hidden">
          <div className="flex h-full flex-col items-stretch overflow-y-auto px-6 pb-8 pt-24">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-white/40">
                {isEnglish ? "Menu" : "Navigation"}
              </p>
              <LanguageToggle variant="light" />
            </div>
            <div translate="no" className="notranslate flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  onClick={(event) => {
                    handleNavClick(event, link.href);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-2xl sm:text-3xl font-black tracking-tighter transition-colors ${pathname === link.href ? "text-blue-500" : "text-white hover:text-blue-400"}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <Link 
              href="/devis"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-6 w-full text-center px-6 py-4 bg-blue-600 text-white rounded-3xl font-black text-base sm:text-lg flex items-center justify-center gap-3"
            >
              <span translate="no" className="notranslate">{quoteLabel}</span>{" "}
              <ArrowRight size={24} />
            </Link>

            <div className="mt-auto pt-10">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">
                Niryva · by Eddiano
              </p>
              <p className="mt-2 text-xs text-white/40">
                {experienceLabel}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
