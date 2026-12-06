import { useState } from "react";
import { ExternalLink, Expand, Check } from "lucide-react";
import foto_project from "../assets/foto_project.png";
import Laporan_warga from "../assets/Laporan_warga.png";
import lms_project from "../assets/lms_project.png";
import Kawal_warga from "../assets/Kawal_warga.png";

const PROJECTS = [
  {
    id: "kawal-warga",
    number: "01",
    category: "Fullstack",
    badge: "Public Service & AI",
    title: "KawalWarga — Layanan Pengaduan Publik & AI",
    domain: "kawal-warga.vercel.app",
    description:
      "Platform layanan pengaduan prasarana dan kebersihan masyarakat tanpa perlu registrasi akun. Dilengkapi AI sebagai analis otomatis untuk mengenali kategori masalah dari foto & laporan warga, serta asisten Chatbot AI interaktif.",
    highlights: [
      "Analisis kategori permasalahan otomatis berbasis AI",
      "Asisten Chatbot AI untuk panduan & cek status laporan",
      "Pelaporan cepat tanpa akun & pelacakan via ID tiket",
    ],
    image: Kawal_warga,
    alt: "KawalWarga Public Service & AI",
    stack: ["JavaScript", "SQLite", "AI Assistant", "AI Analysis"],
    url: "https://kawal-warga.vercel.app/",
  },
  {
    id: "eduportal-lms",
    number: "02",
    category: "Fullstack",
    badge: "Web Application",
    title: "EduPortal — Learning Management System",
    domain: "lms-project-nine-sandy.vercel.app",
    description:
      "Platform edukasi digital terpadu yang menghubungkan guru dan siswa dalam satu ekosistem pembelajaran modern dengan sistem autentikasi dan pengelolaan materi.",
    highlights: [
      "Sistem autentikasi pengguna untuk akses portal",
      "Ekosistem materi pembelajaran guru & siswa",
      "Antarmuka bersih dan responsif di berbagai layar",
    ],
    image: lms_project,
    alt: "EduPortal LMS",
    stack: ["Next.js", "Tailwind CSS", "MySQL"],
    url: "https://lms-project-nine-sandy.vercel.app/auth/login",
  },
  {
    id: "blekshoot",
    number: "03",
    category: "Frontend",
    badge: "Landing Page",
    title: "Landing Page Sewa Kamera",
    domain: "blekshoot-z.vercel.app",
    description:
      "Landing page promosi untuk usaha penyewaan kamera dan alat fotografi yang memudahkan calon pelanggan melihat informasi layanan serta langsung terhubung ke kontak pemesanan.",
    highlights: [
      "Penyajian katalog layanan & harga sewa yang ringkas",
      "Tampilan kontras modern dengan navigasi intuitif",
      "Tombol konversi langsung menuju kontak penyewaan",
    ],
    image: foto_project,
    alt: "Landing Page Sewa Kamera",
    stack: ["React", "Tailwind CSS"],
    url: "https://blekshoot-z.vercel.app/",
  },
  {
    id: "laporan-warga",
    number: "04",
    category: "Fullstack",
    badge: "Fullstack Web App",
    title: "Website Laporan Warga",
    domain: "laporan-warga-frontend.vercel.app",
    description:
      "Sistem pengaduan masyarakat berbasis web fullstack untuk mencatat laporan kendala lingkungan secara transparan dan memudahkan pemantauan tindak lanjut penanganan.",
    highlights: [
      "Input laporan terstruktur dengan validasi data",
      "Tabel rekapitulasi & pencarian aduan publik",
      "Indikator status penanganan laporan secara berkala",
    ],
    image: Laporan_warga,
    alt: "Website Laporan Warga",
    stack: ["React JS", "Node.js", "Express", "MySQL", "Tailwind CSS"],
    url: "https://laporan-warga-frontend.vercel.app/laporan_warga/input_data",
  },
];

const FILTERS = ["Semua", "Fullstack", "Frontend"];

export default function Projects({ onPreviewImage }) {
  const [activeFilter, setActiveFilter] = useState("Semua");

  const filteredProjects =
    activeFilter === "Semua"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      className="border-t border-stone-200/70 bg-[#F3F0EA]/75 py-20 md:py-24 dark:border-stone-800/80 dark:bg-[#141210]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Unified Left-Aligned Editorial Header */}
        <div
          className="mb-10 flex flex-col items-start justify-between gap-6 md:mb-14 md:flex-row md:items-end"
          data-aos="fade-up"
        >
          <div>
            <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-primary dark:text-orange-400">
              01 / Portofolio
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-50">
              Proyek Pilihan
            </h2>
            <p className="mt-2.5 max-w-xl text-sm text-stone-600 sm:text-base dark:text-stone-400">
              Website dan aplikasi web yang telah saya bangun. Klik gambar proyek untuk melihat tampilan layar penuh.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="inline-flex rounded-xl bg-white/90 p-1 shadow-xs ring-1 ring-stone-900/[0.06] dark:bg-stone-900 dark:ring-white/[0.08]">
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-200 active:scale-95 sm:text-sm ${
                    isSelected
                      ? "bg-stone-900 text-stone-50 shadow-xs dark:bg-stone-100 dark:text-stone-950"
                      : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards with Smooth Filter Transition */}
        <div
          key={activeFilter}
          className="animate-card-in space-y-7"
        >
          {filteredProjects.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-3xl bg-white p-3 shadow-sm shadow-stone-900/[0.03] ring-1 ring-stone-900/[0.06] transition-all duration-300 hover:shadow-xl hover:shadow-stone-900/[0.06] sm:p-4 dark:bg-stone-900 dark:ring-white/[0.07] dark:hover:ring-white/[0.14] dark:hover:shadow-black/40 ${
                  isReversed ? "md:flex-row-reverse" : "md:flex-row"
                }`}
              >
                {/* Airy Inset Mockup Stage (No harsh center border wall) */}
                <div className="relative flex items-center justify-center rounded-2xl bg-[#EFECE5] p-4 sm:p-6 md:w-[52%] dark:bg-[#0C0A09]">
                  <button
                    type="button"
                    onClick={() =>
                      onPreviewImage?.({
                        src: project.image,
                        alt: project.alt,
                        title: project.title,
                        subtitle: project.domain,
                        url: project.url,
                      })
                    }
                    aria-label={`Perbesar preview ${project.title}`}
                    className="group/preview relative w-full overflow-hidden rounded-xl bg-white text-left shadow-md shadow-stone-900/10 ring-1 ring-stone-900/[0.07] transition-all duration-500 group-hover:scale-[1.01] dark:bg-stone-900 dark:shadow-black/60 dark:ring-white/[0.08]"
                  >
                    {/* Minimal Browser Bar */}
                    <div className="flex items-center justify-between gap-3 border-b border-stone-200/70 bg-[#FAF9F6] px-3.5 py-2 dark:border-stone-800 dark:bg-stone-800/90">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-stone-300 transition-colors group-hover/preview:bg-rose-400 dark:bg-stone-600" />
                        <span className="h-2.5 w-2.5 rounded-full bg-stone-300 transition-colors group-hover/preview:bg-amber-400 dark:bg-stone-600" />
                        <span className="h-2.5 w-2.5 rounded-full bg-stone-300 transition-colors group-hover/preview:bg-emerald-400 dark:bg-stone-600" />
                      </div>
                      <span className="truncate font-mono text-[11px] font-medium text-stone-500 dark:text-stone-400">
                        {project.domain}
                      </span>
                      <span className="text-stone-400 transition group-hover/preview:text-primary dark:group-hover/preview:text-orange-400">
                        <Expand size={13} />
                      </span>
                    </div>

                    {/* Screenshot */}
                    <div className="relative bg-white dark:bg-stone-950">
                      <img
                        src={project.image}
                        alt={project.alt}
                        loading="lazy"
                        className="block h-auto w-full object-contain"
                      />
                      {/* Mobile subtle badge + Desktop hover overlay */}
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-stone-900/80 px-2.5 py-1 text-[11px] font-medium text-stone-50 backdrop-blur-sm md:opacity-0 md:transition-opacity md:duration-200 md:group-hover/preview:opacity-100">
                        <Expand size={11} />
                        Zoom
                      </span>
                    </div>
                  </button>
                </div>

                {/* Project Info */}
                <div className="flex flex-col justify-center px-4 py-6 sm:px-7 sm:py-7 md:w-[48%] lg:px-9">
                  <div className="mb-3 flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-stone-400 dark:text-stone-500">
                      {project.number}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-stone-300 dark:bg-stone-700" />
                    <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-semibold text-primary dark:bg-orange-500/15 dark:text-orange-300">
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="mb-2.5 text-xl font-bold tracking-tight text-stone-900 sm:text-2xl dark:text-stone-50">
                    {project.title}
                  </h3>

                  <p className="mb-5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    {project.description}
                  </p>

                  {/* Scannable Key Features */}
                  <ul className="mb-6 space-y-2">
                    {project.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs text-stone-700 sm:text-sm dark:text-stone-300"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                          <Check size={11} strokeWidth={2.6} />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Clean Tonal Tech Stack Chips (No heavy border clutter) */}
                  <div className="mb-6 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-[#F3F0EA] px-2.5 py-1 text-xs font-semibold text-stone-700 dark:bg-stone-800 dark:text-stone-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Button */}
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-stone-50 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-800 hover:shadow-md active:scale-[0.98] dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-white"
                    >
                      Kunjungi Live
                      <ExternalLink size={15} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
