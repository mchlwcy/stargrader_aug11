"use client"

import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { UploadBox } from "@/components/upload-box"
import { FeatherPen } from "@/components/feather-pen"
import type { GradeResult } from "@/components/result-panel"
import { Star } from "lucide-react"
import { useParallax } from "@/hooks/use-parallax"

type Props = {
  onResult?: (r: GradeResult) => void
}

export function Hero({ onResult = () => {} }: Props) {
  const penParallax = useParallax({ translateY: 0.04, rotate: -0.008 })
  const auroraParallax = useParallax({ translateY: 0.02 })

  return (
    <section id="top" className="relative px-4 md:px-8">
      {/* Decorative layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {/* top divider */}
        <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-20" />
        {/* fine grid + subtle noise */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(70% 50% at 50% 18%, black, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.15) 0, rgba(255,255,255,0.15) 1px, transparent 1px, transparent 3px)",
            maskImage: "radial-gradient(70% 50% at 50% 25%, black, transparent 70%)",
            mixBlendMode: "soft-light",
          }}
        />
        {/* aurora swaths (parallax) */}
        <div
          className="absolute -top-16 left-[-6vw] h-[46vh] w-[60vw] blur-2xl opacity-40"
          style={{
            background:
              "radial-gradient(700px 320px at 22% 18%, rgba(187,222,251,0.30), rgba(187,222,251,0.06) 60%, rgba(187,222,251,0) 70%)",
            ...auroraParallax,
          }}
        />
        <div
          className="absolute -top-24 right-[-8vw] h-[54vh] w-[46vw] blur-3xl opacity-35"
          style={{
            background:
              "radial-gradient(520px 360px at 82% 18%, rgba(255,255,255,0.22), rgba(187,222,251,0.12) 50%, rgba(187,222,251,0) 70%)",
          }}
        />
        {/* constellation glints */}
        <div className="absolute right-[12%] top-[18%] h-1.5 w-1.5 rounded-full bg-white/85 shadow-[0_0_18px_6px_rgba(187,222,251,0.35)]" />
        <div className="absolute left-[6%] top-[12%] h-1 w-1 rounded-full bg-white/70 shadow-[0_0_12px_4px_rgba(187,222,251,0.25)]" />
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="w-full pt-28 md:pt-36 pb-16 md:pb-20">
          <div className="grid items-start gap-10 md:gap-14 md:[grid-template-columns:minmax(0,1fr)_minmax(320px,400px)]">
            {/* Left: text column */}
            <Reveal className="flex flex-col gap-7 md:gap-8">
              {/* overline with star icon */}
              <div className="inline-flex items-center gap-2 text-xs text-neutral-300">
                <span className="relative inline-flex h-5 w-5 items-center justify-center">
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.4), rgba(187,222,251,0.2) 40%, transparent 70%)",
                      filter: "blur(6px)",
                    }}
                  />
                  <Star
                    className="relative h-3.5 w-3.5 text-white"
                    style={{
                      filter: "drop-shadow(0 0 8px rgba(255,255,255,.7)) drop-shadow(0 0 22px rgba(187,222,251,.35))",
                    }}
                    aria-hidden="true"
                  />
                </span>
                <span>{"Bringing clarity where there's vagueness."}</span>
              </div>

              {/* Headline + pen backdrop */}
              <div className="relative">
                {/* Pen as stylish diagonal slash */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[-110%] z-0 w-[130%] -translate-x-1/2 rotate-[-12deg] opacity-70 mix-blend-screen md:top-[-130%] md:w-[140%]"
                  style={penParallax}
                >
                  <FeatherPen className="w-full [filter:drop-shadow(0_0_28px_rgba(187,222,251,0.32))_drop-shadow(0_0_64px_rgba(255,255,255,0.18))]" />
                </div>

                {/* Headline with animated shine */}
                <h1
                  className="relative z-10 text-4xl sm:text-6xl md:text-7xl font-semibold leading-[1.08] tracking-tight bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(90deg, #FFFFFF 0%, #EAF3FF 35%, #BBDEFB 65%, #FFFFFF 100%)",
                    backgroundSize: "200% 100%",
                    animation: "sg-shine 6s ease-in-out infinite",
                  }}
                >
                  {"Lighting up your academic journey"}
                </h1>

                {/* Luminous underline beam */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-10 -bottom-5 h-10 rounded-full blur-2xl"
                  style={{
                    background:
                      "radial-gradient(60% 100% at 50% 90%, rgba(255,255,255,0.55), rgba(187,222,251,0.46) 55%, rgba(187,222,251,0) 75%)",
                  }}
                />
                {/* Accent line */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-[2px] w-40 rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(255,255,255,.9), rgba(187,222,251,.6), rgba(187,222,251,0))",
                    boxShadow: "0 0 12px rgba(187,222,251,.35)",
                  }}
                />
              </div>

              {/* subhead */}
              <p className="max-w-2xl text-neutral-300 text-base md:text-lg md:mt-1">
                {"Lighting up your academic journey like a star."}
              </p>

              {/* CTAs */}
              <div className="flex items-center gap-3 pt-1">
                <Link
                  href="/pricing"
                  className="inline-flex items-center rounded-full border border-white/10 bg-[#BBDEFB] px-5 py-2.5 text-sm font-medium text-black shadow-sm hover:bg-[#A7D3FA] transition-colors"
                >
                  {"Experience StarGrader"}
                </Link>
                <a
                  href="#features"
                  className="text-sm text-neutral-300 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white"
                >
                  {"See features"}
                </a>
              </div>
            </Reveal>

            {/* Right: compact upload card with glow frame, sticky */}
            <Reveal delay={80} className="md:sticky md:top-24">
              <div className="relative mx-auto md:mx-0 w-full max-w-[400px]">
                {/* soft glow behind */}
                <div
                  className="pointer-events-none absolute -inset-2 rounded-[22px] opacity-60 blur-2xl"
                  style={{
                    background: "radial-gradient(60% 80% at 70% 30%, rgba(187,222,251,0.28), rgba(187,222,251,0) 60%)",
                  }}
                />
                <UploadBox compact defaultApiKey={""} onResult={onResult} />
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes sg-shine {
          0% {
            background-position: 0% 50%;
            letter-spacing: 0px;
            text-shadow: 0 0 0 rgba(255, 255, 255, 0);
          }
          45% {
            background-position: 100% 50%;
            letter-spacing: 0.2px;
            text-shadow: 0 0 18px rgba(255, 255, 255, 0.2), 0 0 36px rgba(187, 222, 251, 0.22);
          }
          100% {
            background-position: 0% 50%;
            letter-spacing: 0px;
            text-shadow: 0 0 0 rgba(255, 255, 255, 0);
          }
        }
      `}</style>
    </section>
  )
}
