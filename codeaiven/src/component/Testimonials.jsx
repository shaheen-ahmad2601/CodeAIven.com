import React from "react";
import logoImg from "../assets/logo.jpg";
import reactSvg from "../assets/react.svg";
import "./testimonials.css";

export default function Testimonials({ items = [] }) {
  const imgs = [logoImg, reactSvg];

  return (
    <section id="testimonials" className="mt-16">
      <h2 className="text-2xl font-semibold">Client Testimonials</h2>
      <div className="mt-6 overflow-x-hidden relative">
        <div className="flex gap-4 animate-scroll">
          {/* First set of testimonials */}
          {items.map((t, i) => (
            <blockquote
              key={t.id}
              className="shrink-0 w-[350px] bg-neutral-900 border border-neutral-700 rounded-lg p-4 transition-transform hover:scale-[1.02]"
            >
              <div className="flex items-center gap-3">
                <img
                  src={imgs[i % imgs.length]}
                  alt={t.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-neutral-100">{t.name}</div>
                  <div className="text-xs text-neutral-400">
                    {t.role}, {t.company}
                  </div>
                </div>
              </div>
              <p className="mt-3 text-neutral-300 text-sm">"{t.quote}"</p>
            </blockquote>
          ))}
          {/* Duplicate testimonials for seamless scrolling */}
          {items.map((t, i) => (
            <blockquote
              key={`${t.id}-duplicate`}
              className="shrink-0 w-[350px] bg-neutral-900 border border-neutral-700 rounded-lg p-4 transition-transform hover:scale-[1.02]"
            >
              <div className="flex items-center gap-3">
                <img
                  src={imgs[i % imgs.length]}
                  alt={t.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-neutral-100">{t.name}</div>
                  <div className="text-xs text-neutral-400">
                    {t.role}, {t.company}
                  </div>
                </div>
              </div>
              <p className="mt-3 text-neutral-300 text-sm">"{t.quote}"</p>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
