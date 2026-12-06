import { Smartphone, Zap, Code2 } from "lucide-react";

const HIGHLIGHTS = [
  {
    title: "Desain Responsif",
    desc: "Tampilan website otomatis menyesuaikan dengan rapi di layar smartphone, tablet, maupun laptop.",
    icon: Smartphone,
  },
  {
    title: "Cepat & Ringan",
    desc: "Dibangun dengan teknologi modern agar website cepat dibuka dan nyaman digunakan pengunjung.",
    icon: Zap,
  },
  {
    title: "Kode Rapi & Terstruktur",
    desc: "Struktur kode bersih dan modular sehingga mudah dirawat dan dikembangkan ke depannya.",
    icon: Code2,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-stone-200/70 bg-[#FAF9F6] py-20 md:py-24 dark:border-stone-800/80 dark:bg-[#0C0A09]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Unified Left-Aligned Editorial Header */}
        <div className="mb-10 md:mb-12" data-aos="fade-up">
          <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-primary dark:text-orange-400">
            04 / Tentang Saya
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-50">
            Mengenal Cara Kerja Saya
          </h2>
          <p className="mt-2.5 max-w-xl text-sm text-stone-600 sm:text-base dark:text-stone-400">
            Fokus membangun tampilan web yang rapi, fungsional, dan sesuai kebutuhan proyek Anda.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Narrative Card */}
          <div
            className="flex flex-col justify-center rounded-3xl bg-white p-7 shadow-xs ring-1 ring-stone-900/[0.06] sm:p-10 lg:col-span-7 dark:bg-stone-900 dark:ring-white/[0.07]"
            data-aos="fade-up"
          >
            <div className="space-y-5 text-base leading-8 text-stone-600 sm:text-lg dark:text-stone-300">
              <p>
                Saya{" "}
                <strong className="font-semibold text-stone-900 dark:text-stone-50">
                  Dandy Ghaisan Vidyanto
                </strong>
                , seorang Web Developer yang fokus membangun tampilan website
                dan antarmuka web menggunakan teknologi modern seperti{" "}
                <strong className="font-semibold text-stone-900 dark:text-stone-50">
                  React, Next.js, Node.js, dan Tailwind CSS
                </strong>
                . Didukung latar belakang Teknik Komputer &amp; Jaringan serta
                sertifikasi{" "}
                <strong className="font-semibold text-stone-900 dark:text-stone-50">
                  MTCNA
                </strong>
                , hal ini melatih daya analisis dan pemecahan masalah saya dalam
                membangun aplikasi web yang fungsional dan rapi.
              </p>

              <p>
                Dalam setiap proyek, saya berusaha menerapkan alur kerja yang
                rapi: memahami kebutuhan website yang ingin dibuat, membangun
                tampilan dan fiturnya dengan teliti, serta memastikan website
                berjalan lancar sebelum digunakan. Saya juga memanfaatkan{" "}
                <strong className="font-semibold text-stone-900 dark:text-stone-50">
                  AI tools
                </strong>{" "}
                untuk membantu riset dan mempercepat proses pengerjaan.
              </p>
            </div>
          </div>

          {/* 3 Product Quality Cards */}
          <div
            className="flex flex-col justify-between gap-4 lg:col-span-5"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group flex items-start gap-4 rounded-2xl bg-white p-5 shadow-xs ring-1 ring-stone-900/[0.06] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:bg-stone-900 dark:ring-white/[0.07] dark:hover:ring-white/[0.14]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-primary transition-transform duration-300 group-hover:scale-105 dark:bg-orange-500/15 dark:text-orange-400">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="mb-1 text-base font-bold text-stone-900 dark:text-stone-100">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
