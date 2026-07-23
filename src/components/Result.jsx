const achievements = [
  {
    name: "Aarav Mehta",
    achievement: "Placed at a leading SaaS company",
    tag: "Campus Placement",
    story: "Built a live project portfolio that helped him land his first role before graduation.",
    initials: "AM",
  },
  {
    name: "Priya Desai",
    achievement: "Selected for a global internship program",
    tag: "Innovation Award",
    story: "Her startup idea and presentation skills impressed industry mentors during the college summit.",
    initials: "PD",
  },
  {
    name: "Rohan Nair",
    achievement: "Secured top rank in business case competition",
    tag: "Leadership",
    story: "Led a student team to victory through strategic planning and strong collaboration.",
    initials: "RN",
  },
  {
    name: "Sneha Rao",
    achievement: "Published research in a student journal",
    tag: "Research Spotlight",
    story: "Her undergraduate research journey was shaped by faculty guidance and lab support.",
    initials: "SR",
  },
  {
    name: "Kunal Singh",
    achievement: "Won inter-college coding championship",
    tag: "Tech Excellence",
    story: "He turned weekly hackathons into an opportunity to sharpen his problem-solving skills.",
    initials: "KS",
  },
  {
    name: "Mira Kapoor",
    achievement: "Represented the college at a national cultural fest",
    tag: "Campus Life",
    story: "She blended academics and creativity to become a visible leader in campus events.",
    initials: "MK",
  },
];

export default function Results() {
  return (
    <section id="results" className="mx-auto max-w-7xl px-6 py-20">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-gold-600">
          Campus life & achievements
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold text-navy-900 dark:text-white">
          Students grow here — academically, creatively, and professionally
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
          From internships to innovation, our students are creating impact in and beyond campus.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {achievements.map((student) => (
          <div
            key={student.name}
            className="group rounded-3xl bg-gradient-to-br from-white to-slate-50 p-6 text-center shadow-soft ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:from-slate-900 dark:to-slate-800 dark:ring-slate-700"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-sky-500 text-lg font-semibold text-white shadow-lg">
              {student.initials}
            </div>
            <div className="mt-4 inline-flex rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-violet-700">
              {student.tag}
            </div>
            <h3 className="mt-4 font-semibold text-navy-900 dark:text-white">{student.name}</h3>
            <p className="mt-1 text-sm font-medium text-violet-600">{student.achievement}</p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{student.story}</p>
          </div>
        ))}
      </div>
    </section>
  );
}