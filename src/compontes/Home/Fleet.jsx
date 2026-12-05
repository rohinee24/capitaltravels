import React, { useState, useRef, useEffect } from "react";
import { FaWhatsapp, FaUsers } from "react-icons/fa";
import { IoMdArrowForward } from "react-icons/io";

const vehicles = [
  {
    id: "01",
    name: "Sedan",
    model: "Swift Dzire / Honda Amaze",
    badge: "Most Popular",
    capacity: "1–4 Passengers",
    features: ["AC", "Comfortable", "City & Outstation"],
    desc: "Perfect for individuals and small groups. Clean, air-conditioned sedans ideal for city rides, airport transfers and outstation trips.",
    image: "/fleet/sedar.jpeg",
  },
  {
    id: "02",
    name: "Crysta Toyota",
    model: "Toyota Innova Crysta",
    badge: "Best for Families",
    capacity: "1–7 Passengers",
    features: ["AC", "Spacious Boot", "Premium Comfort"],
    desc: "Maharashtra's most trusted family SUV. Spacious, smooth and powerful — ideal for long-distance tours and group travel.",
    image: "/fleet/crysta.jpeg",
  },
  {
    id: "03",
    name: "Tempo Traveller",
    model: "Force Traveller 12/17 Seater",
    badge: "Group Favourite",
    capacity: "9–17 Passengers",
    features: ["AC", "Push-Back Seats", "Wide Windows"],
    desc: "Spacious tempo traveller with reclining seats and wide windows — perfect for pilgrimages, family outings and group tours.",
    image: "/fleet/tempo.jpeg",
  },
  {
    id: "04",
    name: "Force Armada",
    model: "Force Armada / Gurkha",
    badge: "Adventure Ready",
    capacity: "1–8 Passengers",
    features: ["AC", "Rugged Build", "Off-Road Capable"],
    desc: "A sturdy and reliable vehicle built for all terrains. Ideal for adventure trips, rural destinations and tough Maharashtra roads.",
    image: "/fleet/force.jpeg",
  },
  {
    id: "05",
    name: "Mini Bus",
    model: "17–20 Seater Mini Bus",
    badge: "Corporate & Groups",
    capacity: "17–20 Passengers",
    features: ["AC", "Overhead Storage", "PA System"],
    desc: "Comfortable mini bus for corporate events, school trips, religious tours and large family groups across Maharashtra.",
    image: "/fleet/nimibus.jpeg",
  },
  {
    id: "06",
    name: "Big Bus",
    model: "35–50 Seater Coach",
    badge: "Large Groups",
    capacity: "35–50 Passengers",
    features: ["AC", "Reclining Seats", "Entertainment"],
    desc: "Full-size coach bus for large pilgrim groups, corporate tours and long-distance travel — comfort at every kilometre.",
    image: "/bigbus.jpg",
  },
];

const useInView = (threshold = 0.08) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
};

const VehicleCard = ({ vehicle, index }) => {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="bg-white rounded-3xl overflow-hidden flex flex-col cursor-pointer"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0) scale(1)" : "translateY(36px) scale(0.97)",
        transition: `opacity 0.65s cubic-bezier(.22,1,.36,1) ${index * 0.08}s, transform 0.65s cubic-bezier(.22,1,.36,1) ${index * 0.08}s`,
        boxShadow: hovered
          ? "0 24px 48px -8px rgba(224,90,26,0.2), 0 8px 20px -4px rgba(0,0,0,0.1)"
          : "0 2px 20px -4px rgba(0,0,0,0.08)",
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-52 sm:h-56">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="w-full h-full object-cover"
          style={{
            transform: hovered ? "scale(1.07)" : "scale(1)",
            transition: "transform 0.7s cubic-bezier(.22,1,.36,1)",
          }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Shimmer */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(105deg,transparent 40%,rgba(255,255,255,0.12) 50%,transparent 60%)",
            backgroundSize: "200% 100%",
            backgroundPosition: hovered ? "left" : "right",
            transition: "background-position 0.55s ease",
          }}
        />

        {/* Number */}
        <div className="absolute top-4 left-4 w-9 h-9 bg-[#E05A1A] rounded-xl flex items-center justify-center">
          <span className="text-white font-heading font-black text-xs">{vehicle.id}</span>
        </div>

        {/* Badge */}
        <div className="absolute top-4 right-4 bg-[#1A1A2E]/80 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
          {vehicle.badge}
        </div>

        {/* Capacity */}
        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm rounded-lg px-2.5 py-1.5">
          <FaUsers size={11} className="text-white/80" />
          <span className="text-white text-xs font-medium">{vehicle.capacity}</span>
        </div>

        {/* Accent bar */}
        <div className="absolute bottom-0 left-0 h-0.5 bg-[#E05A1A] transition-all duration-500"
          style={{ width: hovered ? "100%" : "0%" }} />
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <p className="text-[#E05A1A] text-[10px] font-bold uppercase tracking-widest mb-1">{vehicle.model}</p>
        <h3
          className="font-heading font-black text-xl mb-2 leading-tight transition-colors duration-200"
          style={{ color: hovered ? "#E05A1A" : "#1A1A2E" }}
        >
          {vehicle.name}
        </h3>
        <p className="text-gray-500 text-xs leading-relaxed mb-4">{vehicle.desc}</p>

        {/* Features */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {vehicle.features.map((f) => (
            <span key={f} className="text-[11px] bg-orange-50 border border-orange-100 text-[#E05A1A] px-2.5 py-0.5 rounded-full font-medium">
              {f}
            </span>
          ))}
        </div>

        {/* CTA */}
        <a
          href={`https://wa.me/919890363536?text=Hi%2C%20I%20want%20to%20book%20a%20${encodeURIComponent(vehicle.name)}`}
          target="_blank" rel="noopener noreferrer"
          className="mt-auto inline-flex items-center justify-center gap-2 text-xs font-bold text-white w-full py-2.5 rounded-xl transition-all duration-300"
          style={{
            background: "#E05A1A",
            boxShadow: hovered ? "0 6px 20px -4px rgba(224,90,26,0.5)" : "none",
            transform: hovered ? "scale(1.02)" : "scale(1)",
          }}
        >
          <FaWhatsapp size={14} />
          Book This Vehicle
          <IoMdArrowForward size={12} />
        </a>
      </div>
    </div>
  );
};

const FleetSection = () => {
  const [headerRef, headerInView] = useInView(0.15);

  return (
    <section className="py-16 md:py-20 bg-[#faf9f7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Header ── */}
        <div
          ref={headerRef}
          className="text-center mb-14"
          style={{
            opacity: headerInView ? 1 : 0,
            transform: headerInView ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <div className="inline-flex items-center gap-2 border border-[#E05A1A]/30 rounded-full px-4 py-1.5 mb-5"
            style={{ background: "rgba(224,90,26,0.07)" }}>
            <span className="w-1.5 h-1.5 bg-[#E05A1A] rounded-full animate-pulse" />
            <span className="text-[#E05A1A] text-xs font-semibold uppercase tracking-widest">Premium Transportation</span>
          </div>

          <h2 className="font-heading font-black text-3xl md:text-4xl lg:text-5xl text-[#1A1A2E] mb-4 leading-tight">
            Travel in <span className="italic text-[#E05A1A]">Comfort</span>
          </h2>

          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
            Choose the perfect vehicle for your journey. From private sedans to spacious group coaches — every ride is designed around comfort, reliability and convenience.
          </p>
        </div>

        {/* ── Vehicle Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {vehicles.map((v, i) => (
            <VehicleCard key={v.id} vehicle={v} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default FleetSection;
