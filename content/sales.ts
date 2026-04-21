export type RelevanceCriterion = {
  label: string;
  description: string;
  required: boolean;
};

export type MeetingRate = {
  type: string;
  durationMinutes: number;
  rate: number;
  includes: string[];
};

export type SalesContent = {
  lastUpdated: string;
  headline: string;
  preamble: string;
  relevanceCriteria: RelevanceCriterion[];
  meetingRates: MeetingRate[];
  paymentNote: string;
  contactFallback: string;
};

export const sales: SalesContent = {
  lastUpdated: "2026-04-21",

  headline: "You want my attention. Here's what that costs.",

  preamble:
    "I receive dozens of cold pitches every month — SDR sequences, influencer marketplace proposals, UGC agencies, subscription platform reps, you name it. I no longer take these calls for free. Not because I'm not interested in good tools, but because the relationship is backwards: I'm doing you a favor by listening, not the other way around. This page flips that. If you want time on my calendar, there's a rate card. If your product is genuinely a fit, the cost should feel trivial. If it doesn't, that's data.",

  relevanceCriteria: [
    {
      label: "Relevant to ecommerce or DTC brands",
      description:
        "OON is a consumer brand. If your product doesn't have a clear application to ecommerce, DTC growth, or digital marketing — stop here.",
      required: true,
    },
    {
      label: "Not a platform I already use",
      description:
        "If you're pitching me a platform we're already contracted with, you're wasting both our time. Do your research first.",
      required: true,
    },
    {
      label: "Not a generic SDR sequence",
      description:
        "If your email referenced my \"2026 planning\" or asked if I was \"married to my current tech\" — this is the page for you. Please read it.",
      required: false,
    },
    {
      label: "You have case studies in my category",
      description:
        "Subscriptions, loyalty, SMS/email retention, influencer/UGC, paid media, Amazon channel — if you have proof of work in one of these areas, we have more to talk about.",
      required: false,
    },
  ],

  meetingRates: [
    {
      type: "Discovery Call",
      durationMinutes: 30,
      rate: 150,
      includes: [
        "30 minutes of my focused attention",
        "Honest feedback on product-market fit for OON",
        "A clear yes/no on moving forward",
      ],
    },
    {
      type: "Deep Dive Demo",
      durationMinutes: 60,
      rate: 350,
      includes: [
        "60 minutes including live demo",
        "Detailed feedback and use-case evaluation",
        "Written notes on fit, gaps, and competitive considerations",
        "Qualified introduction to my network if the product is exceptional",
      ],
    },
  ],

  paymentNote:
    "Payment is required before the meeting is confirmed. I use this not to be difficult, but as a filter. If the ROI of a 30-minute call with a qualified buyer in your ICP isn't worth $150 to you, that tells me something about how your team values its own time.",

  contactFallback: "Not sure if this applies to you? Email me at bryce@oon.com and put 'Sales Inquiry' in the subject line. I read everything but respond selectively.",
};
