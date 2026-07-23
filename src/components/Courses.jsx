import { useState } from "react";
import { ArrowRight, CheckCircle2, Clock3, PlayCircle, Sparkles } from "lucide-react";

const categories = ["All", "Development", "Programming", "Design", "Cloud", "DevOps"];

const courses = [
  {
    title: "React for Beginners",
    category: "Development",
    description: "Learn React from scratch and build modern web applications.",
    progress: 65,
    badge: "In Progress",
    accent: "from-violet-500/20 to-sky-500/20",
    lessons: [
      "React basics and JSX",
      "State and props",
      "Routing and hooks",
    ],
    duration: "4 weeks",
    level: "Beginner",
  },
  {
    title: "Tailwind CSS",
    category: "Design",
    description: "Master Tailwind CSS and build responsive modern websites.",
    progress: 80,
    badge: "In Progress",
    accent: "from-emerald-500/20 to-cyan-500/20",
    lessons: [
      "Utility-first styling",
      "Responsive layouts",
      "Component systems",
    ],
    duration: "3 weeks",
    level: "Intermediate",
  },
  {
    title: "AWS Cloud",
    category: "Cloud",
    description: "Learn AWS services, EC2, S3, IAM and cloud architecture.",
    progress: 40,
    badge: "New",
    accent: "from-amber-500/20 to-orange-500/20",
    lessons: [
      "Core AWS services",
      "Security and IAM",
      "Hosting and deployment",
    ],
    duration: "5 weeks",
    level: "Beginner",
  },
  {
    title: "JavaScript",
    category: "Programming",
    description: "Complete JavaScript from beginner to advanced.",
    progress: 90,
    badge: "Almost done",
    accent: "from-rose-500/20 to-pink-500/20",
    lessons: [
      "ES6 essentials",
      "Async programming",
      "DOM manipulation",
    ],
    duration: "6 weeks",
    level: "Intermediate",
  },
  {
    title: "Docker",
    category: "DevOps",
    description: "Learn Docker containers and deployment workflows.",
    progress: 55,
    badge: "In Progress",
    accent: "from-sky-500/20 to-blue-500/20",
    lessons: [
      "Container basics",
      "Docker compose",
      "Deployment pipelines",
    ],
    duration: "4 weeks",
    level: "Intermediate",
  },
  {
    title: "Python",
    category: "Programming",
    description: "Python programming from beginner to advanced.",
    progress: 70,
    badge: "In Progress",
    accent: "from-fuchsia-500/20 to-violet-500/20",
    lessons: [
      "Python syntax",
      "Data structures",
      "Automation scripts",
    ],
    duration: "5 weeks",
    level: "Beginner",
  },
  {
    title: "UI/UX Design",
    category: "Design",
    description: "Learn user interface and user experience design with real-world projects.",
    progress: 30,
    badge: "New",
    accent: "from-indigo-500/20 to-sky-500/20",
    lessons: [
      "Design principles",
      "Wireframing",
      "Usability testing",
    ],
    duration: "4 weeks",
    level: "Beginner",
  },
  {
    title: "Figma",
    category: "Design",
    description: "Master Figma for UI/UX design, prototyping and collaborative workflow.",
    progress: 100,
    badge: "Completed",
    accent: "from-cyan-500/20 to-emerald-500/20",
    lessons: [
      "Prototyping basics",
      "Design systems",
      "Team collaboration",
    ],
    duration: "3 weeks",
    level: "Intermediate",
  },
];

export default function Courses() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedCourse, setSelectedCourse] = useState(null);

  const visibleCourses =
    activeCategory === "All"
      ? courses
      : courses.filter((course) => course.category === activeCategory);

  return (
    <section id="courses" className="bg-gradient-to-b from-white to-slate-50 py-20 dark:from-slate-950 dark:to-slate-900">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">Courses</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 dark:text-white">
            Browse by category
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
            Pick a track that fits your goals and continue learning with guided projects and milestone-based progress.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg"
                    : "bg-white text-slate-700 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700 dark:hover:bg-slate-700"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleCourses.map((course) => (
            <article
              key={course.title}
              className={`rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900`}
            >
              <div className={`rounded-2xl bg-gradient-to-r ${course.accent} p-4`}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-600 dark:text-slate-300">
                    {course.category}
                  </span>
                  <span className="rounded-full bg-white/80 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-900/70 dark:text-slate-200">
                    {course.badge}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {course.title}
                </h3>
              </div>

              <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">{course.description}</p>

              <div className="mt-5">
                <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
                  <span>Progress</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{course.progress}%</span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Guided learning
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCourse(course)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-500"
                >
                  View Details
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
          <div className="w-full max-w-2xl rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Course details</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {selectedCourse.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="rounded-full bg-slate-100 p-2 text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/80">
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <span className="rounded-full bg-white px-3 py-1 font-semibold text-slate-700 shadow-sm dark:bg-slate-700 dark:text-slate-100">
                  {selectedCourse.category}
                </span>
                <span className="flex items-center gap-1">
                  <Clock3 className="h-4 w-4" /> {selectedCourse.duration}
                </span>
                <span className="flex items-center gap-1">
                  <Sparkles className="h-4 w-4" /> {selectedCourse.level}
                </span>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
                  <span>Progress</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{selectedCourse.progress}%</span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
                    style={{ width: `${selectedCourse.progress}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-semibold text-slate-900 dark:text-white">What you’ll learn</h4>
              <ul className="mt-3 space-y-2">
                {selectedCourse.lessons.map((lesson) => (
                  <li key={lesson} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <PlayCircle className="h-4 w-4 text-blue-500" />
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Continue Learning
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}