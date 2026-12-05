import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

const tours = [
  {
    id: 1,
    image: "/ajantacaves.jpg",
    location: "Aurangabad, Maharashtra",
    title: "Step into History — Ajanta & Ellora Caves Day Tour from Aurangabad",
    duration: "10 Hours",
    tags: ["UNESCO", "Heritage"],
    accent: "#E05A1A",
    description: "Explore two UNESCO World Heritage Sites — Ajanta's ancient Buddhist cave paintings and Ellora's magnificent Kailasa Temple — in a private AC vehicle with an experienced driver.",
    // highlights: [
    //   "Explore the world-famous Ajanta Caves",
    //   "Discover Ellora's magnificent Kailasa Temple",
    //   "Admire ancient sculptures, paintings & architecture",
    //   "Private AC transportation included",
    //   "Flexible sightseeing at your own pace",
    // ],
    note: "Professional guide available as optional add-on. Final pricing may vary based on vehicle, group size & date.",
  },
  {
    id: 2,
    image: "/ellora.jpg",
    location: "Aurangabad, Maharashtra",
    title: "Ellora Caves Tour",
    duration: "1 Day",
    tags: ["UNESCO", "Kailasa Temple"],
    accent: "#E05A1A",
    description: "Marvel at the monolithic Kailasa Temple and 34 extraordinary rock-cut caves spanning Hindu, Buddhist and Jain traditions. One of India's greatest archaeological wonders.",
    // highlights: ["Kailasa Temple visit", "34 caves across 3 faiths", "Private AC vehicle"],
    note: "Guide available as add-on. Pricing varies by group.",
  },
  {
    id: 3,
    image: "/shirdi.jfif",
    location: "Shirdi, Maharashtra",
    title: "Shirdi Sai Baba Darshan",
    duration: "1 Day",
    tags: ["Spiritual", "Pilgrimage"],
    accent: "#E05A1A",
    description: "Visit the sacred Shirdi Sai Baba Temple and experience the divine aura of one of Maharashtra's most revered pilgrimage destinations. Peaceful, comfortable and well organised.",
    // highlights: ["Sai Baba Temple darshan", "Dwarkamai & Chavadi visit", "Safe AC travel"],
    note: "Available daily. Flexible pickup from your location.",
  },
  {
    id: 4,
    image: "/ajantacaves.jpg",
    location: "Buldhana, Maharashtra",
    title: "Lonar( mitaride creator )",
    duration: "1 Day",
    tags: ["Nature", "Unique"],
    accent: "#E05A1A",
    description: "Explore the Lonar Crater — one of the world's only saltwater meteorite impact craters, surrounded by ancient temples and lush forest. A rare and unforgettable natural wonder.",
    // highlights: ["Meteorite crater lake", "Ancient temples on crater rim", "Private AC vehicle"],
    note: "Best visited early morning. Pickup from Aurangabad.",
  },
  {
    id: 5,
    image: "/bibikamaqbara.webp",
    location: "Aurangabad, Maharashtra",
    title: "Aurangabad City Tour",
    duration: "1 Day",
    tags: ["Sightseeing", "History"],
    accent: "#E05A1A",
    description: "Explore Aurangabad's heritage with visits to Bibi Ka Maqbara, Aurangabad Caves, Soneri Mahal, and Chhatrapati Shivaji Maharaj Museum. Experience the city's rich history, culture, and beautiful architecture in one memorable city tour.",
    highlights: ["Bibi Ka Maqbara (Mini Taj)", "Daulatabad Fort", "Panchakki & Aurangabad Caves"],
    note: "Includes all major city landmarks. Guide available.",
  },
  {
    id: 6,
    image: "/ellora2.jpg",
    location: "Aurangabad, Maharashtra",
    title: "Grishneshwar, Shani Shingnapur, Shirdi, Trimbakeshwar & Bhimashankar Tour",
    duration: "1 Day",
    tags: ["Heritage", "Culture"],
    accent: "#E05A1A",
    description: "Enjoy a spiritual pilgrimage covering Grishneshwar, Shani Shingnapur, Shirdi, Trimbakeshwar, and Bhimashankar temples. Experience Maharashtra's sacred destinations, rich traditions, and divine heritage in one memorable tour.",
    highlights: ["Soneri Mahal & Shivaji Museum", "Bibi Ka Maqbara", "Aurangabad Caves"],
    note: "Customisable itinerary. AC vehicle & driver included.",
  },
  {
    id: 7,
    image: "/bhimashankar.jpg",
    location: "Maharashtra, India",
    title: "Jyotirlinga Pilgrimage Tour",
    duration: "3 Days",
    tags: ["Spiritual", "Jyotirlinga"],
    accent: "#E05A1A",
    description: "A sacred journey through Maharashtra's most revered Jyotirlinga temples shridi Shani shinganapur, purli vajrnath, Nagnath.",
    highlights: ["7 sacred Jyotirlinga temples", "Shirdi & Shani Shingnapur", "Private AC vehicle"],
    note: "Itinerary customisable. Hotel suggestions available.",
  },
];

// Intersection Observer hook for scroll animations
const useInView = (threshold = 0.1) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
};

const TourCard = ({ tour, index }) => {
  const [ref, inView] = useInView(0.1);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="bg-white rounded-2xl overflow-hidden shadow-md cursor-pointer group flex flex-col"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView
          ? hovered ? "translateY(-6px) scale(1.01)" : "translateY(0) scale(1)"
          : "translateY(50px) scale(0.97)",
        boxShadow: hovered
          ? `0 20px 60px -10px ${tour.accent}55, 0 8px 20px -5px rgba(0,0,0,0.15)`
          : "0 4px 20px -4px rgba(0,0,0,0.10)",
        transition: `opacity 0.65s cubic-bezier(.22,1,.36,1) ${index * 0.08}s,
                     transform 0.4s cubic-bezier(.22,1,.36,1),
                     box-shadow 0.4s ease`,
      }}
    >
      {/* ── Image area ── */}
      <div className="relative overflow-hidden h-56">
        {/* Image with zoom */}
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover"
          style={{
            transform: hovered ? "scale(1.1)" : "scale(1)",
            transition: "transform 0.7s cubic-bezier(.22,1,.36,1)",
          }}
        />

        {/* Shimmer sweep on hover */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%)",
            backgroundSize: "200% 100%",
            backgroundPosition: hovered ? "left" : "right",
            transition: "background-position 0.6s ease",
          }}
        />

        {/* Dark gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

        {/* Tags — slide down on hover */}
        <div
          className="absolute top-3 left-3 flex gap-1.5"
          style={{
            transform: hovered ? "translateY(0)" : "translateY(-4px)",
            opacity: hovered ? 1 : 0.85,
            transition: "transform 0.3s ease, opacity 0.3s ease",
          }}
        >
          {tour.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-bold px-2.5 py-1 rounded-full text-white backdrop-blur-sm shadow-sm"
              style={{ background: `${tour.accent}dd` }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Duration badge */}
        {/* <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg px-2.5 py-1 text-xs font-bold text-gray-700 shadow-sm">
          ⏱ {tour.duration}
        </div> */}

        {/* Location pill — slides up on hover */}
        <div
          className="absolute left-3 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm rounded-lg px-2.5 py-1.5"
          style={{
            bottom: hovered ? "12px" : "8px",
            transition: "bottom 0.3s ease",
          }}
        >
          <svg className="w-3 h-3 text-white/80 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          <span className="text-white text-xs font-semibold">{tour.location}</span>
        </div>

        {/* Accent colour bar that grows on hover */}
        <div
          className="absolute bottom-0 left-0 h-0.5 transition-all duration-500"
          style={{
            width: hovered ? "100%" : "0%",
            background: tour.accent,
          }}
        />
      </div>

      {/* ── Card body ── */}
      <div className="p-5 flex flex-col flex-1">
        {/* Title */}
        <h3
          className="font-heading font-bold text-base mb-2 leading-snug transition-colors duration-300"
          style={{ color: hovered ? tour.accent : "#1A1A2E" }}
        >
          {tour.title}
        </h3>

        {/* Description */}
        <p className="text-gray-500 text-xs leading-relaxed mb-4">{tour.description}</p>

        {/* Highlights */}
        {/* <div className="mb-4">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Tour Highlights</p>
          <ul className="flex flex-col gap-1.5">
            {tour.highlights.map((h, i) => (
              <li
                key={h}
                className="flex items-start gap-2 text-xs text-gray-600"
                style={{
                  transform: hovered ? "translateX(3px)" : "translateX(0)",
                  transition: `transform 0.25s ease ${i * 0.04}s`,
                }}
              >
                <svg className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"
                  style={{ color: tour.accent }}>
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {h}
              </li>
            ))}
          </ul>
        </div> */}

        {/* Note */}
        <p
          className="text-[11px] text-gray-400 italic border-l-2 pl-3 mb-4 transition-colors duration-300"
          style={{ borderColor: tour.accent }}
        >
          {tour.note}
        </p>

        {/* CTA — pushed to bottom */}
        <div className="pt-3 border-t border-gray-100 mt-auto">
          <a
            href={`https://wa.me/919890363536?text=Hi%2C%20I%20want%20to%20book%20the%20tour%3A%20${encodeURIComponent(tour.title)}`}
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold text-white w-full justify-center px-4 py-2.5 rounded-xl transition-all duration-300"
            style={{
              background: hovered ? `linear-gradient(135deg, ${tour.accent}, ${tour.accent}bb)` : tour.accent,
              transform: hovered ? "scale(1.03)" : "scale(1)",
              boxShadow: hovered ? `0 6px 20px -4px ${tour.accent}88` : "none",
            }}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.857L.057 23.882a.5.5 0 00.611.611l6.025-1.476A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.692-.509-5.228-1.396l-.375-.218-3.878.95.968-3.878-.224-.381A9.945 9.945 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            Book Now on WhatsApp
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

const BestTours = () => {
  const [headerRef, headerInView] = useInView(0.2);

  return (
    <section className="py-16 md:py-10 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section Header ── */}
        <div
          ref={headerRef}
          className="text-center mb-12"
          style={{
            opacity: headerInView ? 1 : 0,
            transform: headerInView ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          {/* Top badge */}
          <div className="inline-flex items-center gap-2 border border-[#E05A1A]/30 rounded-full px-4 py-1.5 mb-5"
            style={{ background: "rgba(224,90,26,0.08)" }}>
            <span className="w-1.5 h-1.5 bg-[#E05A1A] rounded-full animate-pulse" />
            <span className="text-[#E05A1A] text-xs font-semibold uppercase tracking-widest">Our Tour Packages</span>
          </div>

          <h2 className="font-heading font-black text-3xl md:text-4xl text-[#1A1A2E] mb-4 leading-tight">
            Handcrafted Journeys Across
            <span className="block text-[#E05A1A]">Maharashtra & Beyond</span>
          </h2>

          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
            Caves, pilgrimages, heritage cities — every tour includes AC vehicle, experienced driver, and 40+ years of trusted service.
          </p>
        </div>

        {/* ── Tour Cards Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {tours.map((tour, index) => (
            <TourCard key={tour.id} tour={tour} index={index} />
          ))}
        </div>

        {/* ── Bottom CTA ── */}
        <div
          className="mt-14 rounded-3xl overflow-hidden relative"
          style={{
            background: "linear-gradient(135deg, #1A1A2E 0%, #2d1a0e 50%, #E05A1A 100%)",
          }}
        >
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-10 w-40 h-40 bg-orange-500/10 rounded-full translate-y-1/2" />

          <div className="relative px-8 py-10 md:px-14 md:py-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-orange-300 text-xs font-bold uppercase tracking-widest mb-2">Custom Itinerary</p>
              <h3 className="font-heading font-black text-white text-2xl md:text-3xl leading-tight mb-2">
                Can't find the perfect tour?
              </h3>
              <p className="text-gray-300 text-sm max-w-md">
                Tell us your dates, group size, and dream destination — we'll design a custom package just for you, at the best price.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <a
                href="https://wa.me/919890363536"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-3 rounded-xl transition-all duration-200 text-sm shadow-lg"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.857L.057 23.882a.5.5 0 00.611.611l6.025-1.476A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.692-.509-5.228-1.396l-.375-.218-3.878.95.968-3.878-.224-.381A9.945 9.945 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
                WhatsApp Us
              </a>
              <Link
                to="/explore"
                className="inline-flex items-center justify-center gap-2 bg-[#E05A1A] hover:bg-[#C04A10] text-white font-bold px-6 py-3 rounded-xl transition-all duration-200 text-sm shadow-lg"
              >
                View All Tours
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestTours;
