import { BadgeCheck, Calendar, Building, Clock, Expand } from "lucide-react";
import mtcna from "../assets/fotomtcna.png";

export default function Certifications({ onPreviewImage }) {
  return (
    <article
      id="certifications"
      className="group flex flex-col justify-between rounded-3xl bg-white p-4 shadow-sm shadow-stone-900/[0.03] ring-1 ring-stone-900/[0.06] transition-all duration-300 hover:shadow-xl hover:shadow-stone-900/[0.06] sm:p-5 dark:bg-stone-900 dark:ring-white/[0.07] dark:hover:ring-white/[0.14] dark:hover:shadow-black/40"
    >
      <div>
        {/* Gallery Preview Stage */}
        <button
          type="button"
          onClick={() =>
            onPreviewImage?.({
              src: mtcna,
              alt: "Sertifikat MTCNA Dandy Ghaisan Vidyanto",
              title: "MTCNA — MikroTik Certified Network Associate",
              subtitle: "Diterbitkan 27 Feb 2026 • MikroTik Latvia",
            })
          }
          aria-label="Perbesar sertifikat MTCNA"
          className="group/cert relative flex h-56 w-full items-center justify-center overflow-hidden rounded-2xl bg-[#EFECE5] p-5 transition-colors dark:bg-[#0C0A09]"
        >
          <img
            src={mtcna}
            alt="Sertifikat MTCNA Dandy Ghaisan Vidyanto"
            loading="lazy"
            className="max-h-full w-auto rounded-lg object-contain shadow-md shadow-stone-900/15 transition-transform duration-500 group-hover/cert:scale-[1.04] dark:shadow-black/60"
          />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-stone-900/80 px-2.5 py-1 text-[11px] font-medium text-stone-50 backdrop-blur-sm md:opacity-0 md:transition-opacity md:duration-200 md:group-hover/cert:opacity-100">
            <Expand size={11} />
            Lihat Sertifikat
          </span>
        </button>

        {/* Body */}
        <div className="px-2 pt-6 sm:px-3">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
              <BadgeCheck size={13} />
              Sertifikasi Internasional
            </span>
          </div>

          <h3 className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl dark:text-stone-50">
            MTCNA — MikroTik Certified
          </h3>

          <p className="mt-1 text-sm font-semibold text-primary dark:text-orange-400">
            MikroTik Certified Network Associate
          </p>

          <p className="mt-4 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
            Sertifikasi resmi berskala internasional dari MikroTik yang
            memvalidasi kemampuan konfigurasi jaringan, routing, switching,
            firewall, dan manajemen perangkat MikroTik, yang turut memperkuat
            kemampuan logika teknis dan pemecahan masalah.
          </p>
        </div>
      </div>

      {/* Clean Footer Metadata */}
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-stone-200/70 px-2 pt-4 text-xs text-stone-500 sm:px-3 dark:border-stone-800 dark:text-stone-400">
        <span className="inline-flex items-center gap-1.5 font-medium text-stone-700 dark:text-stone-300">
          <Calendar size={13} className="text-stone-400" />
          27 Feb 2026
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium text-stone-700 dark:text-stone-300">
          <Building size={13} className="text-stone-400" />
          MikroTik Latvia
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium text-stone-700 dark:text-stone-300">
          <Clock size={13} className="text-stone-400" />
          Berlaku 3 Tahun
        </span>
      </div>
    </article>
  );
}
