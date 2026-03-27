import { MapPin, Clock, ThumbsUp, Users } from 'lucide-react';

const stats = [
  { icon: Clock, value: '20+', label: 'Years of Experience' },
  { icon: MapPin, value: 'Sacramento', label: 'Born & Raised' },
  { icon: ThumbsUp, value: '100%', label: 'Satisfaction Focus' },
  { icon: Users, value: '500+', label: 'Happy Homeowners' },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — text */}
          <div>
            <span className="inline-block text-brand-700 text-sm font-semibold tracking-wider uppercase mb-3">
              About Miguel
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
              Your Neighbor,{' '}
              <span className="text-brand-700">Your Handyman</span>
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                Miguel has called Sacramento home for over two decades. What
                started as helping neighbors with small fixes grew into a
                full-time passion — making homes safer, more functional, and
                more beautiful, one repair at a time.
              </p>
              <p>
                Whether it's a tricky gate that won't close, a sprinkler
                system acting up, or mounting your new TV just right, Miguel
                brings the same care and attention to every job — big or small.
              </p>
              <p>
                Highly recommended on Nextdoor by real Sacramento neighbors,
                Miguel is known for showing up on time, fair pricing, and
                getting the job done right the first time.
              </p>
            </div>

            <a
              href="tel:+19165988339"
              className="inline-flex items-center gap-2 mt-8 bg-brand-700 hover:bg-brand-800 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
            >
              Get a Free Estimate
            </a>
          </div>

          {/* Right — stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100"
              >
                <stat.icon className="w-8 h-8 text-brand-600 mx-auto mb-3" />
                <div className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
