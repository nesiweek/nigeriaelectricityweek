
"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";

export function AboutMission() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="bg-off-white py-[clamp(4.5rem,8vw,8rem)]">
      <Container className="grid items-center gap-[clamp(3rem,6vw,6rem)] lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative aspect-video overflow-hidden rounded-2xl shadow-[0_40px_70px_-35px_rgba(16,42,67,0.5)] bg-navy">
          {!isPlaying ? (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label="Play NESI Week introduction video"
              className="group absolute inset-0 flex items-center justify-center"
            >
              <img
                src="/images/thumbnail.png"
                alt="NESI Week introduction video preview"
                className="absolute inset-0 h-full w-full object-contain"
              />

              <div className="absolute inset-0 bg-navy/25 transition-colors group-hover:bg-navy/40" />

              <span className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/70 bg-white/20 text-white shadow-xl backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-gold">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="ml-1 h-8 w-8"
                  aria-hidden="true"
                >
                  <path d="M8 5.5v13l10-6.5-10-6.5Z" />
                </svg>
              </span>

              {/* <span className="absolute bottom-6 left-6 text-sm font-semibold tracking-wide text-white">
                Watch Introduction
              </span> */}
            </button>
          ) : (
            <video
              src="/videos/nesi-video-main.mp4"
              autoPlay
              controls
              playsInline
              preload="none"
              className="absolute inset-0 h-full w-full object-contain"
              onEnded={() => setIsPlaying(false)}
            />
          )}
        </div>

        <div>
          <span className="mb-4 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-blue">
            <span className="h-[2px] w-7 bg-gold" />
            Building Africa&apos;s Premier Electricity Ecosystem
          </span>

          <h2 className="mb-6 text-[clamp(1.9rem,3.4vw,2.75rem)] font-extrabold leading-[1.15] tracking-tight text-navy">
            About Nigeria Electricity Week (NESI Week)
          </h2>

          <div className="space-y-4 text-[1.05rem] font-light leading-[1.8] text-slate-600">
            <p>
              Nigeria Electricity Week exists to strengthen the Nigerian
              Electricity Supply Industry by creating a national platform
              where ideas become partnerships, partnerships become
              investments, and investments transform lives.
            </p>
            <p>
              The Founding Edition will convene leaders from across the
              electricity value chain to discuss policy, infrastructure,
              technology, financing, customer experience, digital
              transformation, energy access and sustainability.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}