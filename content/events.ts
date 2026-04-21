export type EventCriterion = {
  label: string;
  description: string;
};

export type EventsContent = {
  lastUpdated: string;
  headline: string;
  preamble: string;
  criteria: EventCriterion[];
  speakingNote: string;
  contactNote: string;
};

export const events: EventsContent = {
  lastUpdated: "2026-04-21",

  headline: "Event invitations: here's how I think about them.",

  preamble:
    "I get a meaningful number of invitations to conferences, industry dinners, webinars, and networking events. My default answer is no — not because I'm uninterested in the industry, but because my time is finite and most events don't clear a bar that justifies the calendar cost. This page describes that bar. If your event clears it, I want to hear from you.",

  criteria: [
    {
      label: "The audience is peer-level or above",
      description:
        "I'm not interested in events where I'm the most senior person in the room. The value of a professional event is the conversations it enables. That requires peers.",
    },
    {
      label: "It's not a vendor pitch in disguise",
      description:
        "If the dinner, summit, or VIP experience is organized by a vendor trying to get my attention for their product — see the sales page instead. I see through the packaging.",
    },
    {
      label: "The content is specific, not generic",
      description:
        "\"The Future of Retail\" is not a topic. If the agenda doesn't have sessions I'd read an article about, I'm not flying somewhere to hear them live.",
    },
    {
      label: "There's a clear reason I'm on the list",
      description:
        "If you're inviting me because I'm a Director at OON and you scraped a list — I'll know. If you're inviting me because someone who knows my work recommended me, tell me who.",
    },
  ],

  speakingNote:
    "I'm open to speaking at the right events. My areas are ecommerce growth, DTC brand building, retention and lifecycle marketing, and the practical use of AI in marketing operations. I don't have a standard speaker fee set — reach out and we'll figure it out based on the event.",

  contactNote:
    "If your event clears these criteria, email bryce@oon.com with 'Event Invitation' in the subject. Include the date, location, expected audience profile, and why you think I'm the right fit. I respond to well-researched outreach.",
};
