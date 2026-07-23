import { Search } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-16 md:py-20">
      <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-soft backdrop-blur dark:border-slate-700 dark:bg-slate-900/70 md:p-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Discover</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 dark:text-white">
              Find Your Favorite Course
            </h2>
            <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">
              Search from our collection of professional online courses and begin your next learning milestone.
            </p>
          </div>

          <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-inner dark:border-slate-700 dark:bg-slate-800/80">
            <label className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm dark:bg-slate-900">
              <Search className="h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search React, Python, AWS, Tailwind..."
                className="w-full border-0 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 dark:text-slate-200"
              />
            </label>
          </div>
        </div>
      </div>
    </section>
  );
}