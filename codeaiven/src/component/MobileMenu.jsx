import React, { useState } from "react";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="px-2 py-1 border rounded"
      >
        Menu
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-44 bg-neutral-900 border border-neutral-700 rounded shadow p-3">
          <a
            href="#about"
            className="block py-1 text-neutral-100 hover:text-neutral-300"
          >
            About
          </a>
          <a
            href="#testimonials"
            className="block py-1 text-neutral-100 hover:text-neutral-300"
          >
            Testimonials
          </a>
          <a
            href="#contact"
            className="block py-1 text-neutral-100 hover:text-neutral-300"
          >
            Contact
          </a>
        </div>
      )}
    </div>
  );
}
