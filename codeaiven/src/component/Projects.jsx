import React from "react";

export default function Projects({ projects = [], removeProject }) {
  return (
    <section id="projects" className="mt-16">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Selected Projects</h2>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article
            key={p.id}
            className="bg-neutral-900 border border-neutral-700 rounded-lg p-4"
          >
            <h3 className="font-semibold text-neutral-100">{p.title}</h3>
            <p className="mt-2 text-neutral-300 text-sm">{p.desc}</p>
            <div className="mt-3 text-xs text-neutral-400">
              <div>
                Client: <span className="text-neutral-200">{p.client}</span>
              </div>
              <div>
                Domain: <span className="text-neutral-200">{p.domain}</span>
              </div>
              <div>
                Engagement:{" "}
                <span className="text-neutral-200">{p.contactedFor}</span>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <a className="text-xs px-2 py-1 border border-neutral-700 bg-neutral-800 text-neutral-300 rounded">
                Case study
              </a>
              {p.testimonial ? (
                <span className="text-xs px-2 py-1 border border-neutral-700 bg-neutral-800 text-neutral-300 rounded">
                  End-to-end
                </span>
              ) : null}
              <button
                onClick={() => removeProject && removeProject(p.id)}
                className="ml-auto text-xs px-2 py-1 border border-neutral-700 bg-neutral-800 text-neutral-300 rounded hover:bg-neutral-700"
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
