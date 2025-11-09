import React from "react";

export default function Contact({ founders = [] }) {
  return (
    <section id="contact" className="mt-16">
      <div className="bg-neutral-900 border border-neutral-700 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-neutral-100">Contact</h2>
        <p className="mt-2 text-neutral-300">
          Interested in working together? Reach out to our founders:
        </p>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {founders.map((f) => (
            <div
              key={f.email}
              className="bg-neutral-800 p-4 rounded-lg border border-neutral-700"
            >
              <h3 className="font-semibold text-neutral-100">{f.name}</h3>
              <p className="text-neutral-300 text-sm mt-1">{f.title}</p>
              <div className="mt-3 space-y-1">
                <p className="text-neutral-300 text-sm">📞 {f.phone}</p>
                <p className="text-neutral-300 text-sm">✉️ {f.email}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-neutral-300 mb-4">Or send us a message directly:</p>
        <form className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            placeholder="Your name"
            className="border border-neutral-700 rounded p-2 bg-neutral-800 text-neutral-100 placeholder-neutral-500"
          />
          <input
            placeholder="Email"
            className="border border-neutral-700 rounded p-2 bg-neutral-800 text-neutral-100 placeholder-neutral-500"
          />
          <textarea
            placeholder="A short message"
            className="md:col-span-2 border border-neutral-700 rounded p-2 bg-neutral-800 text-neutral-100 placeholder-neutral-500"
          ></textarea>
          <div className="md:col-span-2">
            <button
              type="button"
              className="px-4 py-2 bg-neutral-900 text-neutral-50 rounded"
            >
              Send message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
