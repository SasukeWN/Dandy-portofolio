import { useState } from "react";
import { Sparkles, Network } from "lucide-react";

const SKILLS = [
  {
    name: "HTML5 & CSS3",
    category: "Frontend",
    devicon: "devicon-html5-plain",
    color: "text-orange-600 dark:text-orange-400",
    desc: "Struktur halaman semantik, SEO-friendly, dan tata letak responsif modern",
  },
  {
    name: "JavaScript",
    category: "Frontend",
    devicon: "devicon-javascript-plain",
    color: "text-amber-500 dark:text-amber-400",
    desc: "Pengembangan logika aplikasi interaktif pada sisi klien maupun server",
  },
  {
    name: "React JS",
    category: "Frontend",
    devicon: "devicon-react-original",
    color: "text-teal-600 dark:text-teal-400",
    desc: "Membangun antarmuka pengguna modular berbasis komponen yang cepat",
  },
  {
    name: "Next.js",
    category: "Frontend",
    devicon: "devicon-nextjs-plain",
    color: "text-stone-900 dark:text-stone-100",
    desc: "Framework fullstack modern dengan sistem routing dan performa optimal",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    devicon: "devicon-tailwindcss-original",
    color: "text-sky-600 dark:text-sky-400",
    desc: "Perancangan antarmuka bersih, konsisten, dan presisi di semua ukuran layar",
  },
  {
    name: "Node.js",
    category: "Backend & DB",
    devicon: "devicon-nodejs-plain",
    color: "text-emerald-700 dark:text-emerald-400",
    desc: "Pengembangan layanan backend dan pemrosesan logika sisi server",
  },
  {
    name: "Express.js",
    category: "Backend & DB",
    devicon: "devicon-express-original",
    color: "text-stone-800 dark:text-stone-200",
    desc: "Perancangan REST API dan endpoint layanan data yang terstruktur",
  },
  {
    name: "MySQL",
    category: "Backend & DB",
    devicon: "devicon-mysql-original",
    color: "text-sky-700 dark:text-sky-400",
    desc: "Perancangan skema basis data relasional dan pengelolaan query aplikasi",
  },
  // {
  //   name: "SQLite",
  //   category: "Backend & DB",
  //   devicon: "devicon-sqlite-plain",
  //   color: "text-teal-700 dark:text-teal-400",
  //   desc: "Penyimpanan basis data relasional yang ringan, cepat, dan efisien",
  // },
  {
    name: "Integrasi AI",
    category: "Tools & Jaringan",
    lucide: Sparkles,
    color: "text-primary dark:text-orange-400",
    desc: "Implementasi AI sebagai asisten chatbot interaktif dan analisis otomatis pada web",
  },
  {
    name: "Git & GitHub",
    category: "Tools & Jaringan",
    devicon: "devicon-github-original",
    color: "text-stone-800 dark:text-stone-200",
    desc: "Version control dan kolaborasi repositori kode yang rapi dan terorganisir",
  },
  {
    name: "MikroTik & Linux",
    category: "Tools & Jaringan",
    lucide: Network,
    color: "text-rose-700 dark:text-rose-400",
    desc: "Konfigurasi jaringan bersertifikasi MTCNA serta pengoperasian Linux (Debian)",
  },
];

const CATEGORIES = ["Semua", "Frontend", "Backend & DB", "Tools & Jaringan"];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filteredSkills =
    activeCategory === "Semua"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="border-t border-stone-200/70 bg-[#FAF9F6] py-20 md:py-24 dark:border-stone-800/80 dark:bg-[#0C0A09]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className="mb-10 flex flex-col items-start justify-between gap-6 md:mb-12 md:flex-row md:items-end"
          data-aos="fade-up"
        >
          <div>
            <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-primary dark:text-orange-400">
              02 / Tech Stack
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-50">
              Teknologi &amp; Keahlian
            </h2>
            <p className="mt-2.5 max-w-xl text-sm text-stone-600 sm:text-base dark:text-stone-400">
              Perpaduan teknologi web modern, basis data, dan integrasi AI untuk membangun solusi digital yang fungsional.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1 rounded-xl bg-white p-1 shadow-xs ring-1 ring-stone-900/[0.06] dark:bg-stone-900 dark:ring-white/[0.08]">
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-200 active:scale-95 sm:text-sm ${
                    isSelected
                      ? "bg-stone-900 text-stone-50 shadow-xs dark:bg-stone-100 dark:text-stone-950"
                      : "text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced 12-Item Grid with Smooth Filter Transition */}
        <div
          key={activeCategory}
          className="animate-card-in grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredSkills.map((skill) => {
            const LucideIcon = skill.lucide;
            return (
              <div
                key={skill.name}
                className="group flex items-start gap-4 rounded-2xl bg-white p-5 shadow-xs ring-1 ring-stone-900/[0.06] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-stone-900/[0.05] dark:bg-stone-900 dark:ring-white/[0.07] dark:hover:ring-white/[0.14] dark:hover:shadow-black/40"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F4F1EA] transition-transform duration-300 group-hover:scale-105 dark:bg-stone-800/90">
                  {LucideIcon ? (
                    <LucideIcon size={21} className={skill.color} />
                  ) : (
                    <i className={`${skill.devicon} ${skill.color} text-xl`}></i>
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="mb-1 text-base font-bold text-stone-900 dark:text-stone-100">
                    {skill.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-stone-400">
                    {skill.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
