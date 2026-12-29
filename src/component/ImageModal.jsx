import { useEffect } from "react";
import { X, ExternalLink } from "lucide-react";

export default function ImageModal({ image, onClose }) {
  useEffect(() => {
    if (!image) return;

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
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={image.title}
      className="fixed inset-0 z-[110] flex items-center justify-center bg-stone-950/80 p-4 backdrop-blur-md transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-2xl dark:border-stone-800 dark:bg-stone-900"
      >
        <div className="flex items-center justify-between gap-4 border-b border-stone-200 px-5 py-3.5 dark:border-stone-800">
          <div className="min-w-0">
            <h3 className="truncate text-base font-bold text-stone-900 dark:text-stone-100">
              {image.title}
            </h3>
            {image.subtitle && (
              <p className="truncate font-mono text-xs text-stone-500 dark:text-stone-400">
                {image.subtitle}
              </p>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {image.url && (
              <a
                href={image.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3.5 py-2 text-xs font-semibold text-stone-50 transition hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-white"
              >
                {image.urlLabel || "Kunjungi"}
                <ExternalLink size={14} />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup preview"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 transition hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-white"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-auto bg-[#F3F0EA] p-4 sm:p-6 dark:bg-[#0C0A09]">
          <img
            src={image.src}
            alt={image.alt || image.title}
            className="max-h-[75vh] w-auto max-w-full rounded-lg border border-stone-200/80 object-contain shadow-lg dark:border-stone-800"
          />
        </div>
      </div>
    </div>
  );
}
