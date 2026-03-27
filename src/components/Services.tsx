import { DoorOpen, Droplets, Monitor, Fence, PaintBucket, Hammer, Lightbulb, Wrench } from 'lucide-react';

const services = [
  {
    icon: Fence,
    title: 'Gate Repair & Installation',
    desc: 'Wooden and metal gate repairs, new installations, hinges, locks, and custom builds for your yard or driveway.',
  },
  {
    icon: Droplets,
    title: 'Sprinkler Systems',
    desc: 'Sprinkler head replacement, line repairs, timer setup, and full system troubleshooting to keep your lawn green.',
  },
  {
    icon: DoorOpen,
    title: 'Screen Door & Window Repair',
    desc: 'Screen re-meshing, frame repairs, sliding door track fixes, and new screen installations for doors and windows.',
  },
  {
    icon: Monitor,
    title: 'TV Mounting',
    desc: 'Professional flat-screen TV wall mounting with cable concealment. All sizes, any wall type.',
  },
  {
    icon: PaintBucket,
    title: 'Painting & Touch-Ups',
    desc: 'Interior and exterior painting, drywall patching, trim touch-ups, and accent walls.',
  },
  {
    icon: Lightbulb,
    title: 'Electrical Fixtures',
    desc: 'Light fixture installation, ceiling fan mounting, outlet covers, and switch replacements.',
  },
  {
    icon: Hammer,
    title: 'General Repairs',
    desc: 'Shelving, furniture assembly, door adjustments, weather stripping, and all those small fixes around the house.',
  },
  {
    icon: Wrench,
    title: 'Plumbing Basics',
    desc: 'Faucet replacements, toilet repairs, garbage disposal installs, and minor leak fixes.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-brand-700 text-sm font-semibold tracking-wider uppercase mb-3">
            What We Do
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            One Call Fixes It All
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            No job too small. From quick repairs to bigger projects, Miguel
            handles everything your home needs with skill and care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-white rounded-2xl p-6 border border-slate-100 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-500/5 transition-all group"
            >
              <div className="w-12 h-12 bg-brand-50 text-brand-700 rounded-xl flex items-center justify-center mb-4 group-hover:bg-brand-100 transition-colors">
                <s.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{s.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
