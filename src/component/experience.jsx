import { Calendar, Building2, Briefcase, Expand } from "lucide-react";
import serti from "../assets/pkl_serti.png";
import Certifications from "./Certifications";

export default function Experience({ onPreviewImage }) {
  return (
    <section
      id="experience"
      className="border-t border-stone-200/70 bg-[#F3F0EA]/75 py-20 md:py-24 dark:border-stone-800/80 dark:bg-[#141210]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Unified Left-Aligned Editorial Header */}
        <div className="mb-10 md:mb-12" data-aos="fade-up">
          <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-primary dark:text-orange-400">
            03 / Kredensial
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-50">
            Pengalaman &amp; Sertifikasi
          </h2>
          <p className="mt-2.5 max-w-xl text-sm text-stone-600 sm:text-base dark:text-stone-400">
            Rekam jejak praktik industri dan sertifikasi resmi yang melatih ketelitian serta pemecahan masalah teknis.
          </p>
        </div>

        {/* 2-Column Side-by-Side Bento Grid */}
        <div
          className="grid gap-6 lg:grid-cols-2"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {/* Left Card: Internship Experience */}
          <article className="group flex flex-col justify-between rounded-3xl bg-white p-4 shadow-sm shadow-stone-900/[0.03] ring-1 ring-stone-900/[0.06] transition-all duration-300 hover:shadow-xl hover:shadow-stone-900/[0.06] sm:p-5 dark:bg-stone-900 dark:ring-white/[0.07] dark:hover:ring-white/[0.14] dark:hover:shadow-black/40">
            <div>
              {/* Gallery Preview Stage */}
              <button
                type="button"
                onClick={() =>
                  onPreviewImage?.({
                    src: serti,
                    alt: "Sertifikat Magang PT Telkom Infrastruktur Indonesia",
                    title: "Sertifikat Magang — PT Telkom Infrastruktur Indonesia",
                    subtitle:
                      "Operation Helpdesk • Divisi Assurance (Juli – Desember 2025)",
                  })
                }
                aria-label="Perbesar sertifikat magang"
                className="group/cert relative flex h-56 w-full items-center justify-center overflow-hidden rounded-2xl bg-[#EFECE5] p-5 transition-colors dark:bg-[#0C0A09]"
              >
                <img
                  src={serti}
                  alt="Sertifikat Magang PT Telkom Infrastruktur Indonesia"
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
                  <span className="rounded-full bg-orange-500/10 px-3 py-1 font-mono text-xs font-semibold text-primary dark:bg-orange-500/15 dark:text-orange-300">
                    2025
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                    <Briefcase size={12} />
                    PKL / Internship
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl dark:text-stone-50">
                  Operation Helpdesk
                </h3>

                <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-primary dark:text-orange-400">
                  <Building2 size={15} />
                  PT Telkom Infrastruktur Indonesia
                </p>

                <p className="mt-4 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  Selama menjalani Praktik Kerja Lapangan, saya mendapatkan
                  pengalaman dalam lingkungan kerja profesional pada bidang
                  operasional dan helpdesk—terlibat dalam proses monitoring,
                  pengecekan laporan, serta penggunaan tools internal operasional.
                </p>
              </div>
            </div>

            {/* Clean Footer Metadata */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-stone-200/70 px-2 pt-4 text-xs text-stone-500 sm:px-3 dark:border-stone-800 dark:text-stone-400">
              <span className="inline-flex items-center gap-1.5 font-medium text-stone-700 dark:text-stone-300">
                <Calendar size={13} className="text-stone-400" />
                Juli – Desember 2025
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-stone-700 dark:text-stone-300">
                <Briefcase size={13} className="text-stone-400" />
                Divisi Assurance
              </span>
            </div>
          </article>

          {/* Right Card: MTCNA International Certification */}
          <Certifications onPreviewImage={onPreviewImage} />
        </div>
      </div>
    </section>
  );
}
