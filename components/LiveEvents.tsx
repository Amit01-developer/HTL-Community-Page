const liveEvents = [
  {
    tag: "🔴 Live Now",
    title: "Brain Battle",
    meta: "💻 Online  ·  👤 Individual",
    desc: "HTL's inter-college quiz battle — test your knowledge across multiple rounds and compete with the brightest minds. Hosted on Unstop.",
    color: "bg-[#ff3c6e] text-white",
    badge: "Open Now",
    link: "https://unstop.com/p/brain-battle-hacktolearn-1841418",
    cta: "Register on Unstop →",
  },
  {
    tag: "🔴 Live Now",
    title: "Zero 2 Hire",
    meta: "💻 Online  ·  👤 Individual",
    desc: "Land your first tech job — HTL's career-focused event packed with resume tips, mock interviews, and direct hiring opportunities. Hosted on Unstop.",
    color: "bg-[#7c3aed] text-white",
    badge: "Open Now",
    link: "https://unstop.com/p/zero-2-hire-hacktolearn-1846448",
    cta: "Register on Unstop →",
  },
];

export default function LiveEvents() {
  return (
    <section id="live-events" className="bg-[#0a0a12] border-b-2 border-black py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="font-bold text-xs tracking-widest uppercase text-[#ff3c6e] mb-3 text-center">What We Build</p>
        <h2 className="font-[family-name:var(--font-display)] font-extrabold text-4xl md:text-6xl text-center text-white mb-4">
          Live <span className="text-[#ffe135]">Events</span>
        </h2>
        <p className="text-center text-white/40 mb-14 max-w-lg mx-auto">
          Events happening right now — jump in before they close.
        </p>

        <div className="flex flex-col gap-6">
          {liveEvents.map((e) => (
            <div
              key={e.title}
              className={`${e.color} rounded-3xl border-2 border-white/20 p-8 flex flex-col md:flex-row md:items-center gap-6 hover:-translate-y-1 transition-transform duration-200`}
            >
              {/* Left: badge + content */}
              <div className="flex-1 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="bg-black/15 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full">{e.tag}</span>
                  {e.badge && (
                    <span className="bg-white text-black text-xs font-extrabold px-3 py-1 rounded-full animate-pulse">{e.badge}</span>
                  )}
                </div>
                <h3 className="font-[family-name:var(--font-display)] font-extrabold text-3xl">{e.title}</h3>
                <p className="text-xs font-semibold opacity-60">{e.meta}</p>
                <p className="text-sm leading-relaxed opacity-80">{e.desc}</p>
              </div>

              {/* Right: CTA */}
              <a
                href={e.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black text-white font-bold text-sm px-7 py-4 rounded-full text-center hover:opacity-80 transition-opacity flex-shrink-0"
              >
                {e.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
