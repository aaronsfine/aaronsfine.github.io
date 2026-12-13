// ─────────────────────────────────────────────────────────────
//  ALL THE SITE'S WORDS LIVE IN THIS FILE.
//  Edit text here; you never need to touch the layout code.
//  To add a project: copy one entry in "quests", give it a new
//  unique "id", and set "cls" to one of the class keys below.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Aaron Fine",
  location: "Jerusalem",
  intro:
    "A software engineer who multiclassed. I build backends, frontends and AI automation, and I can write, present and explain the work to the people who use it.",
  email: "aaronsfine@gmail.com",
  linkedin: "https://linkedin.com/in/aaron-fine",
  github: "https://github.com/aaronsfine",
  lookingFor:
    "Open to software engineering, AI automation, technical customer, and security and privacy roles, in Israel or remote. Native English, intermediate Hebrew.",
};

// The four classes. "label" is the plain-English version for non-gamers.
export const classes = {
  Artificer: { color: "#7dd3fc", label: "Software engineering" },
  Wizard: { color: "#f5c26b", label: "AI automation" },
  Bard: { color: "#f0abfc", label: "Writing & presenting" },
  Paladin: { color: "#86efac", label: "Security & privacy" },
};

// The project shown when the page first loads.
export const defaultQuest = "triage";

export const quests = [
  {
    id: "triage",
    cls: "Wizard",
    short: "AI sales triage",
    title: "AI sales-triage system",
    where: "HME Technologies",
    when: "2026",
    summary: "Designed and built an AI lead-handling system around the sales lead's actual workflow.",
    points: [
      "Interviewed the sales lead and management about how leads really moved, then wrote the project plan that got signed off",
      "Gmail sidebar that enriches each lead, pre-call dossiers triggered by Calendly bookings, follow-up drafts written from meeting transcripts, and lead scoring",
      "Version 2 added a Notion review queue, kill-or-escalate routing, and sorting real buyers from “send me info” replies, with an AI draft for each",
      "Shipped ahead of the nine-week estimate and went into daily use",
    ],
    stack: "n8n · GPT-4o · Supabase/PostgreSQL · Apollo · Google Apps Script · Calendly webhooks · Notion",
  },
  {
    id: "navigator",
    cls: "Wizard",
    short: "Aliyah Navigator",
    title: "Aliyah Navigator",
    where: "Side project",
    when: "2026",
    summary: "A web app that turns Israeli immigration paperwork into a personal checklist.",
    points: [
      "Asks a new immigrant a few questions about their situation",
      "Builds a checklist of only the bureaucratic steps that apply to them",
      "Built with Claude Code; it runs as its own site",
    ],
    stack: "Claude Code · web app",
  },
  {
    id: "tablet",
    cls: "Artificer",
    short: "Offline specimen tablet",
    title: "Offline specimen-scanning tablet app",
    where: "BioFortis (a Q² Solutions company)",
    when: "2019 – 2020",
    summary:
      "A standalone React tablet app for identifying lab specimens at government and secure sites without network access.",
    points: [
      "Paired with a barcode scanner to identify specimen tubes, boxes and storage positions",
      "Kept data in a lightweight local database and synced with the Labmatrix platform on reconnect",
      "Joined customer calls to discuss their needs, scope the work and demo the app",
      "Shipped to production",
    ],
    stack: "React · local database · barcode scanning",
  },
  {
    id: "labmatrix",
    cls: "Artificer",
    short: "FDA-validated platform",
    title: "Full-stack features in an FDA-validated platform",
    where: "BioFortis",
    when: "2019 – 2020",
    summary: "Built features end to end in Labmatrix, a platform for clinical-trial sample and consent tracking.",
    points: [
      "UI, endpoint and database model for each feature",
      "Extended audit-trail functionality in a fully audit-trailed environment",
      "Unit and integration tests in JUnit and Mockito, running in Jenkins CI",
    ],
    stack: "Java · Spring · Spring Security · ExtJS · React · JUnit · Mockito · Jenkins",
  },
  {
    id: "load",
    cls: "Artificer",
    short: "SFTP load testing",
    title: "SFTP load testing on AWS",
    where: "Thorn Technologies",
    when: "2020 – 2022",
    summary:
      "Distributed load tests simulating thousands of concurrent SFTP clients, used for capacity planning and instance sizing.",
    points: [
      "Wrote the load generator in Python and ran it across AWS",
      "Part of a two-person React rebuild of the SFTP Gateway admin UI",
      "Set up and secured AWS resources: IAM, API Gateway, S3 and Lambda",
    ],
    stack: "Python · AWS · React",
  },
  {
    id: "sms",
    cls: "Artificer",
    short: "Verizon SMS platform",
    title: "SMS campaign platform for Verizon",
    where: "Thorn Technologies",
    when: "2020 – 2022",
    summary: "Outbound sending and reply handling for an SMS-only marketing campaign platform.",
    points: [
      "Delivery statuses: delivered, deferred, failed",
      "STOP opt-outs, bitmask-based tracking and the rules for resends",
    ],
    stack: "Java · Spring Boot · PostgreSQL · AWS",
  },
  {
    id: "billing",
    cls: "Artificer",
    short: "AWS Marketplace billing",
    title: "AWS Marketplace billing integration",
    where: "Epsio Labs, Tel Aviv",
    when: "2023",
    summary: "An isolated billing and payment integration for selling Epsio through AWS Marketplace.",
    points: [
      "Written in Python with boto3, kept separate from the main codebase",
      "Day to day in Python and some Rust, with internal Docker environments",
    ],
    stack: "Python · boto3 · AWS Marketplace · Docker",
  },
  {
    id: "web",
    cls: "Artificer",
    short: "Client websites",
    title: "Client websites",
    where: "Freelance",
    when: "2025 – now",
    summary: "Building and maintaining sites for a client, plus web apps for myself and others.",
    points: [
      "WordPress with Elementor and custom code",
      "AI-assisted web apps in Lovable with Supabase backends and user logins",
      "Domains, business email setup and ongoing remote support",
    ],
    stack: "WordPress · Elementor · Lovable · Supabase",
  },
  {
    id: "scripts",
    cls: "Bard",
    short: "~850 video scripts",
    title: "About 850 video scripts",
    where: "HME Technologies",
    when: "2025 – 2026",
    summary: "Wrote YouTube scripts for affiliate, sponsored and car channels, 10 to 15 a week.",
    points: [
      "About 700 affiliate and sponsored scripts and about 150 for the CarSense channel",
      "Researched each one: competing videos on YouTube, product details and real user opinions on Google and Reddit",
      "AI-assisted drafts with heavy editing, and some written from scratch",
    ],
    stack: "Research · scriptwriting · AI-assisted drafting",
  },
  {
    id: "camera",
    cls: "Bard",
    short: "On-camera presenter",
    title: "On-camera presenter",
    where: "HME Technologies",
    when: "2025 – 2026",
    summary: "Presented every video on camera, averaging 11 to 12 a week, and ran the studio shoots.",
    points: ["Set up equipment and ran the shoots", "Trained four new hires in scripting, presenting and studio work"],
    stack: "Presenting · studio production · training",
  },
  {
    id: "privacy",
    cls: "Paladin",
    short: "Privacy assessment",
    title: "Privacy assessment of a public institution",
    where: "Bar-Ilan University, DPO module",
    when: "2026",
    summary: "Team project: a full privacy assessment of a major Israeli public institution under Amendment 13.",
    points: [
      "Classified four databases (employees, visitors, donors, CCTV) by security level",
      "Checked compliance against the Data Security Regulations one by one, plus DPO duties and GDPR/CCPA reach",
      "Presented the remediation plan and budget to a mock board: about NIS 300–440k in year one against NIS 1.2M+ in fine exposure",
    ],
    stack: "Amendment 13 · Data Security Regulations · GDPR · CCPA",
  },
  {
    id: "mba",
    cls: "Paladin",
    short: "MBA + CISO/DPO",
    title: "MBA with a CISO/DPO diploma",
    where: "Bar-Ilan University",
    when: "2026 – 2027",
    summary: "International MBA taught in English, with a professional diploma in cyber security and data protection.",
    points: [
      "ISO/IEC 27000 family, network security and OT/ICS security",
      "Completed the INCD Cyber Defense Doctrine 2.0 module",
      "Israeli privacy law, cybersecurity frameworks, threat modeling and CISM prep",
    ],
    stack: "ISO/IEC 27001 · ICDM 2.0 · privacy law",
  },
];

// "Party history": work and education, newest first.
export const history = [
  { role: "Freelance web developer", org: "Self-employed", when: "2025 – now" },
  { role: "Studio Operations & AI Automation", org: "HME Technologies", when: "2025 – 2026" },
  { role: "Executive Assistant & Operations", org: "Organza (DigestLive)", when: "2024 – 2025" },
  { role: "Software Engineer", org: "Epsio Labs, Tel Aviv", when: "2023" },
  { role: "Software Engineer", org: "Thorn Technologies", when: "2020 – 2022" },
  { role: "Software Developer", org: "BioFortis (Q² Solutions)", when: "2019 – 2020" },
  { role: "MBA + CISO/DPO diploma", org: "Bar-Ilan University", when: "2026 – 2027" },
  { role: "B.S. Information Systems", org: "UMBC", when: "2018" },
];
