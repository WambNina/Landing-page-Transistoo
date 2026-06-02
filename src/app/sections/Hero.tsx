"use client";

import { ArrowRight, Shield, CreditCard, Clock, Headphones, Handshake } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import SearchForm from "./SearchForm";

export default function Hero() {
  const { t } = useLanguage();

  const trustBadges = [
    { icon: Shield, label: t("hero.trust1") },
    { icon: CreditCard, label: t("hero.trust2") },
    { icon: Clock, label: t("hero.trust3") },
    { icon: Headphones, label: t("hero.trust4") },
  ];

  return (
    <section className="relative pt-20 min-h-screen flex flex-col justify-center overflow-hidden bg-gradient-to-br from-slate-50 to-white">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/60 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 w-full lg:w-3/5 xl:w-1/2 h-full hidden lg:flex items-center justify-end pr-8">
          <img
            src="https://tse4.mm.bing.net/th/id/OIP.c0z5jrq6JE2I09OiqHd71gHaFj?r=0&cb=thfvnextfalcon&rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="Transitoo Truck"
            className="h-[85%] w-full object-contain object-right drop-shadow-2xl"
          />
        </div>
        <div className="absolute inset-0 lg:hidden opacity-10 pointer-events-none">
          <img
            src="https://tse4.mm.bing.net/th/id/OIP.c0z5jrq6JE2I09OiqHd71gHaFj?r=0&cb=thfvnextfalcon&rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="Transitoo Truck"
            className="w-full h-full object-contain object-center"
          />
        </div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* REMOVED motion.div - now plain div with CSS fade-in */}
          <div className="animate-fade-in-left">
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-wider text-[#00A651] uppercase bg-green-50 rounded-full">
              {t("hero.badge")}
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              {t("hero.title1")} <br />
              <span className="text-[#00A651]">{t("hero.title2")}</span>
            </h1>

            <p className="text-lg text-slate-600 mb-8 max-w-lg">
              {t("hero.description")}
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <button className="group flex items-center gap-2 px-6 py-3.5 bg-[#00A651] text-white font-semibold rounded-lg hover:bg-green-700 transition-all shadow-lg shadow-green-200">
                {t("hero.cta1")}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="group flex items-center gap-2 px-6 py-3.5 bg-white text-slate-700 font-semibold rounded-lg border border-slate-200 hover:border-[#00A651] hover:text-[#00A651] transition-all">
                {t("hero.cta2")}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="/partnership"
                className="group flex items-center gap-2 px-6 py-3.5 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 transition-all"
              >
                <Handshake className="w-4 h-4" />
                {t("hero.cta3")}
              </a>
            </div>

            <div className="flex flex-wrap gap-6">
              {trustBadges.map((badge) => (
                <div key={badge.label} className="flex items-center gap-2 text-sm text-slate-600">
                  <badge.icon className="w-5 h-5 text-[#00A651]" />
                  <span>{badge.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden lg:block" />
        </div>

        {/* REMOVED motion.div - plain div */}
        <div className="mt-12 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <SearchForm />
        </div>
      </div>
    </section>
  );
}