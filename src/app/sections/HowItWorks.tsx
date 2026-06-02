"use client";

import { Search, Cpu, ShieldCheck, MapPin, CreditCard, Star } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function HowItWorks() {
  const { t } = useLanguage();

  const steps = [
    { step: "01", icon: Search, title: t("howItWorks.step1Title"), desc: t("howItWorks.step1Desc") },
    { step: "02", icon: Cpu, title: t("howItWorks.step2Title"), desc: t("howItWorks.step2Desc") },
    { step: "03", icon: ShieldCheck, title: t("howItWorks.step3Title"), desc: t("howItWorks.step3Desc") },
    { step: "04", icon: MapPin, title: t("howItWorks.step4Title"), desc: t("howItWorks.step4Desc") },
    { step: "05", icon: CreditCard, title: t("howItWorks.step5Title"), desc: t("howItWorks.step5Desc") },
    { step: "06", icon: Star, title: t("howItWorks.step6Title"), desc: t("howItWorks.step6Desc") },
  ];

  return (
    <section id="how" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-[#00A651] font-semibold text-sm uppercase tracking-wider">
            {t("howItWorks.badge")}
          </span>
          <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-slate-900">
            {t("howItWorks.title")}
          </h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            {t("howItWorks.subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((item, index) => (
            <div
              key={item.step}
              className="relative group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-slate-50 rounded-2xl p-8 h-full border border-slate-100 hover:border-[#00A651]/30 hover:bg-white hover:shadow-xl hover:shadow-green-50/50 transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 bg-[#00A651] rounded-xl flex items-center justify-center shadow-lg shadow-green-200">
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-4xl font-bold text-slate-200 group-hover:text-green-200 transition-colors">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}