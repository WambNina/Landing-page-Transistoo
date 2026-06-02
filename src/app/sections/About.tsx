"use client";

import { Brain, TrendingUp, ShieldCheck, CreditCard, CloudRain, Truck, MessageSquare, Leaf, GraduationCap, Smartphone } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  const items = [
    { icon: Brain, title: t("about.aiTitle"), desc: t("about.aiDesc") },
    { icon: TrendingUp, title: t("about.marketTitle"), desc: t("about.marketDesc") },
    { icon: ShieldCheck, title: t("about.trustTitle"), desc: t("about.trustDesc") },
    { icon: CreditCard, title: t("about.creditTitle"), desc: t("about.creditDesc") },
    { icon: CloudRain, title: t("about.alertTitle"), desc: t("about.alertDesc") },
    { icon: Truck, title: t("about.fleetTitle"), desc: t("about.fleetDesc") },
    { icon: MessageSquare, title: t("about.chatTitle"), desc: t("about.chatDesc") },
    { icon: Leaf, title: t("about.greenTitle"), desc: t("about.greenDesc") },
    { icon: GraduationCap, title: t("about.academyTitle"), desc: t("about.academyDesc") },
    { icon: Smartphone, title: t("about.smsTitle"), desc: t("about.smsDesc") },
  ];

  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-[#00A651] font-semibold text-sm uppercase tracking-wider">
            {t("about.badge")}
          </span>
          <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-slate-900">
            {t("about.title")}
          </h2>
          <p className="mt-4 text-slate-600 max-w-3xl mx-auto text-lg">
            {t("about.description")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item, index) => (
            <div
              key={item.title}
              className="bg-white p-6 rounded-2xl border border-slate-100 hover:border-[#00A651]/30 hover:shadow-lg hover:shadow-green-50/50 transition-all animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4">
                <item.icon className="w-6 h-6 text-[#00A651]" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}