// Industry landing pages and guides rendered by app/components/GuidePage.js.
// Rules for this copy: never name a carrier or wholesaler, never promise coverage or price,
// and never tell a hemp retailer which products are legal. Re-check dated facts (marked below).

import { EMAIL_QUOTE_PRIVATE_CLIENT, EMAIL_QUOTE_HOME_CARE } from './email-quote';

const HEMP_NOTE = 'General information only, not legal advice, a quote or a coverage determination. Federal and Florida hemp rules are changing; dates reflect federal law as of November 2026. Ask an attorney which products you may sell. Eligibility, pricing and terms are set by the insurer.';
const AUTO_NOTE = 'General information only, not a quote or coverage determination. Coverage forms differ by insurer; read your policy for exact terms. Eligibility, pricing and terms are set by the insurer.';

const HEMP_CTA = { short: 'Get a review', label: 'Start a hemp shop review', href: '/smoke-shop-insurance', title: 'Want your policy checked before December 11?', text: 'Start the online review, or call or text 904-988-5026 with your renewal date.' };
const AUTO_CTA = { short: 'Text for a quote', label: 'Text QUOTE to 904-988-5026', href: 'sms:+19049885026?body=QUOTE', title: 'Want your shop insurance put in front of more carriers?', text: 'Text QUOTE to 904-988-5026 and answer six quick questions. No forms.' };

const PEST_NOTE = 'General information only, not legal advice, a quote or a coverage determination. License insurance minimums reflect section 482.071, Florida Statutes, as of November 2026; confirm current requirements with FDACS. Eligibility, pricing and terms are set by the insurer.';
const PEST_CTA = { short: 'Call for a quote', label: 'Call or text 904-988-5026', href: 'tel:+19049885026', title: 'Want your pest control insurance put in front of more carriers?', text: 'Call or text 904-988-5026, or email your current declarations page to marc.kaelin@coastandmarsh.com.' };

const HOMECARE_NOTE = 'General information only, not legal advice, a quote or a coverage determination. Franchise requirements summarized here come from publicly filed franchise disclosure documents (Senior Helpers, April 2025; Visiting Angels and Home Instead, April 2026) and may have changed; your signed agreement and operations manual control. Coast & Marsh is not affiliated with or endorsed by any franchisor. Eligibility, pricing and terms are set by the insurer.';
const HOMECARE_CTA = { short: 'Get your quote', label: 'Get your quote', href: '/home-care-agency-insurance#quote', title: 'Want a quote built to your franchise agreement?', text: 'Pick your franchise or independent agency, see the requirements, and get a quote by email or text. Or call or text 904-988-5026.' };

const LOCAL_NOTE = 'General information only, not a quote or coverage determination. Coverage needs depend on your business, lease and contracts. Eligibility, pricing and terms are set by the insurer.';
const LOCAL_CTA = { short: 'Call for a quote', label: 'Call or text 904-988-5026', href: 'tel:+19049885026', title: 'Want your business insurance reviewed?', text: 'Call or text 904-988-5026, or email your current declarations page or lease insurance section to marc.kaelin@coastandmarsh.com.' };

const PRIVATE_NOTE = 'General information only, not a quote, legal advice or a coverage determination. Florida rules summarized here reflect our understanding as of November 2026; policy terms differ by insurer. Eligibility, pricing and terms are set by the insurer. We do not promise savings or coverage.';
const PRIVATE_CTA = { short: 'Request a review', label: 'Request a Coastal Coverage Review', href: '/private-client#review', title: 'Want your coverage looked at together?', text: 'Request a review online, call or text 904-988-5026, or email marc.kaelin@coastandmarsh.com.' };

export const GUIDES = {
  // ---------- Hemp, CBD and smoke shops ----------
  hempStore: {
    kind: 'service',
    segment: 'hemp',
    serviceType: 'Hemp and CBD store insurance',
    path: '/hemp-cbd-store-insurance',
    eyebrow: 'HEMP, CBD & SMOKE SHOP INSURANCE',
    title: 'Hemp and CBD Store Insurance in Florida',
    description: 'Insurance for Florida hemp, CBD and smoke shops: general and products liability, property and inventory, and what underwriters ask about your product mix before and after the December 11 federal hemp change.',
    lead: 'Most standard insurers won’t write a store that sells hemp-derived products, so Florida hemp, CBD and smoke shops are usually placed with specialty markets. What you sell, and how much of your sales each product makes up, decides which markets will quote.',
    sections: [
      { h: 'Coverage hemp and CBD stores usually need', grid: [
        ['General liability', 'Customer injuries in the store and damage you cause to others. Check whether hemp, THC or kratom products are excluded.'],
        ['Products liability', 'Claims that a product you sold made someone sick. This matters most for edibles, drinks and private-label products.'],
        ['Property and inventory', 'Your building or improvements, fixtures and stock. Read how the policy treats products that are illegal to own, especially after December 11.'],
        ['Workers’ comp, crime and umbrella', 'Workers’ comp once you have four or more employees, theft and employee dishonesty coverage for a cash-heavy business, and extra liability limits if a landlord asks.']
      ] },
      { h: 'What underwriters ask', list: [
        'Your product mix as a share of sales: CBD, intoxicating hemp (delta-8, delta-9, THCA), vape and tobacco, kratom, kava and accessories',
        'Whether you sell private-label or house-brand products, and who manufactures them',
        'Certificates of analysis (COAs) for what you stock, and whether your suppliers carry their own products liability',
        'Your FDACS hemp permit, years in business, security (cameras, alarm, safe) and claims history'
      ], p: ['Kratom is a common reason for a decline. Stores where CBD and accessories make up most of sales have the most options, and the share of intoxicating products is usually the deciding question.'] },
      { h: 'The December 11 change', p: ['On December 11, 2026 the federal definition of hemp changes. Finished products with more than 0.4 mg of total THC per container no longer count as hemp, and THCA counts toward total THC. Insurers are rewriting policy forms, and some have paused new hemp business. See what to check in our guide to hemp shop insurance after December 11.'] }
    ],
    faqs: [
      ['Can a Florida hemp or CBD store still get insurance?', 'Yes. Specialty markets still write Florida hemp and CBD retailers, mostly stores where CBD and accessories are most of sales and intoxicating hemp products are a small share. Kratom often leads to a decline.'],
      ['Does general liability cover the products I sell?', 'Only if the policy includes products liability and doesn’t exclude the product type. Many policies exclude THC, hemp or kratom products, so read the exclusions page.'],
      ['Do I need workers’ comp for my shop?', 'In Florida, a non-construction business generally must carry workers’ compensation once it has four or more employees, including part-time workers.'],
      ['What do I need to start a quote?', 'Your product mix as a rough percentage of sales, annual sales, years open, store address, your current policy’s declarations page if you have one, and any claims in the last three years.']
    ],
    related: ['hempDec11', 'hempReadiness', 'hempProducts', 'smokeReview'],
    cta: HEMP_CTA,
    note: HEMP_NOTE
  },
  hempDec11: {
    kind: 'article',
    segment: 'hemp',
    date: '2026-11-03',
    parent: 'hempStore',
    path: '/guides/hemp-shop-insurance-after-december-11',
    eyebrow: 'HEMP SHOP INSURANCE',
    title: 'Hemp Shop Insurance After December 11: What to Check',
    description: 'What the December 11, 2026 federal hemp definition change means for a Florida hemp, CBD or smoke shop’s insurance: exclusions, products liability, inventory and renewals.',
    lead: 'On December 11, 2026 the federal definition of hemp changes. Many products sold in Florida hemp and smoke shops today won’t count as hemp after that date, and insurance policies are changing to match. Here is what to check before then.',
    sections: [
      { h: 'What changes on December 11', list: [
        'Hemp is measured by total THC, including THCA and delta-8, not delta-9 alone.',
        'Finished products with more than 0.4 mg of total THC per container fall outside the federal hemp definition. A single 5 mg gummy is already over the limit.',
        'Synthetic cannabinoids that the plant can’t naturally produce lose hemp status a month earlier, on November 12, 2026.',
        'The original date was November 12; a law signed September 2, 2026 moved most of it to December 11. Bills to delay further or repeal it are pending in Congress, but none had passed as of this writing.'
      ] },
      { h: 'Four things to check in your policy', grid: [
        ['Exclusions', 'Does the policy exclude THC, hemp-derived or “controlled substance” products now, or will a new exclusion appear at renewal?'],
        ['Products liability', 'If a customer makes a claim over something you sold before December 11, will the policy still respond? Some insurers are adding endorsements for products that were legal when sold.'],
        ['Inventory', 'Property insurance usually won’t pay for goods that are illegal to own. Products still on your shelves after December 11 may not be covered after a theft or fire.'],
        ['Cancellation and renewal', 'Some hemp policies written this fall have been cancelled. Know your renewal date and whether your insurer has sent a notice or a new endorsement.']
      ] },
      { h: 'What to keep on file', list: [
        'Invoices and certificates of analysis for products you sold before December 11',
        'A record of what share of your sales each product type makes up',
        'Every notice, endorsement or renewal offer your insurer sends'
      ], p: ['If a claim comes in later over a product sold before the change, those records help show what you sold and when.'] }
    ],
    faqs: [
      ['Will my hemp shop insurance be cancelled on December 11?', 'Not automatically, but some insurers are cancelling, adding exclusions or not renewing hemp policies. Check for notices and endorsements, and know your renewal date.'],
      ['Are claims for products I sold before December 11 still covered?', 'It depends on the policy. Some insurers are adding endorsements that cover products that were legal when they were made or sold. Ask your agent to confirm in writing.'],
      ['Can I still get insurance if I mostly sell CBD?', 'Usually yes. Specialty markets are still writing Florida stores where CBD and accessories are most of sales and intoxicating hemp products are a small share.'],
      ['Which products can I legally sell after December 11?', 'That’s a question for an attorney. An insurance agent can tell you what your policy covers, not what is legal to sell.']
    ],
    related: ['hempReadiness', 'hempStore', 'hempProducts', 'smokeReview'],
    cta: HEMP_CTA,
    note: HEMP_NOTE
  },
  hempReadiness: {
    kind: 'article',
    segment: 'hemp',
    date: '2026-11-05',
    parent: 'hempStore',
    path: '/guides/hemp-december-11-checklist',
    eyebrow: 'HEMP SHOP INSURANCE',
    title: 'December 11 Hemp Change: A Checklist for Florida Shop Owners',
    metaTitle: 'December 11 Hemp Change Checklist for Florida Hemp and CBD Shops',
    description: 'A plain-English readiness guide for Florida hemp, CBD and smoke shop owners: what the December 11, 2026 federal hemp change is, whether it affects your store, a week-by-week timeline, a checklist, staff talking points and where to get help.',
    lead: 'The federal definition of hemp changes on December 11, 2026. If you own a Florida hemp, CBD or smoke shop, this guide walks you through it the way a business would plan any big change: what is changing, whether it affects you, what to do and when, and who to call.',
    sections: [
      { h: 'What is changing', list: [
        'Hemp will be measured by total THC, including THCA and delta-8, not delta-9 alone.',
        'A finished product with more than 0.4 mg of total THC per container will no longer count as hemp under federal law. That covers most THCA flower and most THC gummies, drinks and vapes.',
        'Synthetic cannabinoids that the plant can’t naturally produce lose hemp status earlier, on November 12, 2026.',
        'Florida’s own hemp rules still apply on top of the federal change, including your FDACS hemp food establishment permit, the age-21 sales rule and certificates of analysis.'
      ], p: ['Status as of November 5, 2026: the December 11 date stands. Congress already moved it once, from November 12, and bills to delay, repeal or regulate instead are pending. Federal funding also runs out on December 11, so watch for news in early December.'] },
      { h: 'Does this affect your store?', p: ['Answer these five questions. If you answer yes to any of the first three, plan for the change now.'], list: [
        'Do THCA flower, delta-8, delta-9 or other THC products make up any of your sales?',
        'Do you sell private-label or house-brand products with your store’s name on them?',
        'Do you have more than a few weeks of THC inventory on hand or on order?',
        'Do you know what share of your sales each product type makes up?',
        'Do you know your insurance renewal date and what your policy says about hemp and THC products?'
      ] },
      { h: 'What it means for your business', grid: [
        ['Inventory', 'Products over the limit that are still on your shelves or in the back after December 11 are a legal and insurance risk. Plan to sell through, return or stop reordering them.'],
        ['Sales mix', 'If THC products are a big share of sales, revenue will drop unless CBD, accessories or other lines make up the difference. Know your numbers now.'],
        ['Suppliers', 'Ask each supplier what they will stop making, whether they will take returns and whether their products liability insurance stays in place.'],
        ['Staff and customers', 'Customers will ask what is still for sale. Clerks need a short, consistent answer and should never give legal advice.']
      ] },
      { h: 'What it means for your insurance', grid: [
        ['Exclusions', 'Insurers are adding THC and hemp exclusions or rewriting policy forms, often at renewal.'],
        ['Products liability', 'A claim can arrive months after a sale. Ask whether products you sold before December 11 are still covered.'],
        ['Inventory', 'Property insurance usually won’t pay for goods that are illegal to own, so reclassified stock may not be covered after a theft or fire.'],
        ['Cancellation and renewal', 'Some hemp policies written this fall have been cancelled, and some markets have paused new hemp business until after December 11.']
      ], link: 'hempDec11' },
      { h: 'Timeline', steps: [
        ['Now', 'Pull your policy and declarations page, note your renewal date, and work out your sales mix by product type.'],
        ['By November 11', 'Remove any synthetic cannabinoid products. Stop reordering THC products you won’t be able to sell after December 11.'],
        ['November 12 to December 10', 'Sell through or arrange returns of THC inventory. Brief your staff. Save invoices and certificates of analysis. Ask your insurer or agent how your policy treats the change.'],
        ['December 11', 'The new federal definition takes effect. Products over the limit should be off your shelves.'],
        ['After December 11 and at renewal', 'Read every endorsement and renewal offer before you accept it. Keep your records, and re-check your coverage if your product mix changes.']
      ] },
      { h: 'Checklist', checklist: [
        'I know my insurance renewal date',
        'I have a copy of my current policy and declarations page',
        'I know what share of my sales is CBD, THC products, vape and tobacco, kratom and accessories',
        'I have asked my attorney which products I can keep selling',
        'I have a plan to sell through or return THC inventory before December 11',
        'I have asked my suppliers about returns and their own products liability coverage',
        'I am saving invoices and certificates of analysis for everything sold before December 11',
        'My staff know what is coming off the shelves, when, and what to tell customers',
        'I have read any notice or endorsement my insurer has sent',
        'I have had my coverage reviewed for the change'
      ] },
      { h: 'What to tell your staff', p: ['Give clerks three simple points, and tell them to send any legal question to you.'], list: [
        'Which products are coming off the shelves, and on what date',
        'What the store still sells, and which products to suggest instead',
        'That the store still checks ID for everyone under 21, and that they should never guess about what is legal'
      ] },
      { h: 'Where to get help', grid: [
        ['An attorney', 'Which products you may sell, and what to do with what you have left. An insurance agent can’t answer that.'],
        ['FDACS', 'Your Florida hemp food establishment permit, labeling and testing rules.'],
        ['Your suppliers', 'What they will still make, returns and certificates of analysis.'],
        ['Your insurance agent', 'What your policy covers now, what changes at renewal, and whether other markets are a better fit.']
      ] }
    ],
    faqs: [
      ['When does the federal hemp change take effect?', 'December 11, 2026 for most products, after Congress moved it from November 12. Synthetic cannabinoids lose hemp status on November 12, 2026. Bills to delay it again are pending, so check the news in early December.'],
      ['Can I still sell CBD after December 11?', 'Products with 0.4 mg or less of total THC per container still count as hemp under the federal definition, and most CBD-dominant stores will keep operating. Ask an attorney about your specific products.'],
      ['What happens to claims for products I sold before December 11?', 'It depends on your policy. Some insurers are adding endorsements for products that were legal when made or sold. Keep your invoices and certificates of analysis, and ask your agent to confirm in writing.'],
      ['Will my insurance be cancelled?', 'Not automatically, but some insurers are cancelling, adding exclusions or not renewing hemp policies. Know your renewal date and read every notice you get.'],
      ['Do I still need to follow Florida’s hemp rules?', 'Yes. Florida’s FDACS permit, age-21, labeling and testing rules still apply alongside the federal change.']
    ],
    related: ['hempDec11', 'hempStore', 'hempProducts', 'smokeReview'],
    cta: { ...HEMP_CTA, title: 'Want a free policy review before December 11?', text: 'Start the online review, or call or text 904-988-5026 with your renewal date. It takes about 15 minutes.' },
    emailSubject: 'December 11 hemp policy review',
    note: HEMP_NOTE
  },
  hempProducts: {
    kind: 'article',
    segment: 'hemp',
    date: '2026-11-03',
    parent: 'hempStore',
    path: '/guides/hemp-cbd-products-liability-insurance',
    eyebrow: 'HEMP SHOP INSURANCE',
    title: 'Products Liability Insurance for Hemp and CBD Stores',
    description: 'How products liability works for Florida hemp and CBD retailers: private label, supplier coverage, certificates of analysis, vendor endorsements and common exclusions.',
    lead: 'If a customer says a gummy, tincture or vape you sold made them sick, the claim usually lands on the store as well as the manufacturer. Products liability is the part of a hemp shop’s insurance that responds, if the policy includes it.',
    sections: [
      { h: 'Why retailers get named in claims', p: ['A customer usually sues everyone in the chain: the brand, the manufacturer and the store that sold it. Even when the manufacturer is at fault, the store has to defend itself, and defense costs alone can be large.'] },
      { h: 'Private label changes the risk', p: ['If a product carries your store’s name, insurers treat you more like the manufacturer. Expect more questions, higher premiums or a decline. Tell your agent about every private-label product up front, because a claim on an undisclosed product can be denied.'] },
      { h: 'Get your suppliers to share the risk', list: [
        'Ask suppliers for a certificate of insurance showing their own products liability coverage',
        'Ask to be added as an additional insured under a vendor’s endorsement on their policy',
        'Keep certificates of analysis for each batch you stock',
        'Buy from suppliers with a US address and an insurer you can name, so there is someone to pass a claim to'
      ] },
      { h: 'Common exclusions to look for', list: [
        'THC, hemp-derived or cannabis product exclusions',
        'Kratom or “botanical” exclusions',
        'Vape device and battery exclusions',
        'Ingestible or edible product exclusions'
      ] }
    ],
    faqs: [
      ['Does a business owner’s policy (BOP) cover hemp products?', 'Usually not. Most standard BOPs exclude or won’t write hemp-derived products, so hemp stores are generally placed with specialty markets.'],
      ['Is products liability included in general liability?', 'Often, as “products and completed operations,” but many hemp shop policies exclude specific product types. Check the exclusions page, not just the limits.'],
      ['Do I need products liability if my supplier has it?', 'Yes. Your supplier’s policy protects you only if you are named as an additional insured, and only up to its limits. Your own policy covers your defense.']
    ],
    related: ['hempStore', 'hempDec11', 'hempReadiness', 'smokeReview'],
    cta: HEMP_CTA,
    note: HEMP_NOTE
  },
  smokeReview: { path: '/smoke-shop-insurance', title: 'Smoke shop, vape and hemp insurance review' },

  // ---------- Auto repair shops ----------
  autoRepair: {
    kind: 'service',
    segment: 'autoRepair',
    serviceType: 'Auto repair shop insurance',
    path: '/auto-repair-shop-insurance',
    eyebrow: 'AUTO REPAIR SHOP INSURANCE',
    title: 'Auto Repair Shop Insurance in Florida',
    description: 'Insurance for Florida auto repair, mechanic, tire, transmission and body shops: garage liability, garagekeepers, workers’ comp, property and tools, and what insurers ask.',
    lead: 'Coast & Marsh insures Florida repair, tire, transmission and body shops, including new shops, shops with past claims and shops another agent couldn’t place. Every shop needs coverage for two different things: injuries and damage caused by your work, and the customer cars sitting in your bays and on your lot. Many have the first and are thin on the second.',
    sections: [
      { h: 'Coverage repair shops usually need', grid: [
        ['Garage liability', 'Customer injuries at the shop and damage caused by your operations or by faulty work after the car leaves.'],
        ['Garagekeepers', 'Damage to customers’ vehicles while they are in your care: fire, theft, flood, vandalism and accidents during test drives.'],
        ['Workers’ compensation', 'Required in Florida once you have four or more employees, and often required by landlords and dealers before that.'],
        ['Property, tools and equipment', 'Your building or improvements, lifts, diagnostic equipment and tools, plus business income if a storm closes the shop.']
      ] },
      { h: 'What insurers ask', list: [
        'Services you perform: general repair, tires, transmission, body and paint, glass, towing or vehicle sales',
        'How many customer cars are at the shop overnight, and whether they are inside or on a fenced lot',
        'Number of employees, payroll and years in business',
        'Annual sales, any claims in the last three years and who test-drives vehicles'
      ], p: ['Body and paint work, towing and car sales each change the price and which markets will quote, so mention them up front.'] },
      { h: 'Storm season and customer cars', p: ['In Florida, hurricanes and flooding are the big garagekeepers risk. A storm can damage a lot full of customer cars at once. Check your garagekeepers limit against the value of the cars you typically hold, and whether the coverage includes comprehensive (flood, wind, theft) or only collision.'] }
    ],
    faqs: [
      ['Is garagekeepers the same as garage liability?', 'No. Garage liability covers injuries and damage your shop causes to others. Garagekeepers covers customers’ cars while you have them. Most shops need both. See our guide to garage liability vs garagekeepers.'],
      ['Does my general liability cover customer cars?', 'Usually not. General liability normally excludes property in your care, custody or control, which includes cars left for repair. That gap is what garagekeepers fills.'],
      ['How do I get a quote?', 'Text QUOTE to 904-988-5026 and answer six quick questions, or email your current policy’s declarations page to marc.kaelin@coastandmarsh.com.']
    ],
    related: ['autoNewShop', 'autoSecondLocation', 'autoLease', 'garagekeepers', 'autoWc'],
    cta: AUTO_CTA,
    note: AUTO_NOTE
  },
  garagekeepers: {
    kind: 'article',
    segment: 'autoRepair',
    date: '2026-11-03',
    parent: 'autoRepair',
    path: '/guides/garage-liability-vs-garagekeepers',
    eyebrow: 'AUTO REPAIR SHOP INSURANCE',
    title: 'Garage Liability vs Garagekeepers Coverage',
    description: 'The difference between garage liability and garagekeepers insurance for Florida auto repair shops, the coverage options (legal liability, direct, primary and excess), and how to pick a limit.',
    lead: 'They sound alike, but they cover different things. Garage liability protects you when your shop hurts someone or damages their property. Garagekeepers protects the customer cars you are holding.',
    sections: [
      { h: 'Garage liability', p: ['Covers bodily injury and property damage to others from your shop’s operations: a customer slips in the bay, or a brake job you did fails and causes an accident after the car leaves. It is the repair shop’s version of general liability.'] },
      { h: 'Garagekeepers', p: ['Covers damage to customers’ vehicles while they are in your care, custody or control: in the bay, on the lot overnight or on a test drive. General liability normally excludes that property, so without garagekeepers a fire, theft or flood on your lot can fall on you.'] },
      { h: 'Garagekeepers options', grid: [
        ['Legal liability', 'Pays only when your shop is legally responsible for the damage. It is the cheapest option, and it leaves gaps for storms and theft where you weren’t negligent.'],
        ['Direct, excess', 'Pays regardless of fault, but only after the customer’s own auto insurance pays first.'],
        ['Direct, primary', 'Pays regardless of fault, before the customer’s insurance. The customer is happiest and the premium is highest.'],
        ['Comprehensive and collision', 'Comprehensive covers fire, theft, wind and flood. Collision covers accidents, including test drives. Check that you have both.']
      ] },
      { h: 'How to pick a limit', p: ['Add up the value of the most customer cars you would ever have at the shop at once, including the lot during a busy week or before a storm. Your per-location garagekeepers limit should cover that total.'] }
    ],
    faqs: [
      ['Do I need garagekeepers if customers have their own car insurance?', 'Usually yes. The customer’s insurer may pay and then come after your shop. Some customers carry only liability, and claims hurt your reputation either way.'],
      ['Does garagekeepers cover my tools or my own vehicles?', 'No. Tools and equipment need property or inland marine coverage, and shop-owned vehicles need commercial auto.'],
      ['Which garagekeepers option should I buy?', 'Shops that hold cars overnight in a hurricane area are usually better served by direct coverage than legal liability, because storm and theft losses often aren’t anyone’s fault.']
    ],
    related: ['autoRepair', 'autoWc'],
    cta: AUTO_CTA,
    note: AUTO_NOTE
  },
  autoWc: {
    kind: 'article',
    segment: 'autoRepair',
    date: '2026-11-03',
    parent: 'autoRepair',
    path: '/guides/workers-comp-for-auto-repair-shops-florida',
    eyebrow: 'AUTO REPAIR SHOP INSURANCE',
    title: 'Workers’ Comp for Florida Auto Repair Shops',
    description: 'When a Florida auto repair shop must carry workers’ compensation, how the premium is calculated, officer exemptions, and how to keep the cost down.',
    lead: 'Mechanics work with lifts, heavy parts, chemicals and hot exhaust, so injuries happen. Florida law decides when workers’ comp is required, and payroll decides what it costs.',
    sections: [
      { h: 'When Florida requires it', p: ['A non-construction business in Florida generally must carry workers’ compensation once it has four or more employees, full- or part-time. Corporate officers can usually elect an exemption for themselves, but employees can’t be exempted. Many landlords, dealers and fleet customers require proof of coverage before you reach four.'] },
      { h: 'How the premium is set', list: [
        'Your payroll, divided by 100, times the rate for your classification. Most repair shops are classified under NCCI code 8380 (automobile service or repair).',
        'An experience modifier once the shop is large enough, which raises or lowers the price based on your claims history.',
        'Separate classes for office staff or salespeople, which can lower the cost if they don’t work in the shop.'
      ] },
      { h: 'Ways to keep the cost down', list: [
        'Report payroll accurately by class so clerical staff aren’t rated as mechanics',
        'Keep a written safety program and lift inspection records',
        'Report injuries quickly and have a return-to-work plan',
        'Pay as you go, with premiums based on each payroll, to avoid a large audit bill'
      ] }
    ],
    faqs: [
      ['I have three employees. Do I need workers’ comp?', 'Florida doesn’t generally require it for a non-construction business with fewer than four employees, but one injury without it can cost far more than the policy. Many shops buy it early.'],
      ['Can I exempt myself as the owner?', 'Corporate officers of a non-construction business can usually elect to be exempt through the Florida Division of Workers’ Compensation. Sole proprietors and partners are generally not counted as employees.'],
      ['Does workers’ comp cover a customer hurt in my shop?', 'No. Workers’ comp covers your employees. A customer injury falls under garage liability.']
    ],
    related: ['autoRepair', 'garagekeepers', 'autoNewShop'],
    cta: AUTO_CTA,
    note: AUTO_NOTE
  },
  autoLease: {
    kind: 'article',
    segment: 'autoRepair',
    date: '2026-11-27',
    parent: 'autoRepair',
    path: '/guides/auto-repair-shop-lease-insurance-requirements',
    eyebrow: 'AUTO REPAIR SHOP INSURANCE',
    title: 'What Your Auto Repair Shop Lease Requires for Insurance',
    metaTitle: 'Auto Repair Shop Lease Insurance Requirements in Florida',
    description: 'How to read the insurance section of a Florida auto repair shop lease: landlord as additional insured (managers or lessors of premises), endorsement copies, plate glass, “adequate” fire, wind and theft coverage, garagekeepers, and why a bare-bones quote can fail the lease.',
    lead: 'Most repair shop leases have a page or two on insurance, and landlords do check it. A policy can look fine on price and still fail the lease because the landlord isn’t named the right way, a required line is missing, or the wording is too thin. Read the lease section before you buy, and send it to your agent with the quote request.',
    sections: [
      { h: 'Landlord as additional insured', p: [
        'Almost every commercial lease asks you to name the landlord, and often its property manager and lender, as an additional insured on your liability policy. For a tenant, that is usually done with an endorsement called Additional Insured: Managers or Lessors of Premises (ISO form CG 20 11 or the insurer’s equivalent).',
        'Some online applications show the landlord only as an “additional interest,” which gets them notices but not coverage. Ask for the additional insured endorsement itself after you bind, and check that the names match the lease exactly, including the LLC.'
      ] },
      { h: 'A certificate is not enough', p: [
        'A certificate of insurance is a summary. It says so in the box at the top: it confers no rights. Many leases ask for a copy of the additional insured endorsement, and sometimes waiver of subrogation or primary and non-contributory wording too. Send the certificate and the endorsement together, and put your renewal date on the calendar so a new set goes out before the old one expires.'
      ] },
      { h: 'Lines leases commonly require', grid: [
        ['General or garage liability', 'Usually $1,000,000 per occurrence and $2,000,000 aggregate, with the landlord as additional insured.'],
        ['Property: “fire, wind and theft” or “special form”', 'Leases often say “adequate” or “full replacement cost” for your equipment, lifts, tools, inventory and improvements you paid for. Florida wind may need its own deductible or policy, so confirm wind is not excluded.'],
        ['Plate glass', 'Many leases make the tenant responsible for storefront glass and bay doors. Check whether your property policy covers it or the lease wants a separate glass coverage.'],
        ['Garagekeepers', 'Not always in the lease, but always on your mind: the customer cars in your bays and on the lot. Landlords may ask for it when cars are stored on their property overnight.'],
        ['Workers’ comp and umbrella', 'Some leases require workers’ comp as required by law and an umbrella of $1,000,000 or more over liability.'],
        ['Business income', 'Some leases require it so rent keeps getting paid after a covered loss shuts the shop down.']
      ] },
      { h: 'Why a bare-bones quote can fail a lease', list: [
        'The cheapest surplus lines (E&S) quotes are often liability only, with no property, glass or garagekeepers',
        'Some limit or exclude additional insured endorsements, or charge for each one',
        'The policy may exclude wind or flood, which a “fire, wind and theft” clause expects you to cover',
        'Aggregate limits, deductibles or the named insured may not match what the lease spells out'
      ], p: ['A low price that the landlord rejects costs more than a right-sized policy, because you end up buying twice.'] },
      { h: 'What to send your agent', list: [
        'The insurance section of the lease, and any exhibit with the landlord’s certificate instructions',
        'The landlord’s exact legal name, the property manager and lender if listed, and the address for certificates',
        'Your lease start date and the date the landlord needs proof',
        'The value of your equipment, tools, lifts and any improvements you made to the space',
        'How many customer cars are usually at the shop overnight'
      ] },
      { h: 'How Coast & Marsh helps', p: [
        'We read the lease section first, then put your coverage in front of our carriers with the lease requirements built into the quote. After you bind, we request the endorsements and send the certificate and endorsement copies to your landlord, so you are not chasing paperwork the week you open.'
      ], link: 'garagekeepers' }
    ],
    faqs: [
      ['What insurance does a Florida repair shop lease usually require?', 'Commonly general or garage liability of $1,000,000 per occurrence with the landlord as additional insured, property coverage for fire, wind and theft on your equipment and improvements, plate glass, and sometimes workers’ comp, umbrella and business income.'],
      ['How do I add my landlord as an additional insured?', 'Ask your agent for an additional insured endorsement for managers or lessors of premises naming the landlord exactly as the lease does. Listing the landlord only as an additional interest or certificate holder usually doesn’t meet the lease.'],
      ['Is a certificate of insurance enough for my landlord?', 'Often not. Many leases ask for a copy of the additional insured endorsement, and sometimes waiver of subrogation and primary and non-contributory wording, along with the certificate.'],
      ['Why did my landlord reject my insurance?', 'Common reasons are a missing additional insured endorsement, the wrong landlord name, limits below the lease, no property or glass coverage, or a wind exclusion.'],
      ['Does my lease require garagekeepers coverage?', 'Some do, especially when customer cars are stored on the landlord’s property. Even when the lease doesn’t, garagekeepers protects the customer cars in your care, which general liability usually excludes.']
    ],
    related: ['autoRepair', 'autoNewShop', 'garagekeepers', 'autoWc', 'autoSecondLocation'],
    cta: { ...AUTO_CTA, title: 'Signing a lease or renewing one?', text: 'Text QUOTE to 904-988-5026, or email the lease insurance section to marc.kaelin@coastandmarsh.com.' },
    emailSubject: 'Auto repair shop insurance for my lease',
    note: AUTO_NOTE
  },
  // ---------- Pest control and termite ----------
  pestControl: {
    kind: 'service',
    segment: 'pest',
    group: 'pest',
    serviceType: 'Pest control insurance',
    path: '/pest-control-insurance',
    eyebrow: 'PEST CONTROL INSURANCE',
    title: 'Pest Control and Termite Company Insurance in Florida',
    description: 'Insurance for Florida pest control, termite and lawn and ornamental companies: general liability with pesticide coverage, termite and WDO errors and omissions, pollution, commercial auto, workers’ comp and the FDACS license insurance minimum.',
    lead: 'A standard general liability policy usually excludes the things a pest control company actually does: applying pesticides, and promising that a house is free of termites. Florida pest and termite companies need a program written for the trade.',
    sections: [
      { h: 'Florida license insurance requirement', p: ['Under section 482.071 of the Florida Statutes, a pest control business can’t operate without insurance. The minimum is $250,000 per person and $500,000 per occurrence for bodily injury, plus $250,000 per occurrence and $500,000 aggregate for property damage, or a $500,000 combined single limit. Each business location is licensed separately by FDACS, and a certificate of insurance is due with every application and annual renewal.'] },
      { h: 'Coverage pest control companies usually need', grid: [
        ['General liability with pesticide coverage', 'Injury or damage from your work, including pesticide and herbicide applications. Many standard policies exclude pesticides, so confirm it is covered.'],
        ['Termite and WDO errors and omissions', 'Claims that you missed termites or damage, or that a treatment or termite bond didn’t work. This is usually the biggest exposure for termite companies.'],
        ['Pollution liability', 'Drift, spills and contamination from the chemicals you store and apply, which general liability often excludes.'],
        ['Commercial auto, workers’ comp and equipment', 'Service trucks with chemical tanks, technicians in attics and crawlspaces, and rigs, sprayers and fumigation equipment.']
      ] },
      { h: 'What insurers ask', list: [
        'Your mix of work: general household pest, termite (subterranean and drywood), fumigation, WDO inspections for real estate, lawn and ornamental, mosquito, commercial accounts',
        'Annual sales by type of work, number of technicians and service vehicles',
        'Your FDACS license and certified operator, years in business and claims history',
        'Termite bonds or warranties you offer, and how you document inspections and treatments'
      ], p: ['Fumigation and real estate WDO inspections change the price the most, so mention them up front.'] }
    ],
    faqs: [
      ['How much insurance does a Florida pest control license require?', 'Section 482.071 requires bodily injury coverage of $250,000 per person and $500,000 per occurrence plus property damage of $250,000 per occurrence and $500,000 aggregate, or a $500,000 combined single limit. Many commercial customers ask for $1,000,000 per occurrence.'],
      ['Does general liability cover termite claims?', 'Usually not by itself. Claims that you missed termites, or that a treatment failed, are typically excluded from general liability and need termite or WDO errors and omissions coverage.'],
      ['Can a new pest control company get insurance?', 'Yes. Specialty pest control programs write startups, especially when the certified operator has experience. Expect questions about the work mix and whether you will do termite work in year one.'],
      ['Do you work with pest control companies across Florida?', 'Yes. Coast & Marsh is an independent agency in Ponte Vedra Beach with access to specialty pest control insurance programs and serves companies statewide.']
    ],
    related: ['termiteWdo', 'pestPollution'],
    cta: PEST_CTA,
    note: PEST_NOTE
  },
  pestControlTx: {
    kind: 'article',
    segment: 'pest',
    group: 'pest',
    state: 'Texas',
    date: '2026-12-28',
    parent: 'texasHub',
    path: '/guides/texas-pest-control-business-insurance-requirements',
    eyebrow: 'PEST CONTROL INSURANCE',
    title: 'Texas Pest Control Business Insurance: What the TDA Structural Pest Control License Requires',
    metaTitle: 'Texas Pest Control Business Insurance Requirements (TDA)',
    description: 'What the Texas Department of Agriculture requires before it issues or renews a structural pest control business license: the liability minimums on TDA’s insurance page, care, custody or control coverage with the exclusion removed, a license for each branch, a certified commercial applicator on staff, and the coverage pest companies carry beyond the license.',
    lead: 'Texas regulates pest control companies through the Texas Department of Agriculture (TDA), and a structural pest control business license won’t issue or renew without insurance on file. TDA’s requirement has a detail most general liability policies fail: the care, custody or control exclusion has to come off. Here is what Texas asks for.',
    sections: [
      { h: 'Who needs a business license', list: [
        'A business that does structural pest control needs a structural pest control business license for each place of business, including each branch office (Occupations Code section 1951.301(d))',
        'Each business license holder must employ a certified commercial applicator at all times (section 1951.301(e))',
        'Technicians and applicators are licensed individually and work under a certified commercial applicator’s supervision',
        'Some work is exempt, such as treating your own home or certain non-pesticide methods (sections 1951.051 to 1951.059); confirm with TDA before relying on an exemption'
      ] },
      { h: 'The insurance TDA requires', p: [
        'Section 1951.312 says TDA may not issue or renew a business license until the applicant files proof of liability coverage, and that the license holder must keep it in force at all times. The statute sets a lower floor and lets TDA set the amounts by rule. TDA’s current structural pest control insurance page says business license applicants must file:'
      ], list: [
        'A policy with at least $500,000 for bodily injury and property damage, with at least $1,000,000 aggregate for all occurrences',
        'Coverage that extends to damage to persons or property in the business’s care, custody or control',
        'A policy with the care, custody and control exclusion deleted by the insurance agent'
      ] },
      { h: 'Why the care, custody or control wording matters', p: [
        'Most general liability policies exclude damage to property in your care, custody or control. For a pest company, that can be the customer’s home, crawlspace or contents while you are treating it. TDA requires that exclusion to be removed. Ask your agent to confirm in writing that the policy and the certificate show it, before you file.'
      ] },
      { h: 'Alternatives and keeping it current', grid: [
        ['Certificate instead of the policy', 'If you already have an unexpired policy on file, section 1951.312(a)(2) lets you submit the insurer’s certificate showing the coverage and amount.'],
        ['Bond or other security', 'The statute allows a bond, certificate of deposit or other proof instead of a policy, with a named unaffiliated third party to handle claims (section 1951.312(a)(3)). Confirm the current amount with TDA.'],
        ['Always in force', 'Letting coverage lapse is grounds for suspension or revocation of the license (section 1951.312(b)). Renew early.']
      ] },
      { h: 'What the license minimum doesn’t cover', grid: [
        ['Pesticide and pollution exposure', 'Many general liability forms limit pollution claims. Ask how drift, spills and contamination from chemicals you apply and store are covered.'],
        ['Termite and inspection errors', 'Claims that you missed termites or that a treatment failed usually need errors and omissions coverage, which general liability alone often excludes.'],
        ['Autos and employees', 'Service trucks with chemical tanks need commercial auto. Workers’ comp is optional for most private Texas employers (Labor Code section 406.002), and non-subscribers have notice duties.'],
        ['Commercial accounts', 'Property managers, schools and restaurants often ask for $1,000,000 per occurrence, additional insured status and a waiver of subrogation.']
      ], link: 'termiteWdo' },
      { h: 'How Coast & Marsh helps', p: [
        'Coast & Marsh is an independent agency based in Florida, and Marc Kaelin is licensed in Texas as a nonresident agent. We place pest control coverage that meets TDA’s requirement, with the care, custody and control exclusion removed, and add errors and omissions, pollution, auto and workers’ comp or a non-subscriber plan as your work needs. By phone and email.'
      ], link: 'texasHub' }
    ],
    faqs: [
      ['How much insurance does a Texas pest control business license require?', 'TDA’s insurance page says at least $500,000 for bodily injury and property damage, with a $1,000,000 aggregate, under Occupations Code section 1951.312. Confirm current amounts with TDA before you file.'],
      ['What is the care, custody and control exclusion?', 'Wording in most general liability policies that excludes damage to property in your care, custody or control. TDA requires the exclusion to be deleted from a structural pest control business’s policy.'],
      ['Do I need a separate license for a branch office in Texas?', 'Yes. Section 1951.301(d) requires a separate structural pest control business license for each place of business, including each branch office.'],
      ['What happens if my pest control insurance lapses?', 'The license holder must keep coverage in force at all times, and failing to is grounds for suspension or revocation (section 1951.312(b)).'],
      ['Can Coast & Marsh insure a Texas pest control company?', 'Yes. Marc Kaelin holds a Texas nonresident license and works with Texas pest control companies by phone and email. Send your TDA license, work mix and revenue to start.']
    ],
    related: ['pestControl', 'termiteWdo', 'pestPollution', 'texasHub', 'startupNoHistory'],
    cta: { ...PEST_CTA, title: 'Filing insurance with TDA?', text: 'Email your TDA license number, branch locations and work mix, or call or text 904-988-5026.' },
    emailItems: [
      'Business name and entity type, TDA business license number, and each branch location',
      'Certified commercial applicator and number of technicians',
      'Work mix: general pest, termite, weed control, lawn and ornamental, fumigation, wood-destroying insect inspections, commercial accounts',
      'Estimated annual revenue by type of work, and number of service vehicles',
      'Whether you carry workers’ comp or are a non-subscriber',
      'When coverage needs to start, and any prior claims or “new company, no history”'
    ],
    emailSubject: 'Texas pest control insurance quote',
    note: 'General information only, not legal advice, a quote or a coverage determination. Requirements reflect Texas Occupations Code Chapter 1951 and the Texas Department of Agriculture’s structural pest control insurance page as read in December 2026; TDA’s rules are in 4 TAC Chapter 7, so confirm current amounts and filing steps with TDA. Eligibility, pricing and terms are set by the insurer.'
  },
  termiteWdo: {
    kind: 'article',
    segment: 'pest',
    group: 'pest',
    date: '2026-11-03',
    parent: 'pestControl',
    path: '/guides/termite-wdo-errors-and-omissions-insurance',
    eyebrow: 'PEST CONTROL INSURANCE',
    title: 'Termite and WDO Inspection Errors and Omissions Insurance',
    description: 'How errors and omissions insurance works for Florida termite companies and wood-destroying organism (WDO) inspectors: real estate inspection claims, treatment failures, termite bonds and how to reduce claims.',
    lead: 'Termite claims rarely come from something you did on the job site. They come from something you missed, or a treatment that didn’t hold. That is professional liability, and in Florida it is the biggest risk a termite company carries.',
    sections: [
      { h: 'Where termite claims come from', grid: [
        ['Real estate WDO inspections', 'A buyer closes on a house with a clean WDO report, then finds termite damage behind the drywall and sues the inspector.'],
        ['Treatment failures', 'Termites return after a treatment, and the homeowner claims the damage you should have prevented.'],
        ['Termite bonds and warranties', 'A repair bond or retreatment warranty is a promise. Claims under it can exceed what you charged for years of renewals.'],
        ['Fumigation', 'Tent fumigation brings its own risks: re-entry injuries, damaged roofs and plants, and theft during the tent period.']
      ] },
      { h: 'What termite E&O covers', p: ['Errors and omissions (professional liability) covers claims that your inspection, report or treatment was wrong or incomplete, including defense costs. General liability normally excludes these claims. Some policies cover inspections but not treatment failures, or exclude damage covered by a repair bond, so read the wording.'] },
      { h: 'How to reduce termite claims', list: [
        'Use the current FDACS wood-destroying organisms inspection report form and note every area you couldn’t access',
        'Photograph conditions at each inspection and treatment, and keep the records for years',
        'Put the limits of a bond or warranty in writing, and know whether it is retreatment-only or includes repairs',
        'Keep annual re-inspection records for every active bond'
      ] }
    ],
    faqs: [
      ['Do WDO inspectors in Florida need errors and omissions insurance?', 'State law sets general liability minimums for pest control licensees, and E&O is not part of that minimum. Most termite companies and inspectors carry it anyway, because missed-damage claims after a home sale are common and general liability usually excludes them.'],
      ['Does termite E&O cover a repair bond?', 'It depends on the policy. Some cover retreatment and repair claims under your contracts, and some exclude damage you promised to repair. Ask before you sell repair bonds.'],
      ['Is fumigation covered under a normal pest control policy?', 'Not always. Fumigation is often rated or endorsed separately. Tell your agent if you tent houses yourself or subcontract it.']
    ],
    related: ['pestControl', 'pestPollution'],
    cta: PEST_CTA,
    note: PEST_NOTE
  },
  pestControlAl: {
    kind: 'article',
    segment: 'pest',
    group: 'pest',
    state: 'Alabama',
    date: '2026-12-28',
    parent: 'alabamaHub',
    path: '/guides/alabama-pest-control-permit-insurance-requirements',
    eyebrow: 'PEST CONTROL INSURANCE',
    title: 'Alabama Pest Control Permit Insurance: Liability and WDO Errors and Omissions Minimums',
    metaTitle: 'Alabama Pest Control Permit Insurance Requirements (WDO E&O)',
    description: 'What the Alabama Department of Agriculture and Industries requires before it issues or reissues a structural pest control permit: $150,000 liability for WDO, household and fumigation permits, $100,000 errors and omissions for wood-destroying organism work and the Official Alabama Wood Infestation Inspection Report, the state certificate form, and what to carry beyond the minimum.',
    lead: 'Alabama ties pest control insurance to the permit. Under Alabama Administrative Code rule 80-10-9-.28, a company can’t get or renew a permit for termite, household or fumigation work without liability insurance on file, and termite companies also need errors and omissions coverage. Proof goes in on the state’s own form. Here is what Alabama asks for.',
    sections: [
      { h: 'Which permits need insurance', grid: [
        ['Wood-destroying organism control', 'Termite and other wood-destroying organism work (rule 80-10-9-.04(1)).'],
        ['Industrial, institutional and household pest control', 'General pest work in homes, businesses and institutions (rule 80-10-9-.04(2)).'],
        ['Fumigation', 'Fumigation pest control (rule 80-10-9-.04(3)).']
      ] },
      { h: 'The minimums', list: [
        'Liability insurance of at least $150,000 for damage to persons or property arising from your work, or from property in your care, custody or control, for any of the three permit categories',
        'For wood-destroying organism permits, errors and omissions coverage of at least $100,000 covering the Official Alabama Wood Infestation Inspection Report and damage caused by wood-destroying organisms',
        'Coverage from an insurer authorized to do business in Alabama',
        'Required before the permit is issued or reissued'
      ] },
      { h: 'The state certificate form', p: [
        'Proof is filed on a form the Commissioner provides (rule 80-10-9-.28). The Department’s certificate of structural insurance names the Alabama Department of Agriculture and Industries, Pesticide Management Section, as certificate holder, lists the insurer, policy number and dates, asks whether the insured carries errors and omissions coverage, and is signed by the carrier or agent certifying the coverage meets the minimums. Ask your agent for the state form, not a standard certificate.'
      ] },
      { h: 'Why WDO inspection reports drive the E&O requirement', p: [
        'Real estate closings in Alabama rely on the Official Alabama Wood Infestation Inspection Report. If a buyer later finds termite damage the report missed, the claim is about your inspection, which general liability usually excludes. That is why Alabama requires errors and omissions for wood-destroying organism permits, and why underwriters ask how many real estate inspections you do each year.'
      ], link: 'termiteWdo' },
      { h: 'The minimum is a floor', list: [
        'Commercial accounts, property managers and schools often ask for $1,000,000 per occurrence, additional insured status and a waiver of subrogation',
        'Termite contracts and retreatment guarantees can create claims well above $100,000; consider higher E&O limits',
        'Pesticide drift, spills and contamination may need pollution coverage that general liability limits',
        'Service trucks need commercial auto, and Alabama requires workers’ comp once you regularly employ five or more people, counting part-time workers and officers'
      ], link: 'pestPollution' },
      { h: 'How Coast & Marsh helps', p: [
        'Coast & Marsh is an independent agency based in Florida, and Marc Kaelin is licensed in Alabama as a nonresident agent. We place liability and WDO errors and omissions at the permit minimums or higher, complete the Department’s certificate form, and add pollution, auto and workers’ comp as your work needs. By phone and email.'
      ], link: 'alabamaHub' }
    ],
    faqs: [
      ['How much insurance does an Alabama pest control permit require?', 'At least $150,000 of liability insurance for wood-destroying organism, household and institutional, and fumigation permits, under Alabama Administrative Code rule 80-10-9-.28.'],
      ['Do Alabama termite companies need errors and omissions insurance?', 'Yes. Companies permitted for wood-destroying organism control must also carry at least $100,000 of errors and omissions coverage, covering the Official Alabama Wood Infestation Inspection Report and damage caused by wood-destroying organisms.'],
      ['How do I file proof of insurance in Alabama?', 'On the Department of Agriculture and Industries’ certificate of structural insurance form, with the Pesticide Management Section as certificate holder, signed by your carrier or agent.'],
      ['Is workers’ comp required for Alabama pest control companies?', 'Once you regularly employ five or more people, counting full-time and part-time workers and corporate officers or LLC members, according to the Alabama Department of Workforce.'],
      ['Can Coast & Marsh insure an Alabama pest control company?', 'Yes. Marc Kaelin holds an Alabama nonresident license and works with Alabama pest control companies by phone and email. Send your permit categories, work mix and revenue to start.']
    ],
    related: ['pestControl', 'termiteWdo', 'pestPollution', 'alabamaHub', 'startupNoHistory'],
    cta: { ...PEST_CTA, title: 'Renewing an Alabama pest control permit?', text: 'Email your permit categories, number of WDO inspections a year and revenue, or call or text 904-988-5026.' },
    emailItems: [
      'Business name and entity type, Alabama permit categories and number, and locations',
      'Work mix: termite and WDO, household and commercial pest, fumigation, lawn and ornamental',
      'Number of Official Alabama Wood Infestation Inspection Reports you issue a year, and any termite contracts or guarantees',
      'Estimated annual revenue by type of work, number of technicians and service vehicles',
      'Number of employees, including part-time workers and officers, and whether you carry workers’ comp',
      'When coverage needs to start, and any prior claims or “new company, no history”'
    ],
    emailSubject: 'Alabama pest control insurance quote',
    note: 'General information only, not legal advice, a quote or a coverage determination. Requirements reflect Alabama Administrative Code rule 80-10-9-.28 and the Department of Agriculture and Industries’ certificate of structural insurance form as read in December 2026; workers’ comp references reflect the Alabama Department of Workforce. Confirm current requirements with the Department’s Pesticide Management Section. Eligibility, pricing and terms are set by the insurer.'
  },
  pestPollution: {
    kind: 'article',
    segment: 'pest',
    group: 'pest',
    date: '2026-11-03',
    parent: 'pestControl',
    path: '/guides/pesticide-pollution-liability-insurance',
    eyebrow: 'PEST CONTROL INSURANCE',
    title: 'Pesticide and Pollution Liability for Pest Control Companies',
    description: 'Why Florida pest control and lawn care companies need pesticide and pollution liability: drift, spills, misapplication, the pollution exclusion in general liability, and vehicle spills.',
    lead: 'Most general liability policies have a pollution exclusion, and to an insurer a pesticide can be a pollutant. If your policy wasn’t written for pest control, a drift or spill claim may not be covered at all.',
    sections: [
      { h: 'Claims that start with a chemical', list: [
        'Drift onto a neighbor’s garden, pool, fish pond or bees',
        'A customer or pet reacting to a treatment',
        'Misapplication: the wrong product, rate or location',
        'A spill from a service truck or at your shop that reaches soil or a storm drain',
        'Damage to lawns and ornamentals from herbicides'
      ] },
      { h: 'How coverage is usually built', grid: [
        ['Pesticide or herbicide applicator coverage', 'An endorsement or program form that puts back coverage for your applications, which a standard pollution exclusion takes away.'],
        ['Contractor’s pollution liability', 'Broader coverage for pollution from your operations at customers’ sites, including clean-up costs.'],
        ['Auto pollution', 'Spills from vehicles in transit are often excluded from both the auto policy and general liability unless added back.'],
        ['Premises pollution', 'Your shop or chemical storage area, if you keep bulk product on site.']
      ] },
      { h: 'Records that help after a claim', p: ['Keep application records: product, rate, location, weather and the technician’s license number. Florida already requires many of these records, and they are often the best defense against a drift or misapplication claim.'] }
    ],
    faqs: [
      ['Does my general liability cover pesticide drift?', 'Only if the policy was written for pest control or has a pesticide or herbicide applicator endorsement. Standard policies often exclude it under the pollution exclusion.'],
      ['Do lawn care companies need pollution coverage?', 'If you apply fertilizer with pesticides or herbicides, yes. Lawn and ornamental work has the same drift and misapplication risks.'],
      ['Is a chemical spill from my truck covered?', 'Often not, unless your auto or pollution policy specifically covers pollution in transit. Ask your agent to confirm.']
    ],
    related: ['pestControl', 'termiteWdo'],
    cta: PEST_CTA,
    note: PEST_NOTE
  },
  // ---------- Home care and home health agencies ----------
  homeCare: {
    kind: 'service',
    segment: 'homeCare',
    group: 'homecare',
    serviceType: 'Home care agency insurance',
    quoteFlow: 'homecare',
    path: '/home-care-agency-insurance',
    eyebrow: 'HOME CARE AGENCY INSURANCE',
    title: 'Home Care Agency Insurance in Florida',
    metaTitle: 'Home Care Agency Insurance in Florida: Franchisees and Independents',
    description: 'Insurance for Florida home care agencies, companion and homemaker providers, home health agencies and home care franchisees: general and professional liability, abuse and molestation, hired and non-owned auto, workers’ comp, client theft bonds, umbrella, EPLI and cyber, quoted to your franchise agreement.',
    lead: 'Your caregivers work alone in clients’ homes, often drive their own cars, and sometimes handle a client’s money or medications. A home care agency needs a package written for care work, with limits that match your franchise agreement or contracts. Tell us your annual revenue and caregiver count, and we’ll build the quote to your requirements.',
    sections: [
      { h: 'Who we work with', grid: [
        ['Non-medical home care', 'Companion and homemaker agencies registered with AHCA, and agencies that add personal care such as bathing, dressing and mobility help.'],
        ['Home health agencies', 'Licensed home health agencies providing skilled nursing and therapy in the home, alongside aide and personal care services.'],
        ['Home care franchisees', 'Owners of national home care franchise locations who need every line to match the insurance section of their franchise agreement.'],
        ['Multi-location independents', 'Independent agencies with several offices or counties under one owner, where one program and one renewal date make life simpler.']
      ] },
      { h: 'Coverage home care agencies usually need', grid: [
        ['General and professional liability', 'Injury or property damage in a client’s home, and claims that care was given wrongly or not at all. Franchise agreements commonly ask for $1,000,000 per occurrence and $3,000,000 aggregate on each.'],
        ['Abuse and molestation', 'Allegations of abuse against a caregiver. Many general liability policies exclude it or cap it at a small sublimit, so it has to be added on purpose.'],
        ['Hired and non-owned auto', 'Caregivers drive to visits and run errands, and some drive clients. If there is a crash, the agency can be sued too. This covers the agency’s liability when staff use their own cars.'],
        ['Workers’ compensation', 'Lifting and transferring clients makes back and shoulder injuries common. Florida generally requires it once a non-construction business has four employees, and franchise agreements usually require it regardless.'],
        ['Client theft (third-party crime) bond', 'Pays when a caregiver steals from a client. It is not the same as a license or surety bond, and franchise agreements often ask for $25,000.'],
        ['Umbrella, EPLI and cyber', 'Extra liability limits over general, professional, auto and employer’s liability; employment practices liability for a large hourly workforce; and cyber for client health and payment records.']
      ] },
      { h: 'A straight package, quoted to your requirements', p: [
        'Start with a few numbers: annual revenue, caregiver count, the services you provide and where you operate. We come back with an indication first, and only ask for a full application when you are ready to bind.',
        'If you are a franchisee, send the insurance section of your franchise agreement and we check the quote against it line by line before you see it, so your certificate of insurance isn’t sent back.'
      ], list: [
        'The limit required for each line, including abuse and molestation, crime and cyber',
        'Any minimum carrier rating your agreement requires',
        'Additional insured wording for the franchisor and its affiliates, such as ISO form CG 20 26',
        'Primary and non-contributory wording and waiver of subrogation',
        'Notice of cancellation to the franchisor, and the deadline for proof of coverage'
      ], link: 'homeCareFranchise' },
      { h: 'What underwriters ask', list: [
        'The services you provide: companion and homemaker, personal care, skilled nursing or therapy, and any specialty care such as dementia or overnight care',
        'Annual revenue and billable hours, and how many caregivers you have',
        'Whether caregivers are W-2 employees or independent contractors',
        'Whether caregivers drive clients, run errands, or handle clients’ money or medications',
        'Hiring and supervision: Level 2 background screening, reference and driving record checks, training and visit verification',
        'Your AHCA license or registration, years in business, locations and claims history'
      ], p: ['Whether caregivers transport clients, and whether they are employees or contractors, change the price and the number of markets the most, so mention them up front.'] },
      { h: 'Florida details that matter', p: [
        'Florida home health agencies are licensed by the Agency for Health Care Administration (AHCA), and companion and homemaker providers register with AHCA. Each license or registration has an expiration date, so keep your certificate of insurance current before each renewal.',
        'Medicaid managed care plans, VA community care, hospitals and senior living communities that refer clients often set their own insurance requirements. Send us the contract language and we’ll make sure the quote meets it.'
      ] }
    ],
    faqs: [
      ['What insurance does a home care agency need in Florida?', 'Most agencies carry general and professional liability, abuse and molestation coverage, hired and non-owned auto, workers’ compensation, and a client theft (third-party crime) bond. Many also carry umbrella, employment practices liability and cyber, especially franchisees whose agreements require them.'],
      ['Does general liability cover a caregiver accused of abuse?', 'Often not. Many general liability policies exclude abuse and molestation or limit it to a small sublimit. Home care agencies usually need abuse and molestation coverage added to the general or professional liability policy.'],
      ['Do I need commercial auto if caregivers drive their own cars?', 'You need hired and non-owned auto liability. The caregiver’s personal auto policy pays first, but the agency can be sued after a crash during work, and hired and non-owned auto covers the agency’s liability. If the agency owns vehicles, those need a commercial auto policy.'],
      ['Is a client theft bond the same as a surety bond?', 'No. A client theft or third-party crime bond pays when an employee steals from a client. A license or surety bond guarantees that you follow a law or contract. Franchise agreements usually ask for the client theft kind.'],
      ['Do home care agencies need workers’ comp in Florida?', 'Florida generally requires workers’ compensation once a non-construction business has four or more employees, including part-time workers. Home care franchise agreements usually require it regardless of headcount.'],
      ['Can you quote to my franchise agreement?', 'Yes. Send the insurance section of your franchise agreement or operations manual, and we check every limit, rating and endorsement against it before we send the quote. Coast & Marsh is an independent agency and is not affiliated with or endorsed by any franchisor.'],
      ['Do you work with home care agencies across Florida?', 'Yes. Coast & Marsh is an independent agency in Ponte Vedra Beach and works with home care and home health agencies statewide, by phone and email.']
    ],
    related: ['homeCareFlGuidelines', 'homeCareTxGuidelines', 'homeCareAlGuidelines', 'homeCareAhca', 'homeCareWc', 'homeCareFranchise', 'homeCareAbuse', 'homeCareAuto'],
    cta: HOMECARE_CTA,
    emailItems: EMAIL_QUOTE_HOME_CARE,
    emailSubject: 'Home care agency insurance quote',
    note: HOMECARE_NOTE
  },
  homeCareFranchise: {
    kind: 'article',
    segment: 'homeCare',
    group: 'homecare',
    date: '2026-11-20',
    parent: 'homeCare',
    path: '/guides/home-care-franchise-insurance-requirements',
    eyebrow: 'HOME CARE AGENCY INSURANCE',
    title: 'Home Care Franchise Insurance Requirements: A Guide for Florida Franchisees',
    metaTitle: 'Home Care Franchise Insurance Requirements for Florida Franchisees',
    description: 'What home care franchise agreements typically require for insurance, from the 2025 and 2026 franchise disclosure documents of Visiting Angels, Home Instead and Senior Helpers: limits by line, carrier rating, additional insured, primary and non-contributory, notice and proof deadlines.',
    lead: 'Every home care franchise agreement has an insurance section, and a certificate that misses one line can hold up training, opening or renewal. Here is what three of the largest home care franchise systems ask for in their current franchise disclosure documents, and the fine print that most often causes a certificate to be sent back.',
    sections: [
      { h: 'Limits by line', p: ['From the franchise disclosure documents issued by Visiting Angels (April 2026), Home Instead (April 2026) and Senior Helpers (April 2025). Your signed agreement and operations manual control.'], grid: [
        ['General liability', 'All three: $1,000,000 per occurrence and $3,000,000 aggregate. Senior Helpers also lists personal injury and property damage limits of $1,000,000.'],
        ['Professional liability', 'All three: $1,000,000 per occurrence or incident and $3,000,000 aggregate.'],
        ['Abuse and molestation', 'Visiting Angels: $500,000. Home Instead and Senior Helpers don’t list it in the franchise agreement, but an operations manual or a referral contract may.'],
        ['Auto', 'All three: $1,000,000 including hired and non-owned auto, and owned autos if you have them.'],
        ['Umbrella or excess', 'Visiting Angels: $1,000,000 over professional, general, auto and employer’s liability. Home Instead: $1,000,000. Senior Helpers: “reasonable” excess may be required.'],
        ['Workers’ comp and employer’s liability', 'All three require it. Visiting Angels and Home Instead require it even where state law wouldn’t.'],
        ['Client theft or crime bond', 'All three: $25,000. Senior Helpers allows a $2,500 deductible, or a higher amount if the state or operations manual requires one.'],
        ['EPLI and cyber', 'EPLI of $500,000 in all three (Home Instead: $500,000 per claim, $1,000,000 aggregate). Cyber of $500,000 for Visiting Angels and Senior Helpers.']
      ] },
      { h: 'The fine print that gets certificates sent back', list: [
        'Carrier rating: Home Instead requires carriers rated A or better by AM Best (workers’ comp excepted) and “satisfactory to” the franchisor. A quote from a lower-rated carrier won’t work no matter the price.',
        'Additional insured: the franchisor, and often its affiliates, officers and directors. Senior Helpers names ISO form CG 20 26 for ongoing and completed operations. Visiting Angels asks for additional insured status on professional, general and EPLI.',
        'Primary and non-contributory: Home Instead asks for coverage on a primary basis, and Senior Helpers asks for primary and non-contributory.',
        'Waiver of subrogation: Home Instead and Senior Helpers ask for it.',
        'Notice: Home Instead and Senior Helpers require 30 days’ notice to the franchisor before cancellation or a material change. Visiting Angels requires you to report changes within 10 days.',
        'Proof deadline: Visiting Angels wants proof before you attend training. Home Instead wants a certificate within 90 days of signing and every year after.'
      ] },
      { h: 'Do you have to use the franchisor’s insurance program?', p: [
        'Not under these three disclosure documents. Visiting Angels says it does not designate insurance suppliers and that its vendor list is optional. Senior Helpers lets franchisees choose their own agent and carrier. Home Instead does not require a program today, but its disclosure document says its parent company is expected to become the designated sole supplier of insurance services in the future.',
        'Check Item 8 of your own disclosure document and your current operations manual before you change agents, because these rules can change between editions.'
      ] },
      { h: 'If coverage lapses', p: ['All three franchisors can buy coverage for you and bill you for it, and Visiting Angels and Senior Helpers can add fees. A lapse can also be grounds to terminate the franchise. Put your renewal date on the calendar and send the new certificate before the old one expires.'] },
      { h: 'Starting a franchise location', p: ['Each disclosure document estimates first-year insurance costs in Item 7, but the estimates vary widely and some leave out workers’ comp. Ask for an indication before you open so your budget reflects your revenue, caregiver count and the limits you actually need.'], link: 'homeCare' }
    ],
    faqs: [
      ['How much general liability does a home care franchise require?', 'Visiting Angels, Home Instead and Senior Helpers all ask for $1,000,000 per occurrence and $3,000,000 aggregate in general liability, and the same limits in professional liability, in their current disclosure documents. Your signed agreement controls.'],
      ['Do home care franchisees have to buy insurance from the franchisor?', 'Not under the current Visiting Angels, Home Instead or Senior Helpers disclosure documents. Home Instead says its parent company may become the sole insurance supplier in the future, so check Item 8 of your disclosure document.'],
      ['Why was my certificate of insurance rejected by my franchisor?', 'The usual reasons are a missing line such as abuse and molestation, cyber or EPLI, a limit below the requirement, a carrier below the required rating, or missing additional insured, primary and non-contributory or waiver of subrogation wording.'],
      ['Is Coast & Marsh a franchisor-approved insurance vendor?', 'No. Coast & Marsh is an independent Florida agency and is not affiliated with or endorsed by any franchisor. We read your franchise agreement and quote to its requirements.']
    ],
    related: ['homeCare', 'homeCareAbuse', 'homeCareAuto'],
    cta: HOMECARE_CTA,
    emailItems: EMAIL_QUOTE_HOME_CARE,
    emailSubject: 'Home care franchise insurance quote',
    note: HOMECARE_NOTE
  },
  homeCareAbuse: {
    kind: 'article',
    segment: 'homeCare',
    group: 'homecare',
    date: '2026-11-20',
    parent: 'homeCare',
    path: '/guides/home-care-abuse-molestation-and-client-theft-coverage',
    eyebrow: 'HOME CARE AGENCY INSURANCE',
    title: 'Abuse, Molestation and Client Theft Coverage for Home Care Agencies',
    description: 'How abuse and molestation coverage and client theft (third-party crime) bonds work for Florida home care agencies: exclusions and sublimits in general liability, who is covered, crime bonds versus surety bonds, and hiring practices underwriters look for.',
    lead: 'The two claims home care owners worry about most are an abuse allegation against a caregiver and a client’s jewelry or money going missing. Neither is covered by a standard general liability policy. Here is how each is usually insured.',
    sections: [
      { h: 'Abuse and molestation coverage', grid: [
        ['Why general liability isn’t enough', 'Many general liability policies exclude abuse and molestation entirely, or cover it only up to a small sublimit. Home care agencies usually need it added on purpose.'],
        ['Where it sits', 'It may be part of the general or professional liability policy, or a separate coverage part with its own limit. Check whether its limit is shared with the rest of the policy.'],
        ['Who it protects', 'Policies cover the agency for claims of negligent hiring, supervision or retention. Most won’t defend the person who actually committed the act.'],
        ['Claims-made or occurrence', 'Abuse claims can be reported years later. If the coverage is claims-made, know your retroactive date and keep coverage continuous when you change insurers.']
      ] },
      { h: 'Client theft and crime coverage', grid: [
        ['Client theft (third-party crime) bond', 'Pays when an employee steals money or property from a client. This is the bond home care franchise agreements and many clients ask for.'],
        ['Employee dishonesty', 'Covers theft from your own agency, such as payroll or billing fraud. Some policies combine it with client theft; others don’t.'],
        ['Surety or license bonds', 'Guarantee that you follow a law or contract, such as a Medicaid or Medicare requirement. They are not theft coverage, and the surety can collect from you after a claim.'],
        ['Conviction requirements', 'Some crime bonds pay only after the employee is convicted, which can take months. Look for one that pays on proof of loss.']
      ] },
      { h: 'Practices underwriters look for', list: [
        'Level 2 background screening for every caregiver, as Florida requires for home care staff, plus reference checks',
        'A written abuse prevention, reporting and investigation policy, with training at hire and every year',
        'Supervisory visits and electronic visit verification',
        'A rule that caregivers never take over a client’s finances, credit cards or banking',
        'An inventory or photos of valuables at the start of service, and a process for client complaints'
      ], p: ['Good practices make an agency easier to place and are the best defense if a claim is ever made.'] }
    ],
    faqs: [
      ['Does home care general liability include abuse and molestation coverage?', 'Not always. Many policies exclude it or cap it at a low sublimit. Ask for abuse and molestation coverage by name and confirm the limit on the declarations page.'],
      ['How much abuse and molestation coverage do home care agencies carry?', 'It varies with size and contracts. Visiting Angels’ current franchise disclosure document requires $500,000, and some referral sources ask for more. Larger agencies often carry higher limits.'],
      ['Is a fidelity bond the same as client theft coverage?', 'Not necessarily. Some fidelity or employee dishonesty coverage covers only theft from the agency. Home care agencies need third-party coverage that pays when an employee steals from a client.'],
      ['Will a crime bond pay if the caregiver isn’t convicted?', 'It depends on the wording. Some bonds require a conviction, while others pay on proof of the loss. Ask before you buy.']
    ],
    related: ['homeCare', 'homeCareFranchise', 'homeCareAuto'],
    cta: HOMECARE_CTA,
    emailItems: EMAIL_QUOTE_HOME_CARE,
    emailSubject: 'Home care agency insurance quote',
    note: HOMECARE_NOTE
  },
  homeCareAuto: {
    kind: 'article',
    segment: 'homeCare',
    group: 'homecare',
    date: '2026-11-20',
    parent: 'homeCare',
    path: '/guides/hired-and-non-owned-auto-insurance-home-care',
    eyebrow: 'HOME CARE AGENCY INSURANCE',
    title: 'Hired and Non-Owned Auto Insurance for Home Care Agencies',
    description: 'How auto liability works when Florida home care caregivers drive their own cars to visits, run errands or drive clients: whose policy pays first, what hired and non-owned auto covers, and what to check on every caregiver.',
    lead: 'Most home care agencies don’t own a single vehicle, yet driving is one of their biggest risks. Caregivers drive between visits, run errands and often take clients to appointments. When there is a crash, the injured person can sue the agency as well as the driver.',
    sections: [
      { h: 'Whose policy pays first', p: ['When a caregiver drives a personal car for work, the caregiver’s own auto policy usually pays first. Florida’s minimum auto insurance is low, though: personal injury protection and property damage liability, with no bodily injury liability required for most drivers. A serious crash can go far past what the caregiver carries, and the claim moves to the agency.'] },
      { h: 'What hired and non-owned auto covers', grid: [
        ['The agency’s liability', 'Covers the agency when it is sued over a crash involving a car it doesn’t own, such as a caregiver’s personal car or a rental.'],
        ['Not the caregiver’s car', 'It doesn’t pay to repair the caregiver’s vehicle, and usually doesn’t protect the caregiver personally.'],
        ['Owned vehicles', 'If the agency owns or leases a car or van, it needs a commercial auto policy. Hired and non-owned auto doesn’t cover owned vehicles.'],
        ['Driving a client’s car', 'Some caregivers drive the client’s own car. The client’s auto policy is usually first in line, so ask how your policy treats it and put the arrangement in writing.']
      ] },
      { h: 'What to check on every caregiver who drives', list: [
        'A valid driver’s license and a motor vehicle record check at hire and every year',
        'Proof of personal auto insurance, kept on file and updated at each renewal',
        'Whether the caregiver drives clients, and how often',
        'A written policy on transporting clients, mobile phone use and seat belts',
        'Mileage logs if you reimburse mileage'
      ], p: ['Paying mileage doesn’t change whose insurance pays first, but it does show the driving was for work, which is why the agency can be pulled into the claim.'] },
      { h: 'Limits franchisors and contracts ask for', p: ['Home care franchise agreements commonly ask for $1,000,000 in auto liability including hired and non-owned auto, often with an umbrella on top. Medicaid plans and referral sources may set their own minimums.'], link: 'homeCareFranchise' }
    ],
    faqs: [
      ['Does my agency need auto insurance if we don’t own any cars?', 'Usually yes, in the form of hired and non-owned auto liability. It covers the agency if it is sued over a crash while a caregiver is driving a personal car for work.'],
      ['Does hired and non-owned auto cover the caregiver?', 'Generally not. It protects the agency. The caregiver’s personal auto policy covers the caregiver and their car.'],
      ['Is transporting clients covered?', 'It can be, but insurers price it differently and some programs limit it. Tell your agent whether caregivers drive clients and how often.'],
      ['What auto limit do home care franchises require?', 'The current Visiting Angels, Home Instead and Senior Helpers franchise disclosure documents each ask for $1,000,000 including hired and non-owned auto. Your signed agreement controls.']
    ],
    related: ['homeCare', 'homeCareFranchise', 'homeCareAbuse'],
    cta: HOMECARE_CTA,
    emailItems: EMAIL_QUOTE_HOME_CARE,
    emailSubject: 'Home care agency insurance quote',
    note: HOMECARE_NOTE
  },
  homeCareAhca: {
    kind: 'article',
    segment: 'homeCare',
    group: 'homecare',
    date: '2026-11-27',
    parent: 'homeCare',
    path: '/guides/home-health-agency-insurance-ahca-license-renewal',
    eyebrow: 'HOME CARE AGENCY INSURANCE',
    title: 'Home Health Agency Insurance for AHCA License Renewal: The $250,000 Rule',
    metaTitle: 'Florida Home Health Agency Insurance for AHCA Renewal ($250,000 Rule)',
    description: 'What section 400.471, Florida Statutes, requires a licensed home health agency to carry and prove to AHCA at every license renewal: malpractice and liability insurance of at least $250,000 per claim, what the certificate should show, and how to keep renewal from stalling.',
    lead: 'Every licensed home health agency in Florida has to show AHCA proof of malpractice and liability insurance with its initial application and with every license renewal. The legal minimum is modest, but a renewal held up over a certificate can cost far more than the premium. Here is what the law asks for, what most agencies actually carry, and a simple timeline so proof is ready before AHCA asks.',
    sections: [
      { h: 'What the law requires', p: [
        'Section 400.471(3), Florida Statutes, says a licensed home health agency must obtain and maintain insurance of not less than $250,000 per claim, and must submit proof of that coverage with its initial license application and with each application for license renewal. It names two coverages:'
      ], grid: [
        ['Malpractice (professional) liability', 'Claims that care was given wrongly, or not at all: a missed medication, a fall during a transfer, a wound that wasn’t reported. Defined in section 624.605(1)(k).'],
        ['General liability', 'Bodily injury or property damage that isn’t about the care itself, such as a caregiver breaking something in a client’s home. Defined in section 624.605(1)(b).']
      ] },
      { h: 'Who the $250,000 rule applies to', p: [
        'The rule in section 400.471 applies to home health agencies licensed under Part III of Chapter 400, the agencies that provide skilled nursing, therapy and home health aide services. Nurse registries and companion and homemaker providers are regulated under other sections (400.506 and 400.509) with their own rules, and many of them carry the same two coverages because referral sources and contracts ask for it.',
        'Workers’ compensation is a separate requirement under Chapter 440. Outside construction, Florida generally requires it once a business has four or more employees, and part-time caregivers count.'
      ] },
      { h: 'The minimum is rarely the right limit', p: [
        'The $250,000 per claim figure is a floor for licensure, not a recommendation. Most home health agencies carry $1,000,000 per claim or occurrence on both general and professional liability, because hospitals, Medicaid managed care plans, VA community care, senior living communities and franchise agreements commonly ask for it. Before your renewal, collect every contract that sets an insurance requirement and buy to the highest one.'
      ], link: 'homeCareFranchise' },
      { h: 'What the certificate should show', list: [
        'The agency’s legal name exactly as it appears on the AHCA license',
        'Professional (malpractice) liability and general liability, each with a per-claim or per-occurrence limit of at least $250,000',
        'Policy periods that are current on the date you submit the renewal',
        'Every location or branch covered, if you operate more than one office',
        'Whether professional liability is claims-made, and its retroactive date, so a change of insurer doesn’t leave a gap for past visits'
      ] },
      { h: 'A renewal timeline that works', steps: [
        ['90 days before the insurance renewal', 'Send current payroll, revenue, visit counts, services and claims to your agent, along with any contracts that set insurance minimums.'],
        ['60 days before', 'Review options side by side, including abuse and molestation, hired and non-owned auto and a client theft bond, not just the two lines AHCA asks about.'],
        ['30 days before', 'Bind coverage and get the certificate. If your AHCA license renewal falls in the same window, have the certificate ready before you file.'],
        ['Within a week of binding', 'Send updated certificates to referral sources and contracted plans that ask for them, so referrals don’t pause.']
      ] },
      { h: 'Common problems that stall renewal', list: [
        'The policy lapsed or was cancelled for non-payment between renewals',
        'Only general liability is in place, with professional liability missing or excluded for nursing services',
        'The named insured on the policy doesn’t match the licensed entity after a change of ownership or a new LLC',
        'Abuse and molestation is excluded, which AHCA may not ask about but referral partners and franchisors often do',
        'Claims-made professional liability replaced without prior acts coverage, leaving earlier visits uncovered'
      ] },
      { h: 'How Coast & Marsh helps', p: [
        'Coast & Marsh is an independent Florida agency. We put your coverage in front of our carriers, match it to your AHCA license and every contract that sets a requirement, and keep certificates moving so a renewal never waits on paperwork. The C&M Caregiver Package brings general and professional liability, abuse and molestation, hired and non-owned auto, workers’ comp and a client theft bond under one contact and one renewal conversation.'
      ], link: 'homeCare' }
    ],
    faqs: [
      ['How much insurance does a Florida home health agency need for its AHCA license?', 'Section 400.471(3), Florida Statutes, requires malpractice insurance and liability insurance of at least $250,000 per claim, with proof submitted with the initial license application and with each license renewal application.'],
      ['Do I have to send proof of insurance to AHCA at every renewal?', 'Yes. The statute requires proof of the malpractice and liability coverage with each application for license renewal, not just the first application.'],
      ['Is $250,000 enough coverage for a home health agency?', 'It meets the licensing minimum, but most agencies carry $1,000,000 per claim or more, because hospitals, Medicaid managed care plans, referral sources and franchise agreements commonly require higher limits.'],
      ['Does the $250,000 rule apply to companion and homemaker agencies or nurse registries?', 'Section 400.471 applies to licensed home health agencies. Nurse registries and companion and homemaker providers are covered by other sections of Chapter 400, though many carry the same coverages because contracts and referral partners require them.'],
      ['Does general liability alone satisfy AHCA?', 'No. The statute names both malpractice (professional) liability and general liability, each at $250,000 per claim or more.'],
      ['Can Coast & Marsh help before my AHCA renewal?', 'Yes. Send your renewal month, services, caregiver count and current declarations pages, and we will put your coverage in front of our carriers and have the certificate ready before you file.']
    ],
    related: ['homeCare', 'homeCareFlGuidelines', 'homeCareWc', 'homeCareAbuse', 'homeCareAuto', 'homeCareFranchise'],
    cta: { ...HOMECARE_CTA, title: 'Renewing your AHCA license soon?', text: 'Tell us your renewal month and services, and we’ll have a certificate ready before you file. Or call or text 904-988-5026.' },
    emailItems: EMAIL_QUOTE_HOME_CARE,
    emailSubject: 'Home health agency insurance for AHCA renewal',
    note: 'General information only, not legal advice, a quote or a coverage determination. Statute references reflect the 2026 Florida Statutes (sections 400.471, 400.506, 400.509 and Chapter 440); confirm current requirements with AHCA. Eligibility, pricing and terms are set by the insurer.'
  },
  // ---------- Local and new business ----------
  texasHub: {
    kind: 'service',
    segment: 'newBusiness',
    group: 'local',
    state: 'Texas',
    serviceType: 'Business insurance',
    path: '/texas-business-insurance',
    eyebrow: 'TEXAS',
    title: 'Business Insurance for Texas Contractors, Home Care Agencies and Service Businesses',
    metaTitle: 'Texas Business Insurance Agent: Contractors, Home Care, Trades',
    description: 'Independent insurance agent licensed in Texas (nonresident) for contractors and trades, home care agencies, pest control and other service businesses: general liability, workers’ comp or non-subscriber options, commercial auto and umbrella, handled by phone and email.',
    lead: 'Coast & Marsh is an independent agency based in Florida. Marc Kaelin is licensed in Texas as a nonresident agent, so we place coverage for Texas businesses the same way we do for Florida ones: by phone and email, with standard carriers and, when a risk needs it, specialty surplus lines markets.',
    sections: [
      { h: 'Who we work with in Texas', grid: [
        ['Contractors and trades', 'Plumbers, electricians, A/C contractors, remodelers and specialty trades, from new LLCs to established crews. Texas licenses trades through separate boards, so we match your certificate to what your board and your general contractors ask for.'],
        ['Home care agencies', 'HCSSA-licensed home care and personal assistance agencies, plus companion and sitter services. See our guide to Texas home care insurance requirements.'],
        ['Pest control and lawn care', 'Structural pest control and lawn and ornamental businesses that need general liability with pesticide coverage and errors and omissions for inspection work.'],
        ['Other service businesses', 'Cleaning, auto repair and other small businesses signing a lease or a customer contract with insurance requirements.']
      ] },
      { h: 'Workers’ comp works differently in Texas', p: [
        'Most private employers in Texas can choose whether to carry workers’ compensation (Labor Code section 406.002). Employers who don’t carry it are called non-subscribers. They must notify the Texas Department of Insurance, Division of Workers’ Compensation and their employees, and they lose key defenses if an injured employee sues (sections 406.004, 406.005 and 406.033).',
        'In practice, many Texas contractors carry it anyway because general contractors, public entities and franchise agreements require it. We’ll quote workers’ comp, and talk through the trade-offs if you are weighing non-subscription.'
      ] },
      { h: 'How it works', list: [
        'Send what you do, where you work, payroll or employee count, vehicles, and any contract or license insurance requirement',
        'We put your coverage in front of our carriers and specialty markets and compare coverage, not just price',
        'You sign and pay electronically, and the carrier bills you directly',
        'We issue certificates and handle additional insured requests for your general contractors, landlords and customers'
      ] }
    ],
    faqs: [
      ['Can a Florida agency insure my Texas business?', 'Yes. Marc Kaelin holds a Texas nonresident insurance license, which lets him place coverage for Texas businesses. Everything from quote to certificate is handled by phone and email.'],
      ['Is workers’ comp required in Texas?', 'For most private employers, no. Texas lets employers choose (Labor Code section 406.002), but non-subscribers must give notice and lose important defenses in injury lawsuits. Many contracts require it, so check yours first.'],
      ['What should I send to get a quote?', 'A short description of your work, your Texas license type if you have one, annual revenue, payroll or employee count, vehicles, your current declarations page if handy, and the insurance section of any contract or lease that sets requirements.'],
      ['Do you work with new Texas businesses?', 'Yes. Startups and newly licensed contractors are a large part of what we do. Some carriers won’t quote a business with no history, so we go to the ones that will.']
    ],
    related: ['homeCarePackageTx', 'homeCareTxGuidelines', 'homeCareContractedTx', 'contractorTx', 'plumbingTx', 'electricalTx', 'acrTx', 'pestControlTx', 'workersCompNonSubscriberTx', 'homeCare', 'contractorHub', 'pestControl', 'startupNoHistory', 'alabamaHub'],
    cta: { short: 'Call for a quote', label: 'Call or text 904-988-5026', href: 'tel:+19049885026', title: 'Want your Texas business insurance reviewed?', text: 'Call or text 904-988-5026, or email what you do and any contract insurance requirement to marc.kaelin@coastandmarsh.com.' },
    emailSubject: 'Business insurance quote (Texas)',
    note: 'General information only, not legal advice, a quote or a coverage determination. Texas workers’ comp references reflect Labor Code Chapter 406 as read in December 2026; licensing boards and contracts may add requirements. Eligibility, pricing and terms are set by the insurer.'
  },
  workersCompNonSubscriberTx: {
    kind: 'article',
    segment: 'newBusiness',
    group: 'local',
    state: 'Texas',
    date: '2026-12-28',
    parent: 'texasHub',
    path: '/guides/texas-workers-comp-non-subscriber-small-business',
    eyebrow: 'TEXAS',
    title: 'Texas Workers’ Comp Non-Subscribers: What Opting Out Means for a Small Business',
    metaTitle: 'Texas Workers’ Comp Non-Subscriber Rules for Small Businesses',
    description: 'Texas is the one state where most private employers can choose not to carry workers’ comp. What becoming a non-subscriber means under Labor Code Chapter 406: the annual notice to the Division of Workers’ Compensation, notices to employees, the defenses you give up in an injury lawsuit, injury reporting, and when contracts or public projects take the choice away.',
    lead: 'Texas lets most private employers decide whether to carry workers’ compensation (Labor Code section 406.002). Employers that don’t are called non-subscribers. Opting out isn’t the same as doing nothing: it comes with filings, notices and a lawsuit exposure that a workers’ comp policy would otherwise handle. Here is what it means for a small business.',
    sections: [
      { h: 'The trade-off in one paragraph', p: [
        'With workers’ comp, an injured employee gets benefits regardless of fault, and in most cases can’t also sue the employer. Without it, the employee keeps the right to sue for negligence, and the business loses the defenses it would normally use. Section 406.033 says a non-subscriber can’t defend by arguing the employee was partly at fault, assumed the risk, or was hurt by a co-worker’s negligence. The business can still argue the injury came from the employee’s intoxication or was intended by the employee, and the employee still has to prove the business was negligent.'
      ] },
      { h: 'What a non-subscriber has to file and post', list: [
        'File a notice of no coverage with the Texas Department of Insurance, Division of Workers’ Compensation (section 406.004). TDI’s instructions say to file within 30 days of hiring your first employee, within 10 days of ending a workers’ comp policy, and every year between February 1 and April 30. A prior filing doesn’t replace the annual one',
        'File online through TDI’s Employer E-File system',
        'Tell each new employee in writing whether you carry coverage (section 406.005)',
        'Post a notice of no coverage where employees will see it, in English, Spanish and other languages your workforce needs',
        'Tell employees within 15 days when coverage is obtained, ends or is canceled (section 406.005(d))',
        'If you have five or more employees, report injuries that cause more than one day of lost time, and occupational illnesses and deaths, to the Division (TDI cites Labor Code section 411.032 and 28 TAC section 160.2)'
      ], p: [
        'Missing the notice to the Division, or the notices to employees, is an administrative violation (sections 406.004(e) and 406.005(e)).'
      ] },
      { h: 'Waivers and employee elections', grid: [
        ['Pre-injury waivers are void', 'An agreement signed before an injury that waives an employee’s right to sue a non-subscriber is void (section 406.033(e)).'],
        ['Post-injury waivers have conditions', 'A waiver after an injury is valid only if signed at least 10 business days after the injury was reported, after a medical evaluation by a non-emergency doctor, and with conspicuous wording, among other conditions (section 406.033(f)–(g)).'],
        ['Employees of a subscriber can keep their common-law rights', 'Where an employer does carry coverage, an employee can keep the right to sue by giving written notice within five days of starting work or of learning that coverage was obtained (section 406.034).'],
        ['Exempt workers', 'Domestic or casual workers at a private home and most farm and ranch workers are exempt, and an employer that doesn’t cover them keeps its usual defenses (section 406.091).']
      ] },
      { h: 'When the choice is made for you', list: [
        'Public building and construction contracts: the governmental entity must require the contractor to certify coverage for every employee on the project, and subs give certificates to the GC (section 406.096)',
        'General contractor subcontracts, which usually require a workers’ comp policy from every sub',
        'Franchise agreements, office and shop leases, and customer contracts that list workers’ comp as a requirement',
        'Licensing boards that ask: TDLR, for example, asks electrical contractors for proof of coverage or a statement that they elected not to carry it'
      ], link: 'contractorTx' },
      { h: 'If you go without workers’ comp, insure the exposure', p: [
        'Non-subscribers don’t lose the exposure, they keep it. Your general liability policy almost always excludes injuries to your own employees, so it won’t answer an employee’s lawsuit. Businesses that opt out often look at coverage written specifically for non-subscribers, which may include employer’s liability for employee injury lawsuits and an occupational accident benefit plan. Terms and limits vary a lot by insurer, so compare the wording, not just the price.'
      ] },
      { h: 'Questions to answer before you decide', list: [
        'How physical is the work, and what would one serious injury cost in medical bills, lost wages and legal defense?',
        'Do any of your contracts, leases, franchise agreements or licenses require a workers’ comp policy?',
        'Will you bid public work, or work for GCs who will?',
        'Will you keep up with the annual filing, posting and new-hire notices every year?',
        'Do you have, or plan to have, five or more employees, which adds injury reporting?'
      ] },
      { h: 'How Coast & Marsh helps', p: [
        'Coast & Marsh is an independent agency based in Florida, and Marc Kaelin is licensed in Texas as a nonresident agent. We quote workers’ comp, and if you are weighing non-subscription we lay out what you’d give up and what coverage is available for the exposure, so the choice is made on purpose. By phone and email.'
      ], link: 'texasHub' }
    ],
    faqs: [
      ['Is workers’ comp required in Texas?', 'For most private employers, no. Labor Code section 406.002 lets them choose. Public employers must carry it, public construction projects require it from contractors (section 406.096), and many contracts and franchise agreements require it.'],
      ['What is a non-subscriber in Texas?', 'A private employer that has chosen not to carry workers’ compensation. It must notify the Division of Workers’ Compensation and its employees, and it loses key defenses if an injured employee sues (sections 406.004, 406.005 and 406.033).'],
      ['When do Texas non-subscribers file the notice of no coverage?', 'TDI says within 30 days of hiring the first employee, within 10 days of ending a workers’ comp policy, within 10 days of a Division request, and every year between February 1 and April 30. File through TDI’s Employer E-File system.'],
      ['Can a non-subscriber be sued by an injured employee?', 'Yes. The employee must prove the employer was negligent, but the employer can’t argue contributory negligence, assumption of risk or a co-worker’s negligence (section 406.033). Intoxication and an intentional act by the employee remain defenses.'],
      ['Can I have employees sign a waiver instead?', 'Not before an injury: pre-injury waivers are void (section 406.033(e)). A post-injury waiver is valid only under strict conditions, including a 10-business-day wait after the injury report and a medical evaluation.'],
      ['Does general liability cover my employees’ injuries?', 'Almost never. General liability typically excludes injury to your own employees. That gap is what workers’ comp, or coverage written for non-subscribers, fills.']
    ],
    related: ['texasHub', 'contractorTx', 'homeCareTxGuidelines', 'homeCarePackageTx', 'startupNoHistory', 'newBusiness'],
    cta: { short: 'Call for a quote', label: 'Call or text 904-988-5026', href: 'tel:+19049885026', title: 'Deciding on workers’ comp in Texas?', text: 'Call or text 904-988-5026, or email what you do, your payroll and any contract requirement to marc.kaelin@coastandmarsh.com.' },
    emailItems: [
      'Business name, entity type and what you do, and the Texas cities or counties you work in',
      'Number of employees, full-time and part-time, and estimated annual payroll by job type',
      'Whether you carry workers’ comp now, or have filed as a non-subscriber',
      'Any contract, lease, franchise or license that requires workers’ comp',
      'Any employee injuries in the last three years',
      'When coverage needs to start'
    ],
    emailSubject: 'Texas workers’ comp or non-subscriber options',
    note: 'General information only, not legal advice, a quote or a coverage determination. References reflect Texas Labor Code Chapter 406 and the Texas Department of Insurance, Division of Workers’ Compensation, non-subscriber instructions as read in December 2026; confirm current filing rules with TDI-DWC and ask an attorney about employee waivers. Eligibility, pricing and terms are set by the insurer.'
  },
  alabamaHub: {
    kind: 'service',
    segment: 'newBusiness',
    group: 'local',
    state: 'Alabama',
    serviceType: 'Business insurance',
    path: '/alabama-business-insurance',
    eyebrow: 'ALABAMA',
    title: 'Business Insurance for Alabama Contractors, Home Care Agencies and Pest Control Companies',
    metaTitle: 'Alabama Business Insurance Agent: Contractors, Home Care, Pest Control',
    description: 'Independent insurance agent licensed in Alabama (nonresident) for contractors and trades, home care and home health agencies, pest control and other service businesses: general liability, workers’ comp, commercial auto and umbrella, handled by phone and email.',
    lead: 'Coast & Marsh is an independent agency based in Florida. Marc Kaelin is licensed in Alabama as a nonresident agent, so we place coverage for Alabama businesses by phone and email, with standard carriers and, when a risk needs it, specialty surplus lines markets.',
    sections: [
      { h: 'Who we work with in Alabama', grid: [
        ['Contractors and trades', 'General contractors, subcontractors, home builders and specialty trades, from new LLCs to established crews. We match your certificate to what your licensing board, general contractors and project owners require.'],
        ['Home care and home health agencies', 'Home health, hospice, personal care and companion agencies. See our guide to Alabama home care insurance requirements.'],
        ['Pest control companies', 'Pest and termite companies that need liability and errors and omissions coverage at the amounts the state permit requires, with the certificate filed on the state form.'],
        ['Other service businesses', 'Cleaning, auto repair and other small businesses signing a lease or a customer contract with insurance requirements.']
      ] },
      { h: 'Workers’ comp in Alabama', p: [
        'Alabama generally requires employers with five or more employees, counting part-time workers, to carry workers’ compensation. Construction contracts often require it regardless of headcount, and subcontractors without it can end up on the general contractor’s audit. Confirm your situation with the Alabama Department of Workforce.'
      ] },
      { h: 'How it works', list: [
        'Send what you do, where you work, payroll or employee count, vehicles, and any contract or license insurance requirement',
        'We put your coverage in front of our carriers and specialty markets and compare coverage, not just price',
        'You sign and pay electronically, and the carrier bills you directly',
        'We issue certificates and handle additional insured requests for your general contractors, landlords and customers'
      ] }
    ],
    faqs: [
      ['Can a Florida agency insure my Alabama business?', 'Yes. Marc Kaelin holds an Alabama nonresident insurance license, which lets him place coverage for Alabama businesses. Everything from quote to certificate is handled by phone and email.'],
      ['When is workers’ comp required in Alabama?', 'Generally once you have five or more employees, including part-time. Many construction and franchise contracts require it sooner. Confirm with the Alabama Department of Workforce.'],
      ['What should I send to get a quote?', 'A short description of your work, your Alabama license or permit type, annual revenue, payroll or employee count, vehicles, your current declarations page if handy, and the insurance section of any contract or lease that sets requirements.'],
      ['Do you work with new Alabama businesses?', 'Yes. Startups and newly licensed contractors are a large part of what we do. Some carriers won’t quote a business with no history, so we go to the ones that will.']
    ],
    related: ['homeCarePackageAl', 'homeCareAlGuidelines', 'contractorAl', 'pestControlAl', 'workersCompAl', 'homeCare', 'contractorHub', 'pestControl', 'startupNoHistory', 'texasHub'],
    cta: { short: 'Call for a quote', label: 'Call or text 904-988-5026', href: 'tel:+19049885026', title: 'Want your Alabama business insurance reviewed?', text: 'Call or text 904-988-5026, or email what you do and any contract insurance requirement to marc.kaelin@coastandmarsh.com.' },
    emailSubject: 'Business insurance quote (Alabama)',
    note: 'General information only, not legal advice, a quote or a coverage determination. Workers’ comp and licensing requirements change and depend on your situation; confirm with the Alabama Department of Workforce and your licensing board. Eligibility, pricing and terms are set by the insurer.'
  },
  workersCompAl: {
    kind: 'article',
    segment: 'newBusiness',
    group: 'local',
    state: 'Alabama',
    date: '2026-12-28',
    parent: 'alabamaHub',
    path: '/guides/alabama-workers-comp-five-employee-rule',
    eyebrow: 'ALABAMA',
    title: 'Alabama Workers’ Comp: The Five-Employee Rule, Part-Time Workers, Officers and Subcontractors',
    metaTitle: 'Alabama Workers’ Comp Five-Employee Rule for Small Businesses',
    description: 'When an Alabama business must carry workers’ comp: the five-employee rule as the Department of Workforce applies it, why part-time workers, corporate officers and LLC members count, the officer exemption form, opting in below five, the new single-family home construction exception, and how subcontractors fit.',
    lead: 'Alabama generally requires workers’ compensation once a business regularly employs five or more people. The count catches owners off guard: part-time workers, corporate officers and LLC members all count, and home builders need coverage at any size. Here is how the rule works, and the forms that change it.',
    sections: [
      { h: 'Who counts toward five', p: [
        'The Alabama Department of Workforce says a business with five or more employees is required by law to carry workers’ compensation, and that employee includes full-time and part-time workers, corporate officers and LLC members. Contractors don’t count toward the total. Employers that regularly employ fewer than five people in one business are generally not required to carry it.'
      ], list: [
        'Count everyone you regularly employ, not just full-time staff',
        'Count corporate officers and LLC members, even if they are the owners',
        'Don’t count true independent contractors, but keep their certificates of insurance',
        'Recount when you hire for a busy season or add a location'
      ] },
      { h: 'Exceptions to the five-employee rule', grid: [
        ['New single-family home construction', 'A business that builds, or helps build on site, new single-family detached homes must carry workers’ comp regardless of headcount, according to the Department of Workforce.'],
        ['Domestic, farm and casual workers', 'Employers of domestic workers, farm laborers or casual employees are not required to cover them, but may choose to.'],
        ['Small municipalities', 'Municipalities with fewer than 2,000 residents are not required to carry it, but may choose to.']
      ] },
      { h: 'Forms that change who is covered', grid: [
        ['Officer exemption (Form WC-15)', 'A corporate officer can elect to be exempt from coverage under Code of Alabama section 25-5-50(b), signed under penalty of perjury. The Department accepts only original signatures.'],
        ['Opting in below five (Form WC-14)', 'An employer that isn’t required to carry coverage, such as one with fewer than five employees, can elect to be covered under section 25-5-50(a). The same form lets an employer withdraw, with written notice to employees and a posted notice, or bring a previously excluded officer back in.'],
        ['Check the count before relying on it', 'Ask the Department how an exempt officer affects your headcount before relying on it; the Department’s guidance says officers and LLC members count as employees.']
      ] },
      { h: 'Subcontractors and general contractors', list: [
        'A general contractor may pass the cost of a subcontractor’s coverage down to the sub, according to the Department of Workforce, but an employer may not charge its own workers for coverage',
        'Most GC contracts require a workers’ comp policy from every sub, even below five employees',
        'Uninsured subs often end up rated on the GC’s workers’ comp at audit, so collect a current certificate from every sub before they start',
        'Employee leasing companies are not a substitute for coverage, and the Department warns that some operate out of compliance'
      ], link: 'contractorAl' },
      { h: 'Where coverage comes from', p: [
        'The state doesn’t sell workers’ comp. Alabama employers buy it from private insurers in the voluntary market, from the assigned risk pool once two carriers have refused them, through group self-insurance, or by qualifying as an individual self-insurer, which the Department limits to larger employers that meet financial tests.'
      ] },
      { h: 'Need coverage by a date?', steps: [
        ['First', 'Send us your headcount (including part-time workers, officers and LLC members), payroll by job type and start date. New with no history is fine.'],
        ['Next', 'We put your workers’ comp in front of our carriers and come back with options.'],
        ['Before your deadline', 'Bind, get the certificate, and send it to the GC, landlord or customer that asked for it.']
      ] },
      { h: 'How Coast & Marsh helps', p: [
        'Coast & Marsh is an independent agency based in Florida, and Marc Kaelin is licensed in Alabama as a nonresident agent. We check your count against the five-employee rule and your contracts, quote workers’ comp, and handle officer exemption paperwork with your insurer. By phone and email.'
      ], link: 'alabamaHub' }
    ],
    faqs: [
      ['How many employees before workers’ comp is required in Alabama?', 'Five. The Alabama Department of Workforce says a business with five or more employees must carry workers’ comp, counting full-time and part-time workers, corporate officers and LLC members.'],
      ['Do part-time employees count in Alabama?', 'Yes. The Department of Workforce counts part-time workers toward the five-employee threshold.'],
      ['Can an Alabama corporate officer opt out of workers’ comp?', 'An officer can elect to be exempt on Form WC-15 under Code of Alabama section 25-5-50(b). Ask the Department how that affects your headcount.'],
      ['Can I carry workers’ comp with fewer than five employees?', 'Yes. Employers that aren’t required to carry it can elect coverage on Form WC-14 under section 25-5-50(a), and many GC contracts require it regardless.'],
      ['Do Alabama home builders need workers’ comp with fewer than five employees?', 'Yes. The Department of Workforce says businesses that build new single-family detached homes, or help build them on site, must carry it regardless of headcount.']
    ],
    related: ['alabamaHub', 'contractorAl', 'homeCareAlGuidelines', 'homeCarePackageAl', 'startupNoHistory', 'newBusiness'],
    cta: { short: 'Call for a quote', label: 'Call or text 904-988-5026', href: 'tel:+19049885026', title: 'Need workers’ comp in Alabama?', text: 'Call or text 904-988-5026, or email your headcount, payroll and start date to marc.kaelin@coastandmarsh.com.' },
    emailItems: [
      'Business name, entity type and what you do, and the Alabama cities or counties you work in',
      'Number of employees, full-time and part-time, plus officers or LLC members',
      'Estimated annual payroll by job type, and any subcontractors',
      'Whether you build new single-family homes',
      'Any contract, lease or franchise that requires workers’ comp',
      'When coverage needs to start, and any employee injuries in the last three years'
    ],
    emailSubject: 'Alabama workers’ comp quote',
    note: 'General information only, not legal advice, a quote or a coverage determination. References reflect the Alabama Department of Workforce, Workers’ Compensation Division, guidance and forms WC-14 and WC-15 (Code of Alabama section 25-5-50) as read in December 2026; the Department notes its guidance does not have the effect of law. Confirm your situation with the Division at 1-800-528-5166. Eligibility, pricing and terms are set by the insurer.'
  },
  localBusiness: {
    kind: 'service',
    segment: 'newBusiness',
    group: 'local',
    serviceType: 'Business insurance',
    path: '/business-insurance-ponte-vedra-beach-st-johns-county',
    eyebrow: 'PONTE VEDRA BEACH & ST. JOHNS COUNTY',
    title: 'Business Insurance in Ponte Vedra Beach and St. Johns County',
    metaTitle: 'Business Insurance Agent in Ponte Vedra Beach & St. Johns County',
    description: 'Independent business insurance agent in Ponte Vedra Beach, FL serving St. Johns County and Northeast Florida: general liability, business owner’s policies, workers’ comp, commercial auto and specialty coverage, with standard and surplus lines markets.',
    lead: 'Coast & Marsh is an independent insurance agency based in Ponte Vedra Beach. We work with businesses across St. Johns County, including Ponte Vedra, Nocatee, St. Johns, St. Augustine and the Jacksonville Beaches, and with clients across Florida.',
    sections: [
      { h: 'Who we work with', grid: [
        ['Contractors and trades', 'General, residential and specialty contractors, from new LLCs to established crews. See Florida contractor insurance.'],
        ['Auto repair and service businesses', 'Repair, tire and body shops that need garage liability and garagekeepers coverage for customer cars.'],
        ['Pest control, lawn and specialty services', 'Pest, termite and lawn and ornamental companies that need pesticide and errors and omissions coverage.'],
        ['Retail, offices and new businesses', 'Shops, offices and startups signing their first lease, plus hemp and CBD retailers that need specialty markets.']
      ] },
      { h: 'How we compare options', list: [
        'We start with what you do, your lease or contracts, and what your current policy actually covers',
        'We put your coverage in front of our standard carriers and, when a risk needs it, specialty surplus lines markets through wholesale partners',
        'We show you the differences in coverage, not just the price, before you decide',
        'Once you bind, we issue certificates and handle additional insured requests for landlords and customers'
      ] },
      { h: 'Coverage local businesses ask about most', list: [
        'General liability and business owner’s policies (BOPs), including the limits a landlord requires',
        'Workers’ compensation: required for most Florida businesses with four or more employees, and for construction businesses with one',
        'Commercial auto, or hired and non-owned auto when employees drive their own cars for work',
        'Property, equipment and business income, with Florida wind and flood in mind',
        'Umbrella, professional liability and cyber where contracts call for them'
      ] }
    ],
    faqs: [
      ['Is there an independent business insurance agent in Ponte Vedra Beach?', 'Yes. Coast & Marsh Insurance Advisory is an independent agency in Ponte Vedra Beach, FL, run by licensed agent Marc Kaelin (Florida license G330108). It serves St. Johns County, Northeast Florida and clients statewide.'],
      ['Do you meet in person?', 'Most quotes are handled by phone and email, which is faster for most owners. For businesses in St. Johns County and the Jacksonville area, an in-person meeting can be arranged.'],
      ['What areas do you serve?', 'Ponte Vedra Beach, Nocatee, St. Johns, St. Augustine, the Jacksonville Beaches and the rest of St. Johns and Duval counties, plus businesses anywhere in Florida.'],
      ['What should I send to get a quote?', 'Your current declarations page if you have one, what your business does, your annual sales, number of employees, vehicles, and the insurance section of your lease or any contract that sets requirements.']
    ],
    related: ['newBusiness', 'startupNoHistory', 'cleaningBusiness', 'coiCertificateHolder', 'productLaunch', 'contractorHub', 'autoRepair', 'pestControl', 'hempStore'],
    cta: LOCAL_CTA,
    note: LOCAL_NOTE
  },
  newBusiness: {
    kind: 'article',
    segment: 'newBusiness',
    group: 'local',
    date: '2026-11-03',
    parent: 'localBusiness',
    path: '/guides/what-insurance-does-a-new-business-need-florida',
    eyebrow: 'NEW BUSINESS INSURANCE',
    title: 'What Insurance Does a New Business Need in Florida?',
    description: 'A plain guide for new Florida and St. Johns County businesses: which insurance you need based on leased space, employees, vehicles, equipment and contracts, and what to have ready for a quote.',
    lead: 'There is no single starter package. What a new Florida business needs depends on five things: where you work, who works for you, what you drive, what you own, and what your lease and contracts require. Work through them in order.',
    sections: [
      { h: '1. Where you work', grid: [
        ['Leased space', 'Most commercial leases require general liability, often $1,000,000 per occurrence, with the landlord as additional insured. Many also require property coverage for your improvements. Read the insurance section before you sign.'],
        ['Home-based', 'A homeowners policy usually excludes business activity. Customers visiting, inventory at home or business equipment generally need their own coverage.'],
        ['Customers’ sites', 'If you work at customers’ homes or job sites, general liability is the core of your program. Contractors also need it for their license.']
      ] },
      { h: '2. Who works for you', p: ['In Florida, most businesses must carry workers’ compensation once they have four or more employees, full- or part-time. Construction businesses need it with just one employee. Corporate officers can usually elect an exemption for themselves; employees can’t be exempted. Independent contractors who are really employees are a common audit surprise.'] },
      { h: '3. What you drive', p: ['Vehicles titled to the business need commercial auto. If you or employees use personal cars for business errands, hired and non-owned auto coverage fills a gap a personal auto policy may not cover.'] },
      { h: '4. What you own', p: ['Equipment, tools, inventory and improvements to leased space need property or inland marine coverage. In Northeast Florida, check how wind and named storms are covered, and whether you need separate flood insurance.'] },
      { h: '5. What your contracts require', list: [
        'Specific liability limits and additional insured wording',
        'Waiver of subrogation or primary and non-contributory language',
        'Professional liability (errors and omissions) for advice or design work',
        'Cyber liability if you store customer payment or personal data'
      ] },
      { h: 'A common starting point', p: ['Many small new businesses start with a business owner’s policy (BOP), which combines general liability and property, then add workers’ comp, commercial auto or professional liability as they hire, buy vehicles or sign contracts. Higher-risk trades and specialty products often need a separate general liability policy from a specialty market instead.'] }
    ],
    faqs: [
      ['What insurance is legally required for a new business in Florida?', 'Workers’ compensation once you have four or more employees (one in construction), auto liability on business vehicles, and any insurance your professional or contractor license requires. Leases and contracts add requirements of their own.'],
      ['Can a brand-new business with no history get insurance?', 'Yes. Most small business policies don’t require a track record. Some higher-risk trades are harder, and specialty markets fill that gap.'],
      ['When should I buy insurance for a new business?', 'Before you sign a lease, start a job, hire or open to customers. Landlords and customers usually want a certificate of insurance before you start.'],
      ['Do you help new businesses in St. Johns County?', 'Yes. Coast & Marsh is based in Ponte Vedra Beach and works with new businesses in St. Johns County and across Florida.']
    ],
    related: ['localBusiness', 'startupNoHistory', 'cleaningBusiness', 'coiCertificateHolder', 'productLaunch', 'newContractors', 'contractorHub'],
    cta: { ...LOCAL_CTA, title: 'Starting a business?', text: 'Call or text 904-988-5026 with what you do, your lease and your start date.' },
    note: LOCAL_NOTE
  },
  // ---------- Private client (coastal households) ----------
  privateNonRenewal: {
    kind: 'article',
    segment: 'personal',
    group: 'private',
    date: '2026-11-10',
    parent: 'privateClient',
    path: '/guides/florida-home-insurance-non-renewed',
    eyebrow: 'PRIVATE CLIENT',
    title: 'Florida Home Insurance Non-Renewed? What to Do Next',
    metaTitle: 'Florida Home Insurance Non-Renewed: What to Do Next',
    description: 'What to do when a Florida homeowners policy is non-renewed: the notice period, roof age and inspection rules, Citizens, high-value home carriers and surplus lines, and how to avoid a gap.',
    lead: 'A non-renewal letter is stressful, but it usually leaves time to act. Coast & Marsh, an independent agency in Ponte Vedra Beach, helps Florida homeowners replace non-renewed coverage, including oceanfront, older and higher-value homes that a standard carrier has stepped away from.',
    sections: [
      { h: 'First, check the dates', p: ['Florida generally requires an insurer to give written notice well before a homeowners policy ends; for most policies that is at least 120 days. Find the expiration date on the notice and work back from it. Starting early matters, because some inspections take a few weeks to schedule and flood coverage usually has a waiting period.'] },
      { h: 'Why Florida homes are non-renewed', list: [
        'The insurer is reducing how many homes it writes on the coast or in your county',
        'The age or condition of the roof',
        'Older plumbing, electrical or heating systems, often found on a 4-point inspection',
        'Prior claims, especially water or wind',
        'A home value above what the insurer wants to carry'
      ], p: ['A non-renewal for the insurer’s own business reasons says nothing bad about your home, and other markets may still want it.'] },
      { h: 'Roof age rules', p: ['Under Florida law, an insurer generally may not refuse to write or renew a home policy solely because the roof is less than 15 years old. For an older roof, the insurer must generally let you show its condition through an inspection before refusing on age alone. Keep any roof permit, inspection report or replacement invoice handy.'] },
      { h: 'Where the replacement coverage may come from', grid: [
        ['Standard carriers', 'Many Florida insurers still write homes in good condition, especially with a recent roof and a wind mitigation inspection.'],
        ['High-value home carriers', 'Some insurers specialize in higher-value homes and offer features like extended or guaranteed replacement cost and cash settlement options. Their appetite varies by county and by home.'],
        ['Surplus lines', 'Specialty insurers that can write homes standard carriers will not, often with different deductibles and terms. These policies are not covered by the Florida Insurance Guaranty Association.'],
        ['Citizens Property Insurance', 'Florida’s insurer of last resort. It has eligibility rules and coverage limits that many higher-value homes exceed, and it now requires flood coverage on many policies.']
      ] },
      { h: 'What helps an insurer say yes', list: [
        'A wind mitigation inspection, which can also earn premium credits for roof shape, roof-to-wall connections and opening protection',
        'A 4-point inspection for an older home',
        'Roof age and permit records',
        'Photos of the home, inside and out',
        'Your claims history for the last five years'
      ] },
      { h: 'How Coast & Marsh helps', p: ['We read the non-renewal notice with you, gather the inspections insurers will ask for, and approach the standard, high-value and surplus lines markets that fit the home. If you own more than one property, a boat or collections, we look at those at the same time so the umbrella and flood limits still line up.'], link: 'privateClient' }
    ],
    faqs: [
      ['My homeowners insurance was non-renewed. Can you help?', 'Often, yes. Send the non-renewal notice and your current declarations page if you have them, and we will look across the markets that may fit your home. There are no promises: availability depends on the home, its location and its history.'],
      ['How much notice does a Florida insurer have to give?', 'For most homeowners policies, Florida generally requires at least 120 days’ written notice of non-renewal. Check the date on your notice and start early.'],
      ['Can an insurer drop me for my roof’s age?', 'Florida law generally prevents an insurer from refusing to write or renew solely because a roof is less than 15 years old. For older roofs, the insurer generally must allow an inspection showing the roof’s condition.'],
      ['Should I just go to Citizens?', 'Citizens can be an option, but it has eligibility rules, coverage limits and flood requirements, and you may be required to take a private offer if one is available within a set range of the Citizens premium. A higher-value home often needs a different market.'],
      ['Is a surplus lines policy safe?', 'Surplus lines insurers are regulated differently and are not backed by the Florida Insurance Guaranty Association. They can be the right fit for homes the standard market will not write. We explain the differences before you decide.']
    ],
    related: ['privateFlood', 'privateValuables', 'privateRebuildCost', 'privateClient'],
    cta: PRIVATE_CTA,
    emailItems: EMAIL_QUOTE_PRIVATE_CLIENT,
    emailSubject: 'Home insurance non-renewal',
    note: PRIVATE_NOTE
  },
  privateFlood: {
    kind: 'article',
    segment: 'personal',
    group: 'private',
    date: '2026-11-10',
    parent: 'privateClient',
    path: '/guides/private-flood-insurance-florida',
    eyebrow: 'PRIVATE CLIENT',
    title: 'Private and Excess Flood Insurance in Florida',
    metaTitle: 'Private Flood Insurance in Florida: Coverage Above $250,000',
    description: 'How Florida homeowners insure a home worth more than the $250,000 NFIP building limit: private flood, excess flood, waiting periods, flood zones and Citizens flood requirements.',
    lead: 'A government flood policy covers a home’s structure up to $250,000 and its contents up to $100,000. On a coastal Florida home worth several times that, the rest is often uninsured. Coast & Marsh, an independent agency in Ponte Vedra Beach, places private and excess flood for homeowners across Florida.',
    sections: [
      { h: 'The gap on higher-value homes', p: ['Homeowners policies exclude flood, so storm surge and rising water fall on a flood policy. The National Flood Insurance Program (NFIP) caps building coverage at $250,000 and contents at $100,000, and it generally does not cover living expenses while you are out of the home. For an oceanfront or Intracoastal home, that can leave most of the rebuild cost exposed.'] },
      { h: 'Private flood and excess flood', grid: [
        ['Private flood', 'Replaces the NFIP policy. It can offer higher limits, replacement cost on contents, and sometimes additional living expenses or pool and landscaping coverage. Terms differ by insurer.'],
        ['Excess flood', 'Sits above an NFIP policy and picks up where its $250,000 building and $100,000 contents limits stop. Useful when you want to keep the NFIP policy, for example for its rating history.']
      ] },
      { h: 'Waiting periods', p: ['Most new NFIP policies take effect 30 days after purchase, with some exceptions, such as when a lender requires coverage at closing. Private flood waiting periods vary by insurer, and many insurers stop binding new flood coverage when a named storm is approaching. The time to buy is before hurricane season.'] },
      { h: 'Flood zone is not the whole story', p: ['A home outside a high-risk flood zone can still flood, and lenders may not require coverage there. Many Florida flood claims come from homes outside the high-risk zones. If you are a Citizens policyholder, Citizens now requires flood coverage on many policies.'] },
      { h: 'What insurers ask for', list: [
        'An elevation certificate, if you have one',
        'The home’s replacement cost and year built',
        'Foundation type and the number of floors',
        'Prior flood claims',
        'Your current flood declarations page'
      ] },
      { h: 'How Coast & Marsh helps', p: ['We review flood alongside the home, wind deductible, boats and umbrella, so a storm does not expose a gap between policies. If you have a second or seasonal home, we review its flood coverage too.'], link: 'privateClient' }
    ],
    faqs: [
      ['How do I insure a home worth more than $250,000 for flood?', 'Either replace the NFIP policy with a private flood policy that has higher limits, or keep the NFIP policy and add excess flood above it. Which fits depends on the home and the markets available.'],
      ['Do I need flood insurance if I am not in a flood zone?', 'Lenders may not require it, but flooding happens outside high-risk zones too. It is worth pricing, and Citizens requires flood on many of its policies.'],
      ['Is there a waiting period on flood insurance?', 'Most new NFIP policies have a 30-day waiting period, with some exceptions. Private flood waiting periods vary, and insurers usually stop binding new coverage when a storm is approaching.'],
      ['Does flood insurance cover my pool, seawall or dock?', 'NFIP policies generally exclude them. Some private flood policies include limited coverage. Check the policy wording, and ask us to compare.']
    ],
    related: ['privateNonRenewal', 'privateValuables', 'privateRebuildCost', 'privateClient'],
    cta: PRIVATE_CTA,
    emailItems: EMAIL_QUOTE_PRIVATE_CLIENT,
    emailSubject: 'Flood insurance review',
    note: PRIVATE_NOTE
  },
  privateValuables: {
    kind: 'article',
    segment: 'personal',
    group: 'private',
    date: '2026-11-10',
    parent: 'privateClient',
    path: '/guides/insure-jewelry-watches-art-florida',
    eyebrow: 'PRIVATE CLIENT',
    title: 'How to Insure Jewelry, Watches and Art in Florida',
    metaTitle: 'How to Insure Jewelry, Watches and Fine Art in Florida',
    description: 'Why homeowners policies cap theft of jewelry and watches, how scheduling and agreed value work, when to update appraisals, and what to know about insuring art and collections in Florida.',
    lead: 'A homeowners policy covers jewelry and watches, but usually only up to a small theft limit, often a few thousand dollars in total. Coast & Marsh, an independent agency in Ponte Vedra Beach, helps Florida households insure jewelry, watches, art, wine and collections for what they are actually worth.',
    sections: [
      { h: 'The limit most people miss', p: ['Standard home policies set a special limit for theft of jewelry, watches and similar items, often far less than one engagement ring or watch is worth. Loss, such as a stone falling out or a ring left in a hotel, is often not covered at all.'] },
      { h: 'Scheduling: how it works', list: [
        'Each piece is listed on the policy with its appraised value',
        'Coverage is often broader, frequently including loss and mysterious disappearance',
        'Many insurers apply little or no deductible to scheduled items',
        'You may be able to choose a jeweler or receive cash settlement, depending on the insurer'
      ] },
      { h: 'Keep appraisals current', p: ['Values for gold, diamonds and collectible watches move. Many owners update appraisals every three to five years, or after a big change in the market, so the scheduled value still matches the replacement cost. Keep receipts, appraisals, serial numbers and photos stored somewhere other than the home.'] },
      { h: 'Fine art, wine and collections', grid: [
        ['Agreed value', 'Art is usually insured for an agreed value set by appraisal, so a total loss pays that amount without an argument about value.'],
        ['Breakage', 'Breakage of fragile pieces may need to be added. Ask about it for sculpture, glass and ceramics.'],
        ['Transit and loans', 'Moving a piece, lending it to a museum or consigning it can fall outside coverage unless the policy includes it.'],
        ['Climate and storms', 'Florida humidity, power loss and evacuations matter. Some insurers ask about climate control and storm plans for valuable collections.']
      ] },
      { h: 'How Coast & Marsh helps', p: ['We review what is scheduled against what you own, help arrange updated appraisals, and keep the schedule current as you buy, sell or inherit pieces. Valuables are reviewed alongside the home, flood and umbrella in a Coastal Coverage Review.'], link: 'privateClient' }
    ],
    faqs: [
      ['Is my engagement ring covered by homeowners insurance?', 'Usually only up to the policy’s special theft limit for jewelry, which is often far below the ring’s value, and loss may not be covered. Scheduling the ring covers it for its appraised value.'],
      ['How often should I get jewelry appraised for insurance?', 'Many owners update every three to five years, or sooner after a big move in gold, diamond or watch prices, so the scheduled value matches what it would cost to replace.'],
      ['Are luxury watches covered when I travel?', 'Scheduled items are often covered worldwide, but terms vary by insurer. Check the policy before a trip, and ask about limits for items in a hotel safe.'],
      ['How is fine art insured?', 'Usually on an agreed value basis set by appraisal, with options for breakage, transit and pieces on loan. Larger collections may need a separate fine art policy.']
    ],
    related: ['privateNonRenewal', 'privateFlood', 'privateBoatsCartsCollections', 'privateClient'],
    cta: PRIVATE_CTA,
    emailItems: EMAIL_QUOTE_PRIVATE_CLIENT,
    emailSubject: 'Jewelry, watch and art coverage',
    note: PRIVATE_NOTE
  },
  privateRebuildCost: {
    kind: 'article',
    segment: 'personal',
    group: 'private',
    date: '2026-12-22',
    parent: 'privateClient',
    path: '/guides/rebuild-cost-replacement-cost-coastal-florida-home',
    eyebrow: 'PRIVATE CLIENT',
    title: 'Rebuild Cost vs Market Value: Insuring a Higher-Value Coastal Florida Home',
    metaTitle: 'Rebuild Cost vs Market Value for Coastal Florida Homes',
    description: 'Why a coastal Florida home’s dwelling limit should follow rebuild cost, not market value: replacement cost estimates, extended and guaranteed replacement cost, ordinance or law coverage under Florida law, and how claims are paid.',
    lead: 'The dwelling limit on a home policy should be what it would cost to rebuild the house, not what the house would sell for. On a $1M-plus coastal home those two numbers can be far apart in either direction. Coast & Marsh, an independent agency in Ponte Vedra Beach, helps Florida homeowners set a dwelling limit based on the house itself.',
    sections: [
      { h: 'Market value is not rebuild cost', p: ['Market value includes the land, the view and the neighborhood. None of that burns down or blows away. Rebuild cost is labor, materials, permits, demolition and debris removal for the structure you have, built to today’s code. On an oceanfront lot the land can be most of the price, so the rebuild number may be lower than the sale price. On a custom home with high-end finishes, or after a storm when contractors are scarce, it can be higher.'] },
      { h: 'What drives rebuild cost on the coast', list: [
        'Square footage, number of stories and the foundation, including pilings or an elevated slab',
        'Construction type and quality of finishes: custom millwork, stone, imported tile, high-end windows',
        'Roof type, impact windows and doors, and other wind features required by current code',
        'Access for crews and equipment on a barrier island or a narrow lot',
        'Demand after a storm, when many homes need the same trades at once',
        'Pools, docks, seawalls and outbuildings, which may need their own limits or a separate policy'
      ] },
      { h: 'Getting a real estimate', p: ['Insurers usually run a replacement cost estimate from a software tool using the details they have on file. That is a starting point, not a guarantee. For a higher-value or custom home, an appraisal by a replacement cost appraiser who walks the house gives a number based on what is actually there. Update it after a renovation or addition, and keep plans, permits and photos of finishes stored somewhere other than the home.'] },
      { h: 'Replacement cost, extended and guaranteed', grid: [
        ['Replacement cost', 'Pays to repair or rebuild with materials of like kind and quality, up to the dwelling limit. Under Florida law, an insurer must offer replacement cost coverage on the dwelling before issuing a homeowners policy.'],
        ['Extended replacement cost', 'Adds a cushion above the dwelling limit, set as a percentage by the insurer, for when rebuilding costs more than expected. The percentage and the conditions differ by policy.'],
        ['Guaranteed replacement cost', 'Pays to rebuild even above the dwelling limit, usually only if the home was insured to the insurer’s estimate. Florida law allows it, but few insurers offer it and availability depends on the home.'],
        ['Actual cash value', 'Replacement cost minus depreciation. This is often how the first payment on a dwelling claim is made, with the rest paid as repairs are done.']
      ] },
      { h: 'Ordinance or law: paying to rebuild to today’s code', p: ['Older homes often have to be rebuilt to the current Florida Building Code, which can mean a new roof deck, impact openings or other upgrades. Basic replacement cost does not pay for code upgrades. Florida law requires insurers to offer ordinance or law coverage of 25% or 50% of the dwelling limit, and a homeowners policy includes the 25% level unless you reject it in writing on an approved form. On an older coastal home, ask whether 50% makes sense. If the home is in a flood zone and is badly damaged, the local floodplain rules may also require elevation or other changes; confirm with your county or city floodplain office.'] },
      { h: 'How a dwelling claim gets paid in Florida', p: ['Under Florida law, on a partial dwelling loss the insurer must first pay at least the actual cash value, less the deductible, and then pay the rest as repairs are made and costs are incurred. On a total loss of the dwelling, the insurer must pay replacement cost without holding back depreciation. Either way, payment is capped by the policy’s limits, which is why a dwelling limit that matches real rebuild cost matters.'] },
      { h: 'Coverage needed by a closing date', p: ['If you are buying a coastal home, the lender will want proof of coverage before closing. Start the insurance as soon as you have a contract: ask the seller for the wind mitigation report, roof permit and any elevation certificate, and order inspections the insurer may need. A first-time buyer or a buyer moving from out of state with no Florida policy history can still be insured; it just takes more lead time.'] },
      { h: 'How Coast & Marsh helps', p: ['We compare your dwelling limit to a rebuild estimate, arrange a replacement cost appraisal for higher-value homes, and put your coverage in front of our carriers, asking about extended replacement and higher ordinance or law limits where they are offered. We look at flood, the boat and the umbrella at the same time, so the limits line up. We cannot promise availability for any home.'], link: 'privateClient' }
    ],
    faqs: [
      ['Should my dwelling limit equal my home’s market value?', 'No. The dwelling limit should match what it would cost to rebuild the house. Market value includes the land, which does not need to be rebuilt, and it can be higher or lower than rebuild cost.'],
      ['How do I find out what my home would cost to rebuild?', 'Start with the insurer’s replacement cost estimate, then check it. For a higher-value or custom home, a replacement cost appraisal by someone who walks the house is more reliable. Update it after renovations.'],
      ['What is ordinance or law coverage?', 'It pays the extra cost of rebuilding to current building codes. Florida insurers must offer it at 25% or 50% of the dwelling limit, and a homeowners policy includes 25% unless you reject it in writing.'],
      ['Is guaranteed replacement cost available in Florida?', 'Florida law allows it, but few insurers offer it on coastal homes and it usually requires insuring the home to the insurer’s estimate. Extended replacement cost, which adds a set percentage above the limit, is more common.'],
      ['Will the insurer pay the full rebuild cost right away?', 'On a partial loss, Florida law lets the insurer pay actual cash value first and the rest as repairs are made. On a total loss of the dwelling, replacement cost is paid without holding back depreciation, up to the policy limit.']
    ],
    related: ['privateNonRenewal', 'privateFlood', 'privateBoatsCartsCollections', 'privateClient'],
    cta: PRIVATE_CTA,
    emailItems: EMAIL_QUOTE_PRIVATE_CLIENT,
    emailSubject: 'Rebuild cost and dwelling limit review',
    note: PRIVATE_NOTE
  },
  privateBoatsCartsCollections: {
    kind: 'article',
    segment: 'personal',
    group: 'private',
    date: '2026-12-23',
    parent: 'privateClient',
    path: '/guides/insure-boats-golf-carts-collections-with-florida-home',
    eyebrow: 'PRIVATE CLIENT',
    title: 'Boats, Golf Carts and Collections: Insuring What Sits Beside the Florida Home',
    metaTitle: 'Insuring Boats, Golf Carts and Collections in Florida',
    description: 'Why boats, golf carts, low-speed vehicles and collections usually need their own coverage in Florida, what state law says about carts on public roads, and how to keep each policy lined up with your umbrella.',
    lead: 'A homeowners policy is built for the house and what is normally inside it. The boat at the dock, the golf cart on the community roads and a wine or memorabilia collection often fall outside it, or are covered only up to a small limit. Coast & Marsh, an independent agency in Ponte Vedra Beach, reviews these alongside the home so the gaps between policies are closed.',
    sections: [
      { h: 'Why the home policy is not enough', p: ['Home policies usually limit or exclude watercraft and motorized vehicles away from the residence, and they cap categories like collectibles at amounts set in the policy. Each of these items tends to need its own policy or a scheduled endorsement. Read the property and liability exclusions on your homeowners policy, or ask us to, before assuming a boat or cart is covered.'] },
      { h: 'Boats and yachts', list: [
        'Agreed value: the hull is insured for a value set at the start, rather than depreciated value at the time of loss',
        'Navigational limits: where and when the boat may be used, which matters if you cruise to the Bahamas or move the boat seasonally',
        'Liability, including injury to guests, damage to other boats or docks, wreck removal and fuel spill cleanup',
        'Who may operate the boat, and their experience',
        'Marina, dock or storage contracts, which often require a stated liability limit and ask to be named on your policy',
        'Named storm terms, including any written plan the policy asks for, which are part of the policy all year'
      ], link: 'boatHub' },
      { h: 'Florida boater education rule', p: ['Under Florida law, a person born on or after January 1, 1988 may not operate a boat with a motor of 10 horsepower or more unless they carry a boating safety education identification card, or another document the law accepts, along with photo ID. There are exemptions, such as a U.S. Coast Guard licensed master. If family members or guests will drive your boat, tell your agent, because who operates the boat is part of how it is insured.'] },
      { h: 'Golf carts and low-speed vehicles', grid: [
        ['Golf cart', 'Under Florida law, a vehicle built for use on a golf course and not able to go faster than 20 mph. It may use county roads and city streets only where the local government has designated them for golf carts, generally between sunrise and sunset. A driver under 18 must have a learner’s license or driver license.'],
        ['Low-speed vehicle (LSV)', 'A four-wheeled vehicle with a top speed above 20 and up to 25 mph, including neighborhood electric vehicles. It may run on streets posted at 35 mph or less, must be titled, registered and insured under Florida’s vehicle registration law, and the driver must have a valid driver license.'],
        ['What the home policy may do', 'Some homeowners policies cover a golf cart only on your own property. On community roads, trails or at the club, a separate golf cart policy with liability is the usual fix.'],
        ['What an LSV needs', 'Because an LSV is registered like a car, it needs auto-style coverage. Ask what the registration law requires and what liability limit your umbrella asks for.']
      ] },
      { h: 'Collections', p: ['Wine, cars, sports memorabilia, coins, firearms and similar collections can outgrow the limits on a homeowners policy. A collection can often be scheduled on a valuables policy at agreed value, or insured on a policy built for that type of collection. Keep appraisals current, photograph each piece, and store the records off the property. Jewelry, watches and art are covered in our separate guide.'], link: 'privateValuables' },
      { h: 'Line everything up with the umbrella', p: ['A personal umbrella sits over the home, autos, boat and golf cart, but only if each underlying policy carries the liability limit the umbrella requires. A boat or cart added later, or a new driver in the family, can open a gap no one notices until a claim. When anything on this list changes, the umbrella should be checked too.'] },
      { h: 'Coverage needed by a date', p: ['Buying a boat with a loan, signing a marina slip contract or taking delivery of a new cart or LSV all come with someone asking for proof of insurance by a date. Start as soon as you have the purchase details: year, make, model, value, where it will be kept, and who will operate it. A first-time boat owner with no boating history can still be insured; boating courses and prior experience help, and it takes a little more lead time.'] },
      { h: 'How Coast & Marsh helps', p: ['We read your homeowners policy for what it leaves out, then put the boat, cart and collections in front of our carriers along with the home, and check every limit against your umbrella. You get one contact for all of it. We cannot promise availability or a lower price for any boat, vehicle or collection.'], link: 'privateClient' }
    ],
    faqs: [
      ['Does my homeowners policy cover my boat?', 'Usually only in a limited way, for small boats and low limits, if at all. Most boats need their own boat or yacht policy. Check the watercraft wording on your homeowners policy.'],
      ['Do I need insurance for a golf cart in Florida?', 'Florida law does not set an insurance requirement for golf carts in the golf cart statute, but a cart can still cause injury or damage. Many homeowners policies cover a cart only on your property, so a golf cart policy with liability is common for community roads.'],
      ['What is the difference between a golf cart and a low-speed vehicle?', 'A golf cart cannot exceed 20 mph. A low-speed vehicle goes above 20 and up to 25 mph, must be titled, registered and insured, and may run on roads posted at 35 mph or less.'],
      ['Can my teenager drive our golf cart?', 'On public roads designated for golf carts, Florida law requires a driver under 18 to have a learner’s license or driver license. Tell your agent who drives the cart.'],
      ['How do I insure a wine or memorabilia collection?', 'Schedule it at agreed value on a valuables policy or use a policy built for that kind of collection. Keep appraisals and photos current and stored off the property.']
    ],
    related: ['privateValuables', 'privateRebuildCost', 'privateFlood', 'privateClient'],
    cta: PRIVATE_CTA,
    emailItems: EMAIL_QUOTE_PRIVATE_CLIENT,
    emailSubject: 'Boat, golf cart and collections review',
    note: PRIVATE_NOTE
  },
  // ---------- Contractors ----------
  contractorExemptWc: {
    kind: 'article',
    segment: 'contractors',
    group: 'contractor',
    date: '2026-11-27',
    parent: 'contractorHub',
    path: '/guides/florida-workers-comp-exemption-gc-requires-policy',
    eyebrow: 'CONTRACTOR INSURANCE',
    title: 'Exempt From Workers’ Comp, but the GC Wants a Policy: What Florida Contractors Can Do',
    metaTitle: 'Florida Workers’ Comp Exemption but GC Requires a Policy: Options',
    description: 'Why Florida general contractors and cities often refuse a construction officer exemption and ask for a workers’ compensation policy, how the exemption works under section 440.05, and the realistic options for an owner-only or small contractor.',
    lead: 'You filed your construction exemption, paid the $50 and got your certificate. Then the general contractor, property manager or city says an exemption isn’t enough and they need a workers’ comp policy before you start. It happens every week in Florida. Here is why, and what you can do about it without overbuying.',
    sections: [
      { h: 'How the construction exemption works', list: [
        'Officers of a Florida corporation and members of a Florida LLC who own at least 10% can elect to be exempt, filed online with the Division of Workers’ Compensation.',
        'No more than three exemptions are allowed per company or group of affiliated companies.',
        'The fee is $50, and a construction exemption is valid for 2 years. The Division sends a notice about 60 days before it expires.',
        'The certificate covers only the person named on it and lists the company it applies to. It is not a contractor license.',
        'An exempt officer gives up workers’ comp benefits for their own injuries (section 440.05(13)).',
        'Employees can’t be exempted. In construction, one employee generally means you need a policy.'
      ] },
      { h: 'Why a GC or city still asks for a policy', p: [
        'Under section 440.10, a contractor that hires a subcontractor is responsible for workers’ comp for the sub’s workers if the sub doesn’t carry it. That is why the general contractor’s own insurer looks at every subcontractor at audit.',
        'At the GC’s year-end audit, an uninsured sub’s payroll or contract price is often added to the GC’s premium. An exemption certificate covers the owner, but the GC’s auditor can’t see whether you had a helper on the job, so many GCs ask every sub for a policy, even a minimal one. Some contracts, property managers and permit offices set the same rule.'
      ] },
      { h: 'Your options', grid: [
        ['Minimum-premium policy with no employees', 'A real workers’ comp policy written for an owner-only business, sometimes called an “if any” or ghost policy. Exempt officers stay excluded, so the price is usually close to the insurer’s minimum premium. It gives the GC a certificate showing coverage is in force.'],
        ['Include yourself on the policy', 'Revoke the exemption and cover the owner. It costs more, but your own injuries are covered, which many owners who work on roofs or ladders want anyway.'],
        ['Employee leasing (PEO)', 'If you have or will soon have employees, a professional employer organization can carry the workers’ comp and handle payroll. Useful when the standard market declines a new contractor with no prior coverage.'],
        ['Ask the GC what they accept', 'Some GCs accept an exemption plus a signed statement that you have no employees on site. Ask before you buy anything, and get the answer in writing.']
      ] },
      { h: 'Why some contractors get declined at first', p: [
        'Many online workers’ comp markets decline construction businesses that have never carried a policy, and some exclude roofing, general contractors or work above a certain height. That doesn’t mean you can’t get coverage. It means the submission has to go to markets that write new construction accounts, and sometimes to a PEO.',
        'An independent agent can put your coverage in front of several carriers at once, so a decline from one market doesn’t cost you the job.'
      ] },
      { h: 'Before you buy, have this ready', list: [
        'Your exemption certificate and the names of every owner and officer',
        'Your trade and the job descriptions you actually do (the class code drives the price)',
        'Estimated payroll for the next 12 months, including any helpers, and what you pay subcontractors',
        'Certificates of insurance or exemptions from your own subs',
        'The GC’s or city’s exact insurance requirement, ideally the contract page',
        'When the job starts'
      ] },
      { h: 'Keep the audit from surprising you', p: [
        'Workers’ comp is priced on an estimate and trued up at audit. If you hire help or pay uninsured subs during the year, the auditor adds that payroll and bills the difference. Keep copies of every sub’s certificate or exemption, and tell your agent when you hire someone so the estimate stays close.'
      ], link: 'newContractors' }
    ],
    faqs: [
      ['Can a general contractor require workers’ comp if I have an exemption?', 'Yes. The exemption is valid under Florida law, but a general contractor can set its own requirements in the subcontract. Many require a policy because, under section 440.10, the GC can be responsible for the comp of a sub’s uninsured workers.'],
      ['How much does a workers’ comp policy with no employees cost in Florida?', 'It is usually close to the insurer’s minimum premium, because exempt officers are excluded and payroll is low. The exact price depends on your trade’s class code and the insurer.'],
      ['How long is a Florida construction exemption good for?', 'Two years from its effective date. The fee is $50, and the Division of Workers’ Compensation sends an expiration notice at least 60 days before it expires.'],
      ['How many owners can be exempt?', 'Up to three officers or LLC members per company or group of affiliated companies, and each must own at least 10%.'],
      ['Can I exempt my employees or helpers?', 'No. Only qualifying officers and LLC members can be exempt. A construction business with one or more employees generally must carry workers’ compensation.'],
      ['What if I get declined for workers’ comp?', 'Declines are common for contractors with no prior coverage. Coast & Marsh works with markets that write new construction accounts and with employee leasing companies, and can put your coverage in front of several of them at once.']
    ],
    related: ['contractorHub', 'contractorLossRuns', 'newContractors', 'contractorFirstJob', 'contractorOutOfState'],
    cta: { short: 'Request a quote', label: 'Start a contractor quote', href: '/contractor-insurance#review', title: 'Need a certificate before the job starts?', text: 'Send your trade, exemption certificate and the GC’s requirement, or call or text 904-988-5026.' },
    emailSubject: 'Contractor workers’ comp quote (exempt owner)',
    note: 'General information only, not legal advice, a quote or a coverage determination. Workers’ compensation rules reflect sections 440.02, 440.05 and 440.10, Florida Statutes, and Division of Workers’ Compensation guidance as of November 2026; confirm current rules with the Division. Eligibility, pricing and terms are set by the insurer.'
  },
  contractorLossRuns: {
    kind: 'article',
    segment: 'contractors',
    group: 'contractor',
    date: '2026-12-06',
    parent: 'contractorHub',
    path: '/guides/contractor-loss-runs-florida',
    eyebrow: 'CONTRACTOR INSURANCE',
    title: 'Loss Runs for Florida Contractors: What They Are and Why Every Quote Asks',
    metaTitle: 'Contractor Loss Runs in Florida: What They Are and How to Get Them',
    description: 'What a loss run is, why underwriters ask Florida contractors for three to five years of them, how to request them from your current insurer, how prior claims and declines affect a quote, and what to send so the price reflects your real history.',
    lead: 'Ask for a better price on contractor insurance and the first thing an underwriter wants is your loss runs. If you don’t send them, many carriers quote on the assumption that your history is worse than it is, or don’t quote at all. Here is what a loss run is, how to get one quickly, and how to use it to your advantage.',
    sections: [
      { h: 'What a loss run is', p: [
        'A loss run is a report from your insurance company that lists every claim filed under your policy for a period of time: the date, a short description, what was paid, what is still reserved for future payments, and whether the claim is open or closed. A clean loss run says “no losses reported” for each policy year.',
        'You need one for each line of coverage (general liability, workers’ comp, commercial auto, umbrella) and from each insurer you had during the period, because a new carrier only has your history if you give it to them.'
      ] },
      { h: 'Why underwriters ask for them', list: [
        'Claims history is one of the biggest factors in a contractor’s price, often more than revenue or payroll',
        'Most carriers want three years; many want five for roofing, plumbing, HVAC and other trades with frequent claims',
        'Without loss runs, an underwriter can’t tell one old fender bender from a pattern of water damage claims',
        'Some carriers can see prior applications and declines, and will want the loss runs to understand the full story'
      ], p: ['A request for loss runs isn’t a sign of trouble. It is the normal first step for any contractor quote that isn’t a brand-new business.'] },
      { h: 'How to get your loss runs', steps: [
        ['Call or email your current agent', 'Ask for “currently valued loss runs for the last five years, all lines.” If you bought online, request them through the insurer’s customer service or portal.'],
        ['Ask each prior insurer too', 'If you changed carriers in the last five years, request loss runs from each one. Your current insurer only reports its own policy years.'],
        ['Check the date', 'Underwriters want loss runs valued within the last 60 to 90 days. An old printout often gets sent back.'],
        ['Sign a letter of authorization if asked', 'Coast & Marsh can request them for you with a short signed letter, which saves you the phone calls.']
      ] },
      { h: 'If you have claims', p: [
        'Claims don’t automatically mean a high price or a decline. Underwriters look at how often claims happen, how large they were, whether they are closed, and what changed afterward.'
      ], list: [
        'Write a short note for each claim: what happened, what it cost and what you changed (new subcontractor agreements, training, a different supplier)',
        'Show that large claims are closed and the reserves are released',
        'Separate one-time events, such as a storm, from your day-to-day work',
        'Be accurate on the application. A “no claims” answer that the loss runs contradict hurts more than the claim itself'
      ] },
      { h: 'What to send with your loss runs', list: [
        'Your current declarations pages for each line',
        'A short description of the work you actually do, and the share of residential versus commercial jobs',
        'Revenue and payroll for the last year and an estimate for the next 12 months',
        'Payroll by job type if you have office staff or sales people who don’t work in the field',
        'What you pay subcontractors, and whether they carry their own insurance',
        'Your renewal date'
      ] },
      { h: 'How Coast & Marsh helps', p: [
        'We request the loss runs, read them before any underwriter does, and write the story that goes with them. Then we put your coverage in front of our carriers with the full picture, so the quote you see is one you can count on at binding.'
      ], link: 'contractorHub' }
    ],
    faqs: [
      ['What is a loss run report?', 'A report from your insurance company listing every claim under your policy for a period of time, with dates, amounts paid, amounts reserved and whether each claim is open or closed.'],
      ['How many years of loss runs do contractors need?', 'Most carriers ask for three years. Many ask for five for trades with frequent claims, such as roofing, plumbing and HVAC.'],
      ['How long does it take to get loss runs?', 'Often a few business days, sometimes longer. Request them as soon as you start looking for a new policy, ideally 60 to 90 days before your renewal.'],
      ['Can my agent request loss runs for me?', 'Yes. Coast & Marsh can request them with a short letter of authorization signed by you.'],
      ['Will prior claims keep me from getting insured?', 'Usually not. Claims affect the price and which carriers will quote, but a clear explanation of what happened and what changed often matters as much as the claims themselves.'],
      ['Why did my quote change after I sent loss runs?', 'The first price may have been an estimate based on the application alone. Loss runs show the actual history, so the price can go up or down once the underwriter sees them.']
    ],
    related: ['contractorHub', 'contractorPayrollClass', 'contractorExemptWc', 'newContractors'],
    cta: { short: 'Request a quote', label: 'Start a contractor quote', href: '/contractor-insurance#review', title: 'Ready to have your history read the right way?', text: 'Email your declarations pages and any loss runs you have, or call or text 904-988-5026. We can request the rest for you.' },
    emailSubject: 'Contractor insurance quote (loss runs attached)',
    note: 'General information only, not a quote or a coverage determination. Underwriting guidelines differ by insurer and trade. Eligibility, pricing and terms are set by the insurer.'
  },
  autoNewShop: {
    kind: 'article',
    segment: 'autoRepair',
    date: '2026-12-06',
    parent: 'autoRepair',
    path: '/guides/opening-an-auto-repair-shop-florida-insurance-checklist',
    eyebrow: 'AUTO REPAIR SHOP INSURANCE',
    title: 'Opening an Auto Repair Shop in Florida: Insurance and Registration Checklist',
    metaTitle: 'Opening an Auto Repair Shop in Florida: Insurance Checklist',
    description: 'A step-by-step checklist for opening a new auto repair, tire, body or inspection business in Florida: FDACS motor vehicle repair shop registration under section 559.904, what to insure before you open, what your lease and lenders will ask for, and when to bind.',
    lead: 'New repair businesses get asked for proof of insurance long before the first customer: by the landlord before you get the keys, by the city for a business tax receipt, and by equipment lenders before they deliver a lift. Here is the order things usually happen in, and what to have in place at each step.',
    sections: [
      { h: 'Register with the state', p: [
        'Section 559.904, Florida Statutes, requires a motor vehicle repair shop to register with the Florida Department of Agriculture and Consumer Services before doing business. Registration is renewed every two years, the fee depends on how many employees perform repairs, and the initial application includes copies of your estimate and invoice forms.',
        'When you apply for a local business tax receipt, the city or county will ask to see your active registration certificate. Some businesses don’t need to register, such as an individual with no employees and no established place of business, and licensed motor vehicle dealers don’t pay the fee. Check with FDACS if you aren’t sure.'
      ] },
      { h: 'A checklist in the order you’ll need it', steps: [
        ['Before you sign the lease', 'Send the lease’s insurance section to your agent. It sets the minimum liability limit, how the landlord must be named, and whether you need property, glass, business income or an umbrella.'],
        ['Before you get the keys', 'Bind general or garage liability with the landlord as additional insured, and property coverage for any improvements you are paying for during build-out.'],
        ['Before equipment arrives', 'Lenders and leasing companies for lifts, alignment machines, diagnostic tools and inspection equipment usually want to be named as loss payee. Add the equipment to your property or inland marine coverage before delivery.'],
        ['Before the first customer car', 'Add garagekeepers for customer vehicles in your care, sized to the most cars you’ll hold at once, including overnight.'],
        ['Before your first hire', 'Plan for workers’ comp. A non-construction business in Florida generally needs it at four employees, and many owners buy it with the first hire.'],
        ['Before you drive for the business', 'Shop-owned vehicles, a tow truck or a mobile service van need commercial auto. Towing needs its own coverage and is priced separately.']
      ] },
      { h: 'What new-business underwriters ask', list: [
        'Your own years of experience in the trade, and where you worked before',
        'Services you’ll offer: general repair, tires, transmission, body and paint, glass, inspections, towing or vehicle sales',
        'Projected first-year revenue, employees and payroll',
        'The building: construction, age, alarms, fencing and whether cars stay inside overnight',
        'The value of tools, lifts and equipment, and any lender or lessor',
        'Your opening date and the date the landlord needs proof'
      ], p: ['A new business with an experienced owner is easier to place than most people expect. Lead with your experience.'] },
      { h: 'Mobile, inspection and specialty services', p: [
        'Mobile repair, pre-purchase or fleet inspections, and diagnostic services can each need coverage a standard repair policy doesn’t include, such as errors and omissions for an inspection report, or inland marine for equipment that travels with you. Describe every service up front so nothing is excluded after you bind.'
      ] },
      { h: 'How Coast & Marsh helps', p: [
        'Coast & Marsh is an independent Florida agency, and one contact for everything above. We read your lease, put your coverage in front of our carriers, and line up certificates for the landlord, city and lenders so your opening date doesn’t wait on paperwork.'
      ], link: 'autoLease' }
    ],
    faqs: [
      ['Do I need to register my auto repair shop in Florida?', 'Yes, in most cases. Section 559.904, Florida Statutes, requires motor vehicle repair shops to register with the Florida Department of Agriculture and Consumer Services before doing business, and to renew every two years.'],
      ['What insurance do I need before opening a repair shop?', 'Usually garage or general liability and property coverage before you take over the space, garagekeepers before the first customer car, and workers’ comp and commercial auto as you hire and add vehicles. Your lease often sets the exact limits.'],
      ['Can I get insurance before my shop is open?', 'Yes. Many carriers write new repair businesses, especially when the owner has trade experience. Start 30 to 45 days before the landlord or lender needs proof.'],
      ['Do I need garagekeepers if I only do mobile repairs?', 'If you never take custody of a customer’s car, you may not. If you tow vehicles back or keep them overnight, you likely do. Tell your agent exactly how the work is done.'],
      ['Does my equipment lender need to be on my policy?', 'Usually. Lenders and lessors for lifts and diagnostic equipment commonly require being listed as loss payee on the coverage for that equipment.']
    ],
    related: ['autoRepair', 'autoLease', 'garagekeepers', 'autoWc', 'autoSecondLocation'],
    cta: { ...AUTO_CTA, title: 'Opening a new shop?', text: 'Text QUOTE to 904-988-5026, or email your opening date and lease insurance section to marc.kaelin@coastandmarsh.com.' },
    emailSubject: 'Insurance for a new auto repair shop',
    note: 'General information only, not legal advice, a quote or a coverage determination. Registration rules reflect section 559.904, Florida Statutes, as of December 2026; confirm current requirements with FDACS. Eligibility, pricing and terms are set by the insurer.'
  },
  autoSecondLocation: {
    kind: 'article',
    segment: 'autoRepair',
    date: '2026-12-26',
    parent: 'autoRepair',
    path: '/guides/auto-repair-shop-second-location-florida-insurance',
    eyebrow: 'AUTO REPAIR SHOP INSURANCE',
    title: 'Opening a Second Auto Repair Shop Location in Florida: Insurance and Registration',
    metaTitle: 'Second Auto Repair Shop Location in Florida: Insurance Guide',
    description: 'What changes when a Florida auto repair, tire or body shop adds a second location: FDACS registration for each place of business under section 559.904, listing every location on your policies, garagekeepers limits per location, workers’ comp counts, and the new lease.',
    lead: 'A second shop is a good problem to have, but it is easy to open the doors with the new location missing from half your policies. Most coverage is written location by location, so the new address has to be added on purpose, before the landlord, the lender or the first customer car arrives.',
    sections: [
      { h: 'Register the new location with the state', p: [
        'Section 559.904, Florida Statutes, requires motor vehicle repair shops to register with the Florida Department of Agriculture and Consumer Services, and the department issues a registration certificate for each place of business. A business with more than one location can file one application, but each location is listed and counted. Your city or county will usually ask to see the certificate for the new address when you apply for its local business tax receipt.',
        'Check the current fees, forms and exemptions with FDACS before you apply.'
      ] },
      { h: 'Policies that need the new address', grid: [
        ['Garage or general liability', 'Your liability policy lists the locations it covers. Add the new address so injuries and work done there are covered, and so the new landlord can be named as additional insured.'],
        ['Garagekeepers', 'Garagekeepers limits are usually set per location. Size the limit at the new shop to the most customer cars it will hold at once, including overnight, rather than assuming the first shop’s limit carries over.'],
        ['Property, tools and equipment', 'Buildings, improvements, lifts and diagnostic equipment are scheduled by location. Add the new address and its equipment values, and name any equipment lender as loss payee before delivery.'],
        ['Business income', 'If one shop closes after a covered loss, business income coverage at that location helps keep payroll and rent paid. Ask how the limit is split between locations.'],
        ['Commercial auto', 'Shop vehicles, loaners, a tow truck or parts runner should be listed with where they are garaged. A vehicle moved to the new shop may change the rating.'],
        ['Umbrella', 'An umbrella sits over the policies underneath it. Once the new location is on those policies, confirm the umbrella still lists all of them.']
      ] },
      { h: 'Workers’ comp counts the whole business', p: [
        'In Florida, workers’ compensation is generally required for a non-construction business once four or more employees are employed by the same employer (section 440.02, Florida Statutes). A company that runs two shops under the same entity counts employees at both locations together, so a second shop can push you past the threshold even if neither location has four people on its own.',
        'If the new shop is set up as a separate LLC, tell us. It changes who the named insured is on each policy and how the count works, and it is easier to sort out before you bind than at audit.'
      ], link: 'autoWc' },
      { h: 'The new lease is a new set of requirements', p: [
        'Do not assume the second landlord wants what the first one did. Limits, how the landlord must be named, plate glass, umbrella and business income requirements differ from lease to lease. Send the new lease’s insurance section before you sign it, and ask for a certificate and endorsement made out to the new landlord, not a copy of the one for your first shop.'
      ], link: 'autoLease' },
      { h: 'One policy or two?', p: [
        'Many owners keep both shops on one set of policies with each location listed, which means one renewal date and one place to check limits. Others keep them separate because the locations are owned by different entities, do different work or have different landlords. Either way, every location and every entity that owns one should show up somewhere. A quick review before opening day is the easiest way to find a gap.'
      ] },
      { h: 'Opening by a date', p: [
        'Landlords, lenders and the city often need proof of insurance before the build-out starts, not when you open. Start 30 to 45 days ahead and send your opening date with the quote request. If your current insurer won’t add the new location, or the new shop does different work such as body and paint or towing, we can put the whole account in front of our carriers.'
      ] },
      { h: 'How Coast & Marsh helps', p: [
        'Coast & Marsh is an independent Florida agency and one contact for every location. We read the new lease, line up certificates for the landlord, city and lenders, and make sure the new shop is on every policy before you need it.'
      ], link: 'autoNewShop' }
    ],
    faqs: [
      ['Does each auto repair shop location need its own FDACS registration?', 'Yes. Section 559.904, Florida Statutes, says the department issues a registration certificate for each place of business. A business with several locations can file one application covering them. Confirm current fees and forms with FDACS.'],
      ['Will my current policy automatically cover a second shop?', 'Usually not in full. Many liability, property and garagekeepers coverages are written for scheduled locations. Some policies give limited automatic coverage for newly acquired locations for a short time, but you should add the new address before you open.'],
      ['Do I need a separate garagekeepers limit for each location?', 'Usually yes. Garagekeepers limits are commonly set per location, so size each one to the most customer cars that shop holds at one time.'],
      ['Does a second location change my workers’ comp requirement?', 'It can. Florida counts employees employed by the same employer, so employees at both shops count together toward the four-employee threshold for non-construction businesses.'],
      ['Should both shops be on one policy?', 'Often that is simplest, with each location listed. If the shops are owned by different entities, they may need separate named insureds or separate policies. We can lay out both ways.']
    ],
    related: ['autoRepair', 'autoNewShop', 'autoLease', 'garagekeepers'],
    cta: { ...AUTO_CTA, title: 'Adding a second shop?', text: 'Email your current declarations pages, the new address, your opening date and the new lease’s insurance section to marc.kaelin@coastandmarsh.com, or call or text 904-988-5026.' },
    emailItems: [
      'Business name and entity type for each location (same company or a separate LLC)',
      'The address of each shop, and the opening date for the new one',
      'Services at each location: general repair, tires, transmission, body and paint, glass, inspections or towing',
      'Estimated revenue, employees and payroll at each shop',
      'Most customer cars held at each location at once, and whether they stay inside overnight',
      'Value of tools, lifts and equipment at the new shop, and any lender or lessor',
      'The new lease’s insurance section, and your current declarations pages and renewal dates',
      'Any claims in the last three years, or “new location, no history”'
    ],
    emailSubject: 'Insurance for a second auto repair shop location',
    note: 'General information only, not legal advice, a quote or a coverage determination. Registration and workers’ comp rules summarized here reflect sections 559.904 and 440.02, Florida Statutes, as of December 2026; confirm current requirements with FDACS and the Division of Workers’ Compensation. Policy wording differs by insurer. Eligibility, pricing and terms are set by the insurer.'
  },
  homeCareWc: {
    kind: 'article',
    segment: 'homeCare',
    group: 'homecare',
    date: '2026-12-06',
    parent: 'homeCare',
    path: '/guides/workers-comp-for-caregivers-florida',
    eyebrow: 'HOME CARE AGENCY INSURANCE',
    title: 'Workers’ Comp for Caregivers in Florida: W-2, 1099 and the Four-Employee Rule',
    metaTitle: 'Workers’ Comp for Home Care Caregivers in Florida: W-2 vs 1099',
    description: 'When a Florida home care or home health agency must carry workers’ compensation, how part-time caregivers count toward the four-employee rule, when a caregiver can be an independent contractor, how nurse registries differ under section 400.506, and what auditors look for.',
    lead: 'Lifting, transfers and driving between visits make caregiving one of the higher-injury jobs in health care. Whether your agency must carry workers’ comp depends on how many employees you have and whether your caregivers are truly employees. Getting that wrong usually shows up at the worst time: after an injury, or at audit.',
    sections: [
      { h: 'The four-employee rule', p: [
        'Under section 440.02, Florida Statutes, a business outside construction generally must carry workers’ compensation once it has four or more employees. Part-time caregivers count the same as full-time ones, so an agency with one office manager and three part-time aides is usually already there.',
        'Corporate officers of a non-construction business can elect an exemption for themselves, but caregivers can’t be exempted. Most home care franchise agreements, and many referral contracts, require workers’ comp regardless of headcount.'
      ], link: 'homeCareFranchise' },
      { h: 'W-2 or 1099: who decides', p: [
        'Calling a caregiver a contractor doesn’t make them one. For workers’ comp, section 440.02 sets out criteria for an independent contractor outside construction, and at least four generally have to be met. In short, the worker:'
      ], list: [
        'Runs a separate business with their own equipment or vehicle',
        'Has a federal employer identification number, unless a sole proprietor not required to have one',
        'Is paid through a business entity, not as an individual',
        'Keeps business bank accounts for business expenses',
        'Can work for others without an employment application',
        'Is paid by the job or by bid, not by the hour'
      ] },
      { h: 'Where agencies get caught', p: [
        'A typical caregiver is paid hourly, follows a care plan the agency writes, is supervised and trained by the agency, and has no business entity. That usually reads as an employee. If one of them is hurt lifting a client, the claim can land on the agency even if a 1099 was issued, and the payroll can be added at the workers’ comp audit.'
      ] },
      { h: 'Nurse registries are different', p: [
        'Section 400.506 treats caregivers referred by a licensed nurse registry as independent contractors, not employees of the registry, and says the registry may not monitor, supervise, manage or train them. The registry must tell clients that status in writing.',
        'That rule applies to nurse registries, not to home health agencies or companion and homemaker providers. A registry that starts scheduling, supervising or training its caregivers can blur the line. Registries still carry their own liability coverage, and many are asked about workers’ comp by referral sources.'
      ] },
      { h: 'How the premium works', list: [
        'Payroll divided by 100, times the rate for the class code that fits your caregivers’ work',
        'Office and clerical staff are usually rated separately, at a lower rate, when they don’t do field work',
        'An experience modifier applies once the agency is large enough, based on your claims history',
        'The policy is priced on estimated payroll and trued up at audit, so report new hires and growth as you go'
      ] },
      { h: 'Keeping claims and audits in check', list: [
        'Train every caregiver on safe transfers and use of gait belts and lifts',
        'Report injuries the same day and have a light-duty plan',
        'Keep payroll records split by job type',
        'Keep certificates of insurance on file for any true contractors you use',
        'Consider pay-as-you-go billing, which follows each payroll and avoids a large audit bill'
      ] },
      { h: 'How Coast & Marsh helps', p: [
        'We look at how your caregivers are actually hired, paid and supervised, put your workers’ comp in front of our carriers alongside the rest of the C&M Caregiver Package, and keep the payroll estimate close so audit isn’t a surprise. If the standard market declines a new agency, we also look at employee leasing options.'
      ], link: 'homeCare' }
    ],
    faqs: [
      ['Does a home care agency need workers’ comp in Florida?', 'Generally yes once it has four or more employees, counting part-time caregivers. Franchise agreements and many referral contracts require it sooner.'],
      ['Can I pay caregivers as 1099 contractors to avoid workers’ comp?', 'Usually not safely. Florida law looks at how the work is actually done. Hourly pay, an agency-written care plan, and agency supervision and training generally point to an employee, whatever the tax form says.'],
      ['Are nurse registry caregivers independent contractors?', 'Section 400.506, Florida Statutes, treats caregivers referred by a licensed nurse registry as independent contractors rather than registry employees. That rule doesn’t apply to home health agencies or companion and homemaker providers.'],
      ['Do part-time caregivers count toward the four-employee rule?', 'Yes. Part-time employees count the same as full-time employees.'],
      ['Can I exempt myself as the agency owner?', 'Corporate officers of a non-construction business can usually elect an exemption for themselves through the Division of Workers’ Compensation. Caregivers and other employees can’t be exempted.'],
      ['What happens at a workers’ comp audit?', 'The insurer compares your actual payroll to the estimate and bills or refunds the difference. Payments to workers it treats as employees, including some paid on a 1099, can be added.']
    ],
    related: ['homeCare', 'homeCareAhca', 'homeCareFranchise', 'homeCareAuto'],
    cta: { ...HOMECARE_CTA, title: 'Not sure your caregivers are set up right?', text: 'Tell us your caregiver count, how they’re paid and your services, and we’ll quote workers’ comp with the rest of your package. Or call or text 904-988-5026.' },
    emailItems: EMAIL_QUOTE_HOME_CARE,
    emailSubject: 'Workers’ comp for my home care agency',
    note: 'General information only, not legal or tax advice, a quote or a coverage determination. Rules summarized here reflect sections 440.02 and 400.506, Florida Statutes, as of December 2026; confirm your situation with the Division of Workers’ Compensation or an attorney. Eligibility, pricing and terms are set by the insurer.'
  },
  homeCareFlGuidelines: {
    kind: 'article',
    segment: 'homeCare',
    group: 'homecare',
    date: '2026-12-18',
    parent: 'homeCare',
    path: '/guides/florida-home-care-insurance-requirements',
    eyebrow: 'HOME CARE AGENCY INSURANCE',
    title: 'Florida Home Care Insurance Requirements: Home Health, Nurse Registry and Companion Care',
    metaTitle: 'Florida Home Care Insurance Requirements by License Type (2026)',
    description: 'What Florida law requires a home health agency, a nurse registry and a companion or homemaker provider to carry, what it doesn’t, and what contracts and referral sources usually ask for instead. Based on Chapter 400, Part III, Florida Statutes (2026).',
    lead: 'Florida regulates home care in three ways: home health agencies are licensed, nurse registries are licensed, and companion and homemaker providers register with AHCA. Only one of the three has an insurance minimum written into its statute. The other two still get asked for proof of insurance, just by clients, contracts and referral sources instead of the state. Here is how it breaks down, and what to have in place before someone asks for a certificate.',
    sections: [
      { h: 'Which type of provider are you?', grid: [
        ['Home health agency (licensed)', 'Provides home health services such as skilled nursing, therapy and home health aide care. Licensed by AHCA under section 400.471, Florida Statutes.'],
        ['Nurse registry (licensed)', 'Refers nurses, certified nursing assistants, home health aides, companions and homemakers to clients as independent contractors. Licensed by AHCA under section 400.506.'],
        ['Companion or homemaker provider (registered)', 'Provides companionship, sitting, housekeeping, meal preparation and errands, but not home health services. Registers with AHCA under section 400.509. Under the definitions in section 400.462, a companion or homemaker may not provide hands-on personal care.']
      ] },
      { h: 'What the statutes require, side by side', grid: [
        ['Home health agency', 'Malpractice insurance and liability insurance of at least $250,000 per claim, with proof sent to AHCA with the initial license application and with every renewal (section 400.471(3)).'],
        ['Nurse registry', 'Section 400.506 sets no dollar insurance minimum that we found. Referred caregivers are treated as independent contractors, not employees of the registry (section 400.506(6)(d)). Confirm with AHCA whether its nurse registry rules add a requirement for your situation.'],
        ['Companion or homemaker', 'Section 400.509 sets no insurance or bond requirement that we found. Registrants must verify the work history of people who go into clients’ homes. Confirm current requirements with AHCA.'],
        ['All three', 'Level 2 background screening for employees and contractors (section 400.512). Workers’ comp under Chapter 440 once you have four or more employees, counting part-time staff.']
      ], link: 'homeCareAhca' },
      { h: 'Home health: insurance comes before the license', p: [
        'Because proof of coverage goes in with the initial license application, a new home health agency has to buy professional and general liability before it is licensed and before it has any revenue or claims history. Plan for it: underwriters will ask about the owners’ clinical and management experience, the services you plan to offer, projected visits or revenue, and your hiring and supervision procedures.',
        'The $250,000 per claim figure is the licensing floor. Most agencies carry more because the contracts they want to sign ask for more.'
      ], link: 'startupNoHistory' },
      { h: 'No state minimum doesn’t mean no insurance', p: [
        'Nurse registries and companion and homemaker providers aren’t held to a statutory dollar limit, but the people who send them work usually set one. Before you buy, collect the insurance language from each of these and buy to the highest requirement:'
      ], list: [
        'Franchise agreements and operations manuals',
        'Medicaid managed care plans, VA community care and other payer contracts',
        'Hospitals, senior living communities and referral partners',
        'Office leases',
        'Private-pay clients or families who ask for a certificate'
      ] },
      { h: 'Coverage Florida home care providers usually carry', grid: [
        ['General and professional liability', 'Injury or damage in a client’s home, and claims about the care itself. A companion or homemaker provider still needs professional liability, since a fall during a visit is often alleged to be a care failure.'],
        ['Abuse and molestation', 'Often excluded or sublimited on general liability, so it has to be added on purpose.'],
        ['Hired and non-owned auto', 'Covers the agency’s liability when caregivers drive their own cars for work, including running errands or driving clients.'],
        ['Workers’ compensation', 'Required under Chapter 440 once you reach four employees outside construction; franchise agreements often require it sooner.'],
        ['Client theft (third-party crime) bond', 'Pays when a caregiver steals from a client. Not the same thing as a license or surety bond.'],
        ['Cyber', 'Client health and payment records make home care a target, and many contracts now ask for it.']
      ], link: 'homeCareAbuse' },
      { h: 'Nurse registries: the independent contractor question', p: [
        'Section 400.506 deems a referred caregiver an independent contractor, not an employee of the registry, and requires the registry to tell the client so. Because the statute says that applies “under any chapter,” registries generally don’t carry workers’ comp for referred caregivers; confirm your setup with an attorney or the Division of Workers’ Compensation. It also means the caregiver’s own insurance, and the registry’s own liability coverage for its referral and screening work, both matter. A registry that starts supervising, scheduling like an employer or training its caregivers can blur that line.'
      ], link: 'homeCareWc' },
      { h: 'Changing what you offer? Tell your insurer first', p: [
        'Companions and homemakers may not provide hands-on personal care under Florida’s definitions. If you plan to add bathing, dressing, transfers or other personal care, talk to AHCA about which license fits first, and tell your agent before the first visit. Policies are rated on the services you described, and a claim from a service you didn’t disclose is where coverage disputes start.'
      ] },
      { h: 'Need proof of insurance by a date?', steps: [
        ['Day 1', 'Send us your entity name, services, counties, start date and any contract or license requirement. New with no history is fine.'],
        ['Next', 'We put your coverage in front of our carriers and come back with options and what each one needs to bind.'],
        ['Before your deadline', 'Bind, get the certificate, and send it to AHCA, the franchisor or the referral source that asked for it.']
      ] }
    ],
    faqs: [
      ['Does Florida require insurance for a home care agency?', 'It depends on the license. A licensed home health agency must carry malpractice and liability insurance of at least $250,000 per claim and send proof to AHCA (section 400.471(3), Florida Statutes). Sections 400.506 (nurse registries) and 400.509 (companion and homemaker providers) set no dollar insurance minimum that we found; confirm with AHCA.'],
      ['Do companion and homemaker services need liability insurance in Florida?', 'Section 400.509 doesn’t set an insurance requirement, but franchise agreements, payer contracts, referral partners and many private clients ask for general and professional liability, and often abuse and molestation and a client theft bond.'],
      ['Do nurse registries need insurance in Florida?', 'Section 400.506 doesn’t set a dollar insurance minimum that we found. Most registries carry their own general and professional liability because referral sources and contracts require it. Confirm current AHCA rules for your registry.'],
      ['Do I need insurance before AHCA issues a home health license?', 'Yes. Section 400.471(3) requires proof of coverage with the initial license application, so the policy has to be in place before licensure.'],
      ['Can a companion agency provide personal care?', 'Florida’s definitions in section 400.462 say a companion or homemaker may not provide hands-on personal care. Talk to AHCA about licensure before adding it, and tell your insurer.'],
      ['When does a Florida home care business need workers’ comp?', 'Outside construction, generally once it has four or more employees, including part-time caregivers. Franchise agreements and contracts often require it sooner.']
    ],
    related: ['homeCarePackageFl', 'homeCare', 'homeCareTxGuidelines', 'homeCareAlGuidelines', 'homeCareAhca', 'homeCareWc', 'homeCareAbuse', 'homeCareAuto', 'homeCareFranchise'],
    cta: { ...HOMECARE_CTA, title: 'Need a certificate for AHCA, a franchisor or a contract?', text: 'Tell us your license type, services and deadline, and we’ll put your coverage in front of our carriers. Or call or text 904-988-5026.' },
    emailItems: EMAIL_QUOTE_HOME_CARE,
    emailSubject: 'Home care insurance quote (Florida)',
    note: 'General information only, not legal advice, a quote or a coverage determination. Statute references reflect the 2026 Florida Statutes (sections 400.462, 400.471, 400.506, 400.509, 400.512 and Chapter 440) as read in December 2026; AHCA rules may add requirements, so confirm with AHCA. Eligibility, pricing and terms are set by the insurer.'
  },
  homeCareGaGuide: {
    kind: 'article',
    segment: 'homeCare',
    group: 'homecare',
    noEmailQuote: true,
    date: '2026-12-28',
    parent: 'homeCare',
    path: '/guides/georgia-home-care-agency-insurance-guide',
    eyebrow: 'HOME CARE AGENCY INSURANCE',
    title: 'Georgia Home Care Agency Insurance Guide: Private Home Care Licensing, Bonding and What Agencies Carry',
    metaTitle: 'Georgia Private Home Care Provider Insurance Guide (DCH Rules)',
    description: 'A general guide to insurance for Georgia private home care providers: what the Department of Community Health’s rules (Chapter 111-8-65) license, the employee bonding rule for staff with access to client funds, the transportation insurance rule, contractors, background checks, workers’ comp at three employees, and the coverage agencies usually carry.',
    lead: 'Georgia licenses non-medical and personal care agencies as private home care providers through the Department of Community Health (DCH), Healthcare Facility Regulation. The rules don’t set a liability insurance minimum that we found, but they do have two insurance-related rules Georgia owners should know: bonding for staff who handle client money, and auto insurance when you drive clients.',
    sections: [
      { h: 'Who needs a private home care provider license', p: [
        'Under Rule 111-8-65-.05, a private home care provider may not operate without a license from DCH, and each separate office location is licensed separately. The rules define three kinds of services (Rule 111-8-65-.03):'
      ], grid: [
        ['Companion or sitter tasks', 'Transport and escort, meal preparation and serving, and essential household cleaning and safety tasks for elderly, disabled or recovering clients.'],
        ['Personal care tasks', 'Help with bathing, toileting, grooming, shaving, dental care, dressing and eating, and related tasks such as mobility help.'],
        ['Nursing services', 'Only a licensed RN or LPN may provide them.']
      ], list: [
        'The rules don’t apply to an individual who provides care directly with no employees, agents or contractors (Rule 111-8-65-.07)',
        'Licensed home health agencies are regulated separately and need a certificate of need; a private home care provider generally does not (Rule 111-8-65-.07(2))'
      ] },
      { h: 'Georgia’s bonding rule', p: [
        'Employees who have unlimited access to a client’s personal funds for home management must be bonded through the provider (Rule 111-8-65-.03(g)), and the bonding documentation goes in the employee’s personnel file (Rule 111-8-65-.09(4)(c)9). That is a state rule, not just a contract term, so if your caregivers pay bills, shop or manage household money for clients, ask how your bond is written and who it covers.'
      ], link: 'homeCareAbuse' },
      { h: 'Driving clients', p: [
        'If your staff transport clients, Rule 111-8-65-.03(s) says the provider must either get a client waiver of damage claims or make reasonable efforts to ensure there is current auto insurance with medical coverage for the client. Caregivers usually drive their own cars, so the agency’s own exposure is typically handled with hired and non-owned auto coverage, and the caregiver’s personal auto policy comes first.'
      ], link: 'homeCareAuto' },
      { h: 'Contractors and background checks', list: [
        'Independent contractors are allowed, but the arrangement must be in writing, the contractor must meet the rules and be qualified, and a provider supervisor must oversee the services (Rule 111-8-65-.09(7))',
        'Owners complete criminal background checks before a new license is issued (Rule 111-8-65-.05(1)(b)), and administrators and direct-access staff need satisfactory fingerprint checks (Rule 111-8-65-.09)',
        'Ask your insurer in writing whether contracted caregivers are covered under the agency’s policy'
      ] },
      { h: 'Workers’ comp starts at three employees', p: [
        'Georgia’s State Board of Workers’ Compensation says a business that regularly employs three or more people must provide workers’ compensation, counting regular part-time workers and, for corporations and LLCs, officers and members.'
      ], link: 'homeCareWcGa' },
      { h: 'Coverage Georgia agencies usually carry', grid: [
        ['General and professional liability', 'Injury or damage in a client’s home, and claims about the care itself, such as a fall during a transfer.'],
        ['Abuse and molestation', 'Often excluded or sublimited on general liability, so it has to be added on purpose.'],
        ['Employee dishonesty or client theft bond', 'Georgia requires bonding for staff with unlimited access to client funds; many agencies bond all caregivers.'],
        ['Hired and non-owned auto', 'The agency’s liability when caregivers drive their own cars for work.'],
        ['Workers’ comp', 'Required at three or more employees, and often required by franchise agreements and payers sooner.']
      ] }
    ],
    faqs: [
      ['Does Georgia require liability insurance for a private home care license?', 'We did not find a liability insurance minimum in Georgia’s private home care provider rules (Chapter 111-8-65). Confirm with DCH Healthcare Facility Regulation, and check your payer, franchise and referral contracts, which usually set requirements.'],
      ['Do Georgia home care caregivers need to be bonded?', 'Employees with unlimited access to a client’s personal funds for home management must be bonded through the provider (Rule 111-8-65-.03(g)).'],
      ['Do I need a license for companion or sitter services in Georgia?', 'Companion or sitter tasks are one of the service types in the private home care provider rules, so an agency providing them generally needs a license. An individual working alone with no employees or contractors is outside the rules. Confirm with DCH.'],
      ['When is workers’ comp required for a Georgia home care agency?', 'When the business regularly employs three or more people, counting regular part-time workers and corporate officers or LLC members, according to the State Board of Workers’ Compensation.']
    ],
    related: ['homeCare', 'homeCareAbuse', 'homeCareAuto', 'homeCareFranchise', 'homeCareWc'],
    cta: { short: 'Home care insurance', label: 'See home care agency insurance', href: '/home-care-agency-insurance', title: 'Also run an agency in Florida, Texas or Alabama?', text: 'Coast & Marsh places home care coverage in Florida, Texas and Alabama. Call or text 904-988-5026 with questions.' },
    note: 'General information only, not legal advice, a quote or a coverage determination. References reflect Georgia DCH Rules for Private Home Care Providers (Chapter 111-8-65) and State Board of Workers’ Compensation guidance as read in December 2026; confirm current requirements with DCH Healthcare Facility Regulation and the State Board.'
  },
  homeCareWcGa: {
    kind: 'article',
    segment: 'homeCare',
    group: 'homecare',
    noEmailQuote: true,
    date: '2026-12-28',
    parent: 'homeCareGaGuide',
    path: '/guides/georgia-workers-comp-home-care-agencies',
    eyebrow: 'HOME CARE AGENCY INSURANCE',
    title: 'Georgia Workers’ Comp for Home Care Agencies: The Three-Employee Rule, Part-Time Caregivers and Officers',
    metaTitle: 'Georgia Workers’ Comp for Home Care Agencies (3-Employee Rule)',
    description: 'A general guide to when a Georgia home care agency must carry workers’ comp: the three-employee rule, why regular part-time caregivers and weekend staff count, how corporate officers and LLC members count, officer waivers on Form WC-10, sole proprietors, and contracted caregivers.',
    lead: 'Georgia’s workers’ comp threshold is lower than many owners expect: three employees, and part-time caregivers count. For a home care agency that adds weekend and fill-in staff quickly, the requirement can arrive with the third hire.',
    sections: [
      { h: 'The three-employee rule', p: [
        'The State Board of Workers’ Compensation says a Georgia business that regularly employs three or more people must provide workers’ compensation benefits.'
      ], list: [
        'Part-time workers count when they are a regular part of how the business operates, such as weekend-only staff or seasonal hires brought on each year',
        'For corporations and LLCs, officers and members count toward the three',
        'Sole proprietors and partners are employers, not employees, but can elect coverage by notifying their insurer in writing'
      ] },
      { h: 'Officer and member waivers', p: [
        'Up to five corporate officers or LLC members can waive their own coverage by filing Form WC-10 with the insurer, according to the State Board. The waiver removes that person from coverage, but it does not reduce the employee count. An agency with two owner-officers and one caregiver is still at three.'
      ] },
      { h: 'Counting caregivers the way the Board does', grid: [
        ['Weekend and fill-in caregivers', 'Count them if they are a regular part of your schedule, even at a few hours a week.'],
        ['Owners who work cases', 'In an LLC or corporation, owners count as members or officers.'],
        ['Contracted caregivers', 'Georgia’s private home care rules allow contractors under a written agreement with provider supervision (Rule 111-8-65-.09(7)). Whether a caregiver is truly a contractor for workers’ comp is a separate question; ask the State Board or an attorney before leaving anyone out of your count.']
      ] },
      { h: 'Why agencies often carry it before three', list: [
        'Franchise agreements and payer contracts commonly require it from the first employee',
        'Lifts, transfers and driving make caregiver injuries common, and a single claim can be expensive',
        'Your general liability policy almost always excludes injury to your own employees'
      ], link: 'homeCareWc' },
      { h: 'Where to confirm', p: [
        'Confirm your situation with the Georgia State Board of Workers’ Compensation. For licensing, bonding and the other coverage Georgia agencies usually carry, see the Georgia home care agency guide.'
      ], link: 'homeCareGaGuide' }
    ],
    faqs: [
      ['How many employees before workers’ comp is required in Georgia?', 'Three. The State Board of Workers’ Compensation says a business that regularly employs three or more people must provide workers’ compensation.'],
      ['Do part-time caregivers count in Georgia?', 'Yes, when they are a regular part of how the business operates, such as weekend-only staff.'],
      ['Do LLC members count toward Georgia’s three-employee rule?', 'Yes. For corporations and LLCs, officers and members count toward the three, even if they waive their own coverage on Form WC-10.'],
      ['Can a Georgia sole proprietor get workers’ comp?', 'Yes. Sole proprietors and partners are treated as employers, but can elect coverage by notifying their insurer in writing.']
    ],
    related: ['homeCareGaGuide', 'homeCareWc', 'homeCare', 'homeCareAuto'],
    cta: { short: 'Home care insurance', label: 'See home care agency insurance', href: '/home-care-agency-insurance', title: 'Also run an agency in Florida, Texas or Alabama?', text: 'Coast & Marsh places home care coverage in Florida, Texas and Alabama. Call or text 904-988-5026 with questions.' },
    note: 'General information only, not legal advice, a quote or a coverage determination. References reflect Georgia State Board of Workers’ Compensation guidance and DCH Rule 111-8-65-.09 as read in December 2026; confirm with the State Board.'
  },
  homeCarePackageFl: {
    kind: 'article',
    segment: 'homeCare',
    group: 'homecare',
    date: '2026-12-22',
    parent: 'homeCare',
    path: '/guides/florida-home-aide-business-insurance-package',
    eyebrow: 'HOME CARE AGENCY INSURANCE',
    title: 'Starting a Home Aide Business in Florida: The Insurance Package (Liability, Abuse Coverage, Bond and Workers’ Comp)',
    metaTitle: 'Insurance Package for a New Florida Home Aide Business (2026)',
    description: 'The three pieces a new Florida home aide, companion or home care business usually buys together: one liability policy with general, professional and abuse and molestation coverage, a client theft bond, and workers’ comp. What each covers, what Florida requires by license type, and what underwriters ask a startup.',
    lead: 'Most new home aide businesses in Florida end up needing the same three things before the first client: a liability policy that includes abuse and molestation coverage, a bond that protects clients from theft, and workers’ comp once the team grows. Buying them as one package from one agent means one set of answers, matching certificates and one contact when a client or referral source asks for proof. Here is what goes in the package, what Florida actually requires, and what to have ready.',
    sections: [
      { h: 'The package at a glance', grid: [
        ['1. Liability: general, professional and abuse', 'One policy written for home care that combines general liability (injury or damage in a client’s home), professional liability (claims about the care itself, such as a fall during a transfer) and abuse and molestation coverage. Hired and non-owned auto can often be added for caregivers who drive their own cars for work.'],
        ['2. Client theft bond', 'Pays a client when a caregiver steals from them. Families and referral sources ask for it, and franchise agreements often name an amount. It isn’t a license bond: we found no Florida bond requirement for companion, homemaker, nurse registry or home health agency licensing.'],
        ['3. Workers’ compensation', 'Covers caregivers hurt on the job, which in home care usually means lifting and transfers. Florida requires it once you have four employees outside construction, counting part-time caregivers.']
      ] },
      { h: 'What Florida requires, by license type', p: [
        'What the state requires depends on how you are licensed or registered with AHCA. Our Florida guide by license type covers it in full. The short version for a new business:'
      ], list: [
        'Companion or homemaker provider registered under section 400.509: no state insurance or bond minimum that we found',
        'Nurse registry licensed under section 400.506: no dollar insurance minimum that we found',
        'Home health agency licensed under section 400.471: malpractice and liability insurance of at least $250,000 per claim, with proof sent to AHCA with the initial application and every renewal',
        'All three: Level 2 background screening (section 400.512) and workers’ comp under Chapter 440 at four or more employees'
      ], link: 'homeCareFlGuidelines' },
      { h: 'Why the liability policy needs all three parts', p: [
        'A standard general liability policy is built for slips and property damage. Home care claims usually allege something about the care: a client fell while a caregiver was helping them, a reminder was missed, or a caregiver is accused of mistreating a client. Those claims fall to professional liability and abuse and molestation coverage, which general liability alone often excludes or caps at a small sublimit.',
        'Ask to see in writing that abuse and molestation is included and at what limit, and that professional liability is rated for the services you actually offer. Companions and homemakers may not provide hands-on personal care under section 400.462, so talk to AHCA and your agent before you add it.'
      ], link: 'homeCareAbuse' },
      { h: 'The bond: what it is and what it isn’t', p: [
        'A client theft bond, sometimes called a home care or fidelity bond, pays a client for money or property a caregiver steals. It is written by a surety company, separately from the liability policy, and amounts such as $10,000 or $25,000 are common; a franchise agreement or contract may set the amount. Bond terms differ on what proof of theft is needed before a claim is paid, so read that part.',
        'It doesn’t pay for injuries, and it doesn’t guarantee that the business follows state rules. In home care the bond is about client trust and contracts, not the license.'
      ] },
      { h: 'Workers’ comp for a new Florida home care business', p: [
        'Under section 440.02, Florida Statutes, a business outside construction generally must carry workers’ comp once it has four or more employees. Part-time caregivers count the same as full-time ones, so a small agency can get there quickly. Owners who are corporate officers of a non-construction business can elect an exemption for themselves through the Division of Workers’ Compensation; caregivers can’t be exempted.',
        'Below four employees it is still worth pricing, because franchise agreements, referral partners and payers often require it, and a caregiver’s back injury can turn into a claim against the agency. Paying caregivers on a 1099 doesn’t settle the question; how the work is supervised and paid does.'
      ], link: 'homeCareWc' },
      { h: 'What underwriters ask a new home care business', list: [
        'Your license or registration type, and the services you will and won’t offer',
        'Counties served and expected start date',
        'Number of caregivers, W-2 or 1099, and estimated first-year payroll',
        'Projected first-year revenue or visits',
        'The owners’ background in care or management',
        'How you screen, train and supervise caregivers',
        'Whether caregivers drive clients or run errands in their own cars',
        'Any franchise, payer or referral contract, with its insurance section'
      ], link: 'startupNoHistory' },
      { h: 'Add later, when things change', grid: [
        ['Hired and non-owned auto', 'When caregivers start driving clients or running errands, if it isn’t on the liability policy from day one.'],
        ['Higher limits or an umbrella', 'When a payer, franchisor or referral partner asks for more than the base limits.'],
        ['Cyber', 'When you keep client health or payment records electronically, or a contract asks for it.'],
        ['Employment practices liability', 'As the team grows and you hire, discipline and let go of more caregivers.']
      ], link: 'homeCareAuto' },
      { h: 'How to get the package in place', steps: [
        ['First', 'Send us your entity name, license or registration type, services, counties, start date, caregiver count and any contract that sets an insurance requirement. New with no history is fine.'],
        ['Next', 'We put the liability, bond and workers’ comp in front of our carriers together and come back with one package, and what each piece needs to bind.'],
        ['Before your first client', 'Bind, get the certificates, and send them to AHCA, the franchisor or the referral source that asked.']
      ] },
      { h: 'How Coast & Marsh helps', p: [
        'Coast & Marsh is an independent agency in Ponte Vedra Beach. We build the C&M Caregiver Package around your services and contracts, keep one contact for all three pieces, and work with new agencies across Florida by phone and email.'
      ], link: 'homeCare' }
    ],
    faqs: [
      ['What insurance does a new home aide business need in Florida?', 'Most start with one liability policy that combines general liability, professional liability and abuse and molestation coverage, plus a client theft bond, and add workers’ comp at four employees or sooner if a contract asks. A licensed home health agency must also show AHCA at least $250,000 per claim (section 400.471(3), Florida Statutes).'],
      ['Does Florida require a bond for a home care business?', 'We found no bond requirement in sections 400.471, 400.506 or 400.509, Florida Statutes. The client theft bond most agencies carry is asked for by clients, franchisors and referral partners, not the state. Confirm with AHCA.'],
      ['Does general liability cover abuse and molestation claims?', 'Often not, or only at a small sublimit. In home care it should be added on purpose and shown in writing with its limit.'],
      ['When does a Florida home care startup need workers’ comp?', 'Generally at four or more employees outside construction, counting part-time caregivers (section 440.02). Owners who are corporate officers can elect an exemption for themselves. Contracts often require coverage sooner.'],
      ['Can I buy the package before I have clients or a license?', 'Yes. New home care businesses with no loss history can be written, and a home health agency has to, since proof of coverage goes in with the license application.']
    ],
    related: ['homeCareFlGuidelines', 'homeCareWc', 'homeCareAbuse', 'homeCareAuto', 'homeCareFranchise', 'startupNoHistory', 'homeCare'],
    cta: { ...HOMECARE_CTA, title: 'Starting a home aide business in Florida?', text: 'Tell us your license type, services, caregiver count and start date, and we’ll put the liability, bond and workers’ comp in front of our carriers as one package. Or call or text 904-988-5026.' },
    emailItems: EMAIL_QUOTE_HOME_CARE,
    emailSubject: 'New home care business insurance package (Florida)',
    note: 'General information only, not legal advice, a quote or a coverage determination. Statute references reflect the 2026 Florida Statutes (sections 400.462, 400.471, 400.506, 400.509, 400.512 and 440.02) as read in December 2026; AHCA rules and your contracts may add requirements, so confirm with AHCA and the Division of Workers’ Compensation. Bond terms and amounts vary. Eligibility, pricing and terms are set by the insurer or surety.'
  },
  homeCarePaGuide: {
    kind: 'article',
    segment: 'homeCare',
    group: 'homecare',
    noEmailQuote: true,
    date: '2026-12-28',
    parent: 'homeCare',
    path: '/guides/pennsylvania-home-care-agency-insurance-guide',
    eyebrow: 'HOME CARE AGENCY INSURANCE',
    title: 'Pennsylvania Home Care Agency Insurance Guide: Licensing, the Worker Status Disclosure and Workers’ Comp',
    metaTitle: 'Pennsylvania Home Care Agency Insurance Guide (28 Pa. Code 611)',
    description: 'A general guide to insurance for Pennsylvania home care agencies and registries: what the Department of Health licenses under 28 Pa. Code Chapter 611, the disclosure every client gets about worker status and liability insurance, background and child abuse clearances, workers’ comp from the first employee, and the coverage agencies usually carry.',
    lead: 'Pennsylvania licenses non-medical home care through the Department of Health under 28 Pa. Code Chapter 611, and it is one of the few states that makes the business tell every client, in writing, whether it carries liability insurance covering the worker. Workers’ comp is required from the first employee.',
    sections: [
      { h: 'Agency or registry: Pennsylvania licenses both', grid: [
        ['Home care agency', 'Supplies, arranges or schedules its own employees to provide home care services for a fee (28 Pa. Code section 611.5).'],
        ['Home care registry', 'Supplies, arranges or refers independent contractors for a fee.'],
        ['Home health agency', 'Skilled home health care is licensed separately under Chapter 601.']
      ], list: [
        'Operating or advertising an agency or registry requires a Department of Health license, and each physical location needs its own license (section 611.2)',
        'The Department inspects before initial licensing and renewal'
      ], link: 'homeCareRegistryPa' },
      { h: 'The disclosure that puts insurance on paper', p: [
        'Before services begin, an agency or registry must give the client a packet that includes a disclosure of whether the worker is an employee or an independent contractor, and the tax, insurance and other responsibilities that follow (section 611.57(c)). The Department’s Direct Care Worker Status Form, which goes in the licensure application, also has the business state whether it does or does not carry general and professional liability insurance covering the worker.',
        'That means your coverage, or the lack of it, is disclosed to every client. If the form says you carry it, make sure your policy actually covers each worker you send, including contractors if you are a registry.'
      ] },
      { h: 'Screening rules underwriters ask about', list: [
        'Criminal history reports for direct care workers, office staff and owners, obtained within one year before applying (section 611.52)',
        'ChildLine verification for agencies or registries serving anyone under 18 (section 611.53)',
        'Competency before assignment, through a nursing license, a competency exam or approved training, reviewed at least once a year (section 611.55)'
      ] },
      { h: 'Workers’ comp from the first employee', p: [
        'The Pennsylvania Department of Labor and Industry says any employer with at least one employee who could be injured in Pennsylvania must carry workers’ compensation, counting part-time, limited-hour and family workers, unless every employee falls under an exclusion. Noncompliance can lead to criminal prosecution and fines for each day without coverage.'
      ], list: [
        'Sole proprietors and general partners are excluded as workers, but their employees are not',
        'Executive officers can be excluded only with Department approval, and the ownership tests differ for S and C corporations',
        'Domestic workers who haven’t elected coverage are excluded, which matters when a client hires a caregiver directly through a registry'
      ] },
      { h: 'Coverage Pennsylvania agencies usually carry', grid: [
        ['General and professional liability', 'Injury or damage in a client’s home, and claims about the care itself. It is also what the worker status form asks about.'],
        ['Abuse and molestation', 'Often excluded or sublimited on general liability, so it has to be added on purpose.'],
        ['Workers’ comp', 'Required for agency employees from the first hire.'],
        ['Hired and non-owned auto', 'The agency’s liability when caregivers drive their own cars for work.'],
        ['Client theft bond', 'Pays a client when a caregiver steals from them; payers and franchisors often ask for it.']
      ], link: 'homeCareAbuse' }
    ],
    faqs: [
      ['Does Pennsylvania require liability insurance for a home care agency license?', 'We did not find a liability insurance requirement in 28 Pa. Code Chapter 611. The Department’s Direct Care Worker Status Form does require the agency or registry to tell clients whether it carries general and professional liability insurance covering the worker. Confirm with the Department of Health.'],
      ['What is the difference between a home care agency and a home care registry in Pennsylvania?', 'An agency supplies its own employees; a registry refers independent contractors (28 Pa. Code section 611.5). Both need a Department of Health license.'],
      ['Is workers’ comp required for a Pennsylvania home care agency?', 'Yes, from the first employee, counting part-time and family workers, unless every employee falls under an exclusion, according to the Department of Labor and Industry.'],
      ['What background checks do Pennsylvania home care workers need?', 'A criminal history report within one year before applying (section 611.52), and ChildLine verification if the agency serves anyone under 18 (section 611.53).']
    ],
    related: ['homeCare', 'homeCareAbuse', 'homeCareAuto', 'homeCareFranchise', 'homeCareWc'],
    cta: { short: 'Home care insurance', label: 'See home care agency insurance', href: '/home-care-agency-insurance', title: 'Also run an agency in Florida, Texas or Alabama?', text: 'Coast & Marsh places home care coverage in Florida, Texas and Alabama. Call or text 904-988-5026 with questions.' },
    note: 'General information only, not legal advice, a quote or a coverage determination. References reflect 28 Pa. Code Chapter 611 and the Department of Health’s Direct Care Worker Status Form, and Department of Labor and Industry workers’ comp compliance guidance, as read in December 2026; confirm current requirements with those departments.'
  },
  homeCareRegistryPa: {
    kind: 'article',
    segment: 'homeCare',
    group: 'homecare',
    noEmailQuote: true,
    date: '2026-12-28',
    parent: 'homeCarePaGuide',
    path: '/guides/pennsylvania-home-care-agency-vs-registry-insurance',
    eyebrow: 'HOME CARE AGENCY INSURANCE',
    title: 'Pennsylvania Home Care Agency vs Registry: Who Insures the Caregiver?',
    metaTitle: 'Pennsylvania Home Care Agency vs Registry: Insurance and Workers’ Comp',
    description: 'A general guide to how insurance differs between a Pennsylvania home care agency and a home care registry: who employs the caregiver, who owes taxes and workers’ comp, what the Department of Health’s Direct Care Worker Status Form tells clients, and the liability questions registries should ask their insurer.',
    lead: 'Pennsylvania is unusual: it licenses home care registries, which refer independent contractor caregivers, alongside agencies that send their own employees. The choice changes who owes taxes, who carries workers’ comp, and whether anyone’s liability policy covers the caregiver, and the state makes you spell it out for clients.',
    sections: [
      { h: 'The two models', grid: [
        ['Agency', 'Supplies, arranges or schedules its own employees (28 Pa. Code section 611.5). The agency withholds and reports taxes and carries workers’ comp for on-the-job injuries, according to the Department of Health’s Direct Care Worker Status Form.'],
        ['Registry', 'Supplies, arranges or refers independent contractors. The status form says the worker is not the registry’s employee and may be the client’s employee, the client may owe withholding and reporting taxes, and the worker has no workers’ comp coverage.']
      ] },
      { h: 'What clients are told', p: [
        'Before services begin, the agency or registry must give the client a written disclosure of the worker’s status and the resulting tax, insurance and other responsibilities (section 611.57(c)). On the Department’s form, the business also states whether it does or does not carry general and professional liability insurance covering the worker. If it doesn’t, and the worker has no workers’ comp, the form advises the client to check their homeowner’s or renter’s policy for injuries or accidents involving the worker in their home.'
      ] },
      { h: 'Liability questions for a registry', list: [
        'Does your policy cover claims against the registry for referring, screening and matching caregivers?',
        'Does it cover the contractor caregivers themselves, or only the registry? Many policies cover employees only',
        'Is abuse and molestation included, and does it extend to referred caregivers?',
        'Do you require caregivers to carry their own liability policy, and do you track their certificates?',
        'What will you check on the worker status form, and does the policy match it?'
      ], link: 'homeCareAbuse' },
      { h: 'Workers’ comp: agency vs registry', p: [
        'Pennsylvania requires workers’ comp for any employer with at least one employee who could be injured in the state, counting part-time workers (Department of Labor and Industry). An agency carries it for its caregivers. A registry’s contractors aren’t its employees, so the registry generally doesn’t cover them, but it still needs coverage for its own office staff. Domestic workers who haven’t elected coverage are excluded, which is why the status form tells registry clients the worker may have no workers’ comp.',
        'If a registry directs and controls caregivers like employees, they may be treated as employees regardless of the label. Ask an attorney or the Department of Labor and Industry before you rely on contractor status.'
      ] },
      { h: 'Screening applies either way', list: [
        'Criminal history reports for direct care workers, office staff and owners (section 611.52)',
        'ChildLine verification when serving anyone under 18 (section 611.53)',
        'Competency before assignment and at least annually (section 611.55)'
      ] },
      { h: 'Where to confirm', p: [
        'Confirm licensing questions with the Pennsylvania Department of Health and worker status questions with the Department of Labor and Industry. For the full license and coverage picture, see the Pennsylvania home care agency guide.'
      ], link: 'homeCarePaGuide' }
    ],
    faqs: [
      ['Who carries workers’ comp for a Pennsylvania home care registry caregiver?', 'Usually no one. The Department of Health’s Direct Care Worker Status Form says a registry worker is not the registry’s employee, may be the client’s employee, and has no workers’ comp coverage.'],
      ['Does a Pennsylvania registry need liability insurance?', 'We did not find a requirement in 28 Pa. Code Chapter 611, but the registry must tell clients on the worker status form whether it carries general and professional liability covering the worker. Confirm with the Department of Health.'],
      ['Can a client’s homeowner’s policy cover a registry caregiver?', 'The status form advises clients to check their homeowner’s or renter’s policy when neither liability insurance nor workers’ comp covers the worker. Coverage depends on that policy.'],
      ['Is a registry caregiver really an independent contractor?', 'Pennsylvania licenses registries on that basis, but direction and control can make a worker an employee regardless of the label. Ask an attorney or the Department of Labor and Industry.']
    ],
    related: ['homeCarePaGuide', 'homeCareAbuse', 'homeCareWc', 'homeCare'],
    cta: { short: 'Home care insurance', label: 'See home care agency insurance', href: '/home-care-agency-insurance', title: 'Also run an agency in Florida, Texas or Alabama?', text: 'Coast & Marsh places home care coverage in Florida, Texas and Alabama. Call or text 904-988-5026 with questions.' },
    note: 'General information only, not legal, tax or employment advice, a quote or a coverage determination. References reflect 28 Pa. Code Chapter 611, the Department of Health’s Direct Care Worker Status Form and Department of Labor and Industry workers’ comp guidance as read in December 2026.'
  },
  homeCareTxGuidelines: {
    kind: 'article',
    segment: 'homeCare',
    group: 'homecare',
    date: '2026-12-18',
    parent: 'homeCare',
    path: '/guides/texas-home-care-insurance-requirements',
    eyebrow: 'HOME CARE AGENCY INSURANCE',
    title: 'Texas Home Care Insurance Requirements: HCSSA Licensing, Workers’ Comp and What Contracts Ask For',
    metaTitle: 'Texas Home Care Agency (HCSSA) Insurance Requirements (2026)',
    description: 'What Texas law requires a home and community support services agency (HCSSA) to carry, what it doesn’t, how workers’ comp works in a state where it is optional, and what payers and referral partners usually ask for. Based on Texas Health and Safety Code Chapter 142 and Labor Code Chapter 406.',
    lead: 'Texas licenses home care agencies as home and community support services agencies, or HCSSAs, through Texas Health and Human Services (HHSC). Chapter 142 of the Health and Safety Code doesn’t set a dollar amount of liability insurance for the license, and Texas is one of the few states where most private employers can choose not to carry workers’ comp. That makes the insurance decisions yours, and your contracts’. Here is how it fits together.',
    sections: [
      { h: 'Do you need an HCSSA license?', p: [
        'Under section 142.001, Health and Safety Code, an HCSSA is a person who provides home health, hospice, habilitation or personal assistance services for pay in a client’s residence or independent living environment. When you apply through HHSC, you pick one or more service categories, such as personal assistance services (PAS), licensed home health services, licensed and certified home health services, or hospice.'
      ], grid: [
        ['Personal assistance services (PAS)', 'Routine, ongoing help with activities of daily living, such as bathing, dressing and personal care. This is the category most non-medical home care agencies apply for.'],
        ['Home health and hospice', 'Nursing, therapy and other health services in the home, and hospice care. These categories require a supervising nurse and more training before the initial survey.'],
        ['Companion and chore only', 'Section 142.003(a)(15) exempts sitter-companion services and chore or household services that do not involve personal care. Once you add personal care, the exemption no longer fits. Confirm with HHSC before you start.']
      ] },
      { h: 'What the license requires, and what it doesn’t', p: [
        'We read all of Chapter 142 and found no requirement to carry a set amount of liability or malpractice insurance, or to post a surety bond, to get or keep an HCSSA license. An applicant must show it has sufficient financial resources to provide the services (section 142.004). HHSC’s rules in Title 26, Chapter 558 of the Texas Administrative Code set the operating standards; confirm with HHSC whether anything in those rules or your program contracts adds an insurance requirement for your situation.',
        'What the rules do require is screening: HHSC’s training for new agencies points to criminal history checks and searches of the nurse aide registry and employee misconduct registry for unlicensed staff, volunteers and contractors with client contact. Underwriters ask about exactly these procedures.'
      ] },
      { h: 'Workers’ comp is optional in Texas, with strings attached', p: [
        'Under Labor Code section 406.002, most private employers may choose whether to carry workers’ compensation. An employer that doesn’t, often called a non-subscriber, has three obligations and one big exposure:'
      ], list: [
        'Notify the Texas Department of Insurance, Division of Workers’ Compensation in writing that you don’t carry coverage (section 406.004)',
        'Tell each new hire whether you carry coverage, post a notice at work, and tell employees within 15 days if that changes (section 406.005)',
        'If an employee sues over a work injury, you can’t defend by saying the employee was partly at fault, assumed the risk, or was hurt by a co-worker (section 406.033)',
        'Lifting and transfers make caregiver back injuries common, so going without coverage puts those lawsuits squarely on the agency'
      ], link: 'homeCareWc' },
      { h: 'No state minimum doesn’t mean no insurance', p: [
        'Most Texas agencies still carry a full package, because the people who send them clients set requirements. Before you buy, collect the insurance language from each of these and buy to the highest requirement:'
      ], list: [
        'Medicaid managed care organizations and other payer contracts',
        'Franchise agreements and operations manuals',
        'Hospitals, senior living communities and referral partners',
        'Office leases',
        'Private-pay clients or families who ask for a certificate'
      ], link: 'homeCareFranchise' },
      { h: 'Coverage Texas home care agencies usually carry', grid: [
        ['General and professional liability', 'Injury or damage in a client’s home, and claims about the care itself, such as a fall during a transfer.'],
        ['Abuse and molestation', 'Often excluded or sublimited on general liability, so it has to be added on purpose.'],
        ['Hired and non-owned auto', 'Covers the agency’s liability when caregivers drive their own cars for work.'],
        ['Workers’ comp or a non-subscriber plan', 'Either a workers’ comp policy, or for non-subscribers, coverage built for the lawsuit exposure described above. Franchise agreements and some contracts require workers’ comp regardless.'],
        ['Client theft (third-party crime) bond', 'Pays when a caregiver steals from a client. Not the same as a license or surety bond.'],
        ['Cyber', 'Client health and payment records make home care a target, and many contracts ask for it.']
      ], link: 'homeCareAbuse' },
      { h: 'Need proof of insurance by a date?', steps: [
        ['First', 'Send us your entity name, HCSSA service categories, counties, start date and any contract or franchise requirement. New with no history is fine.'],
        ['Next', 'We put your coverage in front of our carriers and come back with options and what each one needs to bind.'],
        ['Before your deadline', 'Bind, get the certificate, and send it to the payer, franchisor or referral source that asked for it.']
      ] },
      { h: 'How Coast & Marsh helps in Texas', p: [
        'Coast & Marsh is an independent agency based in Florida and licensed in Texas as a nonresident agent. We work by phone and email, match coverage to your service categories and every contract that sets a requirement, and keep one contact for the whole package.'
      ], link: 'homeCare' }
    ],
    faqs: [
      ['Does Texas require liability insurance for a home care license?', 'We found no dollar insurance requirement in Chapter 142, Health and Safety Code, for an HCSSA license. Applicants must show sufficient financial resources (section 142.004). Confirm with HHSC whether its rules or your program contracts add a requirement.'],
      ['Do I need an HCSSA license for companion or sitter services in Texas?', 'Section 142.003(a)(15) exempts sitter-companion services and chore or household services that do not involve personal care. Personal care such as bathing or dressing generally falls under personal assistance services, which requires a license. Confirm with HHSC before you start.'],
      ['Is workers’ comp required for a Texas home care agency?', 'Most private employers in Texas may choose whether to carry it (Labor Code section 406.002). Employers without it must notify the Division of Workers’ Compensation and their employees, and lose key defenses if an injured employee sues (sections 406.004, 406.005 and 406.033). Franchise agreements and some contracts require it.'],
      ['What background checks do Texas HCSSAs run?', 'HHSC’s training for new agencies points to criminal history checks and searches of the nurse aide registry and employee misconduct registry for unlicensed staff, volunteers and contractors who have client contact.'],
      ['Can Coast & Marsh insure a Texas home care agency?', 'Yes. Coast & Marsh holds a Texas nonresident license and works with agencies by phone and email. Send your service categories, caregiver count, revenue and any contract requirements to get started.']
    ],
    related: ['homeCarePackageTx', 'homeCare', 'homeCareFlGuidelines', 'homeCareAlGuidelines', 'homeCareWc', 'homeCareAbuse', 'homeCareAuto', 'homeCareFranchise', 'texasHub'],
    cta: { ...HOMECARE_CTA, title: 'Need a certificate for a Texas payer, franchisor or contract?', text: 'Tell us your HCSSA service categories, caregiver count and deadline, and we’ll put your coverage in front of our carriers. Or call or text 904-988-5026.' },
    emailItems: EMAIL_QUOTE_HOME_CARE,
    emailSubject: 'Home care insurance quote (Texas)',
    note: 'General information only, not legal advice, a quote or a coverage determination. Statute references reflect Texas Health and Safety Code Chapter 142 and Labor Code Chapter 406 as read in December 2026; HHSC rules (26 TAC Chapter 558) and contracts may add requirements, so confirm with HHSC and the Texas Department of Insurance. Eligibility, pricing and terms are set by the insurer.'
  },
  homeCarePackageTx: {
    kind: 'article',
    segment: 'homeCare',
    group: 'homecare',
    date: '2026-12-22',
    parent: 'homeCare',
    path: '/guides/texas-home-aide-business-insurance-package',
    eyebrow: 'HOME CARE AGENCY INSURANCE',
    title: 'Starting a Home Aide Business in Texas: The Insurance Package (Liability, Abuse Coverage, Bond and Workers’ Comp)',
    metaTitle: 'Insurance Package for a New Texas Home Aide Business (2026)',
    description: 'The three pieces a new Texas home aide or personal assistance services (PAS) agency usually buys together: one liability policy with general, professional and abuse and molestation coverage, a client theft bond, and workers’ comp or a non-subscriber decision. What each covers, what the HCSSA license does and doesn’t require, and what underwriters ask a startup.',
    lead: 'A new Texas home aide business has two decisions Florida owners don’t: whether the work needs an HCSSA license, and whether to carry workers’ comp at all, since Texas lets most private employers opt out. The rest of the package looks the same as anywhere: a liability policy that includes abuse and molestation coverage and a bond that protects clients from theft. Here is how the package fits together in Texas, and what to have ready.',
    sections: [
      { h: 'The package at a glance', grid: [
        ['1. Liability: general, professional and abuse', 'One policy written for home care that combines general liability (injury or damage in a client’s home), professional liability (claims about the care itself, such as a fall during a transfer) and abuse and molestation coverage. Hired and non-owned auto can often be added for caregivers who drive their own cars for work.'],
        ['2. Client theft bond', 'Pays a client when a caregiver steals from them. Families, payers and franchisors ask for it. It isn’t a license bond: we found no surety bond requirement for an HCSSA license in Chapter 142, Health and Safety Code.'],
        ['3. Workers’ comp, or a deliberate decision not to', 'Texas makes workers’ comp optional for most private employers (Labor Code section 406.002). Going without it comes with notice duties and a lawsuit exposure, covered below, so decide on purpose.']
      ] },
      { h: 'Start with the license question', p: [
        'Texas licenses home care agencies as home and community support services agencies (HCSSAs) through Texas Health and Human Services (HHSC). Most new home aide businesses that help with bathing, dressing and other personal care apply for the personal assistance services (PAS) category. Sitter-companion and chore services that involve no personal care are exempt under section 142.003(a)(15), but adding personal care ends the exemption.',
        'The license matters for insurance too: policies are rated on the services you describe, and underwriters will ask for your HCSSA service categories. Our Texas guide covers the license rules in full.'
      ], link: 'homeCareTxGuidelines' },
      { h: 'What the HCSSA license does and doesn’t require', list: [
        'No dollar amount of liability or malpractice insurance that we found in Chapter 142',
        'No surety bond that we found in Chapter 142',
        'Proof of sufficient financial resources to provide the services (section 142.004)',
        'Screening of unlicensed staff, volunteers and contractors with client contact, including registry checks, per HHSC’s training for new agencies',
        'HHSC’s rules in 26 TAC Chapter 558 and your payer contracts may add requirements, so confirm with HHSC'
      ] },
      { h: 'Why the liability policy needs all three parts', p: [
        'A standard general liability policy is built for slips and property damage. Home care claims usually allege something about the care: a client fell while a caregiver was helping them, a task in the care plan was missed, or a caregiver is accused of mistreating a client. Those claims fall to professional liability and abuse and molestation coverage, which general liability alone often excludes or caps at a small sublimit.',
        'Ask to see in writing that abuse and molestation is included and at what limit, and that professional liability is rated for your HCSSA service categories.'
      ], link: 'homeCareAbuse' },
      { h: 'The bond: what it is and what it isn’t', p: [
        'A client theft bond, sometimes called a home care or fidelity bond, pays a client for money or property a caregiver steals. It is written by a surety company, separately from the liability policy, and amounts such as $10,000 or $25,000 are common; a franchise agreement or contract may set the amount. Bond terms differ on what proof of theft is needed before a claim is paid, so read that part.',
        'It doesn’t pay for injuries, and it isn’t part of the HCSSA license. In Texas home care the bond is about client trust and contracts.'
      ] },
      { h: 'Workers’ comp: subscriber or non-subscriber', p: [
        'Most Texas private employers may choose not to carry workers’ comp. An employer that opts out, a non-subscriber, has to notify the Texas Department of Insurance, Division of Workers’ Compensation in writing (section 406.004) and tell new hires and employees whether it carries coverage (section 406.005). If an injured employee sues, a non-subscriber can’t argue that the employee was partly at fault, assumed the risk or was hurt by a co-worker (section 406.033).',
        'Caregiver work means lifting and transfers, so back injuries are common. For a new agency the choice is usually between a workers’ comp policy and a non-subscriber plan built for that lawsuit exposure. Franchise agreements, managed care contracts and referral partners often require workers’ comp, which settles it.'
      ], link: 'homeCareWc' },
      { h: 'What underwriters ask a new Texas home care business', list: [
        'Your HCSSA license status and service categories, and the services you won’t offer',
        'Counties served and expected start date',
        'Number of caregivers, W-2 or 1099, and estimated first-year payroll',
        'Projected first-year revenue or visits',
        'The owners’ background in care or management',
        'How you screen, train and supervise caregivers',
        'Whether caregivers drive clients or run errands in their own cars',
        'Whether you will carry workers’ comp or be a non-subscriber',
        'Any franchise, payer or referral contract, with its insurance section'
      ], link: 'startupNoHistory' },
      { h: 'Add later, when things change', grid: [
        ['Hired and non-owned auto', 'When caregivers start driving clients or running errands, if it isn’t on the liability policy from day one.'],
        ['Higher limits or an umbrella', 'When a payer, franchisor or referral partner asks for more than the base limits.'],
        ['Cyber', 'When you keep client health or payment records electronically, or a contract asks for it.'],
        ['Employment practices liability', 'As the team grows and you hire, discipline and let go of more caregivers.']
      ], link: 'homeCareAuto' },
      { h: 'How to get the package in place', steps: [
        ['First', 'Send us your entity name, HCSSA service categories, counties, start date, caregiver count, your workers’ comp plan and any contract that sets an insurance requirement. New with no history is fine.'],
        ['Next', 'We put the liability, bond and workers’ comp in front of our carriers together and come back with one package, and what each piece needs to bind.'],
        ['Before your first client', 'Bind, get the certificates, and send them to the payer, franchisor or referral source that asked.']
      ] },
      { h: 'How Coast & Marsh helps in Texas', p: [
        'Coast & Marsh is an independent agency based in Florida and licensed in Texas as a nonresident agent. We build the C&M Caregiver Package around your service categories and contracts, keep one contact for all three pieces, and work by phone and email.'
      ], link: 'texasHub' }
    ],
    faqs: [
      ['What insurance does a new home aide business need in Texas?', 'Most start with one liability policy that combines general liability, professional liability and abuse and molestation coverage, plus a client theft bond, and decide whether to carry workers’ comp or be a non-subscriber. Contracts and franchise agreements usually set the limits.'],
      ['Does an HCSSA license require insurance or a bond?', 'We found no dollar insurance requirement and no surety bond requirement in Chapter 142, Health and Safety Code. Applicants must show sufficient financial resources (section 142.004). Confirm with HHSC whether its rules or your contracts add one.'],
      ['Do I have to carry workers’ comp for caregivers in Texas?', 'Most private employers may choose (Labor Code section 406.002). Non-subscribers must notify the Division of Workers’ Compensation and their employees, and lose key defenses if an injured employee sues (sections 406.004, 406.005 and 406.033). Contracts often require coverage.'],
      ['Does general liability cover abuse and molestation claims?', 'Often not, or only at a small sublimit. In home care it should be added on purpose and shown in writing with its limit.'],
      ['Can Coast & Marsh insure a new Texas home care agency?', 'Yes. Coast & Marsh holds a Texas nonresident license and works with new agencies by phone and email. New with no loss history is fine.']
    ],
    related: ['homeCareTxGuidelines', 'homeCareWc', 'homeCareAbuse', 'homeCareAuto', 'homeCareFranchise', 'startupNoHistory', 'texasHub', 'homeCare'],
    cta: { ...HOMECARE_CTA, title: 'Starting a home aide business in Texas?', text: 'Tell us your HCSSA service categories, caregiver count, start date and workers’ comp plan, and we’ll put the liability, bond and workers’ comp in front of our carriers as one package. Or call or text 904-988-5026.' },
    emailItems: EMAIL_QUOTE_HOME_CARE,
    emailSubject: 'New home care business insurance package (Texas)',
    note: 'General information only, not legal advice, a quote or a coverage determination. Statute references reflect Texas Health and Safety Code Chapter 142 and Labor Code Chapter 406 as read in December 2026; HHSC rules (26 TAC Chapter 558) and contracts may add requirements, so confirm with HHSC and the Texas Department of Insurance. Bond terms and amounts vary. Eligibility, pricing and terms are set by the insurer or surety.'
  },
  homeCareContractedTx: {
    kind: 'article',
    segment: 'homeCare',
    group: 'homecare',
    state: 'Texas',
    date: '2026-12-28',
    parent: 'homeCare',
    path: '/guides/texas-contracted-1099-caregivers-insurance',
    eyebrow: 'HOME CARE AGENCY INSURANCE',
    title: 'Texas Contracted (1099) Caregivers: Who Insures Them, Agency vs Individual Policies',
    metaTitle: 'Insurance for Texas 1099 Contracted Caregivers: Agency vs Individual',
    description: 'How insurance works when a Texas home care agency uses contracted (1099) caregivers: what HHSC’s HCSSA rules say about independent contractors, how the Texas Workforce Commission decides who is really an employee, whether the agency’s policy covers contractors, when caregivers need their own policy, and what workers’ comp means when the state lets you opt out.',
    lead: 'Many Texas home care agencies start with caregivers on 1099s. Texas allows HCSSAs to use independent contractors, but the agency stays responsible for them under HHSC’s rules, and a 1099 doesn’t settle who is an employee. The insurance question follows from that: whose policy answers when a contracted caregiver is blamed for a fall, a theft or an injury? Here is how it works in Texas.',
    sections: [
      { h: 'Texas lets HCSSAs use contractors, with conditions', p: [
        'HHSC’s training for new home and community support services agencies says an agency that uses independent contractors must have an enforced written contract with each one (26 TAC section 558.289). The contract should say that only the agency accepts clients, describe the services and how they are provided, and require the contractor to follow agency policies and meet the agency’s personnel qualifications.'
      ], list: [
        'The agency remains responsible for care its contractors provide, including coordination, supervision and documentation',
        'Unlicensed contractors with client contact are checked against the employee misconduct registry and nurse aide registry before they start and every year (Health and Safety Code section 253.008)',
        'Criminal history checks apply to unlicensed contractors with face-to-face client contact (26 TAC section 558.247)',
        'Abuse, neglect and exploitation reporting rules apply to contractors as well as employees'
      ], link: 'homeCareTxGuidelines' },
      { h: 'A 1099 doesn’t decide who is an employee', p: [
        'The Texas Workforce Commission says work for wages is employment unless the worker is, and will stay, free from the business’s direction or control (Texas Unemployment Compensation Act, section 201.041). The right to control counts even if you never use it. Calling someone a contractor, signing a contractor agreement or issuing a 1099 does not change the answer.',
        'Caregivers often look like employees under that test: the agency accepts the client, sets the schedule, trains the caregiver, requires its policies and care plan, and pays by the hour. HHSC’s own contract requirements push in the same direction. If a caregiver is later treated as an employee, the agency can owe back unemployment tax and interest, and an insurer may see the caregiver as part of your payroll at audit.'
      ] },
      { h: 'Does the agency’s liability policy cover contractors?', p: [
        'It depends on the policy, and this is the most common gap we see. Some home care liability policies define insured persons to include independent contractors working on the agency’s behalf. Others cover only employees and volunteers, cover the agency for its own liability but not the contractor personally, or exclude contractors unless they carry their own insurance.'
      ], list: [
        'Ask the underwriter in writing whether contracted caregivers are insureds for general liability, professional liability and abuse and molestation',
        'Disclose contractor count and contract payments on the application, not just W-2 payroll, because premium is often rated on both',
        'Check whether the policy requires contractors to carry their own coverage and name the agency as an additional insured',
        'Confirm the client theft bond covers contracted caregivers, not only employees'
      ], link: 'homeCareAbuse' },
      { h: 'Agency policy vs individual caregiver policies', grid: [
        ['Agency policy that covers contractors', 'One policy, one set of limits, and the agency controls the coverage. Simplest for clients and payers. The agency pays for it and needs the policy wording to include contractors.'],
        ['Each caregiver buys their own policy', 'Individual caregiver liability policies exist. The agency then has to collect and track certificates, check limits and expiration dates, and still needs its own policy for claims against the agency.'],
        ['Both', 'Common with larger contractor rosters: the agency carries its own liability and requires contractors to carry individual policies that list the agency. Claims about supervision, hiring and scheduling still land on the agency.']
      ] },
      { h: 'Workers’ comp when caregivers are contractors', p: [
        'Workers’ comp is optional for most private Texas employers (Labor Code section 406.002), and it covers employees, not true independent contractors. If you don’t carry it, you are a non-subscriber for any caregiver who turns out to be an employee, with notice duties to the Division of Workers’ Compensation and to employees (sections 406.004 and 406.005).',
        'An injured caregiver who is found to be an employee can sue a non-subscriber agency, and the agency can’t argue the caregiver was partly at fault, assumed the risk, or was hurt by a co-worker (section 406.033). Lifts and transfers make back injuries common, so decide this on purpose, not by default.'
      ], link: 'texasHub' },
      { h: 'If you are moving contractors to W-2', list: [
        'Tell your agent before the switch so the policy is rated on W-2 payroll and the workers’ comp decision is made before the first payroll',
        'If you carry workers’ comp, add the new employees from day one; if you don’t, file the non-subscriber notice and give each new hire written notice',
        'Update your client theft bond and liability application to the new employee count',
        'Keep the HHSC registry and criminal history checks on file for everyone with client contact'
      ] },
      { h: 'Need proof of insurance by a date?', steps: [
        ['First', 'Send us your HCSSA service categories, how many caregivers are W-2 and how many are contracted, your counties and any payer or referral source requirement.'],
        ['Next', 'We put your coverage in front of our carriers and ask each one, in writing, how contracted caregivers are covered.'],
        ['Before your deadline', 'Bind, get the certificate, and send it to the payer or referral partner that asked for it.']
      ] }
    ],
    faqs: [
      ['Can a Texas home care agency use 1099 caregivers?', 'HHSC’s rules allow HCSSAs to use independent contractors under an enforced written contract (26 TAC section 558.289), and the agency stays responsible for their care, screening and documentation. Whether a caregiver is truly an independent contractor is a separate question that the Texas Workforce Commission decides on direction and control.'],
      ['Does my agency’s liability insurance cover contracted caregivers?', 'Only if the policy says so. Some home care policies include independent contractors as insureds; others cover employees only or require contractors to carry their own coverage. Ask the underwriter in writing before you rely on it.'],
      ['Do contracted caregivers need their own insurance in Texas?', 'We found no requirement in Health and Safety Code Chapter 142 or HHSC’s HCSSA training for a contracted caregiver to carry their own liability insurance; confirm with HHSC. Agencies, payers and clients often require it in the contract. Even then, the agency needs its own policy for claims about hiring, supervision and scheduling.'],
      ['Is workers’ comp required for Texas caregivers?', 'Most private Texas employers may choose (Labor Code section 406.002). Workers’ comp covers employees, so if a contracted caregiver is later found to be an employee and you don’t carry it, you are treated as a non-subscriber and lose key defenses in an injury lawsuit (section 406.033).'],
      ['Can Coast & Marsh insure a Texas agency with contracted caregivers?', 'Yes. Marc Kaelin is licensed in Texas as a nonresident agent and works with agencies by phone and email. Send your caregiver count, how many are contracted, and any payer requirements to start.']
    ],
    related: ['homeCareTxGuidelines', 'homeCarePackageTx', 'homeCareAbuse', 'homeCareAuto', 'homeCareWc', 'texasHub'],
    cta: { ...HOMECARE_CTA, title: 'Using contracted caregivers in Texas?', text: 'Tell us how many caregivers are W-2 and how many are contracted, and we’ll ask each carrier how they are covered. Or call or text 904-988-5026.' },
    emailItems: [
      'Agency name and entity type, HCSSA license number or application date, and service categories (PAS, home health, hospice)',
      'Texas counties you serve',
      'Number of W-2 caregivers and number of contracted (1099) caregivers, and annual payroll and contractor payments',
      'Annual revenue, and private pay vs Medicaid or other payers',
      'Any payer, franchise or referral partner insurance requirement',
      'Whether you carry workers’ comp now or are a non-subscriber',
      'When coverage needs to start, and any prior claims or “new agency, no history”'
    ],
    emailSubject: 'Home care insurance quote (Texas, contracted caregivers)',
    note: 'General information only, not legal, tax or employment advice, a quote or a coverage determination. References reflect HHSC’s HCSSA training materials (26 TAC Chapter 558), Health and Safety Code section 253.008, the Texas Workforce Commission’s guidance on Labor Code section 201.041, and Labor Code Chapter 406 as read in December 2026. Ask an employment attorney or the TWC how your caregivers should be classified. Eligibility, pricing and terms are set by the insurer.'
  },
  homeCareAlGuidelines: {
    kind: 'article',
    segment: 'homeCare',
    group: 'homecare',
    date: '2026-12-19',
    parent: 'homeCare',
    path: '/guides/alabama-home-care-insurance-requirements',
    eyebrow: 'HOME CARE AGENCY INSURANCE',
    title: 'Alabama Home Care Insurance Requirements: Home Health, Hospice, Non-Medical Care and Workers’ Comp',
    metaTitle: 'Alabama Home Care Agency Insurance Requirements (2026)',
    description: 'What Alabama requires of home health agencies, hospices and non-medical home care providers, where insurance requirements actually come from, and how the five-employee workers’ comp rule applies to caregivers. Based on ADPH, SHPDA and Alabama Department of Workforce sources (2026).',
    lead: 'Alabama regulates home care differently from Florida and Texas. The State Board of Health doesn’t license home health agencies at all, hospices are licensed, and non-medical companion and sitter services have no state license that we found. None of those paths sets a dollar amount of liability insurance. The requirements come from Medicare and Medicaid participation, payer and franchise contracts, referral partners and the workers’ comp law. Here is how it fits together.',
    sections: [
      { h: 'Which type of provider are you?', grid: [
        ['Home health agency', 'Skilled nursing, therapy and home health aide care. The Alabama Department of Public Health (ADPH) says home health agencies are not required to be licensed by the State Board of Health, but may apply for Medicare and Medicaid certification. A new agency generally goes through the Certificate of Need process at the State Health Planning and Development Agency (SHPDA), which approves new providers county by county based on need. Confirm with SHPDA before you plan a start date.'],
        ['Hospice', 'Licensed by the State Board of Health under Alabama Administrative Code Chapter 420-5-17. Licenses run by calendar year and expire December 31 unless renewed, with a separate license for each location that has its own staff and patients.'],
        ['Non-medical home care (companion, sitter, homemaker, personal care)', 'We found no state license for private-pay non-medical home care in Alabama. Agencies that want to serve Medicaid waiver clients must meet the requirements of the waiver and sign a provider agreement with the operating agency. Confirm with ADPH and the Alabama Medicaid Agency for your services.']
      ] },
      { h: 'What the state requires, and what it doesn’t', p: [
        'We found no Alabama statute or rule that sets a minimum amount of general or professional liability insurance, or a surety bond, for a home health agency, a hospice or a non-medical home care business. That is different from Florida, where a home health agency must show at least $250,000 per claim to get its license.',
        'Medicaid waiver programs set their own provider standards. For example, the Elderly and Disabled waiver rules (Chapter 560-X-36) require personal care workers to be employed by a certified home health agency or another agency approved by the Alabama Medicaid Agency and supervised by a licensed nurse. The waiver document and your provider agreement may add insurance requirements, so read them before you buy.'
      ], link: 'homeCareFlGuidelines' },
      { h: 'Workers’ comp: the five-employee rule', p: [
        'The Alabama Department of Workforce says employers that regularly employ fewer than five employees, full-time or part-time and including corporate officers, are generally not required to carry workers’ compensation. Once you regularly have five or more, coverage is required.',
        'Part-time caregivers count toward the five, so a small agency can cross the line quickly. Franchise agreements, payer contracts and referral partners often ask for workers’ comp before the state does. Caregiver work involves lifting and transfers, so even below five employees it is worth pricing out.'
      ], link: 'homeCareWc' },
      { h: 'Where your insurance requirements really come from', p: [
        'Because the state doesn’t set a dollar minimum, the people who send you clients do. Collect the insurance language from each of these and buy to the highest requirement:'
      ], list: [
        'Medicaid waiver provider agreements and managed care or payer contracts',
        'Franchise agreements and operations manuals',
        'Hospitals, senior living communities and other referral partners',
        'Office leases',
        'Private-pay clients or families who ask for a certificate'
      ], link: 'homeCareFranchise' },
      { h: 'Coverage Alabama home care providers usually carry', grid: [
        ['General and professional liability', 'Injury or damage in a client’s home, and claims about the care itself, such as a fall during a transfer. Non-medical agencies need professional liability too, since a fall during a visit is often alleged to be a care failure.'],
        ['Abuse and molestation', 'Often excluded or sublimited on general liability, so it has to be added on purpose.'],
        ['Hired and non-owned auto', 'Covers the agency’s liability when caregivers drive their own cars for work, including errands and client transportation. Alabama Medicaid’s rules for personal care transportation also expect the attendant to hold a valid Alabama driver’s license and carry their own auto insurance as state law requires.'],
        ['Workers’ compensation', 'Required at five or more regular employees, counting part-time staff. Contracts often require it sooner.'],
        ['Client theft (third-party crime) bond', 'Pays when a caregiver steals from a client. Not the same as a license or surety bond.'],
        ['Cyber', 'Client health and payment records make home care a target, and many contracts ask for it.']
      ], link: 'homeCareAbuse' },
      { h: 'Need proof of insurance by a date?', steps: [
        ['First', 'Send us your entity name, provider type (home health, hospice or non-medical), counties, start date and any waiver, payer or franchise requirement. New with no history is fine.'],
        ['Next', 'We put your coverage in front of our carriers and come back with options and what each one needs to bind.'],
        ['Before your deadline', 'Bind, get the certificate, and send it to the payer, franchisor or referral source that asked for it.']
      ], link: 'startupNoHistory' },
      { h: 'How Coast & Marsh helps in Alabama', p: [
        'Coast & Marsh is an independent agency based in Florida and licensed in Alabama as a nonresident agent. We work by phone and email, match coverage to your services and every contract that sets a requirement, and keep one contact for the whole package.'
      ], link: 'homeCare' }
    ],
    faqs: [
      ['Does Alabama require a license for a home care agency?', 'It depends on the type. ADPH says home health agencies are not required to be licensed by the State Board of Health, though a new agency generally needs a Certificate of Need from SHPDA and may seek Medicare and Medicaid certification. Hospices are licensed by the State Board of Health. We found no state license for private-pay non-medical home care; confirm with ADPH.'],
      ['Does Alabama require liability insurance for home care?', 'We found no Alabama statute or rule that sets a minimum liability insurance amount for home health, hospice or non-medical home care. Medicaid waiver agreements, payer and franchise contracts, referral partners and leases usually do, so check each one.'],
      ['When does an Alabama home care agency need workers’ comp?', 'Generally once it regularly employs five or more people, counting part-time employees and corporate officers, according to the Alabama Department of Workforce. Contracts and franchise agreements often require it sooner.'],
      ['Can I serve Alabama Medicaid waiver clients without a license?', 'Waiver services have their own provider requirements. For example, personal care under the Elderly and Disabled waiver must be provided by staff of a certified home health agency or another agency approved by the Alabama Medicaid Agency, supervised by a licensed nurse. Confirm with the Alabama Medicaid Agency and the waiver’s operating agency.'],
      ['Can Coast & Marsh insure an Alabama home care agency?', 'Yes. Coast & Marsh holds an Alabama nonresident license and works with agencies by phone and email. Send your provider type, caregiver count, revenue and any contract requirements to get started.']
    ],
    related: ['homeCarePackageAl', 'homeCare', 'homeCareFlGuidelines', 'homeCareTxGuidelines', 'homeCareWc', 'homeCareAbuse', 'homeCareAuto', 'homeCareFranchise', 'alabamaHub'],
    cta: { ...HOMECARE_CTA, title: 'Need a certificate for an Alabama payer, franchisor or contract?', text: 'Tell us your provider type, caregiver count and deadline, and we’ll put your coverage in front of our carriers. Or call or text 904-988-5026.' },
    emailItems: EMAIL_QUOTE_HOME_CARE,
    emailSubject: 'Home care insurance quote (Alabama)',
    note: 'General information only, not legal advice, a quote or a coverage determination. Based on ADPH Health Provider Standards descriptions, Alabama Administrative Code Chapters 410-2-4 (SHPDA), 420-5-17 (Hospices) and 560-X-36 (Elderly and Disabled waiver), and Alabama Department of Workforce workers’ compensation guidance, as read in December 2026. Waiver documents, provider agreements and contracts may add requirements, so confirm with ADPH, SHPDA and the Alabama Medicaid Agency. Eligibility, pricing and terms are set by the insurer.'
  },
  homeCarePackageAl: {
    kind: 'article',
    segment: 'homeCare',
    group: 'homecare',
    date: '2026-12-22',
    parent: 'homeCare',
    path: '/guides/alabama-home-aide-business-insurance-package',
    eyebrow: 'HOME CARE AGENCY INSURANCE',
    title: 'Starting a Home Aide Business in Alabama: The Insurance Package (Liability, Abuse Coverage, Bond and Workers’ Comp)',
    metaTitle: 'Insurance Package for a New Alabama Home Aide Business (2026)',
    description: 'The three pieces a new Alabama home aide, sitter or companion business usually buys together: one liability policy with general, professional and abuse and molestation coverage, a client theft bond, and workers’ comp under the five-employee rule. What each covers, what Alabama does and doesn’t require, and what underwriters ask a startup.',
    lead: 'Alabama has no state license for private-pay non-medical home care that we found, and no state insurance minimum for it. That makes it easy to open, and it means the people who send you clients decide what you carry: Medicaid waiver programs, referral partners, franchisors and families. Most of them ask for the same package: a liability policy that includes abuse and molestation coverage, a bond that protects clients from theft, and workers’ comp once you reach five employees. Here is how it fits together in Alabama.',
    sections: [
      { h: 'The package at a glance', grid: [
        ['1. Liability: general, professional and abuse', 'One policy written for home care that combines general liability (injury or damage in a client’s home), professional liability (claims about the care itself, such as a fall during a transfer) and abuse and molestation coverage. Hired and non-owned auto can often be added for caregivers who drive their own cars for work.'],
        ['2. Client theft bond', 'Pays a client when a caregiver steals from them. Families, referral partners and franchisors ask for it. We found no Alabama bond requirement for home health, hospice or non-medical home care.'],
        ['3. Workers’ compensation', 'Required once you regularly employ five or more people, counting part-time employees and corporate officers, according to the Alabama Department of Workforce. Contracts often require it sooner.']
      ] },
      { h: 'What Alabama does and doesn’t require', list: [
        'Private-pay non-medical home care (companion, sitter, homemaker, personal care): no state license that we found, and no insurance or bond minimum',
        'Medicaid waiver services: the waiver and your provider agreement set the standards. Under the Elderly and Disabled waiver rules (Chapter 560-X-36), personal care workers must be employed by a certified home health agency or another agency approved by the Alabama Medicaid Agency, supervised by a licensed nurse',
        'Home health agencies: not licensed by the State Board of Health, but a new agency generally goes through Certificate of Need at SHPDA',
        'Workers’ comp: required at five or more regular employees, full-time or part-time'
      ], link: 'homeCareAlGuidelines' },
      { h: 'Where your limits come from', p: [
        'Because the state doesn’t set a number, collect the insurance language from everyone you plan to work with and buy to the highest requirement: Medicaid waiver provider agreements, payer contracts, hospitals and senior living communities that refer clients, franchise agreements, your office lease, and families who ask for a certificate. Having the package in place before you start those conversations makes it easier to say yes on the spot.'
      ], link: 'homeCareFranchise' },
      { h: 'Why the liability policy needs all three parts', p: [
        'A standard general liability policy is built for slips and property damage. Home care claims usually allege something about the care: a client fell while a caregiver was helping them, a task was missed, or a caregiver is accused of mistreating a client. Those claims fall to professional liability and abuse and molestation coverage, which general liability alone often excludes or caps at a small sublimit.',
        'Ask to see in writing that abuse and molestation is included and at what limit, and that professional liability is rated for the services you actually offer. Tell your agent before you add services, such as moving from sitter and companion work into hands-on personal care.'
      ], link: 'homeCareAbuse' },
      { h: 'The bond: what it is and what it isn’t', p: [
        'A client theft bond, sometimes called a home care or fidelity bond, pays a client for money or property a caregiver steals. It is written by a surety company, separately from the liability policy, and amounts such as $10,000 or $25,000 are common; a franchise agreement or contract may set the amount. Bond terms differ on what proof of theft is needed before a claim is paid, so read that part.',
        'It doesn’t pay for injuries, and it isn’t a license bond. In Alabama home care the bond is about client trust and contracts.'
      ] },
      { h: 'Workers’ comp: the five-employee rule', p: [
        'The Alabama Department of Workforce says employers that regularly employ fewer than five employees, full-time or part-time and including corporate officers, are generally not required to carry workers’ comp. At five or more, coverage is required. Part-time caregivers count, so a new agency can cross the line within months.',
        'Below five it is still worth pricing, because franchise agreements, payers and referral partners often require it, and caregiver lifting and transfer injuries are common. Paying caregivers on a 1099 doesn’t settle the question; how the work is supervised and paid does.'
      ], link: 'homeCareWc' },
      { h: 'What underwriters ask a new Alabama home care business', list: [
        'Your services (sitter, companion, homemaker, personal care, skilled) and the services you won’t offer',
        'Whether you will serve Medicaid waiver clients, and under which waiver',
        'Counties served and expected start date',
        'Number of caregivers, W-2 or 1099, and estimated first-year payroll',
        'Projected first-year revenue or visits',
        'The owners’ background in care or management',
        'How you screen, train and supervise caregivers',
        'Whether caregivers drive clients or run errands in their own cars',
        'Any franchise, payer or referral contract, with its insurance section'
      ], link: 'startupNoHistory' },
      { h: 'Add later, when things change', grid: [
        ['Hired and non-owned auto', 'When caregivers start driving clients or running errands, if it isn’t on the liability policy from day one.'],
        ['Higher limits or an umbrella', 'When a payer, franchisor or referral partner asks for more than the base limits.'],
        ['Cyber', 'When you keep client health or payment records electronically, or a contract asks for it.'],
        ['Employment practices liability', 'As the team grows and you hire, discipline and let go of more caregivers.']
      ], link: 'homeCareAuto' },
      { h: 'How to get the package in place', steps: [
        ['First', 'Send us your entity name, services, counties, start date, caregiver count and any waiver, payer or franchise requirement. New with no history is fine.'],
        ['Next', 'We put the liability, bond and workers’ comp in front of our carriers together and come back with one package, and what each piece needs to bind.'],
        ['Before your first client', 'Bind, get the certificates, and send them to the payer, franchisor or referral source that asked.']
      ] },
      { h: 'How Coast & Marsh helps in Alabama', p: [
        'Coast & Marsh is an independent agency based in Florida and licensed in Alabama as a nonresident agent. We build the C&M Caregiver Package around your services and contracts, keep one contact for all three pieces, and work by phone and email.'
      ], link: 'alabamaHub' }
    ],
    faqs: [
      ['What insurance does a new home aide business need in Alabama?', 'Most start with one liability policy that combines general liability, professional liability and abuse and molestation coverage, plus a client theft bond, and add workers’ comp at five employees or sooner if a contract asks. Waiver agreements, payers and referral partners usually set the limits.'],
      ['Does Alabama require a license, insurance or a bond for non-medical home care?', 'We found no state license for private-pay non-medical home care in Alabama, and no state insurance or bond minimum. Medicaid waiver services have their own provider requirements. Confirm with ADPH and the Alabama Medicaid Agency.'],
      ['When does an Alabama home care business need workers’ comp?', 'Generally once it regularly employs five or more people, counting part-time employees and corporate officers, according to the Alabama Department of Workforce. Contracts often require it sooner.'],
      ['Does general liability cover abuse and molestation claims?', 'Often not, or only at a small sublimit. In home care it should be added on purpose and shown in writing with its limit.'],
      ['Can Coast & Marsh insure a new Alabama home care business?', 'Yes. Coast & Marsh holds an Alabama nonresident license and works with new agencies by phone and email. New with no loss history is fine.']
    ],
    related: ['homeCareAlGuidelines', 'homeCareWc', 'homeCareAbuse', 'homeCareAuto', 'homeCareFranchise', 'startupNoHistory', 'alabamaHub', 'homeCare'],
    cta: { ...HOMECARE_CTA, title: 'Starting a home aide business in Alabama?', text: 'Tell us your services, caregiver count, start date and any waiver or contract requirement, and we’ll put the liability, bond and workers’ comp in front of our carriers as one package. Or call or text 904-988-5026.' },
    emailItems: EMAIL_QUOTE_HOME_CARE,
    emailSubject: 'New home care business insurance package (Alabama)',
    note: 'General information only, not legal advice, a quote or a coverage determination. Based on ADPH Health Provider Standards descriptions, Alabama Administrative Code Chapters 410-2-4 (SHPDA) and 560-X-36 (Elderly and Disabled waiver), and Alabama Department of Workforce workers’ compensation guidance, as read in December 2026. Waiver documents, provider agreements and contracts may add requirements, so confirm with ADPH and the Alabama Medicaid Agency. Bond terms and amounts vary. Eligibility, pricing and terms are set by the insurer or surety.'
  },
  contractorPayrollClass: {
    kind: 'article',
    segment: 'contractors',
    group: 'contractor',
    date: '2026-12-13',
    parent: 'contractorHub',
    path: '/guides/contractor-payroll-class-codes-florida',
    eyebrow: 'CONTRACTOR INSURANCE',
    title: 'Contractor Payroll by Class Code: How Florida Contractors Avoid Overpaying for Workers’ Comp',
    metaTitle: 'Contractor Payroll by Class Code in Florida: Split It Right',
    description: 'How Florida contractors with field crews, office staff, estimators and dispatchers can classify payroll by trade and duty so workers’ comp and general liability are priced on the work people actually do, and what records hold up at audit.',
    lead: 'Workers’ compensation is priced on payroll, and every dollar of payroll is assigned to a class code with its own rate. Field trades carry far higher rates than office work. If all of your payroll sits in your highest-rated trade, you are likely paying for risk you don’t have. If it is split without records to back it up, the audit will undo it. Here is how to get it right.',
    sections: [
      { h: 'Why the split matters', p: [
        'Your workers’ comp premium is built from payroll for each class code times that code’s rate. A plumber, an HVAC technician, a dispatcher and a bookkeeper fall in different codes with very different rates, so how payroll is divided changes the price more than almost anything except your claims history.',
        'Many contractor general liability policies are also rated on payroll or on revenue by type of work, so the same breakdown helps there too.'
      ] },
      { h: 'Classify by actual duties, not job titles', list: [
        'Your business is assigned a main class code based on the work the company does, and employees are generally included in it',
        'Separate codes for office staff and outside sales are only allowed when the person really meets the definition',
        'A “project manager” or “estimator” who spends time on job sites usually isn’t clerical, whatever the title says',
        'A working owner or officer who covers part of the payroll goes in the code for the work they do most of the time, unless they elect an exemption'
      ] },
      { h: 'Office and clerical staff', p: [
        'Under the national rating rules Florida uses, clerical office employees can be rated in the low-cost clerical code only when their duties are limited to office work (records, phones, email, data entry) and their workspace is physically separated from the field operations by walls, floors, counters or similar barriers.'
      ], list: [
        'An office in the same building as the warehouse or shop can qualify if the work area is separated',
        'Someone who answers phones but also loads trucks or runs parts to job sites generally doesn’t qualify',
        'Dispatchers who stay in the office may qualify; dispatchers who also drive or work in the yard usually won’t',
        'Keep a short written job description for each office role'
      ] },
      { h: 'Splitting one worker between two trades', p: [
        'Crews that do more than one type of work, such as plumbing and HVAC, can sometimes have one employee’s payroll divided between construction class codes. Under the rating rules, that split is only allowed when your payroll records show the hours or pay for each type of work. Without those records, the auditor puts the payroll in the highest-rated code that applies.'
      ], list: [
        'Track hours by type of work on timesheets or in your job-costing software',
        'Use the same trade categories your policy uses',
        'Keep the records for each policy period until the audit is closed'
      ] },
      { h: 'Subcontractors count too', p: [
        'Payments to subcontractors who don’t have their own workers’ comp, and who aren’t validly exempt, are usually added to your payroll at audit in the code for the work they did. Collect a current certificate of insurance or exemption from every sub before they start, and keep it with the job file.'
      ] },
      { h: 'What happens at audit', p: [
        'After each policy period, the insurer audits your actual payroll and bills or refunds the difference. Section 440.381, Florida Statutes, requires payroll audits, with physical onsite audits for construction-class policies above a premium threshold set in the law, and requires employers to make the records available. The same section sets a penalty of ten times the premium difference when payroll is understated or employee duties are misrepresented.'
      ], list: [
        'Payroll journals and quarterly payroll tax reports',
        'Timesheets or job-cost reports showing hours by type of work',
        'Job descriptions for office, sales and dispatch staff',
        'Subcontractor payments with certificates of insurance or exemptions',
        'Your general ledger, so the auditor can match total payroll and sub costs'
      ] },
      { h: 'How Coast & Marsh helps', p: [
        'We go through your payroll with you before the application, assign each role to the code that fits the work, and flag splits you can’t support yet. Then we put your coverage in front of our carriers with a payroll breakdown that matches your records, so the audit confirms the estimate instead of rewriting it.'
      ], link: 'contractorLossRuns' }
    ],
    faqs: [
      ['How is contractor workers’ comp priced in Florida?', 'On payroll. Each employee’s pay is assigned to a class code based on the work, and each code has its own rate per $100 of payroll. Your claims history and any experience modification then adjust the result.'],
      ['Can office staff be rated separately from field crews?', 'Yes, if their duties are limited to clerical work and their workspace is physically separated from field operations. Anyone who also works in the field, yard or warehouse generally can’t be.'],
      ['Can I split one employee between two trade codes?', 'Only when your payroll records show the hours or pay for each type of work. Without those records, the payroll goes to the highest-rated code that applies.'],
      ['Are dispatchers and estimators clerical?', 'It depends on what they actually do. A dispatcher who stays in the office may qualify. An estimator who visits job sites usually doesn’t.'],
      ['What if my payroll estimate is wrong?', 'The audit corrects it and you are billed or refunded the difference. Updating your estimate mid-term when your crew grows or shrinks avoids a large audit bill.'],
      ['Do uninsured subcontractors affect my premium?', 'Usually. Payments to subs without their own workers’ comp or a valid exemption are typically added to your payroll at audit.']
    ],
    related: ['contractorHub', 'contractorLossRuns', 'contractorExemptWc', 'contractorFirstJob'],
    cta: { short: 'Request a quote', label: 'Start a contractor quote', href: '/contractor-insurance#review', title: 'Want your payroll split checked before renewal?', text: 'Email your payroll by role, a short description of each job and your current declarations pages, or call or text 904-988-5026.' },
    emailSubject: 'Contractor workers’ comp: payroll by class code',
    note: 'General information only, not legal advice, a quote or a coverage determination. Classification rules summarized here reflect the national rating rules used in Florida and section 440.381, Florida Statutes, as of December 2026. The insurer and its auditor make the final classification. Eligibility, pricing and terms are set by the insurer.'
  },
  contractorFirstJob: {
    kind: 'article',
    segment: 'contractors',
    group: 'contractor',
    date: '2026-12-20',
    parent: 'contractorHub',
    path: '/guides/florida-contractor-insurance-before-first-job',
    eyebrow: 'CONTRACTOR INSURANCE',
    title: 'Opening a Contracting Business in Florida: Insurance to Have Before Your First Job',
    metaTitle: 'New Florida Contractor: Insurance Before Your First Job',
    description: 'A dated checklist for new Florida contractors: what insurance to line up before you bid, before you sign, before you pull a permit and before day one on site, including license proof, workers’ comp or an exemption, and starting with no loss history.',
    lead: 'Most new contractors find out what insurance they need the week a general contractor or customer asks for a certificate. By then the job start date is the deadline. This checklist puts each piece in the order you will actually be asked for it, so the first job starts on time.',
    sections: [
      { h: 'The short version', steps: [
        ['Before you bid', 'Know which license you are applying under, what work you will and won’t do, and whether you will have employees or use subcontractors. Start the quote now, even before the license is issued.'],
        ['Before you sign', 'Read the insurance section of the contract or subcontract. Limits, additional insured wording and waiver of subrogation are set there, not by the state.'],
        ['Before you pull a permit', 'Have proof of workers’ comp coverage or a valid exemption certificate. Florida law requires it before a building permit is issued.'],
        ['Before day one on site', 'Policies bound, certificates sent to the GC or owner, trucks insured and a certificate on file from every sub you hire.']
      ] },
      { h: 'Step 1: your license needs proof of liability insurance', p: [
        'The Construction Industry Licensing Board and the Electrical Contractors’ Licensing Board require proof of general liability insurance before they issue a contractor license, with minimums that depend on the license type. Those minimums are lower than what most contracts ask for.',
        'If your license isn’t issued yet, you can still get quoted. Many new contractors set the policy to start on the date the license is expected, then adjust the date when it is issued. The certificate must show the business name exactly as it appears on your license application.'
      ], link: 'contractorLicenseReq' },
      { h: 'Step 2: decide workers’ comp before you hire anyone', p: [
        'In construction, Florida requires workers’ compensation once a business has one employee, compared with four for most other industries (section 440.02, Florida Statutes). The rule looks at who works for you, not at what you call them.'
      ], list: [
        'Corporate officers and LLC members who own at least 10% can apply for a construction exemption. No more than three officers can be exempt, and the exemption covers only the owners, never employees',
        'A construction exemption certificate costs $50 and is valid for two years (section 440.05)',
        'Florida law treats a sole proprietor in construction as an employee, so a sole proprietor generally can’t use the officer exemption. Confirm your situation with the Division of Workers’ Compensation',
        'Once you hire your first employee, even part-time, you need a policy before that person starts'
      ], link: 'contractorExemptWc' },
      { h: 'Step 3: the contract sets the real limits', p: [
        'General contractors, property managers and commercial owners write their insurance requirements into the contract. Ask for that page before you sign, send it to us, and buy to it. Common requests:'
      ], list: [
        'General liability of $1,000,000 per occurrence and $2,000,000 aggregate, with products and completed operations',
        'Additional insured status for ongoing and completed operations',
        'Primary and non-contributory wording and a waiver of subrogation',
        'A workers’ comp policy, even when you are an exempt owner with no employees',
        'Commercial auto on the vehicles you bring to the job, and sometimes an umbrella'
      ] },
      { h: 'Step 4: proof of workers’ comp before the permit', p: [
        'Section 440.103, Florida Statutes, requires an employer to show the permit office proof of workers’ comp before a building permit is issued: a certificate of coverage from the insurer or a construction exemption certificate. File the exemption or bind the policy early enough that the permit isn’t the thing that holds up your start date.'
      ] },
      { h: 'Step 5: subcontractors, trucks and tools', grid: [
        ['Subcontractors', 'If you sub out work, Florida law makes you responsible for workers’ comp for your subs’ employees unless the sub has its own coverage (section 440.10). Collect a certificate of insurance, or the owner’s exemption certificate, from every sub before they start, and keep it with the job file. Uninsured subs are usually added to your payroll at audit.'],
        ['Trucks and vans', 'A personal auto policy may not cover a vehicle used mainly for the business or titled to the company. Tell us what you drive, who drives it and whether you tow equipment.'],
        ['Tools and equipment', 'General liability doesn’t cover your own tools. Tools and equipment (inland marine) coverage protects them on the job site and in the truck.']
      ] },
      { h: 'No loss history? Here is what helps', p: [
        'A new contracting company has no claims history, so underwriters look at the owners instead. Years in the trade, a clear description of the work you will and won’t do, realistic first-year revenue and payroll, and the license you hold or have applied for all matter more than the company’s age.'
      ], list: [
        'Describe your actual work. Listing every trade you might do someday pulls in higher-risk classes',
        'Say whether you will work residential, commercial or both, and how high you work',
        'If you will sub out most of the work, say so and how you will collect subs’ certificates',
        'Mention any work on condos, roofs, new construction or waterfront jobs up front'
      ], link: 'startupNoHistory' },
      { h: 'After the first job', p: [
        'Your first policy year becomes your loss history. Track payroll by type of work, keep every sub’s certificate, and report incidents right away. At audit, records that match your estimate keep the bill predictable.'
      ], link: 'contractorPayrollClass' },
      { h: 'How Coast & Marsh helps', p: [
        'We are an independent Florida agency, and new contractors are a big part of what we do. We read your license type and your first contract, line up general liability, workers’ comp or an exemption, auto and tools, and put your coverage in front of our carriers so the certificates are ready by your start date. One contact for the whole package.'
      ], link: 'newContractors' }
    ],
    faqs: [
      ['Can I get contractor insurance before my license is issued?', 'Yes. You can be quoted while your application is pending, and many new contractors set the policy to start when the license is expected. The board needs proof of liability insurance to issue the license.'],
      ['Do I need workers’ comp if I work alone?', 'If you are an LLC member or corporate officer owning at least 10%, you can apply for a construction exemption instead. A sole proprietor in construction is treated as an employee under Florida law, so confirm with the Division of Workers’ Compensation. Many GCs still ask for a workers’ comp policy from exempt owners.'],
      ['Do I need proof of workers’ comp to pull a permit?', 'Yes. Section 440.103, Florida Statutes, requires an employer to show a certificate of workers’ comp coverage or a construction exemption certificate before a building permit is issued.'],
      ['Is the license minimum enough for my first job?', 'Usually not. It gets you the license, but most contracts ask for $1,000,000 per occurrence and $2,000,000 aggregate with additional insured and waiver of subrogation wording.'],
      ['What if I sub out all of the work?', 'You still need general liability, and you are responsible for workers’ comp for your subs’ employees if a sub doesn’t have its own coverage. Collect a certificate from every sub before they start.'],
      ['How fast can a new contractor get a certificate?', 'It depends on the trade and the information you send. Send your license type, the work you do, estimates and the contract’s insurance page at the same time and we can usually move quickly.']
    ],
    related: ['contractorHub', 'newContractors', 'contractorExemptWc', 'startupNoHistory', 'contractorPayrollClass', 'contractorOutOfState', 'contractorTx', 'contractorAl'],
    cta: { short: 'Request a quote', label: 'Start a contractor quote', href: '/contractor-insurance#review', title: 'Starting your first job soon?', text: 'Email your license type, the work you do, your start date and the contract’s insurance page, or call or text 904-988-5026.' },
    emailItems: [
      'Business name and entity type (LLC, corporation or sole proprietor), and the counties you work in',
      'License type and number, or the date you expect it to be issued',
      'The work you do and don’t do, residential or commercial, and how high you work',
      'Estimated first-year revenue and payroll, and how much work you will sub out',
      'Number of employees, and whether the owners are exempt from workers’ comp',
      'Vehicles and tools you use on the job',
      'When coverage needs to start, and the insurance page of your first contract',
      'Any prior claims, or “new business, no history”'
    ],
    emailSubject: 'New contractor insurance quote (first job)',
    note: 'General information only, not legal advice, a quote or a coverage determination. Workers’ comp rules summarized here reflect sections 440.02, 440.05, 440.10 and 440.103, Florida Statutes, as of December 2026; confirm your situation with the Division of Workers’ Compensation and license requirements with the DBPR. Eligibility, pricing and terms are set by the insurer.'
  },
  contractorTx: {
    kind: 'article',
    segment: 'contractors',
    group: 'contractor',
    state: 'Texas',
    date: '2026-12-24',
    parent: 'texasHub',
    path: '/guides/texas-contractor-insurance-requirements',
    eyebrow: 'TEXAS CONTRACTORS',
    title: 'Texas Contractor Insurance Requirements: What GCs and Trades Need Before a First Job',
    metaTitle: 'Texas Contractor Insurance Requirements Before a First Job',
    description: 'What Texas actually requires of contractors: TDLR liability minimums for electrical and A/C contractors, the plumbing board’s certificate of insurance, optional workers’ comp and the public project exception, GC and sub agreements, and what contracts ask for on top.',
    lead: 'Texas does not handle contractor insurance the way Florida does. Some trades must file proof of liability insurance with a state board, workers’ comp is optional for most private employers, and on many jobs the contract, not the state, sets the real limits. Here is what to line up, in order, before your first Texas job.',
    sections: [
      { h: 'The short version', steps: [
        ['Find your licensing body', 'Electrical and A/C contractors are licensed by the Texas Department of Licensing and Regulation (TDLR). Plumbers are licensed by the Texas State Board of Plumbing Examiners. For general contracting and remodeling, check with each city where you will pull permits.'],
        ['Meet the license minimum', 'Licensed trades file a certificate of insurance with the state. The minimums below are the floor, not what a general contractor will ask for.'],
        ['Decide on workers’ comp', 'Carry it, or become a non-subscriber and file the notices. Public projects and most GC contracts require it.'],
        ['Read the contract', 'Limits, additional insured wording, waiver of subrogation and workers’ comp requirements are set in the contract. Buy to the highest requirement before you sign.']
      ] },
      { h: 'Licensed trades: the state minimums', p: [
        'These are the general liability minimums the state publishes for each license. They apply to the business that holds the contractor license, at all times while the license is active.'
      ], grid: [
        ['Electrical contractors (TDLR)', 'At least $300,000 per occurrence for bodily injury and property damage combined, $600,000 aggregate, and $300,000 aggregate for products and completed operations (16 TAC section 73.40). The same rule covers electrical sign and residential appliance installation contractors. You file a certificate of insurance with your application and at renewal.'],
        ['A/C and refrigeration contractors (TDLR)', 'Class A: $300,000 per occurrence, $600,000 aggregate and $300,000 products and completed operations aggregate. Class B: $100,000 per occurrence, $200,000 aggregate and $100,000 products and completed operations aggregate. Commercial general liability must stay in force while the license is active.'],
        ['Plumbing (Responsible Master Plumber)', 'A master plumber who acts as a Responsible Master Plumber must give the Texas State Board of Plumbing Examiners a certificate of commercial general liability insurance of at least $300,000 for all claims in a one-year period (Occupations Code sections 1301.3576 and 1301.552).'],
        ['General contractors and remodelers', 'We did not find a statewide general contractor license with an insurance minimum. Many Texas cities register contractors before they issue permits and set their own insurance rules for registration, so confirm with each city where you work.']
      ] },
      { h: 'TDLR checks what it accepts', list: [
        'Coverage must come from an admitted insurer, an eligible surplus lines insurer, or an insurer rated B+ or better by A.M. Best (16 TAC section 73.40 for electrical contractors)',
        'TDLR asks for a certificate that shows the license holder name and business name; for electrical licenses it accepts an industry-standard certificate with a 30-day cancellation notice',
        'An electrical contractor must give any customer who asks the insurer’s name, the policy number and the agent’s contact details',
        'The rules require coverage at all times while the license is active, so renew well before the expiration date'
      ] },
      { h: 'Workers’ comp: optional, with conditions', p: [
        'Most private Texas employers may choose whether to carry workers’ compensation (Labor Code section 406.002). A contractor that doesn’t carry it is a non-subscriber and must:'
      ], list: [
        'Notify the Texas Department of Insurance, Division of Workers’ Compensation in writing (section 406.004). TDLR tells electrical contractor applicants to file this notice online with TDI',
        'Tell each new employee whether the business has coverage (section 406.005)',
        'Accept that if an employee sues over an on-the-job injury, the business can’t argue the employee was negligent, assumed the risk, or was hurt by a co-worker’s negligence (section 406.033)',
        'For TDLR electrical licenses, give proof of coverage, a certificate of authority to self-insure, or a statement that you elected not to carry it (Occupations Code section 1305.159)'
      ] },
      { h: 'Public projects require coverage', p: [
        'When a city, county, school district or other governmental entity signs a building or construction contract, it must require the contractor to certify in writing that it covers each employee on the project. Each subcontractor gives the general contractor a certificate for its own employees, and the GC passes those to the governmental entity (Labor Code section 406.096). If you plan to bid public work, a workers’ comp policy is not optional.'
      ] },
      { h: 'GCs and subs: who covers whom', p: [
        'Texas law lets general contractors and subcontractors decide in writing who provides workers’ comp. These agreements change who is treated as the employer, so read them before you sign.'
      ], grid: [
        ['GC provides the coverage', 'A GC and sub may agree in writing that the GC’s policy covers the sub and the sub’s employees. The GC is then the employer for workers’ comp purposes only, and must file a copy with its insurer within 10 days (section 406.123).'],
        ['Owner-only subs', 'If a GC with coverage hires a sub who has no employees, the GC is treated as that sub’s employer for workers’ comp (section 406.123(b)). Expect your auditor to ask about subs without certificates.'],
        ['Independent contractor agreements', 'A hiring contractor and an independent sub can sign a joint agreement declaring the sub an independent contractor and file it with the Division (section 406.145). Ask us before you rely on one.'],
        ['Collect certificates anyway', 'Whatever the paperwork says, keep a current certificate of insurance from every sub on every job. Uninsured subs often end up rated on your general liability or workers’ comp at audit.']
      ] },
      { h: 'What contracts usually ask for', list: [
        'General liability of $1,000,000 per occurrence and $2,000,000 aggregate, with products and completed operations',
        'Additional insured status for ongoing and completed operations, primary and non-contributory wording, and a waiver of subrogation',
        'A workers’ comp policy, even from an owner with no employees, or a signed non-subscriber acknowledgment if the GC allows it',
        'Commercial auto on the trucks you bring to the job. The Texas minimum for any vehicle is $30,000 per person, $60,000 per accident for injuries and $25,000 for property damage (Transportation Code section 601.072), and contracts usually ask for far more',
        'Sometimes an umbrella, tools and equipment coverage, or a bond for public work'
      ] },
      { h: 'New Texas contractor with no loss history?', p: [
        'A new company has no claims record, so underwriters look at the people. Years in the trade, the license you hold or have applied for, a clear list of work you will and won’t do, and realistic first-year revenue and payroll matter more than the company’s age.',
        'If a GC needs a certificate by a start date, tell us the date on the first call. You can be quoted while a license application is pending, with the policy set to start when you need it.'
      ], link: 'startupNoHistory' },
      { h: 'How Coast & Marsh helps in Texas', p: [
        'Coast & Marsh is an independent agency based in Florida, and Marc Kaelin is licensed in Texas as a nonresident agent. We read your license type and your first contract, line up general liability, workers’ comp or a non-subscriber plan, auto and tools, and put your coverage in front of our carriers so certificates are ready for TDLR, the plumbing board or your GC. One contact for the whole package, by phone and email.'
      ], link: 'texasHub' }
    ],
    faqs: [
      ['Does Texas require general liability insurance for contractors?', 'For some trades, yes. TDLR requires electrical contractors and A/C and refrigeration contractors to keep general liability at set minimums, and a Responsible Master Plumber must file a certificate of at least $300,000 with the plumbing board. For general contracting, requirements come from cities and contracts, so confirm with each city where you work.'],
      ['What are the insurance minimums for a Texas electrical contractor?', '$300,000 per occurrence, $600,000 aggregate and $300,000 aggregate for products and completed operations (16 TAC section 73.40). Most GC contracts ask for more.'],
      ['Is workers’ comp required for Texas contractors?', 'For most private work, no. Texas lets employers choose (Labor Code section 406.002), but non-subscribers must notify the Division of Workers’ Compensation and their employees and lose key defenses in injury lawsuits. Public building and construction contracts require coverage (section 406.096), and most GCs require it in their subcontracts.'],
      ['Can a general contractor cover my workers’ comp?', 'Yes, if you both sign a written agreement under Labor Code section 406.123. The GC becomes your employer for workers’ comp purposes only and must file the agreement with its insurer.'],
      ['Can a Florida contractor work in Texas on its Florida policy?', 'Not automatically. Check the policy’s coverage territory and workers’ comp state listings before you start, and check whether your Texas trade needs its own license. Send us the job location and contract and we’ll review it.'],
      ['Can Coast & Marsh insure a Texas contractor?', 'Yes. Coast & Marsh holds a Texas nonresident license and works with Texas contractors by phone and email. Send your license type, work, payroll and start date to begin.']
    ],
    related: ['texasHub', 'contractorFirstJob', 'contractorAl', 'startupNoHistory', 'contractorLossRuns', 'contractorPayrollClass'],
    cta: { short: 'Request a quote', label: 'Start a contractor quote', href: '/contractor-insurance#review', title: 'Starting a Texas job soon?', text: 'Email your Texas license type, the work you do, your start date and the contract’s insurance page, or call or text 904-988-5026.' },
    emailItems: [
      'Business name and entity type (LLC, corporation or sole proprietor), and the Texas cities or counties you work in',
      'Texas license type and number (TDLR or plumbing board), or the date you expect it',
      'The work you do and don’t do, residential or commercial, and how high you work',
      'Estimated first-year revenue and payroll, and how much work you will sub out',
      'Number of employees, and whether you carry workers’ comp or plan to be a non-subscriber',
      'Vehicles and tools you use on the job',
      'When coverage needs to start, and the insurance page of your first contract',
      'Any prior claims, or “new business, no history”'
    ],
    emailSubject: 'Texas contractor insurance quote',
    note: 'General information only, not legal advice, a quote or a coverage determination. License minimums reflect 16 TAC section 73.40, TDLR’s A/C and refrigeration contractor application page, and Occupations Code sections 1301.552 and 1305.159; workers’ comp references reflect Labor Code Chapter 406, as read in December 2026. Confirm current requirements with TDLR, the Texas State Board of Plumbing Examiners, your city and the Texas Department of Insurance. Eligibility, pricing and terms are set by the insurer.'
  },
  plumbingTx: {
    kind: 'article',
    segment: 'contractors',
    group: 'contractor',
    state: 'Texas',
    date: '2026-12-28',
    parent: 'texasHub',
    path: '/guides/texas-plumbing-contractor-insurance-responsible-master-plumber',
    eyebrow: 'TEXAS CONTRACTORS',
    title: 'Texas Plumbing Contractor Insurance: What TSBPE Requires of a Responsible Master Plumber',
    metaTitle: 'Texas Plumber Insurance: TSBPE Responsible Master Plumber Rules',
    description: 'What the Texas State Board of Plumbing Examiners requires before a master plumber can act as a Responsible Master Plumber (RMP): the $300,000 general liability certificate, the board’s own certificate form (not ACORD), covering LP gas, medical gas and fire sprinkler work, keeping it current, and what plumbing companies need beyond the board minimum.',
    lead: 'In Texas, a plumbing company can’t advertise or offer plumbing without a Responsible Master Plumber, and a master plumber can’t act as one until the plumbing board has a certificate of insurance on file. Cities check that certificate before they issue permits. Get it wrong and permits stop. Here is how the Texas rules work.',
    sections: [
      { h: 'What a Responsible Master Plumber is', p: [
        'Under Occupations Code section 1301.002(9-a) and the board’s rules (22 TAC section 361.1), a Responsible Master Plumber, or RMP, is a licensed master plumber who lets one plumbing company use the license, may pull permits, is responsible for plumbing work done under the license, and has filed a certificate of insurance with the board.'
      ], list: [
        'Anyone who advertises or offers plumbing services must employ an RMP (section 1301.351(a-2))',
        'Proposals, invoices and contracts must show the RMP’s name and license number and the board’s name, address and phone number (section 1301.302)',
        'An RMP may sign contracts, pull permits and supervise other licensees and registrants (22 TAC section 365.1)'
      ] },
      { h: 'The insurance the board requires', p: [
        'Before acting as an RMP, the master plumber must give the board a certificate of insurance (section 1301.3576). Section 1301.552 and the board’s RMP application set what it must show:'
      ], list: [
        'Commercial general liability covering property damage or bodily injury claims, whether based on negligence or contract',
        'At least $300,000 for all claims arising in a one-year period',
        'Issued by an insurer authorized in Texas or an eligible surplus lines insurer',
        'Covering every type of plumbing done under the license, including LP gas, medical gas and multipurpose residential fire sprinkler work where it applies',
        'The board named as certificate holder'
      ] },
      { h: 'The details that hold up permits', grid: [
        ['Board form only', 'The board accepts only its own certificate of insurance form. It doesn’t accept ACORD certificates, so ask your agent for the TSBPE form.'],
        ['Upload vs email', 'The board’s RMP application says a certificate uploaded through its online licensing system is valid for permitting right away, while an emailed one can take up to 10 days.'],
        ['Keep it current', 'The RMP must always have a current certificate on file, and a new one is due no later than the old one’s expiration date. Renew the policy early enough to file the new certificate before the old one runs out.'],
        ['Cities check', 'A city or other political subdivision that requires a permit from an RMP must verify, on the board’s website or by phone, that a certificate is on file (section 1301.552).']
      ] },
      { h: 'Match the policy to your work', p: [
        'The certificate has to cover each type of plumbing done under the license. If your company does gas lines, medical gas or residential fire sprinkler work, check that your general liability doesn’t exclude it before the agent signs the board form. Underwriters ask about these separately, along with water heater, sewer and excavation work, because they change the risk.'
      ] },
      { h: 'The board minimum is a floor', p: [
        'The $300,000 annual minimum keeps your license usable. It is far below what most Texas general contractors, property managers and commercial customers ask for. Before you sign a contract, check its insurance section for:'
      ], list: [
        'General liability limits, often $1,000,000 per occurrence and $2,000,000 aggregate, with products and completed operations',
        'Additional insured status for ongoing and completed operations, primary and non-contributory wording, and a waiver of subrogation',
        'Workers’ comp, which Texas makes optional for most private employers but most GCs and all public projects require (Labor Code sections 406.002 and 406.096)',
        'Commercial auto for service vans, and coverage for tools and equipment'
      ], link: 'contractorTx' },
      { h: 'Changing companies or opening your own', list: [
        'An RMP’s license can be used by only one plumbing company at a time, so a new company needs its own RMP and its own certificate on file',
        'If you are leaving an employer to start your own company, line up the new policy and the board certificate before your first permit date',
        'New plumbing companies with no loss history can be quoted on the RMP’s experience; tell us your first permit or job date on the first call'
      ], link: 'startupNoHistory' },
      { h: 'How Coast & Marsh helps Texas plumbers', p: [
        'Coast & Marsh is an independent agency based in Florida, and Marc Kaelin is licensed in Texas as a nonresident agent. We put your general liability in front of our carriers, check that it covers the work your license allows, complete the board’s certificate form, and handle additional insured requests from your GCs, all by phone and email.'
      ], link: 'texasHub' }
    ],
    faqs: [
      ['How much insurance does a Texas Responsible Master Plumber need?', 'Commercial general liability of at least $300,000 for all claims in a one-year period, from an insurer authorized in Texas or an eligible surplus lines insurer (Occupations Code section 1301.552). Contracts usually require more.'],
      ['Can I send TSBPE an ACORD certificate?', 'No. The board’s RMP application says it accepts only the board’s own certificate of insurance form, with the board named as certificate holder.'],
      ['Does the certificate have to cover gas and medical gas work?', 'Yes. The board requires the coverage to include every type of plumbing performed under the license, including LP gas, medical gas and multipurpose residential fire sprinkler work where it applies.'],
      ['What happens if my certificate expires?', 'The RMP must keep a current certificate on file, with the new one due by the old one’s expiration date. Cities verify the certificate before issuing permits, so a gap can stop your permits. Renew early.'],
      ['Is workers’ comp required for Texas plumbing companies?', 'Not by state law for most private work (Labor Code section 406.002). Public projects require it (section 406.096), and most GC contracts do too. Non-subscribers must file notices with the Division of Workers’ Compensation.'],
      ['Can Coast & Marsh insure my Texas plumbing company?', 'Yes. Marc Kaelin holds a Texas nonresident license and works with Texas plumbers by phone and email. Send your RMP license number, the work you do and your payroll to start.']
    ],
    related: ['contractorTx', 'texasHub', 'contractorFirstJob', 'startupNoHistory', 'contractorLossRuns', 'contractorPayrollClass'],
    cta: { short: 'Request a quote', label: 'Start a contractor quote', href: '/contractor-insurance#review', title: 'Need a TSBPE certificate on file?', text: 'Email your RMP license number, the plumbing work you do and your first permit date, or call or text 904-988-5026.' },
    emailItems: [
      'Plumbing company name and entity type, and the Texas cities or counties you work in',
      'RMP name and master plumber license number',
      'Work you do: residential or commercial, service or new construction, gas lines, medical gas, fire sprinklers, sewer or excavation',
      'Estimated annual revenue and payroll, number of plumbers and apprentices, and any subcontractors',
      'Service vehicles and tools',
      'Whether you carry workers’ comp or are a non-subscriber, and any GC contract insurance page',
      'When coverage needs to start, and any prior claims or “new company, no history”'
    ],
    emailSubject: 'Texas plumbing contractor insurance quote',
    note: 'General information only, not legal advice, a quote or a coverage determination. Requirements reflect Texas Occupations Code Chapter 1301, the Texas State Board of Plumbing Examiners’ rules (22 TAC sections 361.1 and 365.1) and its Responsible Master Plumber designation application as read in December 2026; confirm current requirements with TSBPE. Eligibility, pricing and terms are set by the insurer.'
  },
  contractorAl: {
    kind: 'article',
    segment: 'contractors',
    group: 'contractor',
    state: 'Alabama',
    date: '2026-12-25',
    parent: 'alabamaHub',
    path: '/guides/alabama-contractor-insurance-requirements',
    eyebrow: 'ALABAMA CONTRACTORS',
    title: 'Alabama Contractor Insurance Requirements: What GCs, Home Builders and Trades Need Before a First Job',
    metaTitle: 'Alabama Contractor Insurance Requirements Before a First Job',
    description: 'What Alabama actually requires of contractors: the $100,000 general contractor license threshold, the $10,000 home builder threshold, the roofer and HVAC bonds, the five-employee workers’ comp rule and its new home construction exception, and what contracts ask for on top.',
    lead: 'Alabama licenses contractors through several boards, and most of them do not set a liability insurance minimum. The general contractor board looks at your finances, the home builder and HVAC boards look at bonds, and workers’ comp turns on headcount and the kind of work you do. The real insurance limits usually come from the contract. Here is what to line up, in order, before your first Alabama job.',
    sections: [
      { h: 'The short version', steps: [
        ['Find your board', 'Commercial and large projects go through the Alabama Licensing Board for General Contractors. Residential building and remodeling go through the Home Builders Licensure Board. Electrical, HVAC and plumbing each have their own board.'],
        ['Meet the license conditions', 'Some licenses need a financial statement or a surety bond. None of the boards below set a general liability minimum that we found, so the license is not your insurance checklist.'],
        ['Check workers’ comp', 'Required at five or more employees, counting part-time workers and corporate officers. New single-family home construction is the exception: it needs coverage at any size.'],
        ['Read the contract', 'Limits, additional insured wording, waiver of subrogation and workers’ comp requirements are set in the contract. Buy to the highest requirement before you sign.']
      ] },
      { h: 'Which Alabama license you need', grid: [
        ['General contractor', 'Required when the cost of the undertaking, labor and materials included, is $100,000 or more. Act 2024-277 raised the threshold from $50,000, effective October 1, 2024. Swimming pool construction has a $5,000 threshold. Subcontractors on $100,000 or more of work under a prime contractor need their own license before they begin work.'],
        ['Residential home builder or remodeler', 'The Home Builders Licensure Board licenses anyone who builds, remodels, repairs or improves a residential structure where labor and materials exceed $10,000. There is no separate remodeler license; remodeling is part of the home builder definition.'],
        ['Residential roofer', 'A limited home builder license holder needs a separate roofers license for residential roofing. An unlimited home builder license holder can roof without one.'],
        ['Electrical, HVAC and plumbing', 'Licensed by the Alabama Electrical Contractors Board, the Alabama Board of Heating, Air Conditioning and Refrigeration Contractors, and the Plumbers and Gas Fitters Examining Board. Check local permit offices too, since many cities and counties have their own contractor licenses.']
      ] },
      { h: 'Bonds and financials instead of insurance minimums', p: [
        'This is where Alabama differs most from Florida and Texas. The boards mostly ask for proof that you can pay, not a set amount of liability coverage.'
      ], grid: [
        ['General contractor: financial statement', 'Every applicant must show net worth and working capital of at least $10,000 on a CPA-prepared financial statement. Your bid limit is up to ten times the lower of the two (Ala. Admin. Code r. 230-X-1-.02), and renewals need current financial information.'],
        ['Roofers: $10,000 bond', 'A residential roofers license requires a $10,000 license or permit bond naming the Home Builders Licensure Board as obligee (Ala. Admin. Code r. 465-X-3-.04).'],
        ['HVAC: $20,000 bond', 'New heating, air conditioning and refrigeration contractor applicants must provide a $20,000 performance bond to the board, and proof may be required at renewal (Ala. Admin. Code r. 440-X-3-.04(5)).'],
        ['Home builders, electricians and plumbers', 'The Home Builders Licensure Board says its law does not address insurance. We found no liability insurance minimum in the electrical contractor statute (Code of Alabama 34-36) or the plumbing board’s rules. Confirm with your board before you apply, because rules change.']
      ] },
      { h: 'Workers’ comp: the five-employee rule', p: [
        'The Alabama Department of Workforce says employers that regularly employ fewer than five people, full-time or part-time and including corporate officers, are generally not required to carry workers’ compensation. Once you regularly have five or more, coverage is required.',
        'Construction has one big exception. A business that builds new single-family detached homes, or helps on site with that work, must carry workers’ comp no matter how few employees it has. Confirm your situation with the Department of Workforce, Workers’ Compensation Division, at 1-800-528-5166.'
      ] },
      { h: 'GCs and subs: certificates still matter', list: [
        'Most GC contracts require a workers’ comp policy from every sub, even an owner with no employees, whatever the state threshold says',
        'Uninsured subs often end up rated on your general liability or workers’ comp at the annual audit, so collect a current certificate from every sub before they start',
        'A sub doing $100,000 or more of work needs its own general contractor license before starting, and the prime contractor’s license can’t be used for it',
        'On government projects, each contractor and subcontractor applies for its own sales tax certificate of exemption with the Alabama Department of Revenue'
      ] },
      { h: 'What contracts usually ask for', list: [
        'General liability of $1,000,000 per occurrence and $2,000,000 aggregate, with products and completed operations',
        'Additional insured status for ongoing and completed operations, primary and non-contributory wording, and a waiver of subrogation',
        'A workers’ comp policy, even below five employees',
        'Commercial auto on the trucks you bring to the job. The Alabama minimum for any vehicle is $25,000 per person, $50,000 per accident for injuries and $25,000 for property damage (Code of Alabama 32-7-6), and contracts usually ask for far more',
        'Sometimes an umbrella, tools and equipment coverage, or a performance and payment bond for public work'
      ] },
      { h: 'New Alabama contractor with no loss history?', p: [
        'A new company has no claims record, so underwriters look at the people. Years in the trade, the license you hold or have applied for, a clear list of work you will and won’t do, and realistic first-year revenue and payroll matter more than the company’s age.',
        'If a GC or homeowner needs a certificate by a start date, tell us the date on the first call. You can be quoted while a license application is pending, with the policy set to start when you need it.'
      ], link: 'startupNoHistory' },
      { h: 'How Coast & Marsh helps in Alabama', p: [
        'Coast & Marsh is an independent agency based in Florida, and Marc Kaelin is licensed in Alabama as a nonresident agent. We read your license type and your first contract, line up general liability, workers’ comp, auto and tools, and put your coverage in front of our carriers so certificates are ready for your board, your GC or the homeowner. One contact for the whole package, by phone and email.'
      ], link: 'alabamaHub' }
    ],
    faqs: [
      ['Does Alabama require general liability insurance for contractors?', 'Not through most licensing boards. The general contractor board looks at net worth and working capital, the Home Builders Licensure Board says its law does not address insurance, and roofers and HVAC contractors post bonds. Contracts, permits and lenders are where liability limits usually come from.'],
      ['When do I need an Alabama general contractor license?', 'When the cost of the undertaking, labor and materials included, is $100,000 or more ($5,000 for swimming pools), according to the Alabama Licensing Board for General Contractors. The threshold was $50,000 before October 1, 2024. Residential work over $10,000 goes through the Home Builders Licensure Board instead.'],
      ['Is workers’ comp required for Alabama contractors?', 'Once you regularly employ five or more people, counting part-time workers and corporate officers. Businesses that build new single-family detached homes need it at any size. Most GC contracts require it from subs regardless.'],
      ['What bond does an Alabama roofer or HVAC contractor need?', 'A residential roofers license needs a $10,000 license or permit bond naming the Home Builders Licensure Board. New HVAC and refrigeration contractors post a $20,000 performance bond with their board.'],
      ['Can a Florida contractor work in Alabama on its Florida policy?', 'Not automatically. Check the policy’s coverage territory and the states listed on your workers’ comp policy before you start, and check whether the job needs an Alabama license. Send us the job location and contract and we’ll review it.'],
      ['Can Coast & Marsh insure an Alabama contractor?', 'Yes. Coast & Marsh holds an Alabama nonresident license and works with Alabama contractors by phone and email. Send your license type, work, payroll and start date to begin.']
    ],
    related: ['alabamaHub', 'contractorFirstJob', 'contractorTx', 'startupNoHistory', 'contractorLossRuns', 'contractorPayrollClass'],
    cta: { short: 'Request a quote', label: 'Start a contractor quote', href: '/contractor-insurance#review', title: 'Starting an Alabama job soon?', text: 'Email your Alabama license type, the work you do, your start date and the contract’s insurance page, or call or text 904-988-5026.' },
    emailItems: [
      'Business name and entity type (LLC, corporation or sole proprietor), and the Alabama cities or counties you work in',
      'Alabama license type and number (general contractor, home builder, roofer or trade board), or the date you expect it',
      'The work you do and don’t do, residential or commercial, new homes or remodeling, and how high you work',
      'Estimated first-year revenue and payroll, and how much work you will sub out',
      'Number of employees, including part-time workers and officers, and whether you carry workers’ comp now',
      'Vehicles and tools you use on the job',
      'When coverage needs to start, and the insurance page of your first contract',
      'Any prior claims, or “new business, no history”'
    ],
    emailSubject: 'Alabama contractor insurance quote',
    note: 'General information only, not legal advice, a quote or a coverage determination. License thresholds reflect the Alabama Licensing Board for General Contractors (Act 2024-277) and the Home Builders Licensure Board; bond and financial requirements reflect Ala. Admin. Code r. 230-X-1-.02, 465-X-3-.04 and 440-X-3-.04; workers’ comp references reflect the Alabama Department of Workforce, as read in December 2026. Confirm current requirements with your licensing board, your city or county and the Department of Workforce. Eligibility, pricing and terms are set by the insurer.'
  },
  electricalTx: {
    kind: 'article',
    segment: 'contractors',
    group: 'contractor',
    state: 'Texas',
    date: '2026-12-28',
    parent: 'texasHub',
    path: '/guides/texas-electrical-contractor-insurance-requirements',
    eyebrow: 'TEXAS CONTRACTORS',
    title: 'Texas Electrical Contractor Insurance Requirements: TDLR License, Certificate and Workers’ Comp',
    metaTitle: 'Texas Electrical Contractor Insurance Requirements (TDLR)',
    description: 'What TDLR requires of a Texas electrical contractor, electrical sign contractor or residential appliance installation contractor: a master electrician of record, $300,000 / $600,000 / $300,000 general liability, a certificate that matches the business name with 30-day cancellation notice, an insurer TDLR accepts, and proof of workers’ comp or a non-subscriber election.',
    lead: 'In Texas, the electrician holds a license and so does the business. An electrical contractor license from the Texas Department of Licensing and Regulation (TDLR) needs a master electrician of record, general liability at set minimums and a workers’ comp decision, all on file before the license issues and kept current after. Here is what TDLR checks, and where certificates get rejected.',
    sections: [
      { h: 'Who needs an electrical contractor license', p: [
        'No one may perform or offer electrical work in Texas without the right license, unless an exemption in Occupations Code section 1305.003 applies (section 1305.151). A business that contracts for electrical work needs an electrical contractor license, and it must either hold a master electrician license itself or employ a master electrician (section 1305.159).'
      ], list: [
        'A master electrician can be assigned to only one electrical contractor, unless they own more than 50% of the business',
        'If the master electrician of record leaves, TDLR’s application page says to notify TDLR and name a new one within 30 business days',
        'Electrical sign contractors need a master sign electrician (section 1305.160), and residential appliance installation contractors have their own license (section 1305.1618), with the same insurance and workers’ comp conditions'
      ] },
      { h: 'The liability minimums', grid: [
        ['Per occurrence', '$300,000 for bodily injury and property damage combined.'],
        ['Aggregate', '$600,000 for bodily injury and property damage combined.'],
        ['Products and completed operations', '$300,000 aggregate.'],
        ['At all times', 'The coverage must stay in force while the license is active, and proof goes in with the application and at renewal (16 TAC section 73.40).']
      ] },
      { h: 'What TDLR accepts on the certificate', list: [
        'An industry-standard certificate of insurance that states a 30-day cancellation notice',
        'An insurer that is admitted in Texas, an eligible surplus lines insurer, or another insurer rated B+ or better by A.M. Best',
        'The business name, or assumed name, on the certificate must match the business name on the application',
        'If the business uses an assumed name, list it on the certificate of liability insurance; TDLR’s business name field is limited to 40 characters',
        'An electrical contractor must give any customer who asks the insurer’s name, the policy number and the agent’s contact details'
      ], p: [
        'A mismatch between the certificate’s named insured and the license application is a common reason a certificate gets sent back. Send us the exact legal and assumed names on the application before the certificate is issued.'
      ] },
      { h: 'Workers’ comp: three ways to answer', p: [
        'The application asks the contractor to show one of three things (section 1305.159(a)(3)):'
      ], grid: [
        ['A workers’ comp policy', 'Proof is a certificate with the same industry-standard form, 30-day cancellation notice and insurer rules as the liability certificate.'],
        ['Self-insurance', 'A certificate of authority from the Division of Workers’ Compensation. TDLR notes this is generally limited to large employers.'],
        ['No coverage', 'A statement that you elected not to carry coverage under Labor Code Chapter 406, with the notice of no coverage filed through TDI’s Employer E-File system.']
      ], link: 'texasHub' },
      { h: 'What GCs and customers ask for on top', list: [
        'General liability of $1,000,000 per occurrence and $2,000,000 aggregate, far above the TDLR minimum',
        'Additional insured for ongoing and completed operations, primary and non-contributory wording, and a waiver of subrogation',
        'A workers’ comp policy, even where the license would accept a non-subscriber statement; public projects require it (Labor Code section 406.096)',
        'Commercial auto on service trucks, and coverage for tools, wire and equipment in transit or on the jobsite'
      ], link: 'contractorTx' },
      { h: 'Underwriting questions to have ready', list: [
        'Residential vs commercial vs industrial work, and new construction vs service and remodel',
        'High-voltage, solar, battery storage, low-voltage or sign work, and how high you work',
        'The master electrician’s years of experience and any prior claims',
        'Payroll, number of journeymen and apprentices, and subcontracted work'
      ] },
      { h: 'How Coast & Marsh helps', p: [
        'Coast & Marsh is an independent agency based in Florida, and Marc Kaelin is licensed in Texas as a nonresident agent. We place general liability that meets TDLR’s minimums and your contracts, issue certificates with the names TDLR expects, and quote workers’ comp or talk through a non-subscriber decision. By phone and email.'
      ], link: 'texasHub' }
    ],
    faqs: [
      ['What insurance does a Texas electrical contractor need?', 'General liability of at least $300,000 per occurrence, $600,000 aggregate and $300,000 aggregate for products and completed operations (16 TAC section 73.40), plus proof of workers’ comp, self-insurance or a non-subscriber election (Occupations Code section 1305.159).'],
      ['Does TDLR accept surplus lines insurance?', 'Yes. TDLR accepts an admitted insurer, an eligible surplus lines insurer, or another insurer rated B+ or better by A.M. Best.'],
      ['Why did TDLR reject my certificate?', 'Common reasons are a named insured that doesn’t match the business or assumed name on the application, a missing 30-day cancellation notice, or limits below the minimums. Check those before you send it.'],
      ['Do I need workers’ comp for a Texas electrical license?', 'No, but you must answer the question. Show a workers’ comp policy, a certificate to self-insure, or a statement that you elected not to carry coverage, with the notice of no coverage filed with TDI.'],
      ['Do electrical sign contractors have the same requirements?', 'Electrical sign contractors need a master sign electrician and must meet the same financial responsibility and workers’ comp conditions (Occupations Code section 1305.160). Confirm current insurance amounts with TDLR.'],
      ['Can Coast & Marsh insure my Texas electrical company?', 'Yes. Marc Kaelin holds a Texas nonresident license and works with Texas electrical contractors by phone and email. Send your license type, work mix and payroll to start.']
    ],
    related: ['contractorTx', 'texasHub', 'contractorFirstJob', 'startupNoHistory', 'contractorLossRuns', 'contractorPayrollClass'],
    cta: { short: 'Request a quote', label: 'Start a contractor quote', href: '/contractor-insurance#review', title: 'Applying for or renewing a TDLR license?', text: 'Email the exact business and assumed names on your TDLR application, your work mix and your payroll, or call or text 904-988-5026.' },
    emailItems: [
      'Business legal name and any assumed names exactly as on your TDLR application, and entity type',
      'TDLR license type and number (electrical contractor, sign contractor or residential appliance installation), or application date',
      'Master electrician of record and years of experience',
      'Work mix: residential, commercial, industrial, solar or battery, low-voltage, signs; new construction vs service',
      'Estimated annual revenue and payroll, number of electricians and apprentices, and any subcontractors',
      'Whether you carry workers’ comp or are a non-subscriber, and any GC contract insurance page',
      'When coverage needs to start, and any prior claims or “new company, no history”'
    ],
    emailSubject: 'Texas electrical contractor insurance quote',
    note: 'General information only, not legal advice, a quote or a coverage determination. Requirements reflect Texas Occupations Code Chapter 1305, 16 TAC section 73.40, and TDLR’s electrical contractor application and instructions as read in December 2026; confirm current requirements with TDLR. Eligibility, pricing and terms are set by the insurer.'
  },
  productLaunch: {
    kind: 'article',
    segment: 'newBusiness',
    group: 'local',
    date: '2026-12-13',
    parent: 'localBusiness',
    path: '/guides/new-product-launch-insurance',
    eyebrow: 'NEW PRODUCT INSURANCE',
    title: 'Insurance for a New Product Launch: Coverage That Works for You and Your Buyers',
    metaTitle: 'New Product Launch Insurance: Products Liability Explained',
    description: 'What a company bringing a new product to market needs: products and completed operations liability, occurrence vs claims-made, additional insured and contract requirements from OEMs and retailers, how sales projections drive rating, and why recall needs its own plan.',
    lead: 'Bringing a new product to market usually means a buyer, distributor or manufacturing partner asks for proof of insurance before the first order ships. The right program protects you and gives your buyer what their contract requires, without paying for coverage you don’t need yet. Here is what to sort out before launch.',
    sections: [
      { h: 'Products and completed operations liability', p: [
        'General liability policies cover two kinds of risk: injuries that happen while you are operating, and injuries caused by your product after it leaves your hands. The second part, products and completed operations, is the one that matters most for a product company. It usually has its own aggregate limit, separate from the general aggregate.',
        'Check that the policy doesn’t exclude your product type, and that it covers products you design but have made by someone else.'
      ] },
      { h: 'Occurrence or claims-made', grid: [
        ['Occurrence', 'Covers injuries that happen during the policy period, even if the claim comes years later. Simpler for buyers to accept, and often what contracts ask for.'],
        ['Claims-made', 'Covers claims first made while the policy is in force, back to a retroactive date. Can be easier to place for new or technical products, but you must keep continuous coverage and may need an extended reporting period (tail) if you stop.']
      ], p: ['Some new technologies are only available on a claims-made basis at first. If a buyer’s contract says occurrence, ask before you sign whether claims-made with a matching retroactive date will be accepted.'] },
      { h: 'What OEMs, distributors and retailers ask for', list: [
        'Specific per-occurrence and products aggregate limits',
        'Additional insured status for the buyer, often through a vendors endorsement for distributors and retailers',
        'Primary and non-contributory wording and a waiver of subrogation',
        'An indemnity clause in the supply agreement, which your insurance may or may not fully back',
        'Notice of cancellation and a current certificate before the first shipment'
      ], p: ['Send us the insurance and indemnity sections of the contract early. Some requirements can be met by endorsement; others need to be negotiated before you sign.'] },
      { h: 'How a new product is rated', p: [
        'Products liability is usually priced on projected sales, along with what the product is, where it is sold and how it could fail. With no sales history, underwriters rely on your projections and your story.'
      ], list: [
        'A realistic first-year sales estimate, by product line if you have more than one',
        'Where the product will be sold and installed, including outside the United States',
        'Who designs, manufactures and assembles each part, and the contracts with those suppliers',
        'Testing, certifications, warnings, labels and instructions',
        'Warranty terms and how you handle returns and complaints'
      ] },
      { h: 'Recall needs its own plan', p: [
        'Standard general liability policies exclude the cost of recalling or withdrawing your own product. If a defect means pulling units from customers, that cost isn’t covered by products liability. Separate product recall coverage exists for some products. At a minimum, have a written plan: how you would identify affected units, notify buyers and handle replacements.'
      ] },
      { h: 'Make suppliers share the risk', list: [
        'Ask contract manufacturers and component suppliers to carry products liability and name you as additional insured',
        'Get their certificates before production starts',
        'Keep records of which supplier made which batch, so a claim can be traced'
      ] },
      { h: 'How Coast & Marsh helps', p: [
        'We read your buyer and supplier contracts, build the submission around your product and projections, and put your coverage in front of our carriers, including specialty markets for new technology. One contact for the whole program, so you can answer the buyer’s insurance questions quickly and ship on time.'
      ], link: 'newBusiness' }
    ],
    faqs: [
      ['What insurance do I need to launch a new product?', 'At minimum, general liability with products and completed operations coverage. Depending on the product and contracts, you may also need property for inventory and tooling, professional liability for design work, and a plan for recall costs.'],
      ['Can I get products liability with no sales history?', 'Yes. Underwriters rate a new product on projected sales, the product itself and your testing, supplier contracts and warnings. A clear submission makes a big difference.'],
      ['Should my products coverage be occurrence or claims-made?', 'Occurrence is simpler and is what many buyers ask for. Claims-made can be easier to place for new technology but needs continuous coverage. Check what your buyer’s contract allows before you sign.'],
      ['My buyer wants to be an additional insured. Is that normal?', 'Yes. OEMs, distributors and retailers commonly require it, often with primary and non-contributory wording. Send us the contract language so the endorsement matches.'],
      ['Does products liability cover a recall?', 'Generally no. Standard general liability excludes the cost of recalling your own product. Recall coverage is separate.'],
      ['When should I buy coverage for a new product?', 'Before the first unit ships, and before you sign a supply or distribution agreement, so the contract’s insurance terms are ones you can meet.']
    ],
    related: ['newBusiness', 'startupNoHistory', 'localBusiness'],
    cta: { ...LOCAL_CTA, title: 'Launching a product?', text: 'Email what the product is, your first-year sales estimate and your buyer’s insurance requirements, or call or text 904-988-5026.' },
    emailSubject: 'Insurance for a new product launch',
    note: 'General information only, not legal advice, a quote or a coverage determination. Policy forms differ by insurer; read your policy and contracts for exact terms. Eligibility, pricing and terms are set by the insurer.'
  },
  acrTx: {
    kind: 'article',
    segment: 'contractors',
    group: 'contractor',
    state: 'Texas',
    date: '2026-12-28',
    parent: 'texasHub',
    path: '/guides/texas-air-conditioning-refrigeration-contractor-insurance',
    eyebrow: 'TEXAS CONTRACTORS',
    title: 'Texas A/C and Refrigeration Contractor Insurance: TDLR Class A vs Class B Requirements',
    metaTitle: 'Texas A/C and Refrigeration Contractor Insurance (TDLR Class A/B)',
    description: 'What TDLR requires of a Texas air conditioning and refrigeration contractor: Class A and Class B general liability minimums, the certificate filed after the exam, coverage kept in force while licensed, the full-time licensee each office must employ, endorsements, and what GCs and customers ask for beyond the license.',
    lead: 'Texas splits A/C and refrigeration contractor licenses into Class A and Class B, and the class you hold sets your minimum insurance. TDLR asks for the certificate after you pass the exam, and the coverage has to stay in force every day the license is active. Here is how it works.',
    sections: [
      { h: 'Class A or Class B', grid: [
        ['Class A', 'Any size or capacity of equipment (Occupations Code section 1302.253).'],
        ['Class B', 'Cooling systems of 25 tons or less and heating systems of 1.5 million BTU per hour or less of output.'],
        ['Endorsements', 'Each license carries an endorsement: environmental air conditioning, commercial refrigeration, or process cooling or heating. You can’t work outside your endorsement (section 1302.254).']
      ] },
      { h: 'The insurance TDLR requires', p: [
        'The statute leaves insurance to TDLR’s rules (section 1302.102), and a license won’t issue without evidence of the required coverage (section 1302.260(a)(5)). TDLR’s contractor application page sets these commercial general liability minimums:'
      ], grid: [
        ['Class A', '$300,000 per occurrence and $600,000 aggregate for property damage and bodily injury, and $300,000 aggregate for products and completed operations.'],
        ['Class B', '$100,000 per occurrence and $200,000 aggregate for property damage and bodily injury, and $100,000 aggregate for products and completed operations.'],
        ['Both classes', 'One policy can cover both licenses if it meets the Class A minimums.']
      ] },
      { h: 'How the certificate gets filed', list: [
        'Submit the certificate of insurance after you pass the exam; TDLR offers a sample form (ACR-COI)',
        'The certificate must show the license holder’s name and the business name',
        'Coverage must come from a provider authorized to sell liability insurance in Texas',
        'Keep commercial general liability in force at all times while licensed, and line up renewal before the policy expires',
        'Section 1302.102 lets TDLR waive the insurance requirement for licensees who don’t contract with the public; confirm with TDLR if that may apply to you'
      ] },
      { h: 'Each office needs a licensed contractor', p: [
        'A contracting company must employ a full-time license holder in each permanent office, and that license must be assigned to the company (section 1302.252(a)). A license can be assigned to only one permanent office of one company (section 1302.251(c)). A company without that licensee when the contract is signed and the work is done can’t collect a fee or enforce the contract (section 1302.252(b)).',
        'For insurance, that means the named insured, the license assignment and the office locations should line up. Tell your agent about every permanent office.'
      ] },
      { h: 'Technicians and helpers', p: [
        'Technicians must be registered or certified and work under a licensed contractor’s supervision (sections 1302.501 and 1302.503). Underwriters ask how many registered and certified technicians you employ, because payroll by job type drives both workers’ comp and general liability rating.'
      ] },
      { h: 'Beyond the license minimum', list: [
        'GC and commercial contracts commonly ask for $1,000,000 per occurrence and $2,000,000 aggregate, additional insured for ongoing and completed operations, primary and non-contributory wording and a waiver of subrogation',
        'Workers’ comp is optional for most private Texas employers, but most GCs and all public projects require it (Labor Code sections 406.002 and 406.096)',
        'Commercial auto for service vans, and inland marine for tools, gauges and equipment',
        'Refrigerant handling, rooftop work and commercial refrigeration change the risk, so describe them up front'
      ], link: 'contractorTx' },
      { h: 'How Coast & Marsh helps', p: [
        'Coast & Marsh is an independent agency based in Florida, and Marc Kaelin is licensed in Texas as a nonresident agent. We place general liability at the class minimum or your contract’s limits, whichever is higher, issue the certificate TDLR needs after your exam, and quote workers’ comp, auto and tools. By phone and email.'
      ], link: 'texasHub' }
    ],
    faqs: [
      ['What insurance does a Texas Class A A/C contractor need?', 'Commercial general liability of at least $300,000 per occurrence, $600,000 aggregate and $300,000 aggregate for products and completed operations, according to TDLR’s contractor application page.'],
      ['What insurance does a Texas Class B A/C contractor need?', 'At least $100,000 per occurrence, $200,000 aggregate and $100,000 aggregate for products and completed operations. If you hold both classes, one policy at the Class A minimums covers both.'],
      ['When do I send TDLR my certificate of insurance?', 'After you pass the exam. The certificate must show the license holder and business name, and the coverage must stay in force while the license is active.'],
      ['Is workers’ comp required for Texas HVAC contractors?', 'Not by state law for most private employers (Labor Code section 406.002). Most GC contracts and all public projects require it. Non-subscribers must file a notice of no coverage with TDI and notify employees.'],
      ['Can Coast & Marsh insure my Texas A/C company?', 'Yes. Marc Kaelin holds a Texas nonresident license and works with Texas A/C and refrigeration contractors by phone and email. Send your license class, endorsement, work mix and payroll to start.']
    ],
    related: ['contractorTx', 'texasHub', 'contractorFirstJob', 'startupNoHistory', 'contractorLossRuns', 'contractorPayrollClass'],
    cta: { short: 'Request a quote', label: 'Start a contractor quote', href: '/contractor-insurance#review', title: 'Need a certificate for TDLR after your exam?', text: 'Email your license class, endorsement, work mix and payroll, or call or text 904-988-5026.' },
    emailItems: [
      'Business legal name and any assumed names, entity type, and each permanent office location',
      'TDLR license class (A or B), endorsement and license number, or exam date',
      'Work mix: residential or commercial, new installs vs service, commercial refrigeration, rooftop units',
      'Estimated annual revenue and payroll, number of registered and certified technicians, and any subcontractors',
      'Service vehicles, tools and equipment',
      'Whether you carry workers’ comp or are a non-subscriber, and any GC contract insurance page',
      'When coverage needs to start, and any prior claims or “new company, no history”'
    ],
    emailSubject: 'Texas A/C contractor insurance quote',
    note: 'General information only, not legal advice, a quote or a coverage determination. Requirements reflect Texas Occupations Code Chapter 1302 and TDLR’s air conditioning and refrigeration contractor application page as read in December 2026; insurance rules are in 16 TAC Chapter 75, so confirm current requirements with TDLR. Eligibility, pricing and terms are set by the insurer.'
  },
  contractorOutOfState: {
    kind: 'article',
    segment: 'contractors',
    group: 'contractor',
    date: '2026-12-30',
    parent: 'contractorHub',
    path: '/guides/out-of-state-contractor-working-in-florida-insurance',
    eyebrow: 'CONTRACTOR INSURANCE',
    title: 'Out-of-State Contractor Starting Work in Florida: Workers’ Comp, License and Insurance',
    metaTitle: 'Out-of-State Contractor Working in Florida: Insurance Rules',
    description: 'What an out-of-state contractor needs before working in Florida: a Florida workers’ comp policy or Florida listed in Item 3.A, the short reciprocity window, stop-work order risk, a Florida contractor license with proof of liability insurance, and registering your company with the state.',
    lead: 'A contractor licensed and insured in another state often assumes the same paperwork works in Florida. For workers’ comp it usually doesn’t, and Florida enforces it on the job site with stop-work orders. Here is what to line up before your crew starts a Florida project.',
    sections: [
      { h: 'The short version', steps: [
        ['Workers’ comp', 'Get a Florida policy, or have Florida added to Item 3.A of your home-state policy with Florida class codes and payroll. Florida listed only in Item 3.C is not proof of coverage.'],
        ['Contractor license', 'Most construction trades need a Florida license. Your home-state license does not carry over, though certification by endorsement may be available.'],
        ['Your company', 'A business formed in another state generally needs authority to transact business in Florida before it starts work here.'],
        ['Liability and contracts', 'Confirm your general liability, auto and umbrella cover Florida work, then buy to the limits in the Florida contract.']
      ] },
      { h: 'Workers’ comp: Florida wants Florida coverage', p: [
        'Section 440.10(1)(g), Florida Statutes, requires any employer with employees engaged in work in Florida to carry a Florida policy or endorsement that uses Florida class codes, rates, rules and manuals. Florida’s rule on this (69L-6.019, Florida Administrative Code) spells out what counts:'
      ], list: [
        'A policy from an insurer authorized in Florida, with “Florida” in Item 3.A of the information page and Florida class codes, rates and estimated Florida payroll in Item 4',
        'Or an endorsement to your home-state policy that does the same thing',
        'A policy that lists Florida only in Item 3.C (“other states”) is not valid proof of coverage for Florida work',
        'For out-of-state construction employers, employees count as engaged in work in Florida when they do construction work here, when a superintendent or permanent staff member is assigned to a Florida project, or when you hire Florida workers for Florida contracts'
      ] },
      { h: 'The reciprocity window is short', p: [
        'Section 440.094, Florida Statutes, lets an employee who is temporarily in Florida stay under the home state’s workers’ comp, but only when the home-state policy covers the Florida work and the home state has a reciprocal arrangement with Florida. “Temporarily” means no more than 10 consecutive days, or 25 total days, in a calendar year.',
        'The Division of Workers’ Compensation keeps the list of states that qualify, and it notes at least one listed state’s reciprocity does not apply to construction. If your project will run longer than that, or your state isn’t on the list, plan on Florida coverage from day one. Confirm your state with the Division before you rely on reciprocity.'
      ] },
      { h: 'What happens if the coverage is wrong', p: [
        'The Division says an out-of-state contractor that doesn’t meet these requirements gets a stop-work order and a penalty of two times the workers’ comp premium it would have paid, looking back up to two years. A stop-work order shuts the job down until it is resolved, which is usually worse for the schedule than the penalty is for the budget.'
      ], list: [
        'Ask your home-state agent today whether Florida is in Item 3.A, not just Item 3.C',
        'Get a certificate that shows Florida coverage before mobilizing a crew',
        'Florida also requires proof of workers’ comp, or a construction exemption certificate, before a building permit is issued (section 440.103)'
      ] },
      { h: 'Owner exemptions and your company registration', p: [
        'In construction, Florida requires workers’ comp once a business has one employee. Owners can apply for a construction exemption, but the officer must be listed on the records of the Florida Division of Corporations, and the application lists any Florida contractor licenses held (section 440.05). The certificate is $50 and valid for two years. An exemption covers only the exempt owners, never employees.',
        'Section 605.0902, Florida Statutes, says a foreign LLC may not transact business in Florida until it obtains a certificate of authority. Registering your company in Florida usually comes first, because the license, the exemption and the policy all need to show the same business name.'
      ], link: 'contractorExemptWc' },
      { h: 'Your Florida contractor license needs proof of liability insurance', p: [
        'The Division says most construction trades in Florida require a contractor license. Under section 489.115, the Construction Industry Licensing Board can certify by endorsement an applicant who holds another state’s license with substantially equivalent criteria, holds a license from a state with a reciprocal agreement with the board, or has held another state’s license for at least 10 years and applies for the same or a similar license. Confirm which path fits you with the DBPR.',
        'Either way, the license application requires an affidavit of public liability and property damage insurance in the amounts set by board rule, and the certificate must show the business name on the application.'
      ], link: 'contractorLicenseReq' },
      { h: 'General liability, auto and the Florida contract', grid: [
        ['General liability', 'Many contractor policies cover work anywhere in the United States, but some limit the states or project types they will cover, or exclude certain Florida work. Read the declarations and any designated-location or state exclusions before you bid.'],
        ['Contract requirements', 'Florida GCs and owners set their own limits, usually $1,000,000 per occurrence and $2,000,000 aggregate, with additional insured, primary and non-contributory and waiver of subrogation wording. Send us the insurance page early.'],
        ['Trucks and equipment', 'Tell your auto carrier when vehicles will be garaged in Florida for a project. Tools and equipment (inland marine) coverage should follow your equipment to the job site.'],
        ['Subcontractors', 'If you hire Florida subs, collect a certificate of workers’ comp, or the owner’s exemption, before they start. Florida can hold you responsible for uninsured subs’ employees (section 440.10).']
      ] },
      { h: 'Coverage needed by a start date, and no Florida loss history', p: [
        'Most out-of-state contractors find out about the Florida rules when the GC asks for a certificate a week before mobilization. A Florida policy or a Florida endorsement can take time to arrange, so start when you sign the contract, not when you ship equipment.',
        'Having no Florida history is not a problem by itself. Underwriters look at your loss runs from your home state, years in business, the work you will do here and your estimated Florida payroll. Send those together and the quote moves faster.'
      ], link: 'contractorLossRuns' },
      { h: 'How Coast & Marsh helps', p: [
        'We are an independent Florida agency licensed to place contractor coverage here. We read your current policies and the Florida contract, sort out whether you need a Florida policy or an endorsement, line up general liability, auto and tools for the Florida work, and put your coverage in front of our carriers so certificates are ready by your start date. One contact for the Florida side of your business.'
      ], link: 'newContractors' }
    ],
    faqs: [
      ['Does my home-state workers’ comp policy cover my crew in Florida?', 'Only if Florida is listed in Item 3.A of the policy with Florida class codes and payroll, or your employees qualify under reciprocity for a short stay (no more than 10 consecutive days or 25 total days a year, from a qualifying state). Florida listed only in Item 3.C is not valid proof of coverage.'],
      ['What is the difference between Item 3.A and Item 3.C?', 'Item 3.A lists the states where the policy applies as if it were that state’s policy. Item 3.C lists other states where coverage may extend later. Florida’s rule says a policy that lists Florida only in 3.C does not meet the requirement.'],
      ['What happens if Florida finds my crew without Florida coverage?', 'The Division of Workers’ Compensation says it issues a stop-work order and assesses a penalty of two times the premium you would have paid, for up to two years back.'],
      ['Can I use my license from another state in Florida?', 'Not directly. Most construction trades need a Florida license. Section 489.115 allows certification by endorsement in some cases, such as a substantially equivalent license or 10 years licensed in another state. Confirm with the DBPR.'],
      ['Do I need to register my out-of-state company in Florida?', 'A foreign LLC may not transact business in Florida until it obtains a certificate of authority (section 605.0902). Officers also need to be on Division of Corporations records to apply for a construction exemption.'],
      ['Will my general liability policy cover a Florida job?', 'Often, but not always. Some policies limit the states or kinds of projects they cover. Send us the declarations and the Florida contract’s insurance page and we will tell you what we see.']
    ],
    related: ['contractorHub', 'contractorFirstJob', 'contractorExemptWc', 'contractorLicenseReq', 'contractorLossRuns', 'contractorPayrollClass'],
    cta: { short: 'Request a quote', label: 'Start a contractor quote', href: '/contractor-insurance#review', title: 'Starting a Florida project soon?', text: 'Email your current policies, the Florida contract’s insurance page and your start date, or call or text 904-988-5026.' },
    emailItems: [
      'Business name, home state, entity type, and whether the company is registered in Florida yet',
      'Florida license held or applied for, or your home-state license and trade',
      'The Florida project: city or county, type of work, start date and expected length',
      'Estimated Florida payroll by type of work, and how many workers will be in Florida',
      'Your current workers’ comp information page (Items 3.A and 3.C) and general liability declarations',
      'Vehicles and equipment coming to Florida, and any Florida subcontractors',
      'The insurance page of the Florida contract',
      'Loss runs for the last three to five years, or “new business, no history”'
    ],
    emailSubject: 'Out-of-state contractor working in Florida: insurance quote',
    note: 'General information only, not legal advice, a quote or a coverage determination. Workers’ comp points reflect sections 440.05, 440.094, 440.10 and 440.103, Florida Statutes (2026), rule 69L-6.019, Florida Administrative Code, and the Division of Workers’ Compensation out-of-state contractor page as read in December 2026; licensing points reflect section 489.115 and company registration section 605.0902. Confirm your situation with the Division of Workers’ Compensation and the DBPR. Eligibility, pricing and terms are set by the insurer.'
  },
  startupNoHistory: {
    kind: 'article',
    segment: 'newBusiness',
    group: 'local',
    date: '2026-12-13',
    parent: 'localBusiness',
    path: '/guides/startup-insurance-no-loss-history',
    eyebrow: 'NEW BUSINESS INSURANCE',
    title: 'Startup With No Loss History? What Underwriters Ask and How to Answer',
    metaTitle: 'Startup Insurance With No Loss History: What Underwriters Ask',
    description: 'Why a new business with no claims history still gets questions from underwriters, what they look at instead (owner experience, contracts, projections, controls), and what to send so a startup gets a real quote instead of a decline.',
    lead: 'A brand-new business has no claims, but it also has no track record. Underwriters can’t look at three years of loss runs, so they look at the people, the plan and the paperwork instead. The startups that get the best quotes answer those questions before they are asked.',
    sections: [
      { h: 'Why “no losses” isn’t the same as a clean history', p: [
        'For an established business, loss runs show how the company has actually performed. A startup has none, so the underwriter has to judge risk from everything else. Some carriers require a minimum number of years in business for certain types of work; specialty markets often fill that gap.'
      ] },
      { h: 'What underwriters ask instead', grid: [
        ['The owners’ experience', 'Years in the trade or industry, prior roles, and whether the owners ran or worked for a similar business. A new company led by people with ten years in the field is a different risk from a first-time venture.'],
        ['What you will actually do', 'A specific description of your work, products or services, and what you won’t do. Vague descriptions get classified in the riskiest category that might apply.'],
        ['Projections', 'Expected revenue and payroll for the first 12 months, split by type of work if you do more than one thing.'],
        ['Contracts and customers', 'Who you will work for, and what insurance your leases, customer contracts or supply agreements require.'],
        ['Licenses and controls', 'Professional or contractor licenses, certifications, safety or quality procedures, and how you vet subcontractors and suppliers.'],
        ['Prior insurance history', 'Claims, cancellations or declines at the owners’ prior businesses. Application questions often ask about these, so answer them accurately.']
      ] },
      { h: 'What to send with a startup application', list: [
        'A one-page summary: what the business does, who runs it and their experience',
        'Owner résumés or a short paragraph on each owner’s background',
        'First-year revenue and payroll estimates, by type of work',
        'Licenses, certifications and your entity documents',
        'The insurance sections of any lease or contract you have signed or are about to sign',
        'Your website, if you have one. Underwriters often look at it, so make sure it describes what you actually do',
        'Loss runs from an owner’s prior business, if one existed and was clean'
      ] },
      { h: 'Mistakes that slow a startup quote', list: [
        'Listing every service you might someday offer, which pulls in higher-risk classes',
        'Projections that don’t match the business plan you gave a lender or landlord',
        'Leaving out an owner’s prior business, then having it surface later',
        'Waiting until the week a lease or contract starts to ask for a certificate'
      ] },
      { h: 'Your first year builds your history', p: [
        'The first policy year becomes your loss history. Report payroll and revenue accurately at audit, keep certificates from subcontractors and suppliers, and report incidents promptly. At renewal, a clean first year with accurate records gives underwriters what they didn’t have the first time.'
      ] },
      { h: 'How Coast & Marsh helps', p: [
        'We write the startup story underwriters need, built from your experience, plan and contracts, then put your coverage in front of our carriers, including specialty markets that work with new ventures. One contact from the first certificate through your first renewal.'
      ], link: 'newBusiness' }
    ],
    faqs: [
      ['Can a startup with no loss history get business insurance?', 'Yes. Most small business policies don’t require a track record. Underwriters look at the owners’ experience, your plan and your contracts instead, and specialty markets work with new ventures that standard carriers turn down.'],
      ['What do underwriters look at for a new business?', 'The owners’ experience, a specific description of the work, first-year revenue and payroll projections, licenses, contracts and any prior claims or declines at the owners’ earlier businesses.'],
      ['Can I use loss runs from my previous business?', 'If an owner ran a similar business before, its loss runs can help show experience. Send them if the history is clean and relevant.'],
      ['Why was my startup declined?', 'Often because the description was too broad, the projections didn’t match the work, or the carrier has a minimum years-in-business rule. A clearer submission to a different market frequently gets a quote.'],
      ['When should a startup buy insurance?', 'Before signing a lease or contract, hiring or opening to customers. Landlords and customers usually want a certificate before you start.']
    ],
    related: ['newBusiness', 'newContractors', 'contractorLossRuns', 'productLaunch', 'cleaningBusiness'],
    cta: { ...LOCAL_CTA, title: 'Starting a business with no track record?', text: 'Email what you do, the owners’ experience and your first-year estimates, or call or text 904-988-5026.' },
    emailSubject: 'Startup insurance quote (new business)',
    note: 'General information only, not a quote or a coverage determination. Underwriting guidelines differ by insurer and type of business. Eligibility, pricing and terms are set by the insurer.'
  },
  cleaningBusiness: {
    kind: 'article',
    segment: 'newBusiness',
    group: 'local',
    date: '2026-12-21',
    parent: 'localBusiness',
    path: '/guides/cleaning-business-insurance-florida',
    eyebrow: 'CLEANING BUSINESS INSURANCE',
    title: 'Starting a Cleaning or Janitorial Business in Florida: What Insurance You Need',
    metaTitle: 'Cleaning and Janitorial Business Insurance in Florida',
    description: 'A plain guide for new Florida cleaning and janitorial businesses: general liability, workers’ comp once you hire, 1099 cleaners, janitorial bonds, and the certificate, additional insured and waiver wording commercial clients and property managers ask for.',
    lead: 'Most new cleaning businesses find out what insurance they need the day a property manager or office client asks for a certificate. This guide walks through what to have before that first contract: liability for the client’s property and people, workers’ comp once you hire, a bond if clients want one, and the paperwork commercial clients expect.',
    sections: [
      { h: 'Start with general liability', p: [
        'General liability covers injuries to other people and damage to their property caused by your work: a client slips on a floor you just mopped, a cleaning product stains a carpet, or a cleaner knocks over a TV. It is the policy almost every commercial client, property manager and homeowners’ association asks to see first.'
      ], list: [
        'Ask how the policy treats damage to the property you are actively working on. Many liability policies exclude damage to the specific part of a property you are working on, so read that wording with us before you rely on it',
        'Ask whether lost keys and lockouts are covered. If you hold clients’ keys or alarm codes, a lost key can mean rekeying a whole building',
        'Many commercial contracts ask for $1,000,000 per occurrence and $2,000,000 aggregate. Read your contract’s insurance page before you pick limits'
      ] },
      { h: 'Workers’ comp once you hire', p: [
        'Florida requires a business outside construction to carry workers’ compensation once it has four or more employees (section 440.02, Florida Statutes). The Division of Workers’ Compensation says business owners who are corporate officers or LLC members count toward that number unless they have elected an exemption. Sole proprietors and partners outside construction are not counted unless they choose to be covered.',
        'Even below four employees, many commercial clients and property managers require a workers’ comp policy or proof of exemption before your crew can work in their building. Cleaning work means ladders, wet floors, lifting and chemicals, so injuries are common.'
      ] },
      { h: 'What about 1099 cleaners?', p: [
        'Calling a cleaner an independent contractor doesn’t settle the question. Under section 440.02(18)(d), Florida Statutes, a worker outside construction is an independent contractor only if they meet at least four of six tests, or the facts otherwise show they run their own business: their own business and equipment, a federal employer identification number, payment to a business rather than to the person, a business bank account, work for other clients, and payment by the job rather than by the hour. The law puts the burden of proving independent status on the person claiming it.',
        'If your cleaners work your schedule, use your supplies and are paid by the hour, a carrier may treat them as employees at audit and add their pay to your payroll. Collect a certificate of insurance from any cleaner who has their own policy, and tell us how your team is paid so the quote matches reality.'
      ], link: 'homeCareWc' },
      { h: 'Janitorial bonds', p: [
        'A janitorial or business service bond responds when an employee steals from a client. Florida does not require one to open a cleaning business, but many commercial clients, offices and residential customers ask for it, and having one can help win the first contract.'
      ], list: [
        'Ask whether the bond covers only W-2 employees or also contractors you send to a client',
        'Ask what proof the bond needs before it pays a theft claim',
        'Some businesses carry crime coverage instead of, or alongside, a bond. We can explain the difference for your clients’ requirements'
      ] },
      { h: 'Other coverage to consider', grid: [
        ['Hired and non-owned auto', 'If you or your cleaners drive personal cars between jobs, a personal auto policy may not respond to a business accident. Hired and non-owned auto fills that gap. Vehicles titled to the business need commercial auto.'],
        ['Equipment', 'General liability does not cover your own floor machines, carpet extractors and pressure washers. Tools and equipment coverage protects them on the job and in the vehicle.'],
        ['Specialty cleaning', 'Post-construction cleanup, mold or biohazard work, window cleaning above ground level and pressure washing are rated differently from routine cleaning. Tell us up front if you do them.']
      ] },
      { h: 'What commercial clients and property managers ask for', list: [
        'A certificate of insurance before your first day in the building, often with the client or property manager named as certificate holder',
        'Additional insured status, which extends your liability coverage to the client for claims arising from your work',
        'Waiver of subrogation, so your insurer can’t pursue the client after paying a claim',
        'Primary and non-contributory wording, so your policy pays before the client’s',
        'Workers’ comp or proof of exemption, and sometimes a janitorial bond',
        'Thirty days’ notice of cancellation, which not every policy can provide. Ask before you sign'
      ], link: 'newBusiness' },
      { h: 'Need coverage by a start date with no loss history?', p: [
        'A new cleaning business has no claims history, so underwriters look at the owner’s experience, the type of buildings you clean, your client mix and how you hire. If a contract starts on a set date, send the contract’s insurance page and your start date at the same time as your application, so the policy and certificate can line up with the first day.',
        'If a prior policy was canceled or non-renewed, or there was a claim, say so up front. Specialty markets can often still quote, and a disclosed claim is far easier to place than one that turns up later.'
      ], link: 'startupNoHistory' },
      { h: 'How Coast & Marsh helps', p: [
        'We are an independent Florida agency, and new service businesses are a big part of what we do. We read your client contracts, line up liability, workers’ comp or an exemption, a bond and auto, and put your coverage in front of our carriers so the certificates are ready for your first building. One contact for the whole package.'
      ] }
    ],
    faqs: [
      ['What insurance does a new cleaning business need in Florida?', 'Most start with general liability. Workers’ compensation is required once a non-construction business has four or more employees, counting owners who are corporate officers or LLC members unless they elected an exemption. Many clients also ask for a janitorial bond, and you need auto coverage if you drive for work.'],
      ['Do I need workers’ comp if all my cleaners are 1099?', 'Maybe. Florida law treats a worker outside construction as an independent contractor only if they meet the tests in section 440.02(18)(d), Florida Statutes, and the person claiming independent status has to prove it. Cleaners who work your schedule with your supplies may be counted as employees.'],
      ['Is a janitorial bond required in Florida?', 'Florida does not require one to open a cleaning business, but many commercial and residential clients ask for one. It responds when an employee steals from a client.'],
      ['What is additional insured on a cleaning contract?', 'It extends your general liability coverage to the client or property manager for claims that arise from your work. Most commercial cleaning contracts ask for it, along with a certificate of insurance before you start.'],
      ['Can I get insured if my last policy was canceled after a claim?', 'Often yes, through specialty markets. Tell us about the claim and the cancellation up front, with loss runs if you have them.'],
      ['How fast can a new cleaning business get a certificate?', 'It depends on the work and the information you send. Send what you clean, your team, your start date and the contract’s insurance page together and we can usually move quickly.']
    ],
    related: ['newBusiness', 'startupNoHistory', 'localBusiness', 'homeCareAuto', 'coiCertificateHolder'],
    cta: { ...LOCAL_CTA, title: 'Starting a cleaning business?', text: 'Email what you clean, how many cleaners you have, your start date and your client’s insurance page, or call or text 904-988-5026.' },
    emailItems: [
      'Business name and entity type (LLC, corporation or sole proprietor), and the counties you work in',
      'What you clean (homes, offices, medical, post-construction, windows) and any specialty work',
      'Estimated first-year revenue and payroll',
      'Number of cleaners, and whether they are W-2 employees or 1099 contractors',
      'Vehicles and equipment you use',
      'When coverage needs to start, and the insurance page of any client contract or property manager requirement',
      'Whether you need a janitorial bond',
      'Any prior claims, cancellations or non-renewals, or “new business, no history”'
    ],
    emailSubject: 'Cleaning business insurance quote',
    note: 'General information only, not legal advice, a quote or a coverage determination. Workers’ comp rules summarized here reflect section 440.02, Florida Statutes, and Division of Workers’ Compensation guidance as of December 2026; confirm your situation with the Division of Workers’ Compensation. Policy and bond wording differs by insurer. Eligibility, pricing and terms are set by the insurer.'
  },
  coiCertificateHolder: {
    kind: 'article',
    segment: 'newBusiness',
    group: 'local',
    date: '2026-12-27',
    parent: 'localBusiness',
    path: '/guides/certificate-of-insurance-certificate-holder-vs-additional-insured',
    eyebrow: 'CERTIFICATES OF INSURANCE',
    title: 'Need a Certificate of Insurance by Friday? Certificate Holder vs Additional Insured',
    metaTitle: 'Certificate Holder vs Additional Insured: COI Guide for Florida',
    description: 'What a client, landlord or general contractor means when they ask for a certificate of insurance, the difference between certificate holder and additional insured, waiver of subrogation and primary and non-contributory wording, and how to get a certificate out on a deadline.',
    lead: 'A new client, landlord or general contractor says, “Send us your certificate of insurance by Friday, with us as additional insured.” Those words mean different things, and getting them wrong is the most common reason a certificate is rejected and a start date slips. This guide explains what each request means and how to get a certificate out on time, even if you don’t have a policy yet.',
    sections: [
      { h: 'What a certificate of insurance is, and isn’t', p: [
        'A certificate of insurance is a one-page summary of the policies you carry: who the insurers are, the policy numbers and dates, the limits, and who the certificate was issued to. It is proof that coverage exists on the day it is issued.',
        'It is not the policy. Most certificates say at the top that they are issued as information only and confer no rights on the certificate holder. Typing a client’s name onto a certificate doesn’t change your coverage. Only an endorsement on the policy does that.'
      ] },
      { h: 'Certificate holder vs additional insured', grid: [
        ['Certificate holder', 'The person or company the certificate is addressed to. They get proof that you are insured, and many policies can send them notice if coverage is canceled. They get no coverage under your policy.'],
        ['Additional insured', 'A person or company added to your liability policy by endorsement. If they are sued because of your work, your policy can defend and pay for them, within the endorsement’s terms. The certificate should show the box checked and describe the endorsement.'],
        ['Additional interest or loss payee', 'Used for property, equipment and vehicles. A lender or lessor with a financial interest in the property is shown so it is notified or paid on a covered loss. This is not the same as additional insured on liability.']
      ] },
      { h: 'The other words that show up in the request', list: [
        'Waiver of subrogation: your insurer gives up its right to recover a claim payment from the client. It is usually added by endorsement, sometimes for a set fee per contract, and can apply to general liability, auto and workers’ comp',
        'Primary and non-contributory: your policy pays first and won’t ask the client’s own insurance to share the loss',
        'Ongoing and completed operations: for contractors, additional insured status that covers the client both while you work and after the job is finished',
        'Notice of cancellation: many contracts ask for 30 days’ notice to the certificate holder. Not every policy can promise that, so ask before you sign',
        'Per project aggregate: a contract may ask that your aggregate limit apply separately to each job'
      ] },
      { h: 'Why certificates get rejected', list: [
        'The additional insured box is checked, but the policy has no matching endorsement',
        'The client’s name doesn’t match the contract exactly, or the property owner and manager are both required and only one is listed',
        'A limit is below the contract, often the aggregate, auto or umbrella limit',
        'Workers’ comp is missing, or an exemption was sent where the contract asks for a policy',
        'The policy is set to expire before the job ends and no renewal certificate is on file',
        'The certificate was edited by hand. Only your agent or insurer should issue or change a certificate'
      ] },
      { h: 'Florida workers’ comp and certificates', p: [
        'Florida contractors are responsible for workers’ comp for a subcontractor’s employees when the subcontractor doesn’t carry it (section 440.10, Florida Statutes). That is why general contractors ask every sub for a workers’ comp certificate or a copy of a certificate of election to be exempt before work starts. The Division of Workers’ Compensation lets anyone look up a business’s policy or exemption on its website.',
        'An exemption covers only the officer or member named on it. If the general contractor’s contract asks for a policy, an exemption won’t meet it.'
      ], link: 'contractorExemptWc' },
      { h: 'Need the certificate by a date with no policy yet?', steps: [
        ['Day 1', 'Send us the contract’s or lease’s insurance page, the exact names to list, and the date the certificate is due. That page sets the limits and wording, so it comes first.'],
        ['Day 1-2', 'We match coverage to the requirements and put your coverage in front of our carriers. A new business with no loss history is quoted on experience, the work you do and your estimates, so send those with the request.'],
        ['When you accept a quote', 'The policy is bound once the application is signed and the down payment is made. Endorsements for additional insured, waiver of subrogation and primary and non-contributory wording are added at binding if the policy allows them.'],
        ['Same day as binding', 'We issue the certificate to the client, with the endorsement wording or copies they asked for. Each new client after that is usually a quick certificate request, not a new policy.']
      ], link: 'startupNoHistory' },
      { h: 'Keep certificates from your own subs and vendors', p: [
        'The same rules run the other way. If you hire subcontractors or vendors, collect their certificates before they start, check the dates, and ask to be named as additional insured where your contract requires it. At audit, an insurer may charge for an uninsured sub as if it were your own payroll.'
      ], link: 'contractorPayrollClass' },
      { h: 'How Coast & Marsh helps', p: [
        'We are an independent Florida agency. We read the insurance page of your contract or lease before you sign, set up the endorsements the client actually needs, and issue certificates for each new client as the work comes in. One contact for the policy and every certificate.'
      ], link: 'newBusiness' }
    ],
    faqs: [
      ['What is the difference between a certificate holder and an additional insured?', 'A certificate holder only receives proof that you are insured. An additional insured is added to your liability policy by endorsement and can be defended and covered for claims arising from your work, within the endorsement’s terms.'],
      ['Does being listed on a certificate give my client coverage?', 'No. Most certificates say they are issued as information only and confer no rights on the holder. Coverage for the client comes from an additional insured endorsement on the policy.'],
      ['What is a waiver of subrogation?', 'An agreement, added to the policy by endorsement, that your insurer won’t try to recover what it paid on a claim from the client. Many commercial contracts and leases ask for it on general liability, auto and workers’ comp.'],
      ['How fast can I get a certificate of insurance?', 'If you already have a policy, a certificate is usually quick. If you need a new policy, it depends on the type of work and how complete your information is. Send the contract’s insurance page, your start date and your business details together.'],
      ['Can I get a certificate if my business is brand new?', 'Yes. A new business with no loss history can be quoted on the owners’ experience, the work you will do and your first-year estimates. The certificate is issued once the policy is bound.'],
      ['Is a workers’ comp exemption the same as a workers’ comp certificate?', 'No. A Florida exemption covers only the officer or member named on it. If a contract asks for a workers’ comp policy, an exemption won’t satisfy it.']
    ],
    related: ['newBusiness', 'startupNoHistory', 'cleaningBusiness', 'autoLease', 'contractorExemptWc'],
    cta: { ...LOCAL_CTA, title: 'Need a certificate by a date?', text: 'Email the insurance page of your contract or lease, the names to list and the due date, or call or text 904-988-5026.' },
    emailItems: [
      'Business name and entity type (LLC, corporation or sole proprietor), and your business address',
      'What you do, in a sentence or two',
      'The insurance page of the contract, lease or vendor agreement, and the exact names to list on the certificate',
      'The date the certificate is due and when work starts',
      'Your current policy and expiration date, or “no policy yet”',
      'Estimated revenue and payroll, number of employees, and any subcontractors',
      'Any prior claims, cancellations or non-renewals, or “new business, no history”'
    ],
    emailSubject: 'Certificate of insurance request',
    note: 'General information only, not legal advice, a quote or a coverage determination. Endorsement wording, availability and any fees differ by insurer and policy. Contract insurance requirements are set by your contract, not this page. Workers’ comp points reflect section 440.10, Florida Statutes, and Division of Workers’ Compensation guidance as of December 2026.'
  },
  privateClient: { path: '/private-client', title: 'Private client insurance for coastal Florida homes' },
  boatHub: { path: '/boat-insurance', title: 'Florida boat and yacht insurance' },
  contractorHub: { path: '/contractor-insurance', title: 'Florida contractor insurance' },
  newContractors: { path: '/contractor-insurance/new-contractors', title: 'Insurance for new Florida contractors and startups' },
  contractorLicenseReq: { path: '/guides/florida-contractor-license-insurance-requirements', title: 'Florida contractor license insurance requirements' },
};

export const GUIDE_PAGES = Object.values(GUIDES).filter((g) => g.kind);
