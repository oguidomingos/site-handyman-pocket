import { Star, Quote } from 'lucide-react';

interface Review {
  name: string;
  text: string;
  rating: number;
  source: string;
}

const reviews: Review[] = [
  {
    name: 'Sarah M.',
    text: 'Miguel fixed our backyard gate that had been broken for months. He showed up on time, was super friendly, and charged a very fair price. Highly recommend!',
    rating: 5,
    source: 'Nextdoor',
  },
  {
    name: 'David L.',
    text: 'Had him mount two TVs and install a ceiling fan. Clean work, no damage to the walls, and he even helped hide the cables. Will definitely call again.',
    rating: 5,
    source: 'Nextdoor',
  },
  {
    name: 'Karen T.',
    text: 'Our sprinkler system was a mess — broken heads, bad timer. Miguel diagnosed everything quickly and had it running perfectly the same day.',
    rating: 5,
    source: 'Nextdoor',
  },
  {
    name: 'James R.',
    text: 'I\'ve used Miguel for multiple projects around the house. Screen repairs, shelving, minor plumbing — he does it all and does it well. True professional.',
    rating: 5,
    source: 'Nextdoor',
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-accent-400 text-accent-400" />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-brand-700 text-sm font-semibold tracking-wider uppercase mb-3">
            What Neighbors Say
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Trusted by Sacramento Homeowners
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Real reviews from real neighbors on Nextdoor. Miguel's reputation
            speaks for itself.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100"
            >
              <Quote className="w-8 h-8 text-brand-200 mb-4" />
              <p className="text-slate-700 leading-relaxed mb-5">{review.text}</p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-slate-900 text-sm">
                    {review.name}
                  </div>
                  <div className="text-xs text-slate-400">{review.source}</div>
                </div>
                <Stars count={review.rating} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
