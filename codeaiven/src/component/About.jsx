import React from "react";

export default function About({
  about,
  editingAbout,
  setEditingAbout,
  aboutDraft,
  setAboutDraft,
  saveAbout,
}) {
  const skills = [
    "Frontend Development",
    "Backend Systems",
    "DevOps & CI/CD",
    "System Architecture",
    "Cloud Infrastructure",
    "Security",
    "Performance",
    "Scalability",
    "AI-driven Solutions",
    "AI Monitoring & Observability",
  ];

  return (
    <section id="about" className="mt-16">
      <div className="flex items-start justify-between">
        <h2 className="text-2xl font-semibold">About</h2>
        <div className="text-sm text-neutral-50">
          Professional • Reliable • Results
        </div>
      </div>

      <div className="mt-4 grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-neutral-900 border border-neutral-700 rounded-lg p-6">
          {!editingAbout ? (
            <>
              <p className="text-neutral-300">{about}</p>
              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => {
                    setEditingAbout(true);
                    setAboutDraft(about);
                  }}
                  className="px-3 py-1 border rounded text-sm"
                >
                  Edit about
                </button>
                <a
                  href="#contact"
                  className="px-3 py-1 bg-neutral-900 text-neutral-50 rounded text-sm"
                >
                  Hire us
                </a>
              </div>
            </>
          ) : (
            <div>
              <textarea
                value={aboutDraft}
                onChange={(e) => setAboutDraft(e.target.value)}
                rows={6}
                className="w-full border border-neutral-700 rounded p-3 text-sm bg-neutral-800 text-neutral-100"
              />
              <div className="mt-3 flex gap-2">
                <button
                  onClick={saveAbout}
                  className="px-3 py-1 bg-neutral-900 text-neutral-50 rounded text-sm"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingAbout(false)}
                  className="px-3 py-1 border rounded text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="bg-neutral-900 border border-neutral-700 rounded-lg p-6">
          <h4 className="font-semibold text-neutral-100">Skills</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.map((s) => (
              <span
                key={s}
                className="text-xs px-2 py-1 rounded border border-neutral-700 bg-neutral-800 text-neutral-300"
              >
                {s}
              </span>
            ))}
          </div>

          <div className="mt-6">
            <h5 className="font-medium text-neutral-100">Availability</h5>
            <p className="text-sm text-neutral-400 mt-1">
              1–2 projects / month — available for remote work
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
