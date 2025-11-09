// FreelancePortfolio.jsx
// Container component - composes section components for the site
// Requirements: Tailwind CSS set up (index.css should import tailwind base/components/utilities).

import React, { useState } from "react";
import Header from "./Header";
import Hero from "./Hero";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";
import Testimonials from "./Testimonials";

export default function FreelancePortfolio() {
  const testimonials = [
    {
      id: cryptoRandomId(),
      name: "Esmé Thurlow",
      company: "Velari Goods LLC",
      role: "CTO",
      quote:
        "CodeAIven migrated our platform and delivered a stable CI/CD pipeline — our releases are now predictable and fast.",
      img: "../assets/logo.jpg",
    },
    {
      id: cryptoRandomId(),
      name: "Borin Kade",
      company: "Arovia Health",
      role: "Head of Ops",
      quote:
        "They led our security overhaul and helped us pass compliance audits. Extremely professional.",
      img: "../assets/react.svg",
    },
    {
      id: cryptoRandomId(),
      name: "Yuliana Voss",
      company: "Kintar Logistics",
      role: "Product Owner",
      quote:
        "The routing system reduced costs by 18% and the team handled infra and deployment end-to-end.",
      img: "../assets/logo.jpg",
    },
    {
      id: cryptoRandomId(),
      name: "Alex Chen",
      company: "TechForward AI",
      role: "Director of AI",
      quote:
        "Their AI model deployment and monitoring solutions dramatically improved our model performance tracking.",
      img: "../assets/logo.jpg",
    },
    {
      id: cryptoRandomId(),
      name: "Sarah Mitchell",
      company: "DataFlow Systems",
      role: "Engineering Manager",
      quote:
        "CodeAIven's expertise in cloud infrastructure saved us months of setup time. Their solutions are rock-solid.",
      img: "../assets/react.svg",
    },
    {
      id: cryptoRandomId(),
      name: "Raj Patel",
      company: "InnovateAI Labs",
      role: "CEO",
      quote:
        "Exceptional work on our AI pipeline automation. They truly understand both tech and business needs.",
      img: "../assets/logo.jpg",
    },
    {
      id: cryptoRandomId(),
      name: "Maria Garcia",
      company: "CloudScale Solutions",
      role: "DevOps Lead",
      quote:
        "Their DevOps automation reduced our deployment time by 70%. Highly recommended for complex infrastructures.",
      img: "../assets/react.svg",
    },
  ];

  // projects were removed — we keep testimonials only

  // ABOUT section dynamic fields
  const [about, setAbout] = useState(() => {
    const saved = localStorage.getItem("aboutBio");
    return (
      saved ??
      "We are a full-stack software solutions company specializing in end-to-end development, from robust frontend and backend systems to comprehensive DevOps and infrastructure management. We build scalable, secure, and maintainable applications that drive business growth."
    );
  });
  const [editingAbout, setEditingAbout] = useState(false);
  const [aboutDraft, setAboutDraft] = useState(about);

  function saveAbout() {
    setAbout(aboutDraft);
    localStorage.setItem("aboutBio", aboutDraft);
    setEditingAbout(false);
  }

  const founders = [
    {
      name: "Vishal Chaubey",
      title: "Co-founder & Technical Lead",
      phone: "+91 8058906060",
      email: "vishal@codeaiven.ai",
    },
    {
      name: "Shaheen Khan",
      title: "Co-founder & System Architect",
      phone: "+91 8789938846",
      email: "shaheen@codeaiven.ai",
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-800 text-neutral-100">
      <Header />
      <main className="max-w-6xl mx-auto px-6 pt-24 pb-12">
        <Hero />
        <About
          about={about}
          editingAbout={editingAbout}
          setEditingAbout={setEditingAbout}
          aboutDraft={aboutDraft}
          setAboutDraft={setAboutDraft}
          saveAbout={saveAbout}
        />

        {/* Testimonials (replaces Projects) */}
        <Testimonials items={testimonials} />

        <Contact founders={founders} />

        <div id="resume" className="mt-8 text-sm text-neutral-50">
          Resume available on request — references and case studies provided
          after first contact.
        </div>
      </main>
      <Footer />
    </div>
  );
}

function cryptoRandomId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID)
    return crypto.randomUUID();
  return Math.random().toString(36).slice(2, 9);
}
