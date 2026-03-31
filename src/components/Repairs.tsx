"use client";

import Image from "next/image";

const features = [
  "24/7 emergency support",
  "Qualified, professional technicians",
  "Transparent pricing",
];

export default function Repairs() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wider mb-3">
              Responsive Service
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Fast, Reliable Repairs
            </h2>
            <p className="text-gray-500 leading-relaxed mb-6">
              We understand that home maintenance is crucial. Our responsive
              repair service ensures that issues are addressed quickly and
              professionally. Our skilled technicians are committed to keeping
              your home safe, comfortable, and well-maintained.
            </p>
            <ul className="flex flex-col gap-3 mb-6">
              {features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-3 text-sm text-gray-600"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="flex-shrink-0">
                    <circle cx="10" cy="10" r="10" fill="#059669"/>
                    <path d="M6 10l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="inline-flex items-center px-6 py-3 bg-emerald-700 text-white text-sm font-semibold rounded-md hover:bg-emerald-800 transition-colors"
            >
              Request a Repair
            </a>
          </div>

          {/* Image */}
          <div className="rounded-xl overflow-hidden shadow-lg order-first lg:order-last">
            <Image
              src="/images/repairs.png"
              alt="Repairman working on home boiler"
              width={800}
              height={600}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
