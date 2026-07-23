const reviews = [
  {
    quote:
      "LearnSphere gave me the confidence to switch from theory to real-world projects with ease.",
    author: "Ananya, B.Tech Computer Science",
  },
  {
    quote:
      "The placement support, mentorship, and campus events helped me shape a strong career direction.",
    author: "Vikram, BBA graduate",
  },
  {
    quote:
      "The supportive faculty and practical labs made my college experience feel both meaningful and exciting.",
    author: "Nisha, BCA student",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-50 py-20 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center font-display text-3xl font-bold text-navy-900 dark:text-white">
          What students say about LearnSphere
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <blockquote
              key={i}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-700 dark:bg-slate-800"
            >
              <p className="text-navy-700 dark:text-slate-300">“{r.quote}”</p>
              <footer className="mt-4 text-sm font-semibold text-navy-900 dark:text-white">
                — {r.author}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}