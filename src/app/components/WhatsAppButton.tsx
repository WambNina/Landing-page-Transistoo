"use client";

import { MessageCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function WhatsAppButton() {
  const { t } = useLanguage();

  return (
    <a
      href="https://wa.me/237XXXXXXXXX"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20" />
      <div className="relative flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white pl-4 pr-5 py-3 rounded-full shadow-lg shadow-green-500/30 transition-all hover:scale-105">
        <MessageCircle className="w-6 h-6" />
        <div className="leading-tight">
          <div className="text-xs font-medium opacity-90">
            {t("whatsapp.help")}
          </div>
          <div className="text-sm font-bold">{t("whatsapp.chat")}</div>
        </div>
      </div>
    </a>
  );
}