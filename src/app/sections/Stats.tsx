"use client";

import { Users, PackageCheck, Smile, MapPin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Stats() {
  const { t } = useLanguage();

  const stats = [
    { icon: Users, value: "+1500", label: t("stats.drivers") },
    { icon: PackageCheck, value: "+10 000", label: t("stats.shipments") },
    { icon: Smile, value: "98%", label: t("stats.satisfaction") },
    { icon: MapPin, value: "+50", label: t("stats.cities") },
  ];

  return (
    <section className="py-16 bg-[#0F172A] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[length:20px_20px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 text-[#00A651] mb-4">
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}