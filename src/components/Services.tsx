"use client";

import Image from "next/image";

const services = [
  {
    title: "Housing Management",
    desc: "Managing day-to-day operations of rental properties, including inspections and tenancy agreements.",
    icon: "/images/logo.png",
    photo: "/images/service-housing.png",
  },
  {
    title: "Repairs & Maintenance",
    desc: "Providing responsive and planned maintenance to ensure homes are safe, functional, and well-maintained.",
    icon: "/images/icon-repairs.png",
    photo: "/images/service-repairs.png",
  },
  {
    title: "Tenant Support & Advice",
    desc: "Offering guidance on rent payments, benefits, financial hardship, and tenancy sustainment.",
    icon: "/images/icon-tenant.png",
    photo: "/images/service-tenant.png",
  },
  {
    title: "Affordable & Supported Housing",
    desc: "Delivering a range of housing options including general needs and supported housing for vulnerable residents.",
    icon: "/images/icon-affordable.png",
    photo: "/images/service-affordable.png",
  },
];

export default function Services() {
  return (
    <section className="py-20 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wider mb-3">
            What We Do
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Services &mdash; Building Safe & Affordable Homes
          </h2>
          <p className="text-gray-500 leading-relaxed">
            We offer safe, well-managed homes with responsive repairs and
            support. Our services help residents live securely and feel part of a
            thriving community.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-emerald-200 group"
            >
              {/* Photo */}
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={service.photo}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="w-12 h-12 -mt-12 mb-3 relative z-10 bg-white rounded-lg shadow-md p-1.5">
                  <Image
                    src={service.icon}
                    alt=""
                    width={40}
                    height={40}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
