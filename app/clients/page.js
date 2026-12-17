import JsonLd from '../components/JsonLd';
import { SiteHeader, SiteFooter } from '../components/SiteChrome';
import { SITE } from '../lib/site';

// Clients page, version 1.
// Florida insurance advertising rules: no client names, logos or named testimonials
// without the client's written OK, and no carrier or wholesaler names. Review quotes
// below are excerpts of public Google reviews, shown without the reviewer's name.
// Version 2 (later): named testimonials, only with written consent.

export const metadata = {
  title: 'Our Clients | Coast & Marsh Insurance',
  description: 'Who Coast & Marsh Insurance works with across Florida: contractors, cleaning companies, home care agencies and auto repair shops. Five-star Google reviews, examples of recent work and how we handle your quote.',
  alternates: { canonical: '/clients' }
};

// Public Google Business Profile (opens the profile with all reviews).
const GOOGLE_REVIEWS_URL = 'https://g.page/r/CbzXrbtrjWQDEAI';

// Excerpts of 5-star Google reviews (Nov-Dec 2026). Reviewer names left off on purpose.
const REVIEWS = [
  { quote: 'As a new business owner, I truly appreciated how Marc made the entire experience stress-free…', who: 'Auto repair shop owner' },
  { quote: 'Great customer service experience with Marc Kaelin. He took the time to understand our business…', who: 'Business owner' },
  { quote: 'Coast and Marsh Insurance is a wonderful agency to work with! Their team is professional…', who: 'Client' }
];

// Anonymous examples only. Keep every detail true; no names, no carriers, no premiums.
const SEGMENTS = [
  {
    h: 'Contractors',
    href: '/contractor-insurance',
    p: 'General liability, workers’ comp, tools and equipment, commercial auto and umbrella for trades across Florida, including new contractors who need proof of insurance for their license.',
    example: 'A Citrus County HVAC startup emailed us on a Monday and was bound by Wednesday, with general liability starting before its first job.'
  },
  {
    h: 'Cleaning and janitorial',
    href: '/guides/what-insurance-does-a-new-business-need-florida',
    p: 'General liability for residential and commercial cleaning companies, with the waiver of subrogation and additional insured wording that building managers ask for, plus workers’ comp as you hire.',
    example: 'A Pinellas County janitorial company texted us for a quote and was bound within two days at $1M/$2M limits, on a monthly payment plan that fit its cash flow.'
  },
  {
    h: 'Home care agencies',
    href: '/home-care-agency-insurance',
    p: 'Professional and general liability, abuse and molestation, hired and non-owned auto and client theft bonds for non-medical and home health agencies, sized to AHCA licensing requirements.',
    example: 'We are working with several new non-medical home care agencies in Central Florida and Tampa Bay, preparing their applications within days so coverage is ready for AHCA licensing.'
  },
  {
    h: 'Auto repair shops',
    href: '/auto-repair-shop-insurance',
    p: 'Garage liability, garagekeepers, property and workers’ comp for independent repair shops, including the additional insured endorsements landlords require in a lease.',
    example: 'A Palm Beach County repair shop opening a new location was bound before opening day, with the landlord added as additional insured and the certificate delivered ahead of the lease deadline.'
  }
];

const HOW = [
  ['Fast quotes', 'Many small business quotes come back within a day or two. We tell you up front what we need, and nothing more.'],
  ['Daily updates', 'While your quote is in progress you hear from us every business day: what moved, what is next and anything we still need from you.'],
  ['One point of contact', 'You work directly with Marc, a licensed Florida agent, from the first email to the certificate of insurance. No call center, no hand-offs.']
];

// Direct online quote link (Marc to provide the URL). The section stays hidden until this is set.
// TODO(Marc): paste the agent quote link here.
const INSTANT_QUOTE_URL = '';

const schema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  url: `${SITE.url}/clients`,
  name: 'Coast & Marsh Insurance clients',
  about: { '@id': `${SITE.url}/#agency` }
};

export default function Clients() {
  return <main className="contractor-page">
    <JsonLd data={schema} />
    <SiteHeader cta="Request a Quote" ctaHref="/contractor-insurance#review" />
    <section className="yc-intro">
      <p className="eyebrow">CLIENTS</p>
      <h1>Florida businesses we protect</h1>
      <p>Coast &amp; Marsh works with small and growing Florida businesses that want coverage done right and done quickly. Here is what our clients say, who we work with and how we work.</p>
    </section>
    <section className="seo-prose">
      <h2>What clients say</h2>
      <div className="seo-grid">
        {REVIEWS.map((r) => <article key={r.quote}>
          <h3>★★★★★</h3>
          <p>“{r.quote}”</p>
          <p><em>{r.who}, Google review</em></p>
        </article>)}
        <article>
          <h3>Read every review</h3>
          <p>All of our reviews are on our <a href={GOOGLE_REVIEWS_URL}>Google Business Profile</a>.</p>
        </article>
      </div>

      <h2>Who we protect</h2>
      <p>The examples below are real, recent clients. We leave out names to protect their privacy.</p>
      {SEGMENTS.map((s) => <div key={s.h}>
        <h3><a href={s.href}>{s.h}</a></h3>
        <p>{s.p}</p>
        <p><em>Recent example:</em> {s.example}</p>
      </div>)}

      <h2>How we work</h2>
      <div className="seo-grid">
        {HOW.map(([h, p]) => <article key={h}><h3>{h}</h3><p>{p}</p></article>)}
      </div>

      <div className="seo-cta">
        <div><strong>Ready for a quote?</strong><span>Send the basics and Marc will follow up directly, usually the same day.</span></div>
        <a className="button olive" href="/contractor-insurance#review">Request a quote <span>→</span></a>
      </div>

      {INSTANT_QUOTE_URL && <p>Small business that prefers to start online? <a href={INSTANT_QUOTE_URL} rel="noopener">Get an instant online quote</a>, and Marc will review it with you before you buy.</p>}

      <p>Coast &amp; Marsh is an independent Florida insurance agency in Ponte Vedra Beach serving businesses statewide. Call or text <a href="tel:+19049885026">{SITE.phoneDisplay}</a> or email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. More: <a href="/about">About Coast &amp; Marsh</a> · <a href="/faq">FAQ</a>.</p>
      <p className="coverage-note">Client examples are summaries of actual placements; results depend on each business’s risk, and coverage availability, pricing and terms are determined by the insurer. Reviews are excerpts from public Google reviews.</p>
    </section>
    <SiteFooter />
  </main>;
}
