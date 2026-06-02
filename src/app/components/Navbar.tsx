"use client";

import { useState } from "react";
import { Menu, X, Handshake } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();

  const navLinks = [
    { name: t("nav.home"), href: "#" },
    { name: t("nav.about"), href: "#about" },
    { name: t("nav.services"), href: "#services" },
    { name: t("nav.howItWorks"), href: "#how" },
    { name: t("nav.contact"), href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo.jpeg"
              alt="Transitoo Logo"
              width={280}
              height={64}
              className="h-14 sm:h-18 lg:h-20 w-auto object-contain"
              priority
            />
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-[#00A651] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            {/* Language Switcher */}
            <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
              <button
                onClick={() => setLocale("fr")}
                className={`px-3 py-1 text-xs font-bold rounded-md transition ${locale === "fr"
                  ? "bg-white text-[#00A651] shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
                  }`}
              >
                FR
              </button>
              <button
                onClick={() => setLocale("en")}
                className={`px-3 py-1 text-xs font-bold rounded-md transition ${locale === "en"
                  ? "bg-white text-[#00A651] shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
                  }`}
              >
                EN
              </button>
            </div>

            <Link
              href="/partnership"
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#00A651] border border-[#00A651] rounded-lg hover:bg-[#00A651] hover:text-white transition"
            >
              <Handshake className="w-4 h-4" />
              {t("nav.partnership")}
            </Link>
            <Link
              href="/login"
              className="px-5 py-2.5 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition"
            >
              {t("nav.login")}
            </Link>
            <Link
              href="/register"
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#00A651] rounded-lg hover:bg-green-700 transition"
            >
              {t("nav.signup")}
            </Link>
          </div>

          <button
            className="lg:hidden p-2 text-slate-600"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 py-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block text-base font-medium text-slate-600 hover:text-[#00A651]"
              onClick={() => setMobileOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <div className="flex items-center justify-center gap-2 bg-slate-100 rounded-lg p-1 mx-auto w-fit">
              <button
                onClick={() => setLocale("fr")}
                className={`px-4 py-2 text-sm font-bold rounded-md transition ${locale === "fr"
                  ? "bg-white text-[#00A651] shadow-sm"
                  : "text-slate-500"
                  }`}
              >
                FR
              </button>
              <button
                onClick={() => setLocale("en")}
                className={`px-4 py-2 text-sm font-bold rounded-md transition ${locale === "en"
                  ? "bg-white text-[#00A651] shadow-sm"
                  : "text-slate-500"
                  }`}
              >
                EN
              </button>
            </div>
            <Link
              href="/partnership"
              className="w-full flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#00A651] border border-[#00A651] rounded-lg"
            >
              <Handshake className="w-4 h-4" />
              {t("nav.partnership")}
            </Link>
            <Link
              href="/login"
              className="w-full text-center px-5 py-3 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg"
            >
              {t("nav.login")}
            </Link>
            <Link
              href="/register"
              className="w-full text-center px-5 py-3 text-sm font-medium text-white bg-[#00A651] rounded-lg"
            >
              {t("nav.signup")}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}