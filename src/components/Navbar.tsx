"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { LineIcon } from "@/components/icons/LineIcon";
import { LocaleFlag } from "@/components/icons/FlagIcons";
import { portfolioData } from "@/data/portfolio";
import { LOCALE_OPTIONS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { locale, setLocale, t } = useLanguage();
  const { profile } = portfolioData;

  const activeLocaleIndex = Math.max(
    0,
    LOCALE_OPTIONS.findIndex((o) => o.code === locale)
  );

  const navItems = [
    { label: t.nav.personalInfo, href: "#portfolio" },
    { label: t.nav.education, href: "#education" },
    { label: t.nav.experience, href: "#experience" },
    { label: t.nav.skills, href: "#skills" },
    { label: t.nav.analytics, href: "#analytics" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? "border-slate-200/90 bg-white/92 shadow-sm"
          : "border-slate-200/60 bg-white/80"
      }`}
    >
      <div className="flex w-full items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-12">
        {/* Brand */}
        <a href="#portfolio" className="group flex items-center gap-3">
          <span
            aria-hidden="true"
            className="bg-executive-gradient h-9 w-1 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-y-110"
          />
          <div className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-blue-900">
              {t.nav.brandName}
            </span>
            <span className="block text-xs text-slate-500">
              {t.nav.brandSubtitle}
            </span>
          </div>
        </a>

        {/* Desktop Nav with Sleek Animated Underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:gap-7 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-sm font-medium text-slate-700 transition-colors hover:text-blue-950"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="bg-executive-gradient absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 rounded-full transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Right Controls: Sliding National Flag Language Switcher + LINE CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="inline-flex items-center rounded-xl border border-slate-200/90 bg-slate-100/90 p-1 shadow-2xs"
          >
            <div className="relative grid grid-cols-3">
              {/* Sliding Active Executive Navy Pill */}
              <span
                aria-hidden="true"
                style={{
                  transform: `translateX(${activeLocaleIndex * 100}%)`,
                }}
                className="bg-executive-gradient pointer-events-none absolute inset-y-0 left-0 w-1/3 rounded-lg shadow-xs transition-transform duration-300 ease-out"
              />
              {LOCALE_OPTIONS.map((opt) => {
                const active = locale === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLocale(opt.code)}
                    aria-pressed={active}
                    title={opt.nativeName}
                    className={`relative z-10 inline-flex w-11 cursor-pointer items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-colors duration-200 sm:w-[66px] ${
                      active
                        ? "text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <LocaleFlag
                      locale={opt.code}
                      className="h-3.5 w-5 shrink-0 rounded-[2px] shadow-2xs"
                    />
                    <span className="hidden sm:inline">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Desktop LINE CTA */}
          <a
            href={profile.lineHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer hidden items-center gap-2 rounded-xl border border-[#06C755]/30 bg-[#06C755]/12 px-4 py-2 text-sm font-semibold text-emerald-950 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#06C755]/18 hover:shadow-sm md:inline-flex"
          >
            <LineIcon className="h-5 w-5 shrink-0" />
            <span>{t.nav.contactCta}</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="border-t border-slate-200/80 bg-white/95 px-5 py-4 backdrop-blur-md md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-blue-50/70 hover:text-blue-900"
              >
                {item.label}
              </a>
            ))}
            <a
              href={profile.lineHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-[#06C755]/30 bg-[#06C755]/12 px-4 py-2.5 text-sm font-semibold text-emerald-950"
            >
              <LineIcon className="h-5 w-5 shrink-0" />
              <span>{t.nav.contactCta}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
