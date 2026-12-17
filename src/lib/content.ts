export type CaseStudy = {
  id: string;
  variant: "coca" | "discova" | "lododo" | "bedazzled";
  art: {
    meta: string;
    line1: string;
    line2: string;
    footer: string;
  };
  type: string;
  medium: string;
  title: string;
  summary: string;
  details: { heading: string; body: string }[];
  note?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "coca-cola-brand-audit",
    variant: "coca",
    art: {
      meta: "Brand communication / Research",
      line1: "Brand",
      line2: "in flux.",
      footer: "The interaction of brand, audience & AI",
    },
    type: "Academic project",
    medium: "Brand strategy",
    title: "Coca-Cola — strategic brand audit",
    summary:
      "Exploring how an established global brand can stay relevant as AI reshapes media and consumer behaviour.",
    details: [
      {
        heading: "Context",
        body: "An academic strategic brand audit examining the communication challenges of a changing media landscape.",
      },
      {
        heading: "My contribution",
        body: "Research-led analysis of brand communication in the context of AI and shifting consumer behaviour.",
      },
      {
        heading: "Strategic lens",
        body: "How established brand equity, consumer expectations and new communication environments can be considered together.",
      },
    ],
    note: "Academic work, not commissioned by Coca-Cola. No campaign implementation or impact metrics are claimed.",
  },
  {
    id: "discova-africa",
    variant: "discova",
    art: {
      meta: "Culture / Travel / Connection",
      line1: "Culture",
      line2: "in motion.",
      footer: "Ghana & Africa, told through experience",
    },
    type: "Professional experience",
    medium: "Partnerships & coordination",
    title: "DISCOVA Africa",
    summary:
      "Supporting a platform that connects people to Ghana and Africa through culture, travel and storytelling.",
    details: [
      {
        heading: "Context",
        body: "A cultural and travel platform focused on telling the stories of Ghana and Africa.",
      },
      {
        heading: "My contribution",
        body: "Partnership and project coordination, helping bring the right people into the work and keeping activity moving.",
      },
      {
        heading: "Communication lens",
        body: "Making cultural storytelling an exercise in connection: bringing people, organisations and ideas together around a shared purpose.",
      },
    ],
  },
  {
    id: "lododo-arts-foundation",
    variant: "lododo",
    art: {
      meta: "Arts / Cultural continuity",
      line1: "Keep the",
      line2: "story alive.",
      footer: "Research, proposals & purposeful correspondence",
    },
    type: "Professional experience",
    medium: "Arts & non-profit",
    title: "Lododo Arts Foundation",
    summary:
      "Giving cultural preservation work the research, language and coordination it needs to progress.",
    details: [
      {
        heading: "Context",
        body: "Supporting work to revive cultural practices through an arts foundation.",
      },
      {
        heading: "My contribution",
        body: "Research, proposal writing, correspondence and coordination in support of the foundation’s projects.",
      },
      {
        heading: "Communication lens",
        body: "Turning an important cultural purpose into clear, usable materials that help others understand and support the work.",
      },
    ],
  },
  {
    id: "bedazzled-jewelry-gh",
    variant: "bedazzled",
    art: {
      meta: "Positioning / Verbal identity",
      line1: "Wear your",
      line2: "confidence.",
      footer: "An independent concept in development",
    },
    type: "Developing concept",
    medium: "Brand & copy",
    title: "BeDazzled Jewelry GH",
    summary:
      "Developing a jewellery brand concept with an elevated identity and a confident, women-centred voice.",
    details: [
      {
        heading: "Context",
        body: "An independent brand concept exploring how jewellery can express confidence and individuality.",
      },
      {
        heading: "My contribution",
        body: "Exploration of positioning, brand concept and verbal identity.",
      },
      {
        heading: "Creative lens",
        body: "Define what the brand should stand for and find language that feels expressive, consistent and true to its audience.",
      },
    ],
    note: "Concept in development, not a completed market launch.",
  },
];

export const practices = [
  {
    title: "Brand & communication strategy",
    body: "Audience understanding, research, positioning, brand narrative and communication direction.",
    result: "A clearer point of view",
  },
  {
    title: "Copywriting & verbal identity",
    body: "Purposeful language for campaigns, digital touchpoints, brand stories and tone of voice.",
    result: "Words with a purpose",
  },
  {
    title: "Communications & relationships",
    body: "Stakeholder communication, proposals, correspondence, partnership support and customer-facing experiences.",
    result: "Connection with care",
  },
  {
    title: "Storytelling & creative writing",
    body: "Ideas and narratives shaped by culture, empathy, observation and attention to the detail that makes a story human.",
    result: "Meaning that stays",
  },
] as const;

export const method = [
  { step: "Listen", body: "Understand the audience, context and real question." },
  { step: "Think", body: "Find the insight and define a point of view." },
  { step: "Shape", body: "Translate thinking into purposeful words and action." },
  { step: "Refine", body: "Test for clarity, consistency and fit." },
] as const;

export const education = [
  {
    period: "2026 — Present",
    periodLabel: "2026 to present",
    qualification: "MA, Brands & Communications Management",
    institution: "University of Professional Studies, Accra",
  },
  {
    period: "2022",
    periodLabel: "2022",
    qualification: "BA, Theatre Arts & Political Science",
    institution: "University of Ghana, Legon",
  },
] as const;

export const courses = [
  { title: "AI, Digital Marketing & Strategic Communication", provider: "IDMC" },
  { title: "One Million Prompters", provider: "Dubai Centre for AI" },
  { title: "Introduction to Generative AI", provider: "Google" },
  { title: "Generative AI Literacy", provider: "SkillQuest" },
] as const;

export const expertise = [
  "Brand strategy",
  "Brand communication",
  "Copywriting",
  "Verbal identity",
  "Positioning",
  "Audience research",
  "Stakeholder communication",
  "Cultural storytelling",
  "Creative writing",
] as const;
