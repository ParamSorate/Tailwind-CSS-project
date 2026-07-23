export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/80 py-10 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 text-sm text-slate-600 md:grid-cols-[1.2fr_0.8fr_0.8fr] dark:text-slate-300">
        <div>
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">LearnSphere</h3>
          <p className="mt-3 max-w-md text-sm leading-7">
            Learn modern technologies with industry experts and turn your curiosity into real-world skills.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-slate-900 dark:text-white">Quick Links</h4>
          <ul className="mt-3 space-y-2">
            <li><a href="#top" className="transition hover:text-blue-600">Home</a></li>
            <li><a href="#courses" className="transition hover:text-blue-600">Courses</a></li>
            <li><a href="#stats" className="transition hover:text-blue-600">Dashboard</a></li>
            <li><a href="#about" className="transition hover:text-blue-600">Wishlist</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-slate-900 dark:text-white">Contact</h4>
          <ul className="mt-3 space-y-2">
            <li>sorateparam@gmail.com</li>
            <li>+91 7028625800</li>
            <li>Amanora Park Town, Pune, Maharashtra</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-8 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-slate-200 px-6 pt-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400 md:flex-row">
        <p>© {new Date().getFullYear()} LearnSphere | Built with React + Tailwind CSS</p>
        <div className="flex gap-4">
          <a href="#top" className="transition hover:text-blue-600">Back to top</a>
        </div>
      </div>
    </footer>
  );
}