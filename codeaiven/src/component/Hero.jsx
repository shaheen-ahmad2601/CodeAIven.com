import React from "react";

export default function Hero() {
  return (
    <section className="grid gap-8 md:grid-cols-2 items-center">
      <div>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-neutral-100">
          End-to-end software solutions for modern businesses
        </h1>
        <p className="mt-4 text-neutral-300 max-w-xl">
          We deliver comprehensive software solutions from frontend to
          infrastructure, ensuring secure, scalable, and maintainable
          applications. Our expertise spans full-stack development, DevOps, and
          system architecture.
        </p>

        <div className="mt-6 flex gap-3">
          <a
            href="#contact"
            className="inline-block border border-neutral-700 px-4 py-2 rounded-md text-sm text-neutral-300"
          >
            Contact us
          </a>
        </div>

        <div className="mt-8 text-sm text-neutral-400">
          <strong>Available for:</strong> Full-Stack Development · DevOps ·
          Architecture · Maintenance
        </div>
      </div>

      <div>
        <div className="rounded-xl bg-neutral-900 border border-neutral-700 p-6 shadow-sm">
          <h3 className="font-semibold text-lg text-neutral-100">
            Quick overview
          </h3>
          <ul className="mt-4 space-y-2 text-neutral-300">
            <li>🔧 Full-Stack Development (Frontend & Backend)</li>
            <li>🔄 CI/CD & DevOps Infrastructure</li>
            <li>🛡️ Security & Performance Optimization</li>
            <li>📐 System Design & Architecture</li>
            <li>🔍 Maintenance & Bug Fixes</li>
            <li>☁️ Cloud Infrastructure Management</li>
            <li>🤖 AI-driven Solutions & Model Operations</li>
            <li>📊 AI Monitoring & Observability</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
