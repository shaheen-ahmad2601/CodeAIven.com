import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black text-neutral-100 mt-12">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm">
          © {new Date().getFullYear()} CodeAIven.ai — Building Robust Software
          Solutions
        </div>
        <div className="text-sm text-neutral-300">info@codeaiven.ai</div>
        <div className="flex gap-4 text-sm">
          <a href="#" className="hover:underline">
            Privacy
          </a>
          <a href="#" className="hover:underline">
            Terms
          </a>
          <a href="#" className="hover:underline">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
