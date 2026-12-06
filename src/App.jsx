import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// Import komponen
import Navbar from "./component/navbar";
import Hero from "./component/Hero";
import Projects from "./component/Projects";
import Skills from "./component/Skills";
import Experience from "./component/experience";
import About from "./component/About";
import Footer from "./component/Footer";
import Contact from "./component/Contact";
import ImageModal from "./component/ImageModal";

function getInitialTheme() {
  try {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 700, once: true, offset: 60 });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-stone-900 antialiased transition-colors duration-300 selection:bg-orange-600/15 selection:text-orange-950 dark:bg-[#0C0A09] dark:text-stone-100 dark:selection:bg-orange-500/25 dark:selection:text-orange-200">
      <Hero />
      <Projects onPreviewImage={setPreviewImage} />
      <Skills />
      <Experience onPreviewImage={setPreviewImage} />
      <About />
      <Footer onOpenContact={() => setIsContactOpen(true)} />

      {/* Floating Bottom Dock Navbar */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Modals */}
      <Contact
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
      <ImageModal
        image={previewImage}
        onClose={() => setPreviewImage(null)}
      />
    </main>
  );
}

export default App;
