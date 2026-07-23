import { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid gap-12 rounded-[2rem] bg-gradient-to-br from-navy-950 via-violet-900 to-sky-700 p-10 shadow-soft md:grid-cols-2 dark:from-slate-950 dark:via-violet-950 dark:to-slate-900">
        <div className="text-white">
          <h2 className="font-display text-3xl font-bold">
            Apply for admission today
          </h2>
          <p className="mt-3 text-slate-200">
            Share your details and our admissions team will guide you through the
            application process, scholarships, and campus tours.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-sky-200" />
              <span className="text-sm text-slate-200">+91 7028625800</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-sky-200" />
              <span className="text-sm text-slate-200">sorateparam@gmail.com</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-sky-200" />
              <span className="text-sm text-slate-200">
                Amanora Park Town, Pune, Maharashtra
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="text-sm font-medium text-white">
              Student name
            </label>
            <input
              id="name"
              type="text"
              required
              className="mt-1 w-full rounded-lg border-0 bg-white/10 px-4 py-2.5 text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-300"
              placeholder="Enter full name"
            />
          </div>

          <div>
            <label htmlFor="email" className="text-sm font-medium text-white">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              className="mt-1 w-full rounded-lg border-0 bg-white/10 px-4 py-2.5 text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-300"
              placeholder="name@example.com"
            />
          </div>

          <div>
            <label htmlFor="program" className="text-sm font-medium text-white">
              Program interested in
            </label>
            <select
              id="program"
              className="mt-1 w-full rounded-lg border-0 bg-white/10 px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-sky-300"
            >
              <option className="text-navy-900">B.Tech Computer Science</option>
              <option className="text-navy-900">BBA Business Administration</option>
              <option className="text-navy-900">BCA & Applied Computing</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-white px-4 py-3 font-semibold text-violet-700 transition hover:bg-slate-100"
          >
            {submitted ? "Application received — we'll contact you soon!" : "Submit Application"}
          </button>
        </form>
      </div>
    </section>
  );
}