"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Slide = {
  title: string;
  description: string;
  image: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};

const SLIDES: Slide[] = [
  {
    title: "Packaging tout genre, à prix grossiste.",
    description:
      "Sacs en papier, ziplock, sacs glacières, boîtes cadeaux — livrés à Cotonou et partout au Bénin.",
    image: "/hero/slide-1.jpg",
    primaryCta: { label: "Voir le catalogue", href: "/catalogue" },
    secondaryCta: { label: "Demander un devis personnalisé", href: "/devis" },
  },
  {
    title: "Imprimez votre logo sur vos sacs et boîtes.",
    description:
      "Packaging personnalisé pour votre marque : couleurs, formats et logo, sur-mesure et à prix grossiste.",
    image: "/hero/slide-2.jpg",
    primaryCta: { label: "Demander un devis", href: "/devis" },
    secondaryCta: { label: "Voir le catalogue", href: "/catalogue" },
  },
  {
    title: "Toujours du stock, toujours à jour.",
    description:
      "Suivez les arrivages en temps réel et commandez en un clic, directement envoyé sur WhatsApp.",
    image: "/hero/slide-3.jpg",
    primaryCta: { label: "Voir le catalogue", href: "/catalogue" },
    secondaryCta: { label: "Demander un devis personnalisé", href: "/devis" },
  },
];

const AUTOPLAY_MS = 5000;

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused]);

  function goTo(i: number) {
    setIndex((i + SLIDES.length) % SLIDES.length);
  }

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current == null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 50) goTo(index + (delta < 0 ? 1 : -1));
    touchStartX.current = null;
  }

  return (
    <section
      className="relative overflow-hidden text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {SLIDES.map((slide, i) => (
          <div key={i} className="relative w-full shrink-0">
            <Image
              src={slide.image}
              alt=""
              fill
              priority={i === 0}
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/90 via-neutral-900/70 to-neutral-900/30" />
            <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-24">
              <h1 className="max-w-xl text-3xl font-semibold text-white sm:text-4xl">{slide.title}</h1>
              <p className="mt-4 max-w-lg text-neutral-300">{slide.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={slide.primaryCta.href}
                  className="rounded-lg bg-brand-orange px-5 py-3 text-sm font-medium text-neutral-900 hover:bg-brand-orange/90"
                >
                  {slide.primaryCta.label}
                </Link>
                <Link
                  href={slide.secondaryCta.href}
                  className="rounded-lg border border-brand-green px-5 py-3 text-sm font-medium text-brand-green hover:bg-brand-green/10"
                >
                  {slide.secondaryCta.label}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        aria-label="Diapositive précédente"
        onClick={() => goTo(index - 1)}
        className="absolute left-2 top-1/2 hidden -translate-y-1/2 rounded-full bg-black/30 p-2 text-white hover:bg-black/50 sm:flex"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        aria-label="Diapositive suivante"
        onClick={() => goTo(index + 1)}
        className="absolute right-2 top-1/2 hidden -translate-y-1/2 rounded-full bg-black/30 p-2 text-white hover:bg-black/50 sm:flex"
      >
        <ChevronRight size={20} />
      </button>

      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            aria-label={`Aller à la diapositive ${i + 1}`}
            onClick={() => goTo(i)}
            className={cn(
              "h-2 rounded-full transition-all",
              i === index ? "w-6 bg-brand-orange" : "w-2 bg-white/40 hover:bg-white/60"
            )}
          />
        ))}
      </div>
    </section>
  );
}
