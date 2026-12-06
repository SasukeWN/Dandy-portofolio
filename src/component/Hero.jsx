import { ArrowRight, Layers, ShieldCheck, Globe } from "lucide-react";
import poto from "../assets/poto.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FAF9F6] pb-20 pt-6 md:pb-28 md:pt-9 dark:bg-[#0C0A09]"
    >
      {/* Subtle Paper Dot Texture */}
      <div className="bg-dot-pattern pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Minimal Non-Sticky Editorial Top Bar */}
        <header className="mb-10 flex items-center justify-between gap-3 border-b border-stone-200/70 pb-5 md:mb-16 dark:border-stone-800/80">
          <a href="#home" className="group inline-flex items-center gap-3">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-stone-900 font-display text-sm font-extrabold text-[#FAF9F6] shadow-xs transition-transform duration-200 group-hover:scale-105 dark:bg-stone-100 dark:text-stone-950">
              D
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#FAF9F6] bg-primary dark:border-[#0C0A09] dark:bg-orange-400" />
            </span>
            <div className="leading-tight">
              <p className="font-display text-sm font-bold text-stone-900 dark:text-stone-100">
                Dandy Ghaisan
              </p>
              <p className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
                web.developer
              </p>
            </div>
          </a>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400"></span>
              </span>
              <span className="hidden sm:inline">Available for Freelance</span>
              <span className="sm:hidden">Available</span>
            </div>

            <a
              href="https://github.com/SasukeWN"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Dandy Ghaisan"
              title="GitHub (@SasukeWN)"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-200/60 text-stone-700 transition hover:bg-stone-900 hover:text-stone-50 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-100 dark:hover:text-stone-950"
            >
              <i className="fab fa-github text-sm"></i>
            </a>
          </div>
        </header>

        {/* Main Hero Grid — Text First on Mobile for Better First-Fold UX */}
        <div className="flex flex-col items-center justify-between gap-12 md:flex-row lg:gap-14">
          {/* Left Content */}
          <div
            className="flex w-full flex-col items-start text-left md:w-7/12"
            data-aos="fade-up"
          >
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary dark:text-orange-400">
              Frontend &amp; Fullstack Developer
            </p>

            <p className="mb-1.5 text-base font-medium text-stone-500 sm:text-lg dark:text-stone-400">
              Halo, saya
            </p>

            <h1 className="mb-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-stone-900 sm:text-5xl lg:text-[3.55rem] dark:text-stone-50">
              Dandy Ghaisan Vidyanto
              <span className="text-primary dark:text-orange-400">.</span>
            </h1>

            <p className="mb-8 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
              Membantu bisnis, layanan publik, dan personal brand memiliki
              website modern, responsif, serta terintegrasi dengan baik. Siap
              mengubah ide Anda menjadi produk digital fungsional menggunakan
              JavaScript, React, Next.js, dan Node.js.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/6285770347428?text=Halo%20Dandy%2C%20saya%20tertarik%20untuk%20diskusi%20proyek%20website."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl bg-stone-900 px-6 py-3.5 text-sm font-semibold text-stone-50 shadow-md shadow-stone-900/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-800 hover:shadow-lg active:scale-[0.98] sm:px-7 sm:text-base dark:bg-stone-100 dark:text-stone-950 dark:shadow-black/30 dark:hover:bg-white"
              >
                <i className="fab fa-whatsapp text-lg text-emerald-400 dark:text-emerald-600"></i>
                Konsultasi Proyek
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-stone-200/65 px-6 py-3.5 text-sm font-semibold text-stone-800 transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-200 active:scale-[0.98] sm:px-7 sm:text-base dark:bg-stone-800/85 dark:text-stone-200 dark:hover:bg-stone-800"
              >
                Lihat Portofolio
                <ArrowRight size={17} />
              </a>
            </div>

            {/* Quick Trust Highlights */}
            <div className="mt-10 grid w-full max-w-lg grid-cols-3 gap-4 border-t border-stone-200/80 pt-7 dark:border-stone-800">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5 text-primary dark:text-orange-400">
                  <Globe size={15} />
                  <span className="font-display text-lg font-bold text-stone-900 sm:text-xl dark:text-stone-100">
                    4 Proyek
                  </span>
                </div>
                <span className="text-xs text-stone-500 dark:text-stone-400">
                  Web &amp; Integrasi AI
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5 text-primary dark:text-orange-400">
                  <Layers size={15} />
                  <span className="font-display text-lg font-bold text-stone-900 sm:text-xl dark:text-stone-100">
                    Fullstack
                  </span>
                </div>
                <span className="text-xs text-stone-500 dark:text-stone-400">
                  React, Next.js, SQL
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5 text-primary dark:text-orange-400">
                  <ShieldCheck size={15} />
                  <span className="font-display text-lg font-bold text-stone-900 sm:text-xl dark:text-stone-100">
                    MTCNA
                  </span>
                </div>
                <span className="text-xs text-stone-500 dark:text-stone-400">
                  Sertifikasi Resmi
                </span>
              </div>
            </div>
          </div>

          {/* Right Studio Portrait Showcase */}
          <div
            className="relative flex w-full justify-center md:w-5/12"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div className="relative">
              {/* Soft Tonal Offset Layer (Borderless, Less Boxy) */}
              <div className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full rounded-[2rem] bg-[#EAE5DB] dark:bg-stone-900" />

              {/* Portrait Container */}
              <div className="relative h-72 w-72 overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#EDE8DF] via-[#F4F0E8] to-[#E4DDD0] shadow-xl shadow-stone-900/10 ring-1 ring-stone-900/5 sm:h-80 sm:w-80 dark:from-stone-800 dark:via-stone-800/90 dark:to-stone-900 dark:shadow-black/50 dark:ring-white/10">
                <img
                  src={poto}
                  alt="Dandy Ghaisan Vidyanto"
                  className="h-full w-full object-cover object-[50%_58%]"
                />
              </div>

              {/* Floating Pill 1 */}
              <div className="absolute -left-3 bottom-4 flex items-center gap-2 rounded-2xl bg-white/95 px-3 py-2 shadow-lg shadow-stone-900/10 ring-1 ring-stone-900/5 backdrop-blur-md sm:-left-5 sm:bottom-6 sm:gap-2.5 sm:px-3.5 sm:py-2.5 dark:bg-stone-900/95 dark:shadow-black/50 dark:ring-white/10">
                <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-orange-50 text-primary sm:h-8 sm:w-8 dark:bg-orange-500/15 dark:text-orange-400">
                  <i className="devicon-react-original text-sm sm:text-base"></i>
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-bold text-stone-900 sm:text-xs dark:text-stone-100">
                    React &amp; Next.js
                  </p>
                  <p className="text-[10px] text-stone-500 sm:text-[11px] dark:text-stone-400">
                    Modern Web Stack
                  </p>
                </div>
              </div>

              {/* Floating Pill 2 */}
              <div className="absolute -right-3 top-4 flex items-center gap-2 rounded-2xl bg-white/95 px-3 py-2 shadow-lg shadow-stone-900/10 ring-1 ring-stone-900/5 backdrop-blur-md sm:-right-5 sm:top-6 sm:gap-2.5 sm:px-3.5 sm:py-2.5 dark:bg-stone-900/95 dark:shadow-black/50 dark:ring-white/10">
                <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 sm:h-8 sm:w-8 dark:bg-emerald-500/15 dark:text-emerald-400">
                  <ShieldCheck size={15} />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-bold text-stone-900 sm:text-xs dark:text-stone-100">
                    MTCNA
                  </p>
                  <p className="text-[10px] text-stone-500 sm:text-[11px] dark:text-stone-400">
                    Certified 2026
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
