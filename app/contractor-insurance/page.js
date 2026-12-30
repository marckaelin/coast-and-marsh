import EmailQuote from '../components/EmailQuote';
export const metadata = {
  title: 'Florida Contractor Insurance',
  description: 'Insurance market reviews for Florida contractors, including electrical, HVAC, plumbing, roofing, general contractors and specialty trades.',
  alternates: { canonical: '/contractor-insurance' }
};

import QuoteForm from './QuoteForm';
import JsonLd from '../components/JsonLd';
import { SITE } from '../lib/site';
import { TRADES as TRADE_PAGES } from '../lib/trades';
import { SiteHeader } from '../components/SiteChrome';

const trades = ['General Contractors','Building & Residential','Electrical','HVAC & Mechanical','Plumbing','Roofing','Painting','Flooring & Tile','Carpentry & Framing','Specialty Trades'];
const coverages = [
  ['General Liability','Protection for third-party bodily injury, property damage and covered operations.'],
  ['Workers’ Compensation','Coverage for employee work-related injuries, subject to Florida requirements and carrier underwriting.'],
  ['Commercial Auto','Coverage for owned business vehicles and eligible contractor auto exposures.'],
  ['Tools & Equipment','Inland marine options can help protect mobile tools and equipment used away from your premises.'],
  ['Umbrella / Excess','Additional liability limits for contracts, larger projects and higher-severity exposures.'],
  ['Builders Risk','Property coverage options for eligible buildings and projects while construction is underway.']
];

const faqs = [
  ['Can a new contracting business get general liability insurance in Florida?', 'Yes. Some insurers won’t quote a business with no history, but others will, especially with a clear description of your experience in the trade and the work you plan to do. Coast & Marsh quotes startups, newly licensed contractors and new LLCs.'],
  ['I’m a contractor from another state. Can I get Florida coverage?', 'Yes. We quote Florida general liability for contractors expanding into the state and help work out how Florida workers’ compensation applies to your crew.'],
  ['What liability limits do Florida contractors need?', 'The license minimums are set by the Construction Industry Licensing Board, but most contracts ask for $1,000,000 per occurrence and $2,000,000 aggregate, often with additional insured status and a waiver of subrogation.'],
  ['Do I need workers’ comp?', 'In Florida, a construction business with one or more employees generally must carry workers’ compensation. Up to three corporate officers or LLC members who each own at least 10% may apply for an exemption. Employees can’t be exempted.'],
  ['My trade is hard to insure. Can you still help?', 'Often, yes. Roofing, high-hazard work and contractors with past claims are commonly placed with specialty surplus lines carriers, which we can reach through wholesale partners.'],
  ['Where in Florida do you work?', 'Statewide. The office is in Ponte Vedra Beach and quotes are handled by phone and email.']
];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Service', name: 'Florida contractor insurance', serviceType: 'Contractor insurance', url: `${SITE.url}/contractor-insurance`, provider: { '@id': `${SITE.url}/#agency` }, areaServed: { '@type': 'State', name: 'Florida' }, description: metadata.description },
    { '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  ]
};

export default function ContractorInsurance() {
  return <main className="contractor-page">
    <JsonLd data={schema} />
    <SiteHeader cta="Request a Review" ctaHref="#review" />

    <section className="contractor-hero">
      <div className="contractor-copy">
        <p className="eyebrow">FLORIDA CONTRACTOR INSURANCE</p>
        <h1>Your trade matters.<br/><em>Your insurance market does too.</em></h1>
        <p>Contractors are not all the same risk. Coast &amp; Marsh works with standard and specialty insurance markets to help Florida contractors pursue coverage that fits the work they actually perform.</p>
        <div className="contractor-actions"><a className="button olive" href="#review">Request an Insurance Review <span>→</span></a><a className="button outline" href="tel:+19049885026">Talk with us</a></div>
        <div className="trust-row"><span>Florida-focused</span><span>Specialty-market access</span><span>Human review</span></div>
      </div>
      <aside className="market-card">
        <p className="eyebrow">ALREADY INSURED?</p>
        <h2>Good. Let&apos;s see whether you&apos;re paying the right market for your risk.</h2>
        <p>Different carriers can view the same trade very differently. We start with your current program, the work you perform and your renewal timing, then determine which markets may be worth exploring.</p>
        <a href="#review">Review my current insurance <span>→</span></a>
        <small>No promise of savings or coverage. Eligibility, pricing and terms are determined by the insurer.</small>
      </aside>
    </section>

    <section className="trade-section">
      <p className="eyebrow">TRADES WE WORK WITH</p>
      <h2>Built around the work you actually do.</h2>
      <p className="section-lead">A roofer, electrician, plumber and commercial general contractor can have very different exposures. We organize the submission around your actual operations instead of treating “contractor” as one class.</p>
      <div className="trade-grid">{trades.map((trade,i)=><div key={trade}><b>{String(i+1).padStart(2,'0')}</b><span>{trade}</span></div>)}</div>
      <p className="section-lead" style={{marginTop:28}}>Trade guides: {TRADE_PAGES.map((t,i)=><span key={t.slug}>{i>0&&' · '}<a href={`/contractor-insurance/${t.slug}`}>{t.title.replace(' in Florida','')}</a></span>)} · <a href="/guides/florida-contractor-license-insurance-requirements">License insurance requirements</a> · <a href="/guides/florida-workers-comp-exemption-gc-requires-policy">Exempt but the GC wants a WC policy</a> · <a href="/guides/contractor-loss-runs-florida">Loss runs explained</a> · <a href="/guides/contractor-payroll-class-codes-florida">Payroll by class code</a> · <a href="/guides/florida-contractor-insurance-before-first-job">Insurance before your first job</a> · <a href="/guides/out-of-state-contractor-working-in-florida-insurance">Out-of-state contractors in Florida</a> · <a href="/guides/texas-contractor-insurance-requirements">Texas contractor requirements</a></p>
    </section>

    <section className="contractor-market">
      <div><p className="eyebrow light">WHY MARKET ACCESS MATTERS</p><h2>The right question isn&apos;t just “Do I have insurance?”</h2></div>
      <div><p>It is whether your carrier understands your trade, whether the policy reflects the work you perform, and whether the price is competitive for that risk.</p><p>Coast &amp; Marsh can access standard and specialty-market partners for construction risks. We help prepare the underwriting story and pursue markets appropriate for the account.</p></div>
    </section>

    <section className="coverage-section">
      <p className="eyebrow">COVERAGE CONVERSATION</p><h2>Common contractor coverages.</h2>
      <div className="coverage-grid">{coverages.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      <p className="coverage-note">Coverage needs, availability and eligibility vary by contractor, operations, project mix and carrier. This page is general information, not a quote or coverage determination.</p>
    </section>

    <section className="seo-prose" style={{ paddingTop: 40 }}>
      <h2>Common questions from Florida contractors</h2>
      <div className="seo-faq">{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      <p>More answers on the <a href="/faq">FAQ page</a> and in the <a href="/guides/florida-contractor-license-insurance-requirements">license insurance requirements guide</a>.</p>
      <EmailQuote subject="Contractor insurance quote" />
    </section>

    <section className="review-section" id="review">
      <div><p className="eyebrow light">START WITH YOUR RENEWAL</p><h2>Have a renewal coming up?</h2><p>You do not need to complete a long application to start. Send us the basics below, or email <a href="mailto:marc.kaelin@coastandmarsh.com?subject=Contractor%20insurance%20quote" style={{color:"inherit"}}>marc.kaelin@coastandmarsh.com</a>, and we&apos;ll determine the next useful step.</p><ul className="cq-list"><li>Your trade and the work you perform</li><li>Residential, commercial or both</li><li>Employees and subcontractor use</li><li>Current carrier and your renewal date</li></ul></div>
      <QuoteForm />
    </section>

    <footer><div className="logo-copy"><strong>COAST &amp; MARSH</strong><small>INSURANCE ADVISORY</small></div><div>Personal · Commercial · Specialty Industries<small className="footer-legal">Coast and Marsh Insurance LLC · Florida License G330108 · NPN 22179499 · Ponte Vedra Beach, FL · <a href="tel:+19049885026">904-988-5026</a> · <a href="mailto:marc.kaelin@coastandmarsh.com">marc.kaelin@coastandmarsh.com</a></small></div><div className="legal"><a href="/boat-insurance">Boat Insurance</a><a href="/contractor-insurance">Contractors</a><a href="/about">About</a><a href="/faq">FAQ</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div></footer>
  </main>
}