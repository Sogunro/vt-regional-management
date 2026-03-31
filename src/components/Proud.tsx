"use client";

import Image from "next/image";

const items = [
  {
    num: "01",
    title: "Quality Homes",
    desc: "We provide safe, affordable housing people are proud to live in.",
    image: "/images/proud-homes.png",
    badgeBg: "bg-emerald-500",
  },
  {
    num: "02",
    title: "Stronger Communities",
    desc: "We help create connected, supportive neighbourhoods.",
    image: "/images/proud-community.png",
    badgeBg: "bg-blue-500",
  },
  {
    num: "03",
    title: "Reliable Service",
    desc: "Fast repairs and friendly support when tenants need it.",
    image: "/images/proud-service.png",
    badgeBg: "bg-amber-500",
  },
  {
    num: "04",
    title: "Tenant Support",
    desc: "We offer guidance to help residents stay secure and thrive.",
    image: "/images/proud-support.png",
    badgeBg: "bg-rose-500",
  },
];

export default function Proud() {
  return (
    <section className="py-20 bg-gray-900 relative overflow-hidden" id="about">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5">
        <Image src="/images/hero-1.png" alt="" fill className="object-cover" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold text-emerald-400 uppercase tracking-wider mb-3">
            Our Impact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            What We Are Proud Of
          </h2>
          <p className="text-gray-400 leading-relaxed">
            Our commitment to excellence drives everything we do. Here&apos;s what sets us apart.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item) => (
            <div
              key={item.num}
              className="rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <span className={`absolute top-4 left-4 ${item.badgeBg} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                  {item.num}
                </span>
              </div>

              {/* Content */}
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 border-t-0 p-6">
                <h3 className="text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
