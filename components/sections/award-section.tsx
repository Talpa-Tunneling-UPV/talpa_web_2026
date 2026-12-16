"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Trophy,
  ArrowRight,
  MapPin,
  Gauge,
  Compass,
  Lightbulb,
} from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";

const GOLD = "#FFED59";

const PHOTO_SRC = "/award02.jpg";
const PHOTO_POSITION = "0% 100%";

const LEARN_MORE_HREF = "/competicion";

export function AwardSection() {
  const { t } = useTranslation();
  const [photoFailed, setPhotoFailed] = useState(false);

  const criteria = [
    { icon: Gauge, label: t("award.criteriaSpeed") },
    { icon: Compass, label: t("award.criteriaNavigation") },
    { icon: Lightbulb, label: t("award.criteriaInnovation") },
  ];

  const stats = [
    { value: t("award.statEditionValue"), label: t("award.statEditionLabel") },
    { value: t("award.statTeamsValue"), label: t("award.statTeamsLabel") },
    { value: t("award.statEuropeValue"), label: t("award.statEuropeLabel") },
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          {/* Cabecera */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">
              {t("award.title")}
            </h2>
            <p className="text-lg text-white/70">{t("award.eyebrow")}</p>
          </motion.div>

          {/* Foto horizontal */}
          <motion.figure
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="h-[260px] w-full overflow-hidden rounded-2xl shadow-2xl shadow-black/60 sm:h-[360px] lg:h-[520px]">
              {photoFailed ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#00338D]/60 to-[#001a4d]">
                  <Trophy className="h-16 w-16" style={{ color: GOLD }} />
                  <p className="text-sm font-semibold uppercase tracking-widest text-white/70">
                    {t("award.badge")}
                  </p>
                </div>
              ) : (
                <img
                  src={PHOTO_SRC}
                  alt={t("award.imageAlt")}
                  loading="lazy"
                  onError={() => setPhotoFailed(true)}
                  className="h-full w-full object-cover"
                  style={{ objectPosition: PHOTO_POSITION }}
                />
              )}
            </div>

            <figcaption className="mt-3 flex items-center justify-center gap-2 text-sm text-white/60">
              <MapPin className="h-4 w-4 flex-shrink-0" />
              <span>{t("award.photoCaption")}</span>
            </figcaption>
          </motion.figure>

          {/* Datos */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-14 grid grid-cols-3 divide-x divide-white/15 border-y border-white/15 py-8"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="px-2 text-center md:px-6">
                <div
                  className="font-display text-3xl font-bold md:text-5xl"
                  style={{
                    color: "#00338d",
                    WebkitTextStroke: `3px ${GOLD}`,
                    paintOrder: "stroke fill",
                  }}
                >
                  {stat.value}
                </div>
                <div className="mt-2 text-xs leading-snug text-white/70 md:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Texto + criterios */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
          >
            <div className="lg:col-span-7">
              <p className="mb-4 text-lg leading-relaxed text-white/85">
                {t("award.description")}
              </p>

              <Link
                href={LEARN_MORE_HREF}
                className="group relative overflow-hidden inline-flex w-full items-center justify-center rounded-xl border border-white/20 bg-white py-3 text-sm font-bold text-[#00338d] transition-all duration-300 hover:border-white hover:bg-transparent hover:text-white"
              >
                <span className="relative z-10">{t("award.learnMore")}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                />
              </Link>
            </div>

            <div className="lg:col-span-5 ">
              <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-white/60 md:text-sm">
                {t("award.criteriaTitle")}
              </h3>
              <ul className="divide-y divide-white/15">
                {criteria.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-4 py-[19px] "
                  >
                    <item.icon
                      className="h-5 w-5 flex-shrink-0 sm:h-6 sm:w-6"
                      style={{ color: GOLD }}
                    />
                    <span className="font-semibold text-white">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
