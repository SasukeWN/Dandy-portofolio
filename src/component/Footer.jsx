import { Mail } from "lucide-react";

export default function Footer({ onOpenContact }) {
  return (
    <footer className="border-t border-stone-200/70 bg-[#F3F0EA]/75 px-4 pb-28 pt-16 sm:px-6 md:pb-32 dark:border-stone-800/80 dark:bg-[#141210]">
      <div className="mx-auto max-w-6xl">
        {/* Editorial Warm Charcoal CTA Banner */}
        <div
          className="relative mb-14 overflow-hidden rounded-3xl bg-[#1C1917] px-6 py-12 text-center shadow-2xl shadow-stone-900/15 ring-1 ring-white/10 sm:px-12 sm:py-16 dark:bg-stone-900 dark:shadow-black/50"
          data-aos="fade-up"
        >
          <div className="pointer-events-none absolute -top-28 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-orange-600/15 blur-3xl" />

          <div className="relative">
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.26em] text-orange-400">
              Mulai Kolaborasi
            </p>
            <h3 className="mx-auto mb-4 max-w-xl text-2xl font-extrabold tracking-tight text-stone-50 sm:text-4xl">
              Punya Proyek atau Ide Digital?
            </h3>
            <p className="mx-auto mb-8 max-w-lg text-sm leading-relaxed text-stone-300 sm:text-base">
              Mari diskusikan kebutuhan website Anda. Konsultasi awal gratis,
              tanpa komitmen.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="https://wa.me/6285770347428?text=Halo%20Dandy%2C%20saya%20tertarik%20untuk%20diskusi%20proyek%20website."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover active:scale-[0.98] sm:text-base"
              >
                <i className="fab fa-whatsapp text-lg"></i>
                Hubungi via WhatsApp
              </a>

              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 rounded-xl bg-stone-800 px-6 py-3.5 text-sm font-semibold text-stone-200 ring-1 ring-white/10 transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-700 hover:text-white active:scale-[0.98] sm:text-base"
              >
                <Mail size={17} />
                Kontak &amp; GitHub
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-stone-200/80 pt-8 text-sm text-stone-500 sm:flex-row dark:border-stone-800/80 dark:text-stone-400">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-900 font-display text-xs font-extrabold text-[#FAF9F6] dark:bg-stone-100 dark:text-stone-950">
              D
            </span>
            <p>© 2026 Dandy Ghaisan Vidyanto</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium sm:text-sm">
            <a
              href="#home"
              className="transition hover:text-primary dark:hover:text-orange-400"
            >
              Home
            </a>
            <a
              href="#projects"
              className="transition hover:text-primary dark:hover:text-orange-400"
            >
              Proyek
            </a>
            <a
              href="#skills"
              className="transition hover:text-primary dark:hover:text-orange-400"
            >
              Keahlian
            </a>
            <a
              href="#experience"
              className="transition hover:text-primary dark:hover:text-orange-400"
            >
              Kredensial
            </a>
            <a
              href="#about"
              className="transition hover:text-primary dark:hover:text-orange-400"
            >
              Tentang
            </a>
            <a
              href="https://github.com/SasukeWN"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-stone-700 transition hover:text-primary dark:text-stone-300 dark:hover:text-orange-400"
            >
              <i className="fab fa-github"></i>
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
