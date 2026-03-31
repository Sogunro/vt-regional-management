"use client";

import Image from "next/image";

const features = [
  "Financial guidance and benefits advice",
  "Tenancy support and conflict resolution",
  "Community programs and activities",
];

export default function Support() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/images/resident-support.png"
              alt="Resident support consultation in warm office setting"
              width={800}
              height={600}
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wider mb-3">
              Here For You
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              We&apos;re Here to Support You
            </h2>
            <p className="text-gray-500 leading-relaxed mb-6">
              Our support team is dedicated to helping residents navigate
              housing, finances, and community resources. We believe that strong
              support is the foundation of thriving communities.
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
              Get Support
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
