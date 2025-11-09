import React from "react";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm text-neutral-100 border-b border-neutral-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-md bg-neutral-700 text-neutral-100 flex items-center justify-center font-bold">
            C
          </div>
          <div className="text-lg font-semibold">CodeAIven.ai</div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#about" className="hover:underline">
            About
          </a>
          <a href="#testimonials" className="hover:underline">
            Testimonials
          </a>
          <a href="#contact" className="hover:underline">
            Contact
          </a>
        </nav>

        <div className="md:hidden">
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
