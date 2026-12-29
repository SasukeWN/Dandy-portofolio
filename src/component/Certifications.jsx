import {
  BadgeCheck,
  Award,
  Calendar,
  Building,
  Clock,
  Expand,
  FileText,
} from "lucide-react";
import mtcna from "../assets/fotomtcna.png";
import logicodixImg from "../assets/sertifikat_logicodix.png";
import logicodixPdf from "../assets/Dandy Ghaisan Vidyanto.pdf";

const CERTIFICATES = [
  {
    id: "mtcna",
    badge: "Sertifikasi Internasional",
    badgeStyle:
      "bg-emerald-500/12 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300",
    badgeIcon: BadgeCheck,
    title: "MTCNA — MikroTik Certified",
    subtitle: "MikroTik Certified Network Associate",
    description:
      "Sertifikasi resmi berskala internasional dari MikroTik yang memvalidasi kemampuan konfigurasi jaringan, routing, switching, firewall, dan manajemen perangkat MikroTik, yang turut memperkuat kemampuan logika teknis dan pemecahan masalah.",
    image: mtcna,
    alt: "Sertifikat MTCNA Dandy Ghaisan Vidyanto",
    modalTitle: "MTCNA — MikroTik Certified Network Associate",
    modalSubtitle: "Diterbitkan 27 Feb 2026 • MikroTik Latvia",
    date: "27 Feb 2026",
    issuer: "MikroTik Latvia",
    extraMeta: "Berlaku 3 Tahun",
  },
  {
    id: "logicodix-2026",
    badge: "Digital Innovation",
    badgeStyle:
      "bg-orange-500/10 text-primary dark:bg-orange-500/15 dark:text-orange-300",
    badgeIcon: Award,
    title: "Logicodix 2026 — NextGen Digital Innovation",
    subtitle: "Fakultas Teknik Universitas Negeri Surabaya (UNESA)",
    description:
      "Sertifikat partisipasi dalam kegiatan Logicodix 2026 bertema “NextGen Digital Innovation: Crafting Creative Solutions for a Better Society” yang diselenggarakan oleh Himpunan Mahasiswa Fakultas Teknik Universitas Negeri Surabaya.",
    image: logicodixImg,
    alt: "Sertifikat Logicodix 2026 Universitas Negeri Surabaya",
    modalTitle: "Logicodix 2026 — Fakultas Teknik UNESA",
    modalSubtitle:
      "NextGen Digital Innovation: Crafting Creative Solutions for a Better Society",
    pdfUrl: logicodixPdf,
    date: "29 Nov 2026",
    issuer: "FT UNESA",
  },
];

export default function Certifications({ onPreviewImage }) {
  return (
    <div id="certifications" className="grid gap-6 md:grid-cols-2">
      {CERTIFICATES.map((cert) => {
        const BadgeIcon = cert.badgeIcon;
        return (
          <article
            key={cert.id}
            className="group flex flex-col justify-between rounded-3xl bg-white p-4 shadow-sm shadow-stone-900/[0.03] ring-1 ring-stone-900/[0.06] transition-all duration-300 hover:shadow-xl hover:shadow-stone-900/[0.06] sm:p-5 dark:bg-stone-900 dark:ring-white/[0.07] dark:hover:ring-white/[0.14] dark:hover:shadow-black/40"
          >
            <div>
              {/* Gallery Preview Stage */}
              <button
                type="button"
                onClick={() =>
                  onPreviewImage?.({
                    src: cert.image,
                    alt: cert.alt,
                    title: cert.modalTitle,
                    subtitle: cert.modalSubtitle,
                    url: cert.pdfUrl,
                    urlLabel: cert.pdfUrl ? "Buka PDF" : undefined,
                  })
                }
                aria-label={`Perbesar ${cert.alt}`}
                className="group/cert relative flex h-56 w-full items-center justify-center overflow-hidden rounded-2xl bg-[#EFECE5] p-5 transition-colors dark:bg-[#0C0A09]"
              >
                <img
                  src={cert.image}
                  alt={cert.alt}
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
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${cert.badgeStyle}`}
                  >
                    <BadgeIcon size={13} />
                    {cert.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl dark:text-stone-50">
                  {cert.title}
                </h3>

                <p className="mt-1 text-sm font-semibold text-primary dark:text-orange-400">
                  {cert.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {cert.description}
                </p>
              </div>
            </div>

            {/* Clean Footer Metadata */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200/70 px-2 pt-4 text-xs text-stone-500 sm:px-3 dark:border-stone-800 dark:text-stone-400">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="inline-flex items-center gap-1.5 font-medium text-stone-700 dark:text-stone-300">
                  <Calendar size={13} className="text-stone-400" />
                  {cert.date}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-stone-700 dark:text-stone-300">
                  <Building size={13} className="text-stone-400" />
                  {cert.issuer}
                </span>
                {cert.extraMeta && (
                  <span className="inline-flex items-center gap-1.5 font-medium text-stone-700 dark:text-stone-300">
                    <Clock size={13} className="text-stone-400" />
                    {cert.extraMeta}
                  </span>
                )}
              </div>

              {cert.pdfUrl && (
                <a
                  href={cert.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-primary transition hover:underline dark:text-orange-400"
                >
                  <FileText size={13} />
                  PDF
                </a>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
