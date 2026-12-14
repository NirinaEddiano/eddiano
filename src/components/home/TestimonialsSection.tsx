"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, ShieldCheck } from "lucide-react";
import { homepageReviews } from "@/lib/reviews";

export default function TestimonialsSection() {
  const reviews = homepageReviews;
  const [activeIndex, setActiveIndex] = useState(0);

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-24">
      <div className="blob -right-24 top-10 h-72 w-72 bg-blue-100/40 blur-3xl" />
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto mb-12 max-w-3xl text-center md:mb-16"
        >
          <span className="inline-flex rounded-full bg-amber-50 px-4 py-1.5 text-xs font-black uppercase tracking-[0.28em] text-amber-700">
            Avis Clients
          </span>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-gray-950 sm:text-4xl md:text-5xl">
            Ils m&apos;ont fait confiance.
          </h2>
          <p className="mt-4 text-base font-light leading-relaxed text-gray-500 md:text-lg">
            Les retours réels de mes clients, preuves à l&apos;appui.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-gray-200 bg-ink p-2 shadow-[0_30px_80px_rgba(15,23,42,0.18)]">
              <div className="mb-2 flex items-center gap-2 rounded-[1.2rem] bg-ink-soft px-4 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                <ShieldCheck size={16} className="text-amber-400" />
                Témoignage client anonymisé
              </div>

              <div className="relative aspect-[16/9] overflow-hidden rounded-[1.4rem] bg-black">
                {reviews.map((review, index) => (
                  <img
                    key={review.id}
                    src={review.image}
                    alt={`Avis ${index + 1}`}
                    aria-hidden={index !== activeIndex}
                    className={`absolute inset-0 h-full w-full object-contain transition-all duration-500 ${
                      index === activeIndex
                        ? "scale-100 opacity-100"
                        : "pointer-events-none scale-[0.98] opacity-0"
                    }`}
                  />
                ))}
              </div>
            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="order-1 flex flex-col justify-center lg:order-2"
          >
            <Quote size={52} className="mb-6 fill-blue-50 text-blue-100" />

            {/* Tous les avis restent montés : Google Translate peut ainsi les
                traduire, même ceux affichés après un clic sur les flèches. */}
            <div className="relative grid">
              {reviews.map((review, index) => {
                const isActive = index === activeIndex;

                return (
                  <div
                    key={review.id}
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 transition-all duration-300 ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-2 opacity-0"
                    }`}
                  >
                    <p className="text-lg font-medium leading-relaxed text-gray-800 sm:text-xl md:text-2xl">
                      &laquo;&nbsp;{review.text}&nbsp;&raquo;
                    </p>

                    <div className="mt-8 flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-blue-900 text-lg font-bold text-white shadow-md">
                        C
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-gray-900">
                          {review.author}
                        </h4>
                        <p className="text-sm text-gray-500">
                          Retour basé sur une conversation réelle
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex gap-4">
              <button
                onClick={prevReview}
                className="group rounded-full border border-gray-200 p-4 transition-all duration-300 hover:border-gray-950 hover:bg-gray-950 hover:text-white"
              >
                <ArrowLeft
                  size={24}
                  className="transition-transform group-hover:-translate-x-1"
                />
              </button>
              <button
                onClick={nextReview}
                className="group rounded-full border border-gray-200 p-4 transition-all duration-300 hover:border-gray-950 hover:bg-gray-950 hover:text-white"
              >
                <ArrowRight
                  size={24}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
