export type VestingEvent = {
  date: string;
  label: string;
  description: string;
  estimatedValue?: string;
};

export type LeaveCondition = {
  category: string;
  requirement: string;
  notes?: string;
};

export type RecruiterContent = {
  lastUpdated: string;
  currentRole: {
    title: string;
    company: string;
    startDate: string;
  };
  compensation: {
    baseSalary: number;
    bonusPercent: number;
    bonusPayoutDate: string;
    equityVestingDate: string;
    equityDescription: string;
  };
  vestingTimeline: VestingEvent[];
  situationNarrative: string;
  leaveConditions: LeaveCondition[];
  openToConversation: boolean;
};

export const recruiter: RecruiterContent = {
  lastUpdated: "2026-04-21",

  currentRole: {
    title: "Director of Growth & Digital Commerce",
    company: "OON",
    startDate: "2025-05-01",
  },

  compensation: {
    baseSalary: 215000,
    bonusPercent: 20,
    bonusPayoutDate: "2027-03",
    equityVestingDate: "2027-05",
    equityDescription:
      "Stock options on a 4-year vest with a 1-year cliff. First tranche vests May 2027.",
  },

  vestingTimeline: [
    {
      date: "2027-03-01",
      label: "Annual Bonus",
      description: "Up to 20% of base ($43,000) paid out for the 2026 performance year.",
    },
    {
      date: "2027-05-01",
      label: "Equity Cliff",
      description:
        "First year of stock options vest. These are meaningful and I would not leave before this date without a significant offset.",
    },
  ],

  situationNarrative:
    "I joined my current role because it was the right move — a significant step up in both scope and compensation from where I was. I'm doing genuinely interesting work at a company with real traction, and I'm not unhappy. I am not actively looking. \n\nThat said, I believe in being transparent: I have two near-term financial events that make leaving before mid-2027 a high-bar decision. My annual bonus pays out in March 2027, and my stock options hit their one-year cliff in May 2027. I would not walk away from either without a compelling reason — meaning the opportunity on the other side would need to make me whole on what I'm leaving behind, and then some.",

  leaveConditions: [
    {
      category: "Total Compensation",
      requirement:
        "Meaningful increase over my current total package ($215K base + up to 20% bonus + equity). Not a lateral move. The math needs to work.",
      notes:
        "If you're contacting me before May 2027, factor in the unvested equity. I'll need to be made whole on that too.",
    },
    {
      category: "Role Scope",
      requirement:
        "VP or equivalent. I'm a Director now. A title-neutral move at higher comp is a conversation; a step backward is not.",
    },
    {
      category: "Mission & Product",
      requirement:
        "Consumer or B2B2C, preferably in ecommerce, retail, or a high-growth DTC brand. I don't want to go deeper into pure SaaS or B2B.",
    },
    {
      category: "Stage",
      requirement:
        "Series B or later, or a well-funded brand. I've done the early-stage grind. The opportunity needs to have infrastructure.",
    },
    {
      category: "Location",
      requirement:
        "Remote-first or fully remote. Relocation is not on the table.",
    },
  ],

  openToConversation: false,
};
