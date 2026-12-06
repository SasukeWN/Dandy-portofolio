import { useEffect, useState } from "react";
import {
  Home,
  FolderKanban,
  Layers,
  Award,
  User,
  Sun,
  Moon,
  MessageSquare,
} from "lucide-react";

const NAV_LINKS = [
  { id: "home", label: "Home", icon: Home },
  { id: "projects", label: "Proyek", icon: FolderKanban },
  { id: "skills", label: "Keahlian", icon: Layers },
  { id: "experience", label: "Kredensial", icon: Award },
  { id: "about", label: "Tentang", icon: User },
];

export default function Navbar({ theme, onToggleTheme, onOpenContact }) {
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0
      );

      // Reliable bottom-of-page detection so the last section always activates
      if (docHeight > 0 && scrollY >= docHeight - 80) {
        setActiveSection("about");
        return;
      }

      const offset = scrollY + window.innerHeight * 0.38;
      let current = "home";
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= offset) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isDark = theme === "dark";

  return (
    <>
      {/* Subtle Top Scroll Progress Line */}
      <div className="pointer-events-none fixed left-0 top-0 z-[60] h-[2.5px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-primary via-orange-500 to-amber-500 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Bottom Dock Navbar */}
      <nav
        aria-label="Navigasi utama"
        className="fixed bottom-4 left-1/2 z-50 w-max max-w-[calc(100vw-16px)] -translate-x-1/2 sm:bottom-5"
      >
        <div className="flex items-center gap-1 rounded-full bg-white/90 px-2 py-2 shadow-[0_14px_38px_rgba(28,25,23,0.14)] ring-1 ring-stone-900/[0.08] backdrop-blur-xl sm:gap-1.5 sm:px-2.5 dark:bg-stone-900/90 dark:shadow-[0_14px_40px_rgba(0,0,0,0.65)] dark:ring-white/[0.1]">
          {/* Section Links — Expanding Active Pill on Mobile, Full Labels on Desktop */}
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-label={link.label}
                aria-current={isActive ? "page" : undefined}
                className={`flex h-9 items-center justify-center rounded-full text-xs font-semibold transition-all duration-200 active:scale-95 sm:h-10 md:gap-1.5 md:px-3.5 md:text-[13px] ${
                  isActive
                    ? "gap-1.5 bg-stone-900 px-3 text-stone-50 shadow-xs dark:bg-stone-100 dark:text-stone-950"
                    : "w-9 text-stone-600 hover:bg-stone-100 hover:text-stone-900 sm:w-10 md:w-auto dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100"
                }`}
              >
                <Icon size={16} strokeWidth={isActive ? 2.2 : 1.9} />
                <span className={isActive ? "inline" : "hidden md:inline"}>
                  {link.label}
                </span>
              </a>
            );
          })}

          {/* Hairline Divider */}
          <div className="mx-0.5 h-5 w-px shrink-0 bg-stone-200 sm:mx-1 dark:bg-stone-800" />

          {/* Light / Dark Mode Switch */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Ubah ke Light Mode" : "Ubah ke Dark Mode"}
            title={isDark ? "Light Mode" : "Dark Mode"}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-100 text-stone-700 transition-all duration-200 hover:bg-stone-200/80 hover:text-stone-900 active:scale-95 sm:h-10 sm:w-10 dark:bg-stone-800 dark:text-amber-300 dark:hover:bg-stone-700"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Contact CTA */}
          <button
            type="button"
            onClick={onOpenContact}
            aria-label="Hubungi Saya"
            title="Hubungi Saya"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-sm shadow-orange-900/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover active:scale-95 sm:h-10 sm:w-10 lg:w-auto lg:gap-1.5 lg:px-4 lg:text-[13px] lg:font-semibold"
          >
            <MessageSquare size={15} />
            <span className="hidden lg:inline">Hubungi</span>
          </button>
        </div>
      </nav>
    </>
  );
}
