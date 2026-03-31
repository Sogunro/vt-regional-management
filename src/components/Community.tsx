"use client";

import Image from "next/image";

export default function Community() {
  return (
    <section className="py-20 bg-white" id="community">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/images/community.png"
              alt="Community gathering in shared outdoor space with neighbours socialising"
              width={800}
              height={600}
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wider mb-3">
              Our Community
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Building Thriving Communities
            </h2>
            <p className="text-gray-500 leading-relaxed mb-6">
              Our residents are at the heart of everything we do. We create
              spaces where people can connect, support each other, and build
              lasting relationships. From community gardens to shared gathering
              spaces, we foster an environment where everyone belongs.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center px-6 py-3 bg-emerald-700 text-white text-sm font-semibold rounded-md hover:bg-emerald-800 transition-colors"
            >
              Discover More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
