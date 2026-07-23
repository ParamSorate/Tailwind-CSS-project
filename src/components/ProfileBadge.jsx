import { useState, useRef, useEffect } from "react";
import { ChevronDown, X } from "lucide-react";

export default function ProfileBadge({ initials = "PS", name = "PS" }) {
  const [open, setOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const ref = useRef();

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  function openProfile() {
    setOpen(false);
    setShowProfile(true);
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((s) => !s)}
        className="flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 text-sm font-medium transition hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
        aria-expanded={open}
        aria-label="Open profile menu"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-sky-500 text-sm font-semibold text-white">
          {initials}
        </div>
        <span className="hidden truncate text-sm font-medium text-slate-700 dark:text-slate-200 md:block">{name}</span>
        <ChevronDown className="h-4 w-4 text-slate-500 dark:text-slate-300" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 rounded-lg border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-700 dark:bg-slate-900">
          <button onClick={openProfile} className="block w-full rounded px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800">View Profile</button>
          <button className="mt-1 block w-full rounded px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800">Settings</button>
          <button className="mt-1 block w-full rounded px-3 py-2 text-left text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/40">Logout</button>
        </div>
      )}

      {showProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-sky-500 text-2xl font-bold text-white">
                  {initials}
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Param Sorate</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Student</p>
                </div>
              </div>

              <button onClick={() => setShowProfile(false)} className="rounded-full p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800" aria-label="Close profile">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 grid gap-3">
              <div className="flex items-center gap-3">
                <strong className="w-28 text-sm text-slate-600 dark:text-slate-300">Email</strong>
                <span className="text-sm text-slate-800 dark:text-slate-200">sorateparam@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <strong className="w-28 text-sm text-slate-600 dark:text-slate-300">Phone</strong>
                <span className="text-sm text-slate-800 dark:text-slate-200">+91 7028625800</span>
              </div>
              <div className="flex items-start gap-3">
                <strong className="w-28 text-sm text-slate-600 dark:text-slate-300">Address</strong>
                <span className="text-sm text-slate-800 dark:text-slate-200">Amanora Park Town, Pune, Maharashtra</span>
              </div>

              <div className="mt-3">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Learning progress</h4>
                <div className="mt-2 flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
                  <span>Overall completion</span>
                  <span className="font-semibold text-slate-900 dark:text-white">72%</span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500" style={{ width: '72%' }} />
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <button className="flex-1 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white">Go to My Learning</button>
                <button onClick={() => setShowProfile(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold dark:border-slate-700">Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
