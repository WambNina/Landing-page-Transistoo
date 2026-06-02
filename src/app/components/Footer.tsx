"use client";

import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#00A651] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">T</span>
              </div>
              <span className="text-xl font-bold text-white">
                TRANSIT<span className="text-[#00A651]">OO</span>
              </span>
            </div>
            <p className="text-sm text-slate-400">{t("footer.description")}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">
              {t("footer.services")}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="#"
                  className="hover:text-[#00A651] transition"
                >
                  {t("footer.freight")}
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-[#00A651] transition"
                >
                  {t("footer.returnFreight")}
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-[#00A651] transition"
                >
                  {t("footer.tracking")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">
              {t("footer.company")}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="#"
                  className="hover:text-[#00A651] transition"
                >
                  {t("footer.about")}
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-[#00A651] transition"
                >
                  {t("footer.careers")}
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-[#00A651] transition"
                >
                  {t("footer.blog")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">
              {t("footer.contact")}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>{t("footer.email")}</li>
              <li>{t("footer.phone")}</li>
              <li>{t("footer.address")}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-sm text-center text-slate-500">
          © {new Date().getFullYear()} Transitoo. {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
}