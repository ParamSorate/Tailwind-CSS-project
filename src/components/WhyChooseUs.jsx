import { BookOpen, Clock3, Medal, Trophy } from "lucide-react";

const stats = [
  { icon: BookOpen, value: "12", label: "Total Courses" },
  { icon: Medal, value: "8", label: "Completed Courses" },
  { icon: Clock3, value: "3", label: "In Progress" },
  { icon: Trophy, value: "5", label: "Certificates" },
];

export default function WhyChooseUs() {
  return (
    <section id="stats" className="mx-auto max-w-7xl px-6 py-20">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">Learning stats</p>
        <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 dark:text-white">
          Track your progress in one place
        </h2>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ icon: Icon, value, label }) => (
          <div
            key={label}
            className="rounded-[1.5rem] border border-slate-200 bg-white/80 p-6 text-center shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900/70"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500">
              <Icon className="h-6 w-6 text-white" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-3xl font-bold text-slate-900 dark:text-white">{value}</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}