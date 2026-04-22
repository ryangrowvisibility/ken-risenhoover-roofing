import Script from "next/script";

const PHONE = "(559) 897-2789";
const TEL = "+15598972789";
const ADDRESS = "1344 Mehlert St, Kingsburg, CA 93631";

const services = [
  {
    roman: "I",
    name: "Residential Roofing",
    body:
      "Full residential roofing services for single and multi-family homes. New installations on new builds, complete tear-offs on aging homes — handled with the same careful work.",
  },
  {
    roman: "II",
    name: "Roof Repair",
    body:
      "Targeted repairs for storm damage, leaks, missing shingles, and flashing issues. Ken walks the roof, identifies the cause, and repairs rather than replacing when it's honest to do so.",
  },
  {
    roman: "III",
    name: "Roof Replacement",
    body:
      "When repair is no longer cost-effective, complete replacement: tear-off, old-material disposal, professional installation, and cleanup to match.",
  },
  {
    roman: "IV",
    name: "New Roof Installation",
    body:
      "For new builds — coordinated with your general contractor to land the roof in the right week and the right weather. Licensed, bonded, CSLB insured.",
  },
];

const creds = [
  { label: "Accreditation", value: "BBB A+" },
  { label: "Licensed & Bonded", value: "CSLB" },
  { label: "Based in", value: "Kingsburg, CA" },
  { label: "Service Area", value: "Central Valley" },
];

const hours = [
  ["Mon", "7:00 AM – 5:00 PM"],
  ["Tue", "7:00 AM – 5:00 PM"],
  ["Wed", "7:00 AM – 5:00 PM"],
  ["Thu", "7:00 AM – 5:00 PM"],
  ["Fri", "7:00 AM – 5:00 PM"],
  ["Sat", "Closed"],
  ["Sun", "Closed"],
];

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-[color:var(--brass)]" aria-hidden>
      <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.8-6.2 3.8 1.6-7L2 9.2l7.1-.6L12 2z" />
    </svg>
  );
}

function Ornament() {
  return (
    <svg viewBox="0 0 120 24" className="w-28 h-6 text-[color:var(--brass)]" aria-hidden>
      <path d="M0 12 H40" stroke="currentColor" strokeWidth="0.6" fill="none" />
      <circle cx="60" cy="12" r="3" fill="currentColor" />
      <circle cx="52" cy="12" r="1" fill="currentColor" />
      <circle cx="68" cy="12" r="1" fill="currentColor" />
      <path d="M80 12 H120" stroke="currentColor" strokeWidth="0.6" fill="none" />
    </svg>
  );
}

export default function Home() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    name: "Ken Risenhoover Roofing",
    telephone: PHONE,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1344 Mehlert St",
      addressLocality: "Kingsburg",
      addressRegion: "CA",
      postalCode: "93631",
      addressCountry: "US",
    },
    areaServed: ["Kingsburg", "Fresno", "Central Valley"],
    description:
      "Family-owned roofing contractor in Kingsburg, CA. Licensed, bonded, CSLB-licensed, BBB A+ accredited.",
    url: "https://ken-risenhoover-roofing.vercel.app",
    aggregateRating: { "@type": "AggregateRating", ratingValue: "5", reviewCount: "1" },
    openingHours: "Mo-Fr 07:00-17:00",
  };

  return (
    <main id="main" className="bg-[color:var(--wheat)] text-[color:var(--ink)]">
      <Script id="ld" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(ld)}
      </Script>

      {/* Top utility bar */}
      <div className="border-b hairline">
        <div className="max-w-6xl mx-auto px-6 py-2 flex items-center justify-between text-[11px] mono uppercase tracking-[0.2em] text-[color:var(--oak)]">
          <span>Licensed · Bonded · BBB A+ Accredited</span>
          <a href={`tel:${TEL}`} className="hover:text-[color:var(--burgundy)]">{PHONE}</a>
        </div>
      </div>

      {/* Header */}
      <header className="border-b hairline">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <a href="#" className="flex flex-col leading-none">
            <span className="display text-2xl md:text-3xl italic">Ken Risenhoover</span>
            <span className="mono text-[10px] uppercase tracking-[0.24em] text-[color:var(--oak)] mt-1">Roofing · Kingsburg, Est. Family</span>
          </a>
          <nav className="hidden md:flex gap-8 text-sm">
            <a href="#services" className="hover:text-[color:var(--burgundy)]">Services</a>
            <a href="#credentials" className="hover:text-[color:var(--burgundy)]">Credentials</a>
            <a href="#review" className="hover:text-[color:var(--burgundy)]">Review</a>
            <a href="#visit" className="hover:text-[color:var(--burgundy)]">Visit</a>
          </nav>
          <a
            href={`tel:${TEL}`}
            className="display italic text-lg text-[color:var(--burgundy)] border-b-2 border-[color:var(--brass)] hover:text-[color:var(--ink)] transition"
          >
            {PHONE}
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-20 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 rise">
          <div className="flex items-center gap-3 mb-6">
            <Ornament />
            <span className="mono text-[11px] uppercase tracking-[0.24em] text-[color:var(--oak)]">A family roofing house</span>
          </div>
          <h1 className="display text-6xl md:text-[7.5rem] leading-[0.92] tracking-tight">
            Quality <em className="italic text-[color:var(--burgundy)]">craftsmanship.</em>
            <br/>
            Finished on time.
          </h1>
          <div className="brass-rule mt-10 w-48" />
          <p className="serif italic mt-8 text-2xl max-w-2xl leading-snug text-[color:var(--ink)]/85">
            Ken Risenhoover Roofing is a Kingsburg, California roofing house. Licensed, bonded, and BBB A+ accredited. We take on residential work in the Central Valley — installations, repairs, and full replacements — with the care of a crew whose name is on the letterhead.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href={`tel:${TEL}`}
              className="inline-flex items-center gap-3 px-7 py-4 bg-[color:var(--ink)] text-[color:var(--wheat)] hover:bg-[color:var(--burgundy)] transition active:scale-[0.97]"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden>
                <path d="M20 17l-4-1-3 3a14 14 0 01-8-8l3-3-1-4H3a17 17 0 0018 18v-4z" />
              </svg>
              <span className="font-semibold">Speak with Ken</span>
              <span className="mono text-sm">{PHONE}</span>
            </a>
            <a href="#credentials" className="display italic text-lg underline decoration-[color:var(--brass)] decoration-2 underline-offset-4 hover:text-[color:var(--burgundy)]">
              See our credentials →
            </a>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="crest-seal">
            <div className="text-center">
              <div className="mono text-[10px] uppercase tracking-[0.24em] text-[color:var(--oak)]">Accreditation</div>
              <div className="mt-3"><span className="bbb-badge">BBB A+</span></div>
              <div className="brass-rule my-5 w-2/3 mx-auto" />
              <div className="flex gap-1.5 justify-center">{[0,1,2,3,4].map(i => <Star key={i} />)}</div>
              <p className="serif italic text-xl mt-5 leading-snug text-[color:var(--ink)]">
                "Ken had awesome communication throughout, finished on time, and delivered quality workmanship. A beautiful roof."
              </p>
              <div className="mono text-[10px] uppercase tracking-widest mt-4 text-[color:var(--oak)]">
                — Carla Grube, Kingsburg Homeowner
              </div>
              <div className="brass-rule my-5 w-2/3 mx-auto" />
              <div className="grid grid-cols-2 gap-3 mt-3">
                <div className="crest">CSLB Licensed</div>
                <div className="crest">Bonded</div>
              </div>
            </div>
          </div>
        </aside>
      </section>

      {/* Services */}
      <section id="services" className="bg-[color:var(--stone)]/50 border-y hairline">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="text-center mb-14">
            <Ornament />
            <h2 className="display text-5xl md:text-7xl leading-[0.95] mt-4">
              Four <em className="italic text-[color:var(--burgundy)]">kinds of work</em>.
            </h2>
            <p className="serif italic text-xl mt-5 max-w-2xl mx-auto text-[color:var(--ink)]/70">
              We focus. Residential roofing is what we do, and we do the full arc from measurement to cleanup.
            </p>
          </div>
          <ol className="border-y hairline divide-y hairline">
            {services.map((s) => (
              <li key={s.roman} className="grid grid-cols-12 gap-6 py-8 items-baseline">
                <span className="col-span-12 md:col-span-2 display italic text-5xl text-[color:var(--brass)]">{s.roman}</span>
                <h3 className="col-span-12 md:col-span-4 display text-3xl">{s.name}</h3>
                <p className="col-span-12 md:col-span-6 serif text-lg leading-relaxed text-[color:var(--ink)]/80">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Credentials */}
      <section id="credentials" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-12">
          <div className="mono text-[11px] uppercase tracking-[0.24em] text-[color:var(--oak)]">Credentials</div>
          <h2 className="display text-5xl md:text-6xl mt-3 leading-[0.95]">
            Paperwork <em className="italic text-[color:var(--burgundy)]">in order</em>.
          </h2>
        </div>
        <div className="grid md:grid-cols-4 gap-4">
          {creds.map((c) => (
            <div key={c.label} className="border hairline bg-[color:var(--wheat)] p-6 text-center">
              <div className="mono text-[10px] uppercase tracking-[0.24em] text-[color:var(--oak)]">{c.label}</div>
              <div className="display text-3xl mt-3">{c.value}</div>
            </div>
          ))}
        </div>
        <div className="brass-rule mt-16 w-80 mx-auto" />
      </section>

      {/* Review — single featured */}
      <section id="review" className="bg-[color:var(--ink)] text-[color:var(--wheat)]">
        <div className="max-w-4xl mx-auto px-6 py-24 text-center">
          <div className="mono text-[11px] uppercase tracking-[0.24em] text-[color:var(--brass)]">In her words</div>
          <div className="flex gap-2 justify-center mt-5">{[0,1,2,3,4].map(i => <Star key={i} />)}</div>
          <blockquote className="display text-4xl md:text-5xl italic leading-tight mt-8 text-[color:var(--wheat)]">
            “Ken had awesome communication throughout, finished on time, and delivered quality workmanship. The final result was a beautiful roof.”
          </blockquote>
          <figcaption className="mono text-[11px] uppercase tracking-widest mt-10 text-[color:var(--brass)]">
            Carla Grube · Kingsburg Homeowner · 7 months ago
          </figcaption>
          <p className="serif italic text-xl mt-12 text-[color:var(--wheat)]/80 max-w-2xl mx-auto">
            One review, five stars. We'd rather have a handful of reviews like this than a hundred of anything less. If you call us, you'll find out why.
          </p>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-6">
          <div className="mono text-[11px] uppercase tracking-[0.24em] text-[color:var(--oak)]">Kingsburg, California</div>
          <h2 className="display text-5xl md:text-7xl leading-[0.9] mt-3">
            Call Ken.<br/>
            <em className="italic text-[color:var(--burgundy)]">He'll answer.</em>
          </h2>
          <p className="serif italic text-xl text-[color:var(--ink)]/70 mt-6 max-w-lg">
            We operate out of 1344 Mehlert Street, Kingsburg. Monday through Friday, 7 to 5. An estimate usually starts with a short phone call and ends with Ken walking the roof in the next couple of days.
          </p>
          <a
            href={`https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}`}
            target="_blank"
            rel="noopener"
            className="inline-block mt-8 display italic text-xl underline decoration-[color:var(--brass)] decoration-2 underline-offset-4 hover:text-[color:var(--burgundy)]"
          >
            Get Directions →
          </a>
        </div>
        <div className="md:col-span-6">
          <div className="crest-seal">
            <div className="mono text-[10px] uppercase tracking-widest text-[color:var(--oak)]">Office</div>
            <div className="display text-2xl mt-2">{ADDRESS}</div>
            <div className="brass-rule my-5" />
            <div className="mono text-[10px] uppercase tracking-widest text-[color:var(--oak)]">Hours</div>
            <ul className="mt-3 divide-y hairline text-sm">
              {hours.map(([d, t]) => (
                <li key={d} className="flex justify-between py-2">
                  <span className="mono uppercase tracking-widest text-xs">{d}</span>
                  <span className={t === "Closed" ? "text-[color:var(--ink)]/40 italic" : ""}>{t}</span>
                </li>
              ))}
            </ul>
            <a
              href={`tel:${TEL}`}
              className="inline-flex items-center justify-between w-full mt-6 px-5 py-4 bg-[color:var(--ink)] text-[color:var(--wheat)] hover:bg-[color:var(--burgundy)] transition active:scale-[0.98]"
            >
              <span className="font-semibold">Call the office</span>
              <span className="mono text-sm">{PHONE}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t hairline bg-[color:var(--stone)]/40">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-wrap gap-6 items-center justify-between">
          <div>
            <div className="display italic text-2xl">Ken Risenhoover Roofing</div>
            <div className="mono text-[10px] uppercase tracking-widest text-[color:var(--oak)] mt-1">Licensed · Bonded · BBB A+</div>
          </div>
          <div className="mono text-[10px] uppercase tracking-widest text-[color:var(--oak)]">
            Kingsburg · Fresno · Central Valley · © {new Date().getFullYear()}
          </div>
          <a href={`tel:${TEL}`} className="display italic text-lg hover:text-[color:var(--burgundy)]">
            {PHONE}
          </a>
        </div>
      </footer>
    </main>
  );
}
