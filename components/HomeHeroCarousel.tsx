"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { TrackedLink } from "@/components/TrackedLink";

const slides = [
  {
    eyebrow: "China market entry",
    title: "China Company Registration, Tax and Accounting Services.",
    text: "Build and operate your China business with coordinated support for company formation, tax compliance, accounting, licensing and work permits.",
    image: "/images/global-finance-consulting-hero.png",
    alt: "International business advisors reviewing China market entry and financial planning",
    primary: { label: "Plan Your China Entry", href: "/contact" },
    secondary: { label: "Explore Services", href: "/services" },
    position: "object-center"
  },
  {
    eyebrow: "Tax, accounting and compliance",
    title: "One advisory team for the obligations behind your China operation.",
    text: "Maintain reliable books, tax calendars, management reporting and compliance processes as your business grows.",
    image: "/images/corporate-video/zys-meeting-room.jpg",
    alt: "ZYS Advisory meeting room for tax, accounting and compliance consultations",
    primary: { label: "Discuss Your Compliance Needs", href: "/contact" },
    secondary: { label: "Tax & Accounting", href: "/tax-accounting" },
    position: "object-center"
  },
  {
    eyebrow: "Cross-border expansion",
    title: "Connect China operations with your wider international strategy.",
    text: "Practical support for Chinese and international businesses comparing Hong Kong, Singapore, the United States and Dubai structures.",
    image: "/images/corporate-video/zys-office-lobby.jpg",
    alt: "ZYS Advisory office lobby for international corporate expansion consultations",
    primary: { label: "Speak With ZYS", href: "/contact" },
    secondary: { label: "View Company Profile", href: "/company-profile" },
    position: "object-center"
  }
] as const;

export function HomeHeroCarousel() {
  const [active, setActive] = useState(0);
  const goTo = (index: number) => setActive((index + slides.length) % slides.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="ZYS Advisory services"
      className="relative overflow-hidden border-b border-line bg-[#f5f4f0]"
    >
      <div className="grid">
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            aria-hidden={active !== index}
            inert={active !== index}
            className={`relative col-start-1 row-start-1 flex motion-safe:transition-opacity motion-safe:duration-500 ${
              active === index ? "z-10 opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              className={`object-cover ${slide.position}`}
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-[#182321]/85 md:bg-[linear-gradient(90deg,#182321_0%,rgba(24,35,33,.96)_30%,rgba(24,35,33,.87)_47%,rgba(24,35,33,.16)_82%)]" />
            <div className="container-shell relative flex min-h-[460px] items-center py-12 md:min-h-[550px] md:py-16">
              <div className="min-w-0 max-w-[560px] md:max-w-[54%]">
                <p className="flex items-center gap-3 text-xs font-bold uppercase text-[#ead39f] before:h-px before:w-6 before:bg-current md:text-sm">
                  {slide.eyebrow}
                </p>
                {index === 0 ? (
                  <h1 className="mt-5 break-words text-[34px] font-bold leading-[1.1] text-white md:text-5xl">
                    {slide.title}
                  </h1>
                ) : (
                  <p role="heading" aria-level={2} className="mt-5 break-words text-[34px] font-bold leading-[1.1] text-white md:text-5xl">
                    {slide.title}
                  </p>
                )}
                <p className="mt-6 max-w-xl break-words text-base leading-7 text-white/90 md:text-lg md:leading-8">
                  {slide.text}
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <TrackedLink
                    href={slide.primary.href}
                    source={`home_hero_slide_${index + 1}`}
                    className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#ead39f] px-5 py-3 text-sm font-semibold text-ink transition hover:bg-white"
                  >
                    {slide.primary.label}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </TrackedLink>
                  <Link
                    href={slide.secondary.href}
                    className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-white/60 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                  >
                    {slide.secondary.label}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="relative border-t border-ink/10">
        <div className="container-shell flex min-h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-2" aria-label="Choose banner slide">
            {slides.map((slide, index) => (
              <button
                key={slide.eyebrow}
                type="button"
                aria-label={`Show slide ${index + 1}: ${slide.eyebrow}`}
                aria-current={active === index ? "true" : undefined}
                className={`focus-ring grid h-10 w-9 place-items-center rounded-sm text-xs font-semibold transition-colors ${
                  active === index ? "bg-ink text-white" : "text-graphite hover:bg-white"
                }`}
                onClick={() => goTo(index)}
              >0{index + 1}</button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden text-xs font-semibold text-graphite sm:inline">
              0{active + 1} / 0{slides.length}
            </span>
            <button
              type="button"
              aria-label="Previous banner"
              className="focus-ring grid h-9 w-9 place-items-center rounded-sm border border-line bg-white text-ink transition hover:border-gold"
              onClick={() => goTo(active - 1)}
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next banner"
              className="focus-ring grid h-9 w-9 place-items-center rounded-sm border border-line bg-white text-ink transition hover:border-gold"
              onClick={() => goTo(active + 1)}
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
