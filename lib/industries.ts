/**
 * Industry landing pages. One search intent per page, unique copy per
 * industry — no thin programmatic variants. Honest throughout: example
 * workflows, no invented clients or results.
 */
export interface Industry {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  pains: { title: string; body: string }[];
  workflow: { step: string; body: string }[];
  faqs: { q: string; a: string }[];
  relatedBlog: { slug: string; title: string };
}

export const INDUSTRIES: Industry[] = [
  {
    slug: 'enquiry-automation-for-clinics',
    name: 'Clinics & Dental Practices',
    title: 'Enquiry Automation for Clinics & Dental Practices | ClickRunClaw',
    description:
      'Patient enquiry automation for EU clinics and dental practices: instant first reply, structured intake, appointment reminders, CRM logging. Your users\' data will not leave Europe. $499 pilot.',
    h1: 'Enquiry Automation for Clinics & Dental Practices',
    intro:
      'Patients choose the clinic that replies first. When reception is busy, closed, or covering two sites, new-patient enquiries sit in an inbox while the patient books elsewhere. We build one automation that answers every enquiry instantly, collects the details your team needs, and logs it where your staff already work.',
    pains: [
      {
        title: 'After-hours enquiries wait until morning',
        body: 'A patient in pain at 21:00 will not wait for office hours. An instant, careful first reply that confirms receipt, asks the right intake questions, and sets expectations keeps that patient with your clinic instead of the next search result.',
      },
      {
        title: 'Reception drowns in repeat questions',
        body: 'Opening hours, prices, insurance, parking, preparation instructions — the same questions every day. Automation answers the routine ones from your approved wording and routes anything clinical or sensitive straight to a person.',
      },
      {
        title: 'No-shows waste chair time',
        body: 'Automatic appointment reminders with confirm, cancel, and reschedule replies free up slots early enough to refill them, instead of discovering the gap when the patient does not arrive.',
      },
      {
        title: 'Patient data must stay in Europe',
        body: 'Health-adjacent enquiry data is sensitive. Your users\' data will not leave Europe: the automation runs on a European server, sub-processors are disclosed in writing before work starts, and nothing is used to train models.',
      },
    ],
    workflow: [
      { step: 'Instant first reply', body: 'Every website, email, or form enquiry gets a reply in seconds, in your clinic\'s tone, day or night.' },
      { step: 'Structured intake', body: 'Treatment interest, preferred times, insurance questions, and contact details are collected in a consistent format — no more half-empty emails.' },
      { step: 'Logged and routed', body: 'The enquiry lands in your CRM, practice system, or sheet, tagged by treatment and location, with reception alerted immediately.' },
      { step: 'Reminders and follow-up', body: 'Appointment reminders, confirmation handling, and polite follow-up for enquiries that went quiet — all automatic, all logged.' },
    ],
    faqs: [
      {
        q: 'Does the automation give medical advice?',
        a: 'No. It handles reception work only: first replies, intake questions, booking logistics, and reminders. Anything clinical, urgent, or sensitive is routed to your team immediately, and the wording is approved by you before launch.',
      },
      {
        q: 'Where is patient enquiry data stored?',
        a: 'Your users\' data will not leave Europe. We set the automation up on a European server, disclose every sub-processor in writing before work starts, and agree hosting and retention with you in writing.',
      },
      {
        q: 'How fast can a clinic pilot go live?',
        a: 'The $499 pilot is one workflow live in 7 days: written brief on day 0, architecture on day 1, sandbox preview on day 4, production on day 7. 50% upfront, 50% on delivery, credited toward a full package.',
      },
      {
        q: 'Do we need to change our practice software?',
        a: 'Usually not. The automation connects to what you already use — CRM, sheet, email, or booking tool — through its API or webhooks. The free written audit confirms exactly what is possible with your current stack.',
      },
    ],
    relatedBlog: {
      slug: 'appointment-reminder-automation-small-business',
      title: 'Appointment Reminder Automation for Small Businesses',
    },
  },
  {
    slug: 'enquiry-automation-for-hospitality',
    name: 'Hotels, Restaurants & Venues',
    title: 'Booking Enquiry Automation for Hotels, Restaurants & Venues | ClickRunClaw',
    description:
      'Booking and event enquiry automation for EU hotels, restaurants, and venues: instant replies after hours, structured event details, CRM logging. Data stays in Europe. $499 pilot.',
    h1: 'Booking Enquiry Automation for Hotels, Restaurants & Venues',
    intro:
      'Guests and event organisers enquire in the evening and book with whoever replies first. If your booking inbox waits until the morning shift, the wedding, the group dinner, and the weekend stay go to the venue down the road. We automate the first reply and the follow-up so no enquiry cools overnight.',
    pains: [
      {
        title: 'Evening enquiries, morning replies',
        body: 'Most hospitality enquiries arrive outside office hours. An instant reply that confirms availability questions, collects dates and party size, and promises a full quote by a stated time keeps you in the race.',
      },
      {
        title: 'Event enquiries arrive half-empty',
        body: 'No date, no guest count, no budget — staff chase basics by email for days. Structured intake asks everything once, up front, so your team quotes instead of interrogating.',
      },
      {
        title: 'Quotes go quiet with no follow-up',
        body: 'A sent quote with no follow-up is a lost booking. Automatic, polite follow-up at sensible intervals revives enquiries your team is too busy serving guests to chase.',
      },
      {
        title: 'Guest data stays in Europe',
        body: 'Your users\' data will not leave Europe. The automation runs on a European server with sub-processors disclosed in writing — a clean answer for corporate clients and wedding planners who ask.',
      },
    ],
    workflow: [
      { step: 'Instant first reply', body: 'Every booking or event enquiry is answered in seconds, including evenings, weekends, and holidays.' },
      { step: 'Structured details', body: 'Dates, party size, occasion, budget range, and contact details collected in one consistent format.' },
      { step: 'Logged and alerted', body: 'Enquiries land in your CRM or sheet, tagged by type and date, with the right person alerted immediately.' },
      { step: 'Quote follow-up', body: 'Automatic follow-up on unanswered quotes, and a nudge before provisional holds expire.' },
    ],
    faqs: [
      {
        q: 'Can it check real availability?',
        a: 'If your booking system exposes availability through an API or calendar feed, the automation can reference it. If not, it collects the request instantly and your team confirms — the free written audit maps this honestly for your setup.',
      },
      {
        q: 'Will replies sound like our venue?',
        a: 'Yes. Every template is written in your tone and approved by you before launch. The automation handles speed and structure; your team keeps the personal touch on quotes and calls.',
      },
      {
        q: 'Where does guest data live?',
        a: 'Your users\' data will not leave Europe. European server setup, sub-processors disclosed in writing before work starts, no model training on your data.',
      },
      {
        q: 'What does the pilot include?',
        a: 'One enquiry workflow live in 7 days for a fixed $499 — 50% upfront, 50% on delivery, credited toward a full package. Start with the free written audit; no call needed.',
      },
    ],
    relatedBlog: {
      slug: 'website-enquiry-follow-up-automation-small-business',
      title: 'Website Enquiry Follow-Up Automation: Stop Losing Leads After Hours',
    },
  },
  {
    slug: 'enquiry-automation-for-trades',
    name: 'Trades & Home Services',
    title: 'Enquiry Automation for Trades & Home Service Businesses | ClickRunClaw',
    description:
      'Quote enquiry automation for EU trades and home service businesses: instant replies while you are on site, structured job details, CRM logging. Data stays in Europe. $499 pilot.',
    h1: 'Enquiry Automation for Trades & Home Service Businesses',
    intro:
      'You win work by answering first, but you are on a roof, under a boiler, or driving between jobs when enquiries arrive. Homeowners request three quotes and hire whoever responds. We build the automation that replies instantly, collects the job details, and puts every lead in one place — while you keep working.',
    pains: [
      {
        title: 'Enquiries arrive while you are on site',
        body: 'A homeowner with a broken boiler does not wait until you finish the current job. An instant reply that confirms receipt and asks the right questions keeps you first in line for the quote.',
      },
      {
        title: 'Quote requests lack the basics',
        body: 'No address, no photos, no job details — you chase information instead of pricing work. Structured intake collects location, job type, urgency, and photos before you ever pick up the phone.',
      },
      {
        title: 'Leads scatter across inboxes',
        body: 'Website form, email, WhatsApp, missed calls — leads get lost between them. One logged pipeline means every enquiry is tracked, followed up, and none quietly forgotten.',
      },
      {
        title: 'Customer data stays in Europe',
        body: 'Your users\' data will not leave Europe. European server setup, written sub-processor disclosure, and full ownership of the code and data on handover.',
      },
    ],
    workflow: [
      { step: 'Instant first reply', body: 'Every quote request answered in seconds, including evenings and weekends when homeowners actually search.' },
      { step: 'Job details collected', body: 'Location, job type, urgency, property details, and photos gathered in a consistent format for fast quoting.' },
      { step: 'Logged and alerted', body: 'Each lead saved to your CRM or sheet and pushed to your phone immediately — no inbox archaeology.' },
      { step: 'Follow-up that happens', body: 'Automatic follow-up on unanswered quotes and gentle reminders for booked jobs, reducing no-shows and ghosting.' },
    ],
    faqs: [
      {
        q: 'I am a one-person business. Is this overkill?',
        a: 'The pilot is built for exactly that: one workflow, fixed $499, live in 7 days. If instant replies win you even one extra job a month, the maths usually works — the free calculator and audit show your numbers before you pay anything.',
      },
      {
        q: 'Does it work with WhatsApp and my website form?',
        a: 'Yes — website forms, email, and WhatsApp Business can all feed the same pipeline, subject to each channel\'s rules. The free written audit confirms the cleanest setup for your channels.',
      },
      {
        q: 'Where is customer data stored?',
        a: 'Your users\' data will not leave Europe. We set it up on a European server and disclose sub-processors in writing before work starts.',
      },
      {
        q: 'Do I own the system?',
        a: 'Completely. Code, workflows, prompts, and data transfer to you on handover with a full export. No vendor lock-in.',
      },
    ],
    relatedBlog: {
      slug: 'website-enquiry-follow-up-automation-small-business',
      title: 'Website Enquiry Follow-Up Automation: Stop Losing Leads After Hours',
    },
  },
  {
    slug: 'white-label-automation-for-agencies',
    name: 'Agencies (White-Label)',
    title: 'White-Label Enquiry Automation for Agencies | ClickRunClaw',
    description:
      'White-label enquiry-to-CRM automation built behind the scenes for EU agencies. You keep the client relationship; we build. Data stays in Europe. $499 pilot per client workflow.',
    h1: 'White-Label Enquiry Automation for Agencies',
    intro:
      'Your clients pay you for websites and campaigns that generate enquiries — then those enquiries cool in a busy inbox and the client blames the marketing. We build enquiry-to-CRM automation white-label, behind the scenes: you keep the client relationship and the margin, we handle the engineering, and your clients\' data stays in Europe.',
    pains: [
      {
        title: 'Great campaigns, leaking follow-up',
        body: 'Ads and SEO deliver enquiries; slow manual follow-up wastes them. Adding instant reply and CRM logging makes your existing work look better and renewals easier.',
      },
      {
        title: 'Clients ask for automation you do not sell',
        body: 'Chat, instant follow-up, CRM sync — clients increasingly expect it. White-label delivery lets you say yes without hiring an automation engineer.',
      },
      {
        title: 'EU clients ask where data goes',
        body: 'Your users\' data will not leave Europe. European server setup and written sub-processor disclosure give you a clean, honest answer for GDPR-conscious clients.',
      },
      {
        title: 'Delivery risk on your reputation',
        body: 'Fixed-price pilot per client workflow, sandbox preview before production, everything in writing. You approve before your client ever sees it.',
      },
    ],
    workflow: [
      { step: 'You sell it', body: 'Offer enquiry automation as your own add-on. We provide honest scope language and a fixed $499 pilot price you can mark up.' },
      { step: 'We build it', body: 'Written brief, architecture in writing, sandbox preview in 4 days, production in 7 — under your brand where the client sees it.' },
      { step: 'Client data in Europe', body: 'European server setup per client, sub-processors disclosed in writing, no model training on client data.' },
      { step: 'You keep the relationship', body: 'We stay invisible. Support and changes route through you, or directly to us if you prefer — agreed in writing.' },
    ],
    faqs: [
      {
        q: 'How does white-label pricing work?',
        a: 'The pilot is a fixed $499 per client workflow, 50% upfront and 50% on delivery, credited toward a full package. What you charge your client is your decision. Larger packages follow the published pricing.',
      },
      {
        q: 'Will my client know ClickRunClaw built it?',
        a: 'Only if you want them to. Delivery is behind the scenes by default: your brand on client-facing pieces, our name nowhere it should not be.',
      },
      {
        q: 'What do you need from us to start?',
        a: 'A written brief per client: enquiry channels, CRM, tone, and routing rules. No calls needed. Start with one client pilot and judge the sandbox preview before committing further.',
      },
      {
        q: 'Where is client data hosted?',
        a: 'Your users\' data will not leave Europe. Each automation is set up on a European server with sub-processors disclosed in writing before work starts.',
      },
    ],
    relatedBlog: {
      slug: 'the-100-percent-async-ai-engineering-protocol',
      title: 'The End of Discovery Zoom Calls: 100% Async AI Engineering in 7 Days',
    },
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return INDUSTRIES.find((industry) => industry.slug === slug);
}
