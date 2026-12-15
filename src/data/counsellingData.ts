export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  fee: string;
  tagline: string;
  description: string;
  targetAudience: string;
  commonIssues: string[];
  approach: string;
  inPersonAvailable: boolean;
  onlineAvailable: boolean;
}

export interface IssueSpecialty {
  name: string;
  category: 'emotional' | 'trauma' | 'relationships' | 'professional' | 'adhd';
  description: string;
  symptoms: string[];
  therapeuticTechniques: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'getting-started' | 'practical' | 'clinical';
}

const withBase = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const PRACTICE_INFO = {
  name: "Talkaid Counselling Services",
  shortName: "Talkaid",
  practitionerName: "Raksha Patel",
  practitionerTitle: "Qualified Counsellor, Psychotherapist & Clinical Supervisor (MBACP)",
  logoUrl: withBase("images/logo.png"),
  faviconUrl: withBase("images/favicon.png"),
  images: {
    logo: withBase("images/logo.png"),
    room1: withBase("images/room-1.jpeg"),
    room2: withBase("images/room-2.jpeg"),
    room3: withBase("images/room-3.jpeg"),
    banner1: withBase("images/banner-1.jpg"),
    banner2: withBase("images/banner-2.jpg"),
    teamIndex: withBase("images/team-index.png?v=2"),
    servicesIndex: withBase("images/services-index.png"),
    bacpBadge: withBase("images/bacp-badge.png"),
    psychologyToday: withBase("images/psychology-today.jpg"),
    counsellingDirectory: withBase("images/counselling-directory.jpg"),
    gallery: [
      withBase("images/room-1.jpeg"),
      withBase("images/room-2.jpeg"),
      withBase("images/room-3.jpeg"),
      withBase("images/gal-1.jpeg"),
      withBase("images/gal-2.jpeg"),
      withBase("images/gal-3.jpeg"),
      withBase("images/gal-4.jpeg")
    ]
  },
  verificationLinks: {
    bacp: "https://www.bacp.co.uk/profile/292d84a5-5090-e711-80e8-3863bb349ac0/Therapist",
    psychologyToday: "https://www.psychologytoday.com/gb/counselling/raksha-patel-leicester-eng/384230",
    counsellingDirectory: "https://www.counselling-directory.org.uk/counsellors/raksha-patel",
    facebook: "https://www.facebook.com/Raksha-Patel-Talkaid-Counselling-and-Talking-Therapy-1328299260628846/",
    instagram: "https://www.instagram.com/talkaidcounsellingservices/"
  },
  credentials: [
    "Registered Member MBACP (British Association for Counselling & Psychotherapy)",
    "Enhanced DBS Checked",
    "Fully Insured for Private Practice",
    "BACP Ethical Framework Compliant",
    "Regular Clinical Supervision",
    "ICO registered (GDPR)",
    "Language - English and Gujarati"
  ],
  phone: "07983 680550",
  email: "info@talkaidcounsellingservices.co.uk",
  websiteUrl: "http://www.talkaidcounsellingservices.co.uk/",
  address: {
    line1: "19 Highcroft Avenue",
    town: "Oadby",
    city: "Leicester",
    postcode: "LE2 5UH",
    county: "Leicestershire",
    country: "United Kingdom",
    notes: "Quiet residential setting with discreet private entrance and free on-street parking."
  },
  openingHours: "Monday to Friday: 8:00 AM – 5:30 PM · Thursday 8:00 AM - 11:00 AM · Consultation request on demand",
  pricingSummary: {
    individual: "£65 – £90 per 50-minute session",
    under18: "£60 per 50-minute session",
    couples: "£90 per 60-minute session",
    supervision: "£65 – £75 per hour / 90 minutes",
    initialConsultation: "Free 10-minute introductory telephone / video call"
  }
};

export const SERVICES: ServiceItem[] = [
  {
    id: "adult-counselling",
    title: "Individual Adult Counselling",
    subtitle: "Confidential 1-to-1 psychotherapy tailored to your unique journey",
    duration: "50 minutes",
    fee: "£65 – £90",
    tagline: "A safe, non-judgmental space to unpack overwhelm and rediscover calm",
    description: "Personalised integrative therapy supporting individuals through life transitions, deep-rooted emotional pain, panic, low self-worth, and mental health issues. We work at your own pace, creating a secure therapeutic alliance to work through your issues.",
    targetAudience: "Adults (18+) dealing with anxiety, depression, past trauma, or personal crisis",
    commonIssues: ["Anxiety & Intrusive thoughts", "Depression & Low Mood", "Trauma & PTSD", "Grief & Bereavement", "Low Self-Worth", "Life Transitions", "ADHD", "Many other areas of mental health"],
    approach: "Integrative approach blending Humanistic, Psychodynamic, and Cognitive Behavioural techniques suited to your personal goals.",
    inPersonAvailable: true,
    onlineAvailable: true
  },
  {
    id: "couples-therapy",
    title: "Couples & Relationship Therapy",
    subtitle: "Rebuild communication, repair emotional safety, and find understanding",
    duration: "50 minutes",
    fee: "£90",
    tagline: "Move past recurring arguments into constructive, compassionate connection",
    description: "Therapy designed for couples feeling disconnected, caught in repetitive conflict cycles, navigating infidelity, or facing major relationship milestones. Neither partner is judged or blamed; we focus on the relationship dynamic.",
    targetAudience: "Couples at any stage seeking conflict resolution, intimacy renewal, or conscious uncoupling",
    commonIssues: ["Communication Breakdown", "Loss of Trust / Infidelity", "Parenting Conflicts", "Intimacy Issues", "Recurring Arguments", "All other areas of relationships"],
    approach: "Systemic and Emotionally Focused techniques exploring attachment styles and de-escalating destructive conflict patterns.",
    inPersonAvailable: true,
    onlineAvailable: true
  },
  {
    id: "young-people",
    title: "Young People & Adolescents",
    subtitle: "Supportive, empathetic guidance for ages 13 to 17",
    duration: "50 minutes",
    fee: "£60",
    tagline: "Empowering adolescents to navigate school pressure, anxiety, and identity",
    description: "With over 20 years of experience working with young people, I understand the overwhelming pressures of modern life. We help build emotional resilience, self-regulation tools, and healthy coping mechanisms.",
    targetAudience: "Young people aged 13–17 with parental consent where appropriate",
    commonIssues: ["Exam & Academic Pressure", "Social Anxiety & Friendship Issues", "Self-Harm Urges & Regulation", "Family Changes & Separation", "Identity & Self-Esteem", "Social Media"],
    approach: "Developmentally tailored integrative counselling with creative interventions and emotional literacy building.",
    inPersonAvailable: true,
    onlineAvailable: true
  },
  {
    id: "clinical-supervision",
    title: "Clinical Supervision",
    subtitle: "Ethical, reflective oversight for counsellors & caring professionals",
    duration: "60 – 90 minutes",
    fee: "£65 – £75",
    tagline: "Professional support maintaining client safety, practitioner wellbeing, and ethical excellence",
    description: "Collaborative, consultative supervision for qualified therapists, trainees counsellers, NHS healthcare staff, social workers, and any other professionals with too much pressure and nowhere to offload. This is practiced through Hawkins & Shohet's Seven-Eyed Model and the BACP Ethical Framework.",
    targetAudience: "Trainee & qualified counsellors, psychotherapists, support workers, and nurses",
    commonIssues: ["Client Management", "Transference & Countertransference", "Ethical Dilemmas & Safeguarding", "Practitioner Burnout & Vicarious Trauma", "Client work", "Effect on you as a Counseller or a professional"],
    approach: "Seven-Eyed Model of Supervision, reflective inquiry, and ethical problem-solving.",
    inPersonAvailable: true,
    onlineAvailable: true
  }
];

export const SPECIALTIES: IssueSpecialty[] = [
  {
    name: "ADHD & Neurodivergent Support",
    category: "adhd",
    description: "Affirming, practical therapy for adults and young people navigating ADHD, Autism, executive dysfunction, and burnout.",
    symptoms: ["Executive dysfunction & overwhelm", "Rejection sensitive dysphoria (RSD)", "Sensory overload & masking exhaustion", "Hyperfocus & procrastination cycles"],
    therapeuticTechniques: ["Neurodiversity-affirming strategies", "Executive function scaffolding", "Self-compassion & unmasking", "Emotional regulation tools"]
  },
  {
    name: "Trauma & PTSD",
    category: "trauma",
    description: "Processing single-incident shock trauma or long-term complex developmental trauma in a grounded, phased manner.",
    symptoms: ["Flashbacks & intrusive memories", "Hypervigilance & constant tension", "Emotional numbness", "Nightmares & sleep disturbance"],
    therapeuticTechniques: ["Stabilisation & grounding skills", "Psychoeducation on the nervous system", "Narrative processing", "Somatic regulation"]
  },
  {
    name: "Anxiety & Panic Disorders",
    category: "emotional",
    description: "Deconstructing overwhelming worry loops of overthinking, catastrophic thinking, insecure thoughts, and psychological panic sensations.",
    symptoms: ["Racing heart & breathlessness", "Constant dread or worry", "Avoidance of places or social situations", "Brain fog & muscle aches"],
    therapeuticTechniques: ["Cognitive restructuring", "Vagus nerve soothing techniques", "Exposure & pacing plans", "Mindfulness-based acceptance"]
  },
  {
    name: "Depression & Low Mood",
    category: "emotional",
    description: "Navigating deep persistent fatigue, emptiness, loss of interest, and critical inner monologue.",
    symptoms: ["Chronic lethargy & lack of drive", "Pervasive guilt or worthlessness", "Disconnection from loved ones", "Altered appetite or sleep"],
    therapeuticTechniques: ["Compassion-focused therapy", "Behavioral activation", "Unpacking grief and repressed anger", "Values alignment"]
  },
  {
    name: "Sexual Abuse & Survivor Support",
    category: "trauma",
    description: "A deeply respectful, trauma-informed sanctuary for survivors to reclaim autonomy, safety, neglect and boundaries for sexual, physical and emotional abuse.",
    symptoms: ["Shame and self-blame", "Difficulty with physical intimacy", "Dissociation", "Boundary confusion"],
    therapeuticTechniques: ["Paced empowerment work", "Boundary restoration", "Shame deconstruction", "Safety stabilization"]
  },
  {
    name: "Stages of Grief & Bereavement",
    category: "emotional",
    description: "Holding space for complicated mourning, sudden loss, and grief.",
    symptoms: ["Profound waves of heartache", "Brain fog and disorientation", "Anger or numbness", "Fear of the future"],
    therapeuticTechniques: ["Dual-process model of grief", "Continuing bonds exploration", "Gentle rituals of remembrance"]
  },
  {
    name: "Burnout",
    category: "professional",
    description: "Related to professionals in high demanding jobs, revitalising therapists suffering from compassion fatigue.",
    symptoms: ["Emotional depletion", "Cynicism or detachment", "Physical exhaustion", "Loss of personal boundaries"],
    therapeuticTechniques: ["Boundary audit", "Vicarious trauma decontamination", "Self-compassion routines", "Restoration planning"]
  }
];

export const FAQS: FAQItem[] = [
  {
    category: "getting-started",
    question: "How do I take the first step, and what happens in the free 10-minute call?",
    answer: "Taking the first step is often the hardest part. You can either submit an inquiry through our form or call 07983 680550. We arrange a brief, informal 10-minute phone conversation. This gives you a chance to share a little of what brings you to therapy, ask any questions, and see if working together feels comfortable and safe—with zero obligation to book."
  },
  {
    category: "practical",
    question: "How much are sessions and how do I pay?",
    answer: "Session fees are transparent with no hidden costs: Young People (under 18s) are £60 per 50 minutes; Individual Adults are £65 – £90 per 50 minutes; Couples Counselling is £90 per 50 minutes; Clinical Supervision is £65 – £75. Fees can be paid by secure bank transfer, in advance of one session, or cash on the day."
  },
  {
    category: "clinical",
    question: "How many sessions will I need?",
    answer: "Therapy is tailored to your individual needs. Some clients find that short-term focused therapy is sufficient to work through a specific problem or acute transition. Others benefit from longer-term open-ended work for complex trauma or deep-seated relational patterns. We review our progress together every 6 sessions."
  },
  {
    category: "getting-started",
    question: "Is everything I say completely confidential?",
    answer: "Yes, confidentiality is the cornerstone of safe therapy. What you discuss remains confidential within the therapy room. The only rare exceptions are if there is serious risk of imminent harm to yourself or someone else, or where UK law mandates disclosure (e.g., terrorism or child protection). These professional boundaries will be clearly explained in your written therapeutic agreement."
  },
  {
    category: "practical",
    question: "Can I do sessions online instead of visiting in person in Oadby?",
    answer: "Absolutely. We offer secure video sessions (via Microsoft Teams) and telephone therapy for clients across Leicestershire and throughout the UK. Online therapy offers identical clinical effectiveness with the convenience of connecting from the comfort and privacy of your own home."
  },
  {
    category: "clinical",
    question: "How do I know I am choosing a qualified counsellor?",
    answer: "Ensure your counsellor holds a qualification recognised by a professional body such as the BACP. A recognised qualification demonstrates that the therapist has completed a minimum of 450 hours of client work alongside the required face-to-face clinical supervision, and you can verify their credentials directly with their professional body."
  },
  {
    category: "clinical",
    question: "What does membership of a professional body (such as the BACP) mean?",
    answer: "Being a member of a recognised professional body means the therapist agrees to meet strict standards, including regular clinical supervision, ongoing continuing professional development (CPD), and valid professional insurance. Professional bodies also carry out random audits to ensure practitioners continue to meet these criteria."
  },
  {
    category: "getting-started",
    question: "Will you tell my family what we discuss, or acknowledge me if we see each other in public?",
    answer: "No—sessions are confidential, and we will not share anything with your family unless you ask us to (with the only rare exception being if you or someone else is at serious risk of harm, which we would aim to discuss with you first). To protect your privacy outside sessions, if we happen to pass each other in public, we will keep interactions discreet and follow your lead."
  },
  {
    category: "getting-started",
    question: "What should I do if my situation worsens or I feel at risk before a session?",
    answer: "If you feel suicidal or are worried about harming yourself between sessions, please contact your GP immediately or dial NHS 111 and select option 2 to be assessed by a mental health professional. You can also contact The Samaritans free of charge on 116 123 (ages 16+) or Childline free of charge on 0800 1111 (under 16s)."
  }
];
