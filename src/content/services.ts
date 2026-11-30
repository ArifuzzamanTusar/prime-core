export type ServiceLink = {
  href: string;
  label: string;
};

export type ServicePage = {
  slug: string;
  path: string;
  title: string;
  metaTitle: string;
  description: string;
  keywords: readonly string[];
  eyebrow: string;
  summary: string;
  lead: readonly string[];
  tableCaption: string;
  table: readonly { work: string; check: string }[];
  sections: readonly { id: string; heading: string; paragraphs: readonly string[] }[];
  faqs: readonly { question: string; answer: string }[];
  related: readonly ServiceLink[];
  cta: { title: string; body: string };
  og: {
    eyebrow: string;
    headline: string;
    highlightedHeadline: string;
  };
};

export const servicePages = [
  {
    slug: 'charge-entry-coding',
    path: '/services/charge-entry-coding',
    title: 'Charge Entry & Certified Medical Coding',
    metaTitle: 'Charge Entry and Coding',
    description:
      'PrimeCore charge entry turns the note into CPT, ICD-10-CM, and HCPCS codes. An AAPC-certified coder checks modifiers before the claim leaves the office.',
    keywords: ['charge entry medical billing', 'certified medical coding New York'],
    eyebrow: 'Charge entry',
    summary:
      'Charge entry is the daily step that turns a visit into a coded claim. An AAPC-certified coder reads the note, assigns CPT, ICD-10-CM, and HCPCS Level II codes, and checks modifiers before the claim moves on. The trailing 90-day book clean claim rate is 96.8%. That figure is the whole book, not a coding score for one practice.',
    lead: [
      'A visit that never becomes a charge is revenue the practice already earned and did not bill. Coders check the schedule against the charges every day so encounters are not left unbilled.',
      'The same review matches the code to the chart. Company records name both AAPC and AHIMA certified specialty coders, assigned to the practice. Core coding is not sent to an uncertified call center.',
    ],
    tableCaption: 'What charge entry checks before a claim moves on',
    table: [
      {
        work: 'Encounter capture',
        check: 'The day sheet is compared with entered charges so a visit is not left unbilled.',
      },
      {
        work: 'Diagnosis and procedure',
        check: 'ICD-10-CM, CPT, and HCPCS Level II codes are taken from the signed note.',
      },
      {
        work: 'Modifiers',
        check: 'Laterality, distinct procedures, and payer modifiers are checked against the specialty.',
      },
      {
        work: 'Documentation match',
        check: 'A compliance review asks whether the chart supports the code that will be billed.',
      },
      {
        work: 'Next step',
        check: 'Claims submission stays on the services overview. Charge entry hands it a coded claim.',
      },
    ],
    sections: [
      {
        id: 'before-entry',
        heading: 'What does a coder check before a charge is entered?',
        paragraphs: [
          'The coder starts with the note, not a superbill that has drifted from the visit. Procedure, diagnosis, and supplies have to be in the chart.',
          'Specialty changes the check. An orthopedic implant, a cardiology study, or a surgical global period is not coded like an office visit. Those rules live on the specialty pages.',
        ],
      },
      {
        id: 'clean-claim',
        heading: 'How does charge entry relate to the 96.8% clean claim rate?',
        paragraphs: [
          'The 96.8% figure is the trailing 90-day first-pass clean claim rate for the book. It is published on the results ledger. Coding and daily scrubbing both sit upstream of it.',
          'A new practice does not inherit 96.8%. Its own weekly ledger is the number that describes that practice. Documentation, payer mix, and the claims already on file all move the result.',
        ],
      },
      {
        id: 'not-submission',
        heading: 'What does charge entry leave to claims submission?',
        paragraphs: [
          'Charge entry produces the coded claim. Submission scrubs it and sends it to the clearinghouse the same day. That submission step does not have its own URL.',
          'Errors the scrubber can see, such as a missing subscriber ID or a payer mismatch, are caught before the file leaves. The services overview is where that step is described.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Who codes the charts?',
        answer:
          'AAPC-certified specialty coders assigned to the practice. The company profile also names AHIMA certified coders. Every chart is reviewed by a certified specialist.',
      },
      {
        question: 'Can a code be added if the note does not mention it?',
        answer:
          'No. The compliance check matches the code to the clinical documentation. A code the chart does not support is not entered.',
      },
      {
        question: 'Is 96.8% the clean claim rate for my practice?',
        answer:
          'No. 96.8% is the trailing 90-day book composite on the results ledger. Your weekly ledger is the figure for your practice.',
      },
      {
        question: 'Which systems can the coders work in?',
        answer:
          'Epic, eClinicalWorks, Athenahealth, Kareo/Tebra, ModMed, AdvancedMD, NextGen, and Cerner. The team works inside the system the practice already uses.',
      },
    ],
    related: [
      { href: '/services', label: 'Full revenue cycle overview' },
      { href: '/services/denial-management', label: 'Denial management and appeals' },
      { href: '/results', label: 'Trailing 90-day performance ledger' },
      { href: '/specialties/orthopedics-billing-new-york', label: 'Orthopedic billing in New York' },
      { href: '/why-primecore', label: 'Why practices choose PrimeCore' },
    ],
    cta: {
      title: 'Where does a coded claim start?',
      body: 'A senior reviewer reads a sample of the trailing 90 days, including undercoded procedures, and sends a written report. There is no charge. The agreement after that is month to month.',
    },
    og: {
      eyebrow: 'Charge entry',
      headline: 'Certified coding',
      highlightedHeadline: 'before the claim.',
    },
  },
  {
    slug: 'denial-management',
    path: '/services/denial-management',
    title: 'Denial Management & Appeals',
    metaTitle: 'Denial Management Appeals',
    description:
      'PrimeCore triages denials within 24 hours, appeals when the note supports the service, and writes off a balance only with medical director authorization.',
    keywords: ['denial management medical billing', 'claim appeal services'],
    eyebrow: 'Denials',
    summary:
      'Denial management keeps an unpaid claim open. Triage starts within 24 hours of the denial. Senior coders draft a level-1, level-2, or external-review appeal when the note supports the service. The book appeal resolution rate is 89.4%. A balance is not written off unless the medical director authorizes it.',
    lead: [
      'A denial is a payer decision with a reason code. A rejection never reaches that decision. The two are worked differently.',
      'If the chart cannot defend the service, the claim is shown to the practice instead of being appealed with a story the note does not carry. Open items stay on the Monday ledger.',
    ],
    tableCaption: 'How a denial moves after it is posted',
    table: [
      {
        work: '24-hour triage',
        check: 'The reason code is compared with the note, the authorization, and the payer.',
      },
      {
        work: 'Level-1 appeal',
        check: 'A senior coder drafts the first appeal when the documentation supports the service.',
      },
      {
        work: 'Level-2 appeal',
        check: 'A second appeal goes out when the payer path allows it and the chart still supports the claim.',
      },
      {
        work: 'External review',
        check: 'Senior coders draft the external-review file when that step is available.',
      },
      {
        work: 'Repeat pattern',
        check: 'The same missing element changes the charge-entry check so the next claim does not repeat it.',
      },
      {
        work: 'Write-off',
        check: 'No write-off without documented medical director authorization.',
      },
    ],
    sections: [
      {
        id: 'first-day',
        heading: 'What happens in the first 24 hours?',
        paragraphs: [
          'Root-cause triage starts when the denial is posted. The coder reads the reason against the note, the auth on file, and the payer the claim was sent to.',
          'Eligibility, coding, timely filing, and medical necessity do not share one fix. The first check is different for each of those reasons.',
        ],
      },
      {
        id: 'appeal-levels',
        heading: 'Which appeals do the coders draft?',
        paragraphs: [
          'Senior coders draft level-1, level-2, and external-review appeals. The level depends on the payer path, not on a single template used for every plan.',
          'New York Medicaid managed care goes back to that plan. Workers Compensation and No-Fault follow those program forms. A commercial appeal is not pasted onto those claims.',
        ],
      },
      {
        id: 'book-rate',
        heading: 'What does the 89.4% appeal figure mean?',
        paragraphs: [
          '89.4% is the trailing 90-day denial appeal resolution rate for the whole book. It is on the results ledger. It is not the share of one practice, and it is not a promise for the next denial.',
          'Empire State Orthopedics described a prior denial rate around 14% and write-offs after 90 days. That example is one practice. It is not the 89.4% book rate.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is every denial appealed?',
        answer:
          'No. An appeal goes out when the documentation supports the service. A claim the note cannot defend is shown to the practice.',
      },
      {
        question: 'When can a balance be written off?',
        answer:
          'Only with documented medical director authorization. Open denials stay on the ledger until they are resolved or that authorization is on file.',
      },
      {
        question: 'Where does the 89.4% come from?',
        answer:
          'It is the trailing 90-day denial appeal resolution rate for the PrimeCore book, published on the results page. It is not one practice and not one denial type.',
      },
      {
        question: 'How does a practice start a denial review?',
        answer:
          'Request the free revenue analysis. A senior reviewer reads a sample of the trailing 90 days, including appeals that were never filed.',
      },
    ],
    related: [
      { href: '/services/charge-entry-coding', label: 'Charge entry and certified coding' },
      { href: '/results', label: 'Trailing 90-day performance ledger' },
      { href: '/services', label: 'Full revenue cycle overview' },
      { href: '/why-primecore', label: 'Why practices choose PrimeCore' },
    ],
    cta: {
      title: 'Which denials are still open?',
      body: 'A senior reviewer reads a sample of the trailing 90 days and lists denials that were never appealed. The report has no charge. Practices that continue usually submit claims within 10 to 14 business days.',
    },
    og: {
      eyebrow: 'Denials',
      headline: 'Denials stay open',
      highlightedHeadline: 'until resolved.',
    },
  },
  {
    slug: 'payment-posting',
    path: '/services/payment-posting',
    title: 'Payment Posting & Reconciliation',
    metaTitle: 'Payment Posting and ERA',
    description:
      'PrimeCore posts ERA and EOB payments daily and reconciles each line to the amount the payer actually paid, so the practice books match the remittance.',
    keywords: ['ERA payment posting', 'EOB reconciliation medical billing'],
    eyebrow: 'Payment posting',
    summary:
      'Payment posting records what the payer paid. ERA and EOB files are posted and reconciled every day so the practice books match the remittance. The results ledger is audited weekly against those 835/ERA files. The book net collection rate is 98.2%. Posting records that result. It does not create it.',
    lead: [
      'A payment that sits in a file and not on the account makes the books look short. Daily posting is how the deposit, the allowed amount, and the patient balance land on the right claim.',
      'Patient responsibility that remains after the payer pays moves to the patient billing work. The posting team does not leave that balance unlabeled.',
    ],
    tableCaption: 'What daily posting reconciles',
    table: [
      {
        work: 'ERA (835)',
        check: 'The electronic remittance is posted to the claim it belongs to.',
      },
      {
        work: 'Paper EOB',
        check: 'A paper explanation of benefits is posted the same way when the payer sends paper.',
      },
      {
        work: 'Allowed amount',
        check: 'The paid and adjusted amounts are matched to the contracted fee, not to the billed charge.',
      },
      {
        work: 'Patient balance',
        check: 'What the payer left with the patient is identified and handed to patient billing.',
      },
      {
        work: 'Daily close',
        check: 'Posted payments are reconciled so the books match what was actually paid.',
      },
    ],
    sections: [
      {
        id: 'era-eob',
        heading: 'What is the difference between an ERA and an EOB?',
        paragraphs: [
          'An ERA is the electronic remittance, the 835 file. An EOB is the explanation of benefits, often the paper or portal version of the same decision.',
          'Both tell the practice what was paid, what was adjusted, and what remains. Posting treats them as the source of the payment, not as a summary to file away.',
        ],
      },
      {
        id: 'net-collection',
        heading: 'How does posting relate to the 98.2% net collection rate?',
        paragraphs: [
          '98.2% is the trailing 90-day net collection rate for the book: the share of the allowable fee schedule that was collected. It is on the results ledger.',
          'Posting is how that cash is recorded on the claim. A practice does not receive 98.2% because a file was posted. Its own ledger shows what it collected.',
        ],
      },
      {
        id: 'weekly-audit',
        heading: 'How is the posted money checked again?',
        paragraphs: [
          'The results page states the book is audited weekly against payer remittance files (835/ERA). The company states there are no artificial write-offs and no balance masking.',
          'Daily reconciliation is the check that posted claims match what the payer paid. The Monday ledger is where the practice sees that result.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How often are payments posted?',
        answer:
          'Every day. ERA and EOB payments are posted and reconciled so the financials match what the payer paid.',
      },
      {
        question: 'Does posting include the patient balance?',
        answer:
          'Posting identifies the patient balance. Collecting it is the patient billing and A/R page, not this one.',
      },
      {
        question: 'Is 98.2% what my practice will collect?',
        answer:
          'No. 98.2% is the trailing 90-day book net collection rate. The weekly ledger is the figure for your practice.',
      },
      {
        question: 'Where can I see the remittance audit?',
        answer:
          'The results ledger describes the weekly audit against 835/ERA files. Your own posted claims are on the Monday ledger.',
      },
    ],
    related: [
      { href: '/results', label: 'Trailing 90-day performance ledger' },
      { href: '/services/patient-billing-ar', label: 'Patient billing and A/R recovery' },
      { href: '/services/reporting-analytics', label: 'Reporting and financial analytics' },
      { href: '/services', label: 'Full revenue cycle overview' },
      { href: '/why-primecore', label: 'Why practices choose PrimeCore' },
    ],
    cta: {
      title: 'Do the books match the remittance?',
      body: 'A senior reviewer reads a sample of the trailing 90 days, including unpaid claims, and sends a written report. There is no charge. There is no multi-year lock-in if the practice continues.',
    },
    og: {
      eyebrow: 'Payment posting',
      headline: 'Post what the payer',
      highlightedHeadline: 'actually paid.',
    },
  },
  {
    slug: 'patient-billing-ar',
    path: '/services/patient-billing-ar',
    title: 'Patient Billing & A/R Recovery',
    metaTitle: 'Patient Billing and A/R',
    description:
      'PrimeCore sends plain-language patient statements and works balances past 60, 90, and 120 days, including payment plans, from the New York office.',
    keywords: ['patient billing services', 'medical accounts receivable recovery'],
    eyebrow: 'Patient billing',
    summary:
      'Patient billing is the balance a payer left with the patient. Statements use plain language and a digital payment portal. A call team trained as revenue representatives follows up. Payment plans are available. Balances past 60, 90, and 120 days are worked as their own campaigns. The book days in A/R is 28. Patient balances are only part of that figure.',
    lead: [
      'A statement the patient cannot read does not get paid. The statement names the visit, the payer payment, and the amount left, in plain language.',
      'The call is a revenue conversation, not a demand that ignores the balance. Plans and automated notices are both available. The practice relationship stays intact while the balance is collected.',
    ],
    tableCaption: 'How a patient balance is worked',
    table: [
      {
        work: 'Statement',
        check: 'Plain language: the visit, what the payer paid, and what remains.',
      },
      {
        work: 'Payment portal',
        check: 'A digital portal so the patient can pay without calling the office.',
      },
      {
        work: 'Call team',
        check: 'Revenue representatives follow up on open patient balances.',
      },
      {
        work: 'Payment plan',
        check: 'A plan can be set when the patient cannot pay the balance at once.',
      },
      {
        work: 'Aging campaigns',
        check: 'Balances past 60, 90, and 120 days are worked on their own cycles.',
      },
    ],
    sections: [
      {
        id: 'statement',
        heading: 'What does the patient receive?',
        paragraphs: [
          'A statement in plain language and access to a digital payment portal. The amount is the patient responsibility identified when the payer payment was posted.',
          'If that posting was wrong, the statement is wrong. Payment posting and patient billing are separate pages because they are separate steps.',
        ],
      },
      {
        id: 'aging',
        heading: 'How are older balances handled?',
        paragraphs: [
          'Campaigns cover balances over 60, 90, and 120 days. The older the balance, the more specific the follow-up. A 60-day balance is not treated like a 120-day balance.',
          'Automated notices run alongside the call team. The notice does not replace a person when the balance needs a plan.',
        ],
      },
      {
        id: 'days-in-ar',
        heading: 'How does this relate to 28 days in A/R?',
        paragraphs: [
          '28 days is the trailing 90-day book average for days in A/R. It includes payer claims and patient balances. It is not a patient-pay-only statistic.',
          'Long Island Neurological Associates reported days in A/R at 26, down from 49. That is one practice example. It is not the 28-day book figure, and it is not a patient-balance-only result.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you send the statement in medical-code language?',
        answer:
          'No. Statements are written in plain language and include a digital way to pay.',
      },
      {
        question: 'Can a patient set up a plan?',
        answer:
          'Yes. Payment plans are part of the patient billing work, along with automated balance notices.',
      },
      {
        question: 'Is 28 days the time patients take to pay?',
        answer:
          'No. 28 days is the book average for all accounts receivable, payer and patient. Your weekly ledger splits the picture for your practice.',
      },
      {
        question: 'Who makes the collection call?',
        answer:
          'A patient call team trained as revenue representatives. The follow-up is meant to collect the balance and keep the practice relationship.',
      },
    ],
    related: [
      { href: '/services/payment-posting', label: 'Payment posting and reconciliation' },
      { href: '/results', label: 'Trailing 90-day performance ledger' },
      { href: '/services', label: 'Full revenue cycle overview' },
      { href: '/locations/new-york', label: 'Medical billing in New York' },
      { href: '/why-primecore', label: 'Why practices choose PrimeCore' },
    ],
    cta: {
      title: 'Which patient balances are still open?',
      body: 'A senior reviewer reads a sample of the trailing 90 days, including unpaid claims, and sends a written report. There is no charge. Follow-up after that stays month to month.',
    },
    og: {
      eyebrow: 'Patient billing',
      headline: 'Patient balances,',
      highlightedHeadline: 'in plain language.',
    },
  },
  {
    slug: 'reporting-analytics',
    path: '/services/reporting-analytics',
    title: 'Reporting & Financial Analytics',
    metaTitle: 'Practice Revenue Ledger',
    description:
      'PrimeCore sends a weekly performance ledger and meets the practice monthly. The ledger is the same set of numbers the account lead uses to run the account.',
    keywords: ['medical billing reporting', 'weekly revenue cycle ledger'],
    eyebrow: 'Reporting',
    summary:
      'Reporting is the Monday ledger and the live view inside the practice EHR or practice management system. The numbers on that ledger are the numbers the account team uses. The book shows 96.8% clean claims, 28 days in A/R, 98.2% net collection, and 89.4% appeal resolution. A practice reads its own ledger for its own result. The account lead meets the practice each month.',
    lead: [
      'A report that leaves open denials off the page is not the ledger. Open work stays visible, including denials that have not been resolved.',
      'Fee-schedule checks and contract checks sit in the same monthly review. The lead who attends that meeting is the same person who knows the practice. There is not a rotating support queue.',
    ],
    tableCaption: 'What the reporting cycle includes',
    table: [
      {
        work: 'Monday ledger',
        check: 'A weekly performance ledger sent to practice leaders.',
      },
      {
        work: 'Live view',
        check: 'A dashboard in the EHR or practice management system for the same figures.',
      },
      {
        work: 'Fee schedule',
        check: 'Payer fee-schedule benchmarking and a check that payments match the contract.',
      },
      {
        work: 'Monthly meeting',
        check: 'The dedicated account lead reviews performance and payer trends with the practice.',
      },
      {
        work: 'Book versus practice',
        check: 'The published book composite is labeled as the book. The practice ledger is labeled as the practice.',
      },
    ],
    sections: [
      {
        id: 'monday',
        heading: 'What arrives on Monday?',
        paragraphs: [
          'A performance ledger for the practice. It is the same set of metrics the internal team is looking at. There is not a second, softer set for clients.',
          'The book composite on the results page is a different document. It describes every active practice together. The Monday ledger describes one practice.',
        ],
      },
      {
        id: 'dashboard',
        heading: 'What is on the live dashboard?',
        paragraphs: [
          'The KPIs that show whether the practice is being paid: clean claims, days in A/R, net collection, and open denials. The view sits in the EHR or PM the practice already uses.',
          'PrimeCore does not publish a separate product name for that screen. It is the practice system, with the billing work visible inside it.',
        ],
      },
      {
        id: 'monthly',
        heading: 'What happens in the monthly meeting?',
        paragraphs: [
          'The account lead reviews the ledger, payer trends, and the fee schedule. Contract checks ask whether posted payments match what the contract allows.',
          'The meeting is monthly. The ledger is weekly. A practice does not wait a month to see a denial that posted on Tuesday.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are the client numbers different from the internal numbers?',
        answer:
          'No. The weekly ledger uses the same metrics the account team uses. Clients are not given a curated summary.',
      },
      {
        question: 'Is the book composite my practice report?',
        answer:
          'No. 96.8% clean claims, 28 days in A/R, 98.2% net collection, and 89.4% appeal resolution describe the trailing 90-day book. Your ledger describes your practice.',
      },
      {
        question: 'Who runs the monthly review?',
        answer:
          'The dedicated account lead for the practice. One senior contact, not a rotating queue.',
      },
      {
        question: 'How do I get a first look before signing?',
        answer:
          'Request the free revenue analysis. A senior reviewer reads a sample of the trailing 90 days and sends a written report. There is no charge.',
      },
    ],
    related: [
      { href: '/results', label: 'Trailing 90-day performance ledger' },
      { href: '/services/denial-management', label: 'Denial management and appeals' },
      { href: '/services/payment-posting', label: 'Payment posting and reconciliation' },
      { href: '/why-primecore', label: 'Why practices choose PrimeCore' },
      { href: '/services', label: 'Full revenue cycle overview' },
    ],
    cta: {
      title: 'What would the first ledger show?',
      body: 'A senior reviewer reads a sample of the trailing 90 days and sends a written report of unpaid claims, unfiled appeals, and undercoded visits. There is no charge for the review.',
    },
    og: {
      eyebrow: 'Reporting',
      headline: 'The Monday ledger',
      highlightedHeadline: 'is the record.',
    },
  },
] as const satisfies readonly ServicePage[];

export type ServiceSlug = (typeof servicePages)[number]['slug'];

export function getServicePage(slug: string) {
  return servicePages.find((service) => service.slug === slug);
}
