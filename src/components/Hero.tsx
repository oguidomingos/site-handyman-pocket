import { Wrench, Star, MapPin, Phone, Clock, CheckCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-brand-950 text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Accent glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-brand-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="max-w-4xl mx-auto text-center">
          {/* Top badge */}
          <div className="inline-flex items-center gap-2 bg-accent-500/15 border border-accent-500/25 text-accent-400 px-4 py-2 rounded-full text-sm font-medium mb-8">
            <Wrench className="w-4 h-4" />
            Sacramento's Trusted Handyman
          </div>

          {/* Heading */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] mb-6">
            Your Handyman{' '}
            <span className="text-accent-400">in Your Pocket</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            From gate repairs to sprinkler fixes, screen doors to TV mounting
            &mdash; Miguel has been Sacramento's go-to handyman for over 20
            years. One call fixes it all.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <a
              href="tel:+19165988339"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-xl text-lg font-bold transition-colors shadow-lg shadow-accent-500/25"
            >
              <Phone className="w-5 h-5" />
              (916) 598-8339
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-colors"
            >
              View Services
            </a>
          </div>

          {/* Badge cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-10">
            <div className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 flex flex-col items-center gap-2">
              <Clock className="w-7 h-7 text-accent-400" />
              <span className="text-sm font-semibold">20+ Years Experience</span>
              <span className="text-xs text-slate-400">Sacramento Resident &amp; Pro</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 flex flex-col items-center gap-2">
              <Star className="w-7 h-7 text-accent-400" />
              <span className="text-sm font-semibold">Highly Rated</span>
              <span className="text-xs text-slate-400">Top Reviews on Nextdoor</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 flex flex-col items-center gap-2">
              <MapPin className="w-7 h-7 text-accent-400" />
              <span className="text-sm font-semibold">Local &amp; Reliable</span>
              <span className="text-xs text-slate-400">Serving Sacramento &amp; Nearby</span>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-brand-500" />
              Free Estimates
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-brand-500" />
              Fast Response
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-brand-500" />
              Affordable Rates
            </span>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent" />
    </section>
  );
}
