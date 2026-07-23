import { ArrowRight, BookOpen, PlayCircle, Sparkles, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-950 via-blue-700 to-cyan-500 px-6 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white ring-1 ring-white/20 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Welcome to LearnSphere
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            Learn New Skills Anytime Anywhere
          </h1>

          <p className="mt-5 max-w-xl text-lg text-slate-100">
            Learn programming, cloud computing, UI/UX, DevOps and much more with industry experts. Complete courses,
            earn certificates and build your career.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#courses"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-slate-100"
            >
              Explore Courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#stats"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              <PlayCircle className="h-4 w-4" aria-hidden="true" />
              Dashboard
            </a>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur">
              <p className="font-display text-2xl font-bold text-white">50+</p>
              <p className="text-sm text-slate-200">Courses</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur">
              <p className="font-display text-2xl font-bold text-white">10K+</p>
              <p className="text-sm text-slate-200">Students</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur">
              <p className="font-display text-2xl font-bold text-white">98%</p>
              <p className="text-sm text-slate-200">Success</p>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/20 bg-slate-950/70 p-6 shadow-2xl backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Your learning path</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white">Keep growing</h2>
            </div>
            <div className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-3 py-1 text-sm font-semibold text-amber-300">
              <Star className="h-4 w-4" />
              4.9/5
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-cyan-200">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">React for Beginners</p>
                    <p className="text-sm text-slate-300">65% completed</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                  In progress
                </span>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">Next up</p>
                  <p className="text-sm text-slate-300">Build your first portfolio project</p>
                </div>
                <span className="text-sm font-semibold text-sky-300">Today</span>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-4">
              <p className="text-sm text-slate-200">Complete your weekly goal and unlock a new badge.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}