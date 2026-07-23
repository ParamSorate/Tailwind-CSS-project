import { useEffect, useState } from "react";
import { BookOpen, Home, LayoutGrid, Sparkles, Users } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Courses from "./components/Courses";
import WhyChooseUs from "./components/WhyChooseUs";
import Footer from "./components/Footer";

const quickLinks = [
  { label: "Home", href: "#top", icon: Home },
  { label: "Courses", href: "#courses", icon: BookOpen },
  { label: "Learn", href: "#about", icon: Sparkles },
  { label: "Dashboard", href: "#stats", icon: LayoutGrid },
];

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") {
      return "white";
    }

    const savedTheme = window.localStorage.getItem("theme");
    if (savedTheme === "dark" || savedTheme === "white") {
      return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "white";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.classList.toggle("theme-white", theme === "white");
    document.documentElement.style.colorScheme = theme === "dark" ? "dark" : "light";
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  function selectTheme(nextTheme) {
    setTheme(nextTheme);
  }

  return (
    <div id="top" className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <Navbar theme={theme} selectTheme={selectTheme} />
      <main className="pb-20 md:pb-0">
        <Hero />
        <About />
        <Courses />
        <WhyChooseUs />
        <Footer />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95 md:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-around px-2 py-2">
          {quickLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              className="flex flex-1 flex-col items-center rounded-xl px-2 py-2 text-[11px] font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <Icon className="mb-1 h-5 w-5" />
              <span>{label}</span>
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
}