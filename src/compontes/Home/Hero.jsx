import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";

const imgAjanta      = "/home%20hero/pdmpani.jpeg";
const imgEllora      = "/home%20hero/kailashtemple.jpeg";
const imgShirdi      = "/home%20hero/saibaba.jpeg";
const imgBhimashankar = "/home%20hero/bibikamakbara.jpeg";
const imgAurangabad  = "/home%20hero/saibaba.jpeg";

const slides = [
  {
    id: 1,
    image: imgAjanta,
    location: "Ajanta Caves, Maharashtra",
    title: "Padmapani by capital tours",
    titleHighlight: "The Jewel of Ajanta Caves",
    sub: "Witness the world-famous Padmapani painting, a 1,500-year-old Buddhist masterpiece at Ajanta — a UNESCO World Heritage Site.",
    cta: "Book Ajanta Tour",
    ctaLink: "/explore",
    accent: "#F47B3B",
    overlay: "from-[#1A1A2E]/75 via-[#1A1A2E]/40 to-transparent",
  },
  {
    id: 2,
    image: imgEllora,
    location: "Ellora Caves, Maharashtra",
    title: "Kailasa Temple ",
    titleHighlight: "Carved from a Single Rock",
    sub: "The Kailasa Temple at Ellora is one of the greatest architectural achievements in history — an entire temple carved from a single mountain of rock.",
    cta: "Explore Ellora",
    ctaLink: "/explore",
    accent: "#fbbf24",
    overlay: "from-[#1a1200]/75 via-[#2a1e00]/40 to-transparent",
  },
  {
    id: 3,
    image: imgBhimashankar,
    location: "Aurangabad, Maharashtra",
    title: "Bibi Ka Maqbara ",
    titleHighlight: "The Mini Taj of Aurangabad",
    sub: "Built in 1668, Bibi Ka Maqbara is Aurangabad's most iconic landmark — a magnificent tribute inspired by the Taj Mahal, surrounded by lush Mughal gardens.",
    cta: "Book City Tour",
    ctaLink: "/explore",
    accent: "#4ade80",
    overlay: "from-[#0a2a1a]/75 via-[#0a3a20]/40 to-transparent",
  },
  {
    id: 4,
    image: imgShirdi,
    location: "Shirdi, Maharashtra",
    title: "Sai Baba of Shirdi ",
    titleHighlight: "A Sacred Pilgrimage Awaits",
    sub: "Experience the divine blessing of Shirdi Sai Baba — one of Maharashtra's most revered spiritual destinations, drawing millions of devotees from across India.",
    cta: "Book Shirdi Tour",
    ctaLink: "/explore",
    accent: "#c084fc",
    overlay: "from-[#1a0a2e]/75 via-[#2a0a3e]/40 to-transparent",
  },
];

const Hero = () => {
  const [current, setCurrent]   = useState(0);
  const [animating, setAnimating] = useState(false);
  const [destination, setDestination] = useState("");

  const goTo = useCallback((index) => {
    if (animating || index === current) return;
    setAnimating(true);
    setCurrent(index);
    setTimeout(() => setAnimating(false), 700);
  }, [animating, current]);

  const goNext = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const goPrev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo]);

  useEffect(() => {
    const t = setInterval(goNext, 6000);
    return () => clearInterval(t);
  }, [goNext]);

  const slide = slides[current];

  return (
    <section className="relative w-full overflow-hidden" style={{ height: "100svh", minHeight: "520px", maxHeight: "900px" }}>

      {/* ── Background images — cross-fade ── */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{ opacity: i === current ? 1 : 0, zIndex: 1 }}
        >
          <img
            src={s.image}
            alt={s.title}
            className="w-full h-full object-cover object-center"
            style={{ filter: "brightness(0.95) contrast(1.05) saturate(1.1)" }}
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${s.overlay}`} />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      ))}

      {/* ── Accent glow ── */}
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[300px] rounded-full blur-3xl opacity-15 z-10 pointer-events-none transition-colors duration-700"
        style={{ background: slide.accent }}
      />

      {/* ── Main content ── */}
      <div className="relative z-20 h-full flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div
          key={current}
          className="w-full max-w-2xl"
          style={{ animation: "slideUp 0.65s ease-out forwards" }}
        >
          {/* Heading */}
          <h1 className="font-heading font-black leading-tight mb-3 sm:mb-5 drop-shadow-lg
            text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            <span className="block text-white">{slide.title}</span>
            <span className="block" style={{ color: slide.accent }}>{slide.titleHighlight}</span>
          </h1>

          {/* Description — hidden on very small screens */}
          <p className="hidden sm:block text-gray-200 text-lg md:text-base mb-4 leading-relaxed max-w-xl drop-shadow">
            {slide.sub}
          </p>
          {/* Short version for mobile */}
          <p className="sm:hidden text-gray-200 text-lg mb-3 leading-relaxed drop-shadow line-clamp-2">
            {slide.sub}
          </p>

          {/* Price / location tag */}
          <p className="text-lg sm:text-sm font-medium mb-4 sm:mb-6" style={{ color: slide.accent }}>
            {slide.tag}
          </p>

          {/* Quick enquiry — hidden on mobile */}
          <div className="hidden sm:block bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 mb-5 max-w-lg">
            <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest mb-2.5">Quick Enquiry</p>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Where do you want to go?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="flex-1 bg-white/90 rounded-lg px-4 py-2.5 text-gray-800 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#E05A1A]"
              />
              <Link
                to={`/contact${destination ? `?dest=${encodeURIComponent(destination)}` : ""}`}
                className="bg-[#E05A1A] hover:bg-[#C04A10] text-white font-semibold px-5 py-2.5 rounded-lg text-sm whitespace-nowrap transition-colors"
              >
                Get Quote
              </Link>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-2 sm:gap-3">
            <Link
              to={slide.ctaLink}
              className="inline-flex items-center gap-2 font-bold px-5 sm:px-7 py-2.5 sm:py-3 rounded-xl transition-all duration-200 shadow-lg text-xs sm:text-sm text-white"
              style={{ background: slide.accent }}
            >
              {slide.cta}
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <a
              href="https://wa.me/919890363536"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-5 sm:px-7 py-2.5 sm:py-3 rounded-xl transition-all duration-200 text-xs sm:text-sm backdrop-blur-sm"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.857L.057 23.882a.5.5 0 00.611.611l6.025-1.476A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.692-.509-5.228-1.396l-.375-.218-3.878.95.968-3.878-.224-.381A9.945 9.945 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* ── Thumbnail strip (right side, desktop) ── */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col gap-2">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goTo(i)}
            className={`relative overflow-hidden rounded-xl transition-all duration-300 border-2 ${
              i === current
                ? "w-16 h-20 border-white scale-105 shadow-lg"
                : "w-12 h-14 border-white/20 opacity-50 hover:opacity-80 hover:border-white/50"
            }`}
          >
            <img src={s.image} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {/* ── Prev / Next arrows ── */}
      <button
        onClick={goPrev}
        className="absolute left-2 sm:left-4 md:left-8 bottom-16 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-white/25 border border-white/30 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-200"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>
      <button
        onClick={goNext}
        className="absolute right-2 sm:right-4 md:right-8 lg:right-28 bottom-16 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-white/25 border border-white/30 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-200"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>

      {/* ── Bottom: dots + stats ── */}
      <div className="absolute bottom-0 left-0 right-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-7">
          <div className="flex items-end justify-between">

            {/* Dots */}
            <div className="flex items-center gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => goTo(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current ? "w-7 h-2 bg-[#E05A1A]" : "w-2 h-2 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
              <span className="text-white/40 text-xs font-mono ml-2">
                {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
              </span>
            </div>

            {/* Stats */}
            <div className="hidden sm:flex gap-2">
              {[
                { num: "40+", label: "Years" },
                { num: "10K+", label: "Travellers" },
                { num: "50+", label: "Destinations" },
                { num: "24/7", label: "Support" },
              ].map((s) => (
                <div key={s.label} className="bg-black/30 backdrop-blur-sm border border-white/15 rounded-xl px-3 py-2 text-center min-w-[72px]">
                  <p className="text-[#F47B3B] font-black text-base leading-none">{s.num}</p>
                  <p className="text-gray-300 text-[10px] mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-0.5 bg-white/10">
          <div
            key={current}
            className="h-full bg-[#E05A1A]"
            style={{ animation: "heroProgress 6s linear forwards" }}
          />
        </div>
      </div>

      <style>{`
        @keyframes heroProgress {
          from { width: 0% }
          to   { width: 100% }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(28px) }
          to   { opacity: 1; transform: translateY(0) }
        }
      `}</style>
    </section>
  );
};

export default Hero;
