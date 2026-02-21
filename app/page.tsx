"use client";

import { useEffect, useRef } from "react";

export default function Home() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;
    let x = 0;
    let raf: number;
    const step = () => {
      x -= 0.5;
      if (x < -el.scrollWidth / 2) x = 0;
      el.style.transform = `translateX(${x}px)`;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden font-sans">
      {/* Noise overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px",
        }}
      />

      {/* Header line */}
      <header className="flex items-center justify-between px-8 pt-8 pb-0 text-xs font-mono tracking-widest text-zinc-500 uppercase">
        <span>Est. 2025</span>
        <span>Type&nbsp;/&nbsp;Layout</span>
        <span>Vol. 01</span>
      </header>

      {/* Hero */}
      <section className="relative px-6 pt-16 pb-8 sm:px-12">
        {/* Big outline word */}
        <p
          className="select-none text-[14vw] font-black leading-none tracking-tighter uppercase"
          style={{
            WebkitTextStroke: "1px rgba(255,255,255,0.12)",
            color: "transparent",
          }}
        >
          Words
        </p>

        {/* Main headline */}
        <h1 className="relative -mt-[6vw] text-[13vw] font-black leading-none tracking-tighter uppercase z-10">
          <span
            style={{
              background:
                "linear-gradient(135deg, #fff 0%, #a1a1aa 50%, #fff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Only
          </span>
        </h1>

        {/* Sub headline */}
        <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-[7vw] font-black leading-none tracking-tighter uppercase text-white">
            Matter.
          </h2>
          <p className="max-w-xs text-sm font-mono leading-relaxed text-zinc-400 sm:text-right">
            A layout stripped to its core —<br />
            nothing but type, space, and rhythm.
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="mx-6 sm:mx-12 h-px bg-zinc-800" />

      {/* Scrolling marquee */}
      <div className="relative overflow-hidden py-4 border-y border-zinc-800 mt-0">
        <div ref={marqueeRef} className="flex whitespace-nowrap will-change-transform">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="mr-12 text-xs font-mono tracking-[0.3em] uppercase text-zinc-600"
            >
              Typography &mdash; Space &mdash; Rhythm &mdash; Form &mdash; Weight &mdash; Contrast
            </span>
          ))}
        </div>
      </div>

      {/* Three columns */}
      <section className="grid grid-cols-1 gap-px bg-zinc-800 sm:grid-cols-3 mt-12 mx-6 sm:mx-12 border border-zinc-800">
        {[
          {
            num: "01",
            title: "Hierarchy",
            body: "Size tells the story. The eye moves from loud to quiet, from mass to detail.",
          },
          {
            num: "02",
            title: "Contrast",
            body: "Light on dark. Bold against thin. Every tension creates meaning.",
          },
          {
            num: "03",
            title: "Silence",
            body: "White space is not emptiness. It is the pause that makes the word land.",
          },
        ].map(({ num, title, body }) => (
          <div key={num} className="bg-black p-8 flex flex-col gap-4">
            <span className="font-mono text-xs text-zinc-600">{num}</span>
            <h3 className="text-2xl font-black tracking-tight uppercase">{title}</h3>
            <p className="text-sm leading-relaxed text-zinc-400">{body}</p>
          </div>
        ))}
      </section>

      {/* Big quote */}
      <section className="px-6 sm:px-12 py-20">
        <blockquote className="text-[5vw] font-black leading-tight tracking-tighter text-zinc-200 max-w-4xl">
          &ldquo;The best design&nbsp;
          <span
            style={{
              background: "linear-gradient(90deg, #818cf8, #c084fc, #f472b6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            disappears
          </span>
          &nbsp;and only the message remains.&rdquo;
        </blockquote>
        <cite className="mt-6 block font-mono text-xs tracking-widest text-zinc-600 uppercase not-italic">
          &mdash;&nbsp;Anonymous typographer
        </cite>
      </section>

      {/* Footer strip */}
      <footer className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-6 sm:px-12 py-8 border-t border-zinc-800 font-mono text-xs text-zinc-600 tracking-widest uppercase">
        <span>Solo&nbsp;Text&nbsp;Layout</span>
        <span
          style={{
            background: "linear-gradient(90deg, #818cf8, #f472b6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
          className="font-black text-sm"
        >
          &mdash;&nbsp;Type is everything.
        </span>
        <span>2025&nbsp;&mdash;&nbsp;Present</span>
      </footer>
    </div>
  );
}
