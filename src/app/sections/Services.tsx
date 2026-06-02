"use client";

import { Truck, Package, ShieldCheck, CreditCard, ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Services() {
  const { t } = useLanguage();

  const services = [
    { icon: Truck, title: t("services.service1Title"), description: t("services.service1Desc"), color: "bg-green-100 text-[#00A651]", link: "#" },
    { icon: Package, title: t("services.service2Title"), description: t("services.service2Desc"), color: "bg-orange-100 text-orange-600", link: "#" },
    { icon: ShieldCheck, title: t("services.service3Title"), description: t("services.service3Desc"), color: "bg-blue-100 text-blue-600", link: "#" },
    { icon: CreditCard, title: t("services.service4Title"), description: t("services.service4Desc"), color: "bg-purple-100 text-purple-600", link: "#" },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-[#00A651] font-semibold text-sm uppercase tracking-wider">
            {t("services.badge")}
          </span>
          <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-slate-900">
            {t("services.title")}
          </h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            {t("services.subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group p-6 rounded-2xl border border-slate-100 hover:border-[#00A651]/30 hover:shadow-xl hover:shadow-green-50/50 transition-all duration-300 bg-white animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-5">{service.description}</p>
              <a href={service.link} className="inline-flex items-center gap-1 text-sm font-semibold text-[#00A651] hover:gap-2 transition-all">
                {t("services.learnMore")} <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}