"use client";

import { MapPin, Package, Calendar, Search } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function SearchForm() {
  const { t } = useLanguage();

  return (
    <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-4 lg:p-6 border border-slate-100">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="relative">
          <label className="block text-xs font-medium text-slate-500 mb-1.5">
            {t("search.pickup")}
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder={t("search.pickupPlaceholder")}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00A651]/20 focus:border-[#00A651] transition"
            />
          </div>
        </div>

        <div className="relative">
          <label className="block text-xs font-medium text-slate-500 mb-1.5">
            {t("search.delivery")}
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder={t("search.deliveryPlaceholder")}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00A651]/20 focus:border-[#00A651] transition"
            />
          </div>
        </div>

        <div className="relative">
          <label className="block text-xs font-medium text-slate-500 mb-1.5">
            {t("search.merchandiseType")}
          </label>
          <div className="relative">
            <Package className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <select className="w-full pl-10 pr-8 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00A651]/20 focus:border-[#00A651] transition appearance-none text-slate-600">
              <option>{t("search.select")}</option>
              <option>{t("search.general")}</option>
              <option>{t("search.food")}</option>
              <option>{t("search.construction")}</option>
              <option>{t("search.chemicals")}</option>
            </select>
          </div>
        </div>

        <div className="relative">
          <label className="block text-xs font-medium text-slate-500 mb-1.5">
            {t("search.date")}
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="date"
              placeholder={t("search.datePlaceholder")}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00A651]/20 focus:border-[#00A651] transition text-slate-600"
            />
          </div>
        </div>

        <div className="flex items-end">
          <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#00A651] text-white font-semibold rounded-xl hover:bg-green-700 transition-all shadow-lg shadow-green-200">
            <Search className="w-4 h-4" />
            {t("search.search")}
          </button>
        </div>
      </div>
    </div>
  );
}