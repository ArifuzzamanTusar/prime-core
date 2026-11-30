const office = '100 Park Avenue, 16th Floor, New York, NY 10017';

export const locations = [
  {
    slug: 'new-york',
    path: '/locations/new-york',
    shortName: 'New York',
    navLabel: 'Medical billing in New York',
    serviceType: 'Medical billing in New York',
    title: 'Medical Billing Services in New York',
    metaTitle: 'Medical Billing in New York',
    description:
      'Medical billing for New York practices from one office at 100 Park Avenue, 16th Floor, New York, NY 10017. The published book rates are not a state rate.',
    keywords: ['medical billing new york', 'medical billing services NY'],
    eyebrow: 'New York',
    lead: [
      'Medical billing services in New York means coding, claim submission, denial work, and payment posting for practices in this state. PrimeCore Medical Billing does that work from one office, at 100 Park Avenue, 16th Floor, New York, NY 10017.',
      'The New York difference is the payer mix. Commercial plans sit next to NY Medicaid Managed Care, Workers\' Compensation, and No-Fault. This page covers that mix, what the published ledger measures, and how a practice asks for a free 90-day claims review.',
    ],
    tableCaption: 'New York payers a PrimeCore account already works with',
    table: [
      {
        work: 'Commercial plans',
        check: 'Contracted fee schedule, authorization rules, and the remittance that follows adjudication.',
      },
      {
        work: 'NY Medicaid Managed Care',
        check: 'The member\'s plan is billed. A fee-for-service Medicaid claim does not replace it.',
      },
      {
        work: 'Workers\' Compensation',
        check: 'The New York workers\' compensation fee schedule and the required medical reports.',
      },
      {
        work: 'No-Fault',
        check: 'No-fault forms and verification, which are not a commercial CMS-1500 workflow.',
      },
      {
        work: 'One office',
        check: `${office}. There is no second New York office.`,
      },
    ],
    sections: [
      {
        id: 'office',
        heading: 'Where is the New York medical billing office?',
        paragraphs: [
          'The only office is in Manhattan, at 100 Park Avenue, 16th Floor, New York, NY 10017. Hours are Monday through Friday, 8:00 AM to 6:00 PM EST. Practices elsewhere in New York State use the same account team inside their own EHR. PrimeCore does not open a storefront in each city it bills.',
          'The firm was founded in New York in 2024. The about page describes a New York headquarters and work that is expanding nationally. A national claim still has to follow the payer that actually received it.',
        ],
      },
      {
        id: 'payers',
        heading: 'Which New York payers change the claim?',
        paragraphs: [
          'NY Medicaid Managed Care is billed to the member\'s plan. Workers\' Compensation follows the workers\' compensation fee schedule and medical reporting, not a commercial contract. No-Fault uses its own forms and verification. The about page already names those programs as the New York work.',
          'Those programs do not add a second set of performance numbers. The published book rates stay the book rates.',
        ],
      },
    ],
    related: [
      { href: '/resources/workers-comp-no-fault-billing-new-york', label: 'Workers Compensation and No-Fault billing in New York' },
      { href: '/about', label: 'New York programs on the about page' },
    ],
    faqs: [
      {
        question: 'Do you have more than one New York office?',
        answer:
          'No. The office is 100 Park Avenue, 16th Floor, New York, NY 10017. Practices in other parts of the state are billed from that office through the practice\'s EHR.',
      },
      {
        question: 'Can a New York practice keep its current EHR?',
        answer:
          'Yes. PrimeCore works with Epic, eClinicalWorks, Athenahealth, Kareo/Tebra, ModMed, AdvancedMD, NextGen, and Cerner.',
      },
      {
        question: 'How long does a New York practice take to go live?',
        answer:
          'Most practices are submitting claims within 10 to 14 business days. The agreement is month to month. The free review covers the trailing 90 days of claims and does not require a contract.',
      },
    ],
    og: {
      eyebrow: 'New York',
      headline: 'Medical billing',
      highlightedHeadline: 'in New York.',
    },
  },
  {
    slug: 'new-york-city',
    path: '/locations/new-york-city',
    shortName: 'New York City',
    navLabel: 'Medical billing in New York City',
    serviceType: 'Medical billing in New York City',
    title: 'Medical Billing Services in New York City',
    metaTitle: 'Medical Billing New York City',
    description:
      'Medical billing for Manhattan, Brooklyn, Queens, the Bronx, and Staten Island from the Park Avenue office. There is no second office in another borough.',
    keywords: ['medical billing nyc', 'medical billing new york city'],
    eyebrow: 'New York City',
    lead: [
      'Medical billing services in New York City are the same revenue cycle work, done for practices in the boroughs. PrimeCore Medical Billing\'s only office is in Manhattan, at 100 Park Avenue, 16th Floor, New York, NY 10017.',
      'A practice in Brooklyn, Queens, the Bronx, or Staten Island does not get a different biller or a borough office. The coder works in the practice\'s EHR, and the weekly ledger is the same report. Below is what that means for an NYC group, including the payers that show up on city claims.',
    ],
    tableCaption: 'How NYC boroughs are billed from one Manhattan office',
    table: [
      {
        work: 'Manhattan',
        check: `The office is here: ${office}.`,
      },
      {
        work: 'Brooklyn',
        check: 'Same account team. No Brooklyn office. Work is done in the practice EHR.',
      },
      {
        work: 'Queens',
        check: 'Same account team and the same weekly ledger. No Queens office.',
      },
      {
        work: 'The Bronx',
        check: 'Claims, denials, and payment posting run from the Manhattan office.',
      },
      {
        work: 'Staten Island',
        check: 'No Staten Island office. The practice keeps its EHR and its payers.',
      },
    ],
    sections: [
      {
        id: 'office',
        heading: 'Where do NYC practices send their billing?',
        paragraphs: [
          'They do not ship charts across boroughs. Charge entry, coding, and denial work happen in the system the practice already uses. The people doing that work are based at the Manhattan office. There is no PrimeCore office in another borough.',
          'The weekly performance ledger goes to the practice\'s leaders. It is the same style of report described on the services page, not a separate NYC scorecard.',
        ],
      },
      {
        id: 'payers',
        heading: 'What shows up on a New York City claim?',
        paragraphs: [
          'City practices bill commercial plans and, for many members, a Medicaid managed care plan rather than fee-for-service Medicaid. Injury care adds Workers\' Compensation or No-Fault. Those programs are statewide. The borough does not change the form.',
          'Specialty pages cover orthopedic, cardiology, neurology, pain management, and surgical billing for groups that need the coding detail. An NYC address does not change the modifier rules on those pages.',
        ],
      },
    ],
    related: [
      { href: '/specialties/orthopedics-billing-new-york', label: 'Orthopedic billing in New York' },
    ],
    faqs: [
      {
        question: 'Is the office in New York City?',
        answer:
          'Yes. It is in Manhattan at 100 Park Avenue, 16th Floor, New York, NY 10017. That is the only office. It is not a post office box and it is not a borough-by-borough network.',
      },
      {
        question: 'Do Brooklyn or Queens practices need to visit the office?',
        answer:
          'No. Onboarding and daily billing are done in the practice\'s EHR. The free 90-day claims review is a written report, not an in-office meeting requirement.',
      },
      {
        question: 'How is an NYC result different from the published ledger?',
        answer:
          'It is not given a separate public rate. The trailing 90-day figures on the results page are the book composite. An NYC practice reads its own weekly ledger for its own numbers.',
      },
    ],
    og: {
      eyebrow: 'New York City',
      headline: 'Medical billing',
      highlightedHeadline: 'in New York City.',
    },
  },
  {
    slug: 'long-island',
    path: '/locations/long-island',
    shortName: 'Long Island',
    navLabel: 'Medical billing on Long Island',
    serviceType: 'Medical billing on Long Island',
    title: 'Medical Billing Services on Long Island',
    metaTitle: 'Medical Billing on Long Island',
    description:
      'Medical billing for Nassau and Suffolk from the Manhattan office at 100 Park Avenue. There is no Long Island office. The book rates are not a county rate.',
    keywords: ['medical billing long island'],
    eyebrow: 'Long Island',
    lead: [
      'Medical billing services on Long Island cover practices in Nassau County and Suffolk County. PrimeCore Medical Billing does not have a Long Island office. The work is done from the Manhattan office at 100 Park Avenue, 16th Floor, New York, NY 10017, inside the practice\'s EHR.',
      'Long Island claims are still New York claims. Commercial plans, NY Medicaid Managed Care, Workers\' Compensation, and No-Fault follow the same state rules as a city practice. What changes is where the patients are, not the fee schedule. This page says that plainly, then points to the ledger and the free review.',
    ],
    tableCaption: 'What a Long Island practice can expect from the Manhattan office',
    table: [
      {
        work: 'Nassau County',
        check: 'Billing, denials, and payment posting from the Manhattan office. No Nassau office.',
      },
      {
        work: 'Suffolk County',
        check: 'The same account team. No Suffolk office and no local storefront.',
      },
      {
        work: 'EHR',
        check: 'Daily work stays in the system the practice already uses.',
      },
      {
        work: 'Payers',
        check: 'Commercial, NY Medicaid Managed Care, Workers\' Compensation, and No-Fault.',
      },
      {
        work: 'Reporting',
        check: 'A weekly ledger for that practice. Not a Long Island-only public rate.',
      },
    ],
    sections: [
      {
        id: 'office',
        heading: 'Is there a Long Island billing office?',
        paragraphs: [
          'No. Nassau and Suffolk practices are served from Manhattan. Saying otherwise would invent a location. The coders are AAPC certified, and the account is month to month, which is the same engagement described for every other New York practice.',
          'A Long Island group does not travel to 100 Park Avenue to drop off charges. Encounters are entered from the EHR. The free revenue analysis is a review of 90 days of claims, sent as a written report.',
        ],
      },
      {
        id: 'payers',
        heading: 'Which claims are common for Long Island practices?',
        paragraphs: [
          'Injury practices on Long Island often bill Workers\' Compensation and No-Fault alongside commercial plans. Those are state programs, and the forms are not a commercial CMS-1500 workflow. The book rates are not a Long Island rate.',
          'Medicaid members are usually in a managed care plan. The claim goes to that plan, so the member has to be identified to the plan before submission.',
        ],
      },
    ],
    related: [
      { href: '/resources/workers-comp-no-fault-billing-new-york', label: 'Workers Compensation and No-Fault billing in New York' },
    ],
    faqs: [
      {
        question: 'Do you have a billing office in Nassau or Suffolk?',
        answer:
          'No. The only office is at 100 Park Avenue, 16th Floor, New York, NY 10017. Long Island practices are billed from there.',
      },
      {
        question: 'Will a Long Island practice see a local clean-claim rate?',
        answer:
          'Not as a public number. The results page publishes the trailing 90-day book composite for the whole book. A Long Island practice\'s own weekly ledger is the report that describes that practice.',
      },
      {
        question: 'How does a Long Island group start?',
        answer:
          'Request the free revenue analysis. Most practices that continue are submitting claims within 10 to 14 business days, on a month-to-month agreement.',
      },
    ],
    og: {
      eyebrow: 'Long Island',
      headline: 'Medical billing',
      highlightedHeadline: 'on Long Island.',
    },
  },
  {
    slug: 'westchester',
    path: '/locations/westchester',
    shortName: 'Westchester',
    navLabel: 'Medical billing in Westchester',
    serviceType: 'Medical billing in Westchester',
    title: 'Medical Billing Services in Westchester',
    metaTitle: 'Medical Billing in Westchester',
    description:
      'Medical billing for Westchester practices from the Manhattan office at 100 Park Avenue. No office in White Plains, Yonkers, or New Rochelle.',
    keywords: ['medical billing westchester'],
    eyebrow: 'Westchester',
    lead: [
      'Medical billing services in Westchester are for practices in Westchester County, New York. PrimeCore Medical Billing bills those practices from its Manhattan office at 100 Park Avenue, 16th Floor, New York, NY 10017. There is no Westchester office.',
      'Westchester claims use New York payers: commercial plans, NY Medicaid Managed Care, and, when the case is an injury, Workers\' Compensation or No-Fault. Clean claims and denial work follow the note, the same way they do for a city practice. The county line does not create a separate fee schedule.',
    ],
    tableCaption: 'Westchester billing facts that are actually true',
    table: [
      {
        work: 'Office',
        check: `${office}. Not White Plains, Yonkers, or New Rochelle.`,
      },
      {
        work: 'County served',
        check: 'Westchester County practices, through the practice EHR.',
      },
      {
        work: 'Clean claims',
        check: 'Edits are cleared before submission. The public clean-claim figure is the book composite, not a Westchester rate.',
      },
      {
        work: 'Denials',
        check: 'Appealed when the note supports the service, and kept visible on the weekly ledger.',
      },
      {
        work: 'Cash flow',
        check: 'Days in A/R on the results page are the book composite, not a county promise.',
      },
    ],
    sections: [
      {
        id: 'office',
        heading: 'Does PrimeCore have a Westchester office?',
        paragraphs: [
          'No. Westchester County is served from Manhattan. A page that implied a White Plains or Yonkers office would be false. The team, the hours, and the address are the New York headquarters on the about page.',
          'Daily charge entry and payment posting do not require the practice to be in Manhattan. The EHR connection is the same list used everywhere else: Epic, eClinicalWorks, Athenahealth, Kareo/Tebra, ModMed, AdvancedMD, NextGen, and Cerner.',
        ],
      },
      {
        id: 'payers',
        heading: 'What does denial management mean for a Westchester practice?',
        paragraphs: [
          'A denied claim is unfinished revenue. It is triaged, appealed when the documentation supports it, and tracked until it is resolved or the practice stops the appeal. That is the denial process on the services page, not a Westchester-only policy.',
          'A rejection never gets adjudicated. A denial does, and it comes back with a reason. The appeal-resolution figure on the results page is the book composite. It is not a Westchester guarantee.',
        ],
      },
    ],
    related: [
      { href: '/services/denial-management', label: 'Denial management and appeals' },
      { href: '/results', label: 'Trailing 90-day performance ledger' },
    ],
    faqs: [
      {
        question: 'Is there a PrimeCore office in Westchester County?',
        answer:
          'No. The office is at 100 Park Avenue, 16th Floor, New York, NY 10017. Westchester practices are billed from that office.',
      },
      {
        question: 'Are Westchester Medicaid claims billed as fee-for-service?',
        answer:
          'Only when the member is actually fee-for-service. Most New York Medicaid members are in a managed care plan, and that plan has to be identified before the claim goes out.',
      },
      {
        question: 'How does a Westchester practice request the free review?',
        answer:
          'Use the contact page. The review covers 90 days of claims at no charge. Practices that continue are typically live within 10 to 14 business days, month to month.',
      },
    ],
    og: {
      eyebrow: 'Westchester',
      headline: 'Medical billing',
      highlightedHeadline: 'in Westchester.',
    },
  },
] as const;

export type LocationSlug = (typeof locations)[number]['slug'];

export function getLocation(slug: string) {
  return locations.find((location) => location.slug === slug);
}
