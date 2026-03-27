import { Phone, MessageCircle, Clock, CheckCircle } from 'lucide-react';

export default function CTA() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-brand-950 text-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-1/2 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-accent-500/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block text-accent-400 text-sm font-semibold tracking-wider uppercase mb-3">
          Ready to Get Started?
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
          Need Something Fixed?{' '}
          <span className="text-accent-400">Call Miguel</span>
        </h2>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
          No job too small, no problem too tricky. Get a free estimate and see
          why Sacramento neighbors keep Miguel on speed dial.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="tel:+19165988339"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-xl text-lg font-bold transition-colors shadow-lg shadow-accent-500/25"
          >
            <Phone className="w-5 h-5" />
            (916) 598-8339
          </a>
          <a
            href="sms:+19165988339"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Send a Text
          </a>
        </div>

        {/* Bottom perks */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-400">
          <span className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-brand-400" />
            Free Estimates
          </span>
          <span className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-brand-400" />
            Same-Day Service Available
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-brand-400" />
            Fair &amp; Honest Pricing
          </span>
        </div>
      </div>
    </section>
  );
}
