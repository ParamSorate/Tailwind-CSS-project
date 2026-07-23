const faculty = [
  { name: "Dr. Neha Joshi", role: "Dean, Computer Science", exp: "15 years in AI research and software education" },
  { name: "Prof. Arjun Vaidya", role: "Head, Business Studies", exp: "12 years in management training and consulting" },
  { name: "Dr. Meera Iyer", role: "Department Chair, Media & Design", exp: "10 years shaping creative and digital programs" },
  { name: "Prof. Rahul Menon", role: "Placement Advisor", exp: "8 years guiding students into internships and careers" },
];

export default function Faculty() {
  return (
    <section id="faculty" className="bg-gradient-to-br from-navy-950 via-violet-900 to-sky-700 py-20 dark:from-slate-950 dark:via-violet-950 dark:to-slate-900">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center font-display text-3xl font-bold text-white">
          Learn from experienced faculty and mentors
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {faculty.map((f) => (
            <div
              key={f.name}
              className="rounded-3xl border border-white/15 bg-white/10 p-6 text-center backdrop-blur"
            >
              <div className="mx-auto h-20 w-20 rounded-full bg-gradient-to-br from-violet-500 to-sky-500 ring-2 ring-white/40" />
              <h3 className="mt-4 font-semibold text-white">{f.name}</h3>
              <p className="text-sm font-medium text-slate-100">{f.role}</p>
              <p className="mt-1 text-xs text-slate-200">{f.exp}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}