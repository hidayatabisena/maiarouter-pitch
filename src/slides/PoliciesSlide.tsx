import { useState } from "react";
import Slide from "../deck/Slide";
import Accent from "./Accent";

const marqueeItems = [
  "Image Generation",
  "Video Generation",
  "Deep Research",
  "Image Editor",
  "Product Photoshoot",
  "Website Generator",
  "Voice Transcription",
  "Lip-sync Generation",
  "Text-to-speech",
  "Music & Song Generation",
  "Voice Changer & Auto Dubbing",
  "Plagiarism Checker",
  "Youtube Summarizer",
  "AI Detector",
  "Character Creator & Editor",
  "3D Model Generator",
];

export default function PoliciesSlide() {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <Slide printBreak>
      <div className="flex h-full flex-col gap-6">
        <header className="space-y-2">
          <p className="text-xs uppercase tracking-[0.35em] text-white/50">
            Fitur-fitur AI di MAIA
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight text-white">
            Konektivitas <Accent>LLM + infra internal</Accent> diorkestrasi
            dalam satu platform yang bisa disesuaikan.
          </h2>
        </header>

        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-maia-panel/60 py-3 text-sm font-medium text-maia-accent tracking-wide">
          <div className="marquee-track whitespace-nowrap">
            {marqueeItems.concat(marqueeItems).map((item, idx) => (
              <span key={`${item}-${idx}`} className="mx-6 inline-flex items-center">
                {item}
                <span className="mx-6 text-white/30">|</span>
              </span>
            ))}
          </div>
        </div>

        <div
          className="relative flex-1 overflow-hidden rounded-2xl border border-white/10 bg-black/40 shadow-soft transition hover:border-maia-accent/40 focus-within:border-maia-accent/40"
          onMouseEnter={() => setShowPreview(true)}
          onMouseLeave={() => setShowPreview(false)}
          onFocus={() => setShowPreview(true)}
          onBlur={() => setShowPreview(false)}
          tabIndex={0}
          aria-describedby="policies-preview"
        >
          <img
            src="https://res.cloudinary.com/moyadev/image/upload/v1762389356/maia/partners_i55bwf.jpg"
            alt="Partner ecosystem of MAIA AI Platform"
            className="h-full w-full object-contain"
            loading="lazy"
          />
          <span id="policies-preview" className="sr-only">
            Arahkan kursor untuk melihat pratinjau penuh partner MAIA.
          </span>

          {showPreview && (
            <div
              className="absolute inset-0 z-30 flex items-center justify-center bg-black/70 backdrop-blur-sm transition-opacity duration-200"
              role="dialog"
              aria-label="Pratinjau partner MAIA"
              onMouseLeave={() => setShowPreview(false)}
            >
              <div className="max-h-[86%] max-w-[86%] overflow-auto rounded-2xl border border-white/20 bg-black/60 p-3 shadow-soft cursor-grab active:cursor-grabbing">
                <img
                  src="https://res.cloudinary.com/moyadev/image/upload/v1762389356/maia/partners_i55bwf.jpg"
                  alt="Partner ecosystem of MAIA AI Platform enlarged"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </Slide>
  );
}
