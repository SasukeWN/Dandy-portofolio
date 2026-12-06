import { useEffect, useState } from "react";
import { X, Mail, Phone, Copy, Check, ArrowUpRight, MessageSquare } from "lucide-react";

const EMAIL = "dandyghaisanv@gmail.com";

export default function Contact({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-950/60 px-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl ring-1 ring-stone-900/[0.08] sm:p-8 dark:bg-stone-900 dark:ring-white/[0.1]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup dialog kontak"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-stone-500 transition hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-white"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-stone-900 text-[#FAF9F6] shadow-md dark:bg-stone-100 dark:text-stone-950">
            <MessageSquare size={24} />
          </div>

          <h2
            id="contact-modal-title"
            className="text-2xl font-bold text-stone-900 dark:text-stone-50"
          >
            Hubungi Saya
          </h2>
          <p className="mt-1.5 text-sm text-stone-500 dark:text-stone-400">
            Punya ide website atau proyek digital? Pilih kanal yang paling nyaman untuk Anda.
          </p>
        </div>

        {/* Contact Options */}
        <div className="mt-7 space-y-3">
          {/* WhatsApp */}
          <a
            href="https://wa.me/6285770347428?text=Halo%20Dandy%2C%20saya%20tertarik%20untuk%20diskusi%20proyek%20website."
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-2xl bg-[#FAF9F6] p-4 ring-1 ring-stone-900/[0.06] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-50/70 hover:ring-emerald-600/35 dark:bg-stone-800/60 dark:ring-white/[0.06] dark:hover:bg-emerald-950/30 dark:hover:ring-emerald-500/40"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs">
                <Phone size={19} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-stone-900 sm:text-base dark:text-stone-100">
                  WhatsApp
                </h3>
                <p className="text-xs text-stone-500 sm:text-sm dark:text-stone-400">
                  +62 857-7034-7428
                </p>
              </div>
            </div>
            <ArrowUpRight
              size={18}
              className="text-stone-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-700 dark:group-hover:text-emerald-400"
            />
          </a>

          {/* Email + Copy */}
          <div className="group flex items-center justify-between gap-3 rounded-2xl bg-[#FAF9F6] p-4 ring-1 ring-stone-900/[0.06] transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-50/50 hover:ring-orange-400/50 dark:bg-stone-800/60 dark:ring-white/[0.06] dark:hover:bg-orange-950/20 dark:hover:ring-orange-500/40">
            <a
              href={`mailto:${EMAIL}`}
              className="flex min-w-0 flex-1 items-center gap-3.5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-xs">
                <Mail size={19} />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-stone-900 sm:text-base dark:text-stone-100">
                  Email
                </h3>
                <p className="truncate text-xs text-stone-500 sm:text-sm dark:text-stone-400">
                  {EMAIL}
                </p>
              </div>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              title="Salin alamat email"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-stone-700 shadow-2xs ring-1 ring-stone-900/[0.08] transition hover:text-stone-950 active:scale-95 dark:bg-stone-900 dark:text-stone-300 dark:ring-white/[0.1] dark:hover:text-white"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-emerald-600 dark:text-emerald-400" />
                  <span className="text-emerald-700 dark:text-emerald-400">Tersalin</span>
                </>
              ) : (
                <>
                  <Copy size={14} />
                  <span>Salin</span>
                </>
              )}
            </button>
          </div>

          {/* GitHub */}
          <a
            href="https://github.com/SasukeWN"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-2xl bg-[#FAF9F6] p-4 ring-1 ring-stone-900/[0.06] transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-100 hover:ring-stone-400/50 dark:bg-stone-800/60 dark:ring-white/[0.06] dark:hover:bg-stone-800 dark:hover:ring-stone-600"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-stone-900 text-white shadow-xs dark:bg-stone-100 dark:text-stone-950">
                <i className="fab fa-github text-lg"></i>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-stone-900 sm:text-base dark:text-stone-100">
                  GitHub
                </h3>
                <p className="text-xs text-stone-500 sm:text-sm dark:text-stone-400">
                  github.com/SasukeWN
                </p>
              </div>
            </div>
            <ArrowUpRight
              size={18}
              className="text-stone-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-stone-900 dark:group-hover:text-stone-100"
            />
          </a>
        </div>
      </div>
    </div>
  );
}
