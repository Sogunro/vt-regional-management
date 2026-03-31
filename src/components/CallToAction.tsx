import Image from "next/image";

export default function CallToAction() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-1.png"
          alt=""
          fill
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-emerald-900/85" />

      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-[40px] font-bold text-white mb-4 leading-tight">
          Ready to Find Your Home?
        </h2>
        <p className="text-lg text-white/80 leading-relaxed mb-8">
          Join our community of residents who are living in safe, affordable
          homes with strong support. Let&apos;s build your future together.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-7 py-3.5 bg-white text-emerald-800 text-sm font-semibold rounded-md hover:bg-gray-100 transition-colors"
          >
            Enquire Now
          </a>
          <a
            href="#about"
            className="inline-flex items-center justify-center px-7 py-3.5 bg-transparent text-white text-sm font-semibold rounded-md border border-white/50 hover:bg-white hover:text-emerald-800 transition-colors"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
