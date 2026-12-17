import type { HanabiEvent } from "@/data/events";
import type { ScheduleItem } from "@/data/schedule";
import type { Dictionary } from "./types";

const eventsEn: HanabiEvent[] = [
  {
    id: "kure",
    name: "Virtual Kure Fireworks Festival",
    shortName: "Kure",
    totalEditions: 5,
    totalParticipants: 2454,
    feature: "Board the battleship Yamato / Watch fireworks from a bus",
    image: "/images/kure/yamato.png",
    editions: [
      { edition: 1, date: "Sep 25, 2021", participants: 252, eventUrl: "https://cluster.mu/e/a52cf835-e60c-4ca8-928c-b3444972b2f6", xSummaryUrl: "https://posfie.com/@tatsuya1970/p/p2eF9xw", videoUrl: "https://youtu.be/kDQTaRffiH0" },
      { edition: 2, date: "Jul 30, 2022", participants: 851, eventUrl: "https://cluster.mu/e/a4b5f146-b542-4237-a501-a615ecd38025", xSummaryUrl: "https://posfie.com/@tatsuya1970/p/3VvkDcL", videoUrl: "https://youtu.be/WrpR720lyg0" },
      { edition: 3, date: "Jul 20, 2024", participants: 896, eventUrl: "https://cluster.mu/e/46f57acb-576d-47d5-85de-c1645e0d1f58", xSummaryUrl: "https://posfie.com/@tatsuya1970/p/exNi0P0", videoUrl: "https://youtu.be/T6LHRukMplk" },
      { edition: 4, date: "Jul 19, 2025", participants: 325, eventUrl: "https://cluster.mu/e/548eacf0-952d-4cac-a27f-45a9e38ecf7b", xSummaryUrl: "https://posfie.com/@tatsuya1970/p/q58yTlC" },
      { edition: 5, date: "Jul 18, 2026", participants: 130, eventUrl: "https://cluster.mu/e/2e625054-4fcc-4064-8a3c-b9250aee9e84", xSummaryUrl: "https://posfie.com/@tatsuya1970/p/9ceKJAW" },
    ],
  },
  {
    id: "tomo",
    name: "Virtual Tomonoura Bentenjima Fireworks Festival",
    shortName: "Tomonoura",
    totalEditions: 4,
    totalParticipants: 645,
    feature: "Photogrammetry recreation of Tomonoura's townscape",
    image: "/images/tomo/HJj1g8sacAAzS_W.jpeg",
    editions: [
      { edition: 1, date: "Jun 3, 2023", participants: 124, eventUrl: "https://cluster.mu/e/a192a257-6c6e-4b0e-bb9e-9c9783aa2cc2" },
      { edition: 2, date: "May 25, 2024", participants: 154, eventUrl: "https://cluster.mu/e/36bf687c-75b5-4c0d-9dc8-2b79f0f148fe", videoUrl: "https://youtu.be/5V1ba2f0Hik" },
      { edition: 3, date: "May 31, 2025", participants: 264, eventUrl: "https://cluster.mu/e/54fce28e-eae1-4b47-a849-29d2c728ba8c" },
      { edition: 4, date: "May 30, 2026", participants: 103, eventUrl: "https://cluster.mu/e/0fff8f02-d321-4fdf-8d30-1cd47528287f", xSummaryUrl: "https://posfie.com/@tatsuya1970/p/7BqGXk4", videoUrl: "https://youtu.be/hrxnDSvBa8A" },
    ],
  },
  {
    id: "hiroshima",
    name: "Virtual Hiroshima Fireworks Festival",
    shortName: "Hiroshima",
    totalEditions: 3,
    totalParticipants: 755,
    feature: "Ride the streetcar",
    image: "/images/hiroshima/photo1.jpeg",
    editions: [
      { edition: 1, date: "Jul 27, 2024", participants: 461, eventUrl: "https://cluster.mu/e/ee4c856c-ef29-4aba-8230-99fbadc31612", xSummaryUrl: "https://posfie.com/@tatsuya1970/p/Faw9KQR", videoUrl: "https://youtu.be/U3NdPXEOIQ8" },
      { edition: 2, date: "Jul 26, 2025", participants: 189, eventUrl: "https://cluster.mu/e/745af647-3597-4ce0-b024-62bc04e48bf0", xSummaryUrl: "https://posfie.com/@tatsuya1970/p/Q1JgVJJ" },
      { edition: 3, date: "Jul 25, 2026", participants: 105, eventUrl: "https://cluster.mu/e/c95c0ebb-3963-4acd-b853-dcdb9afd5b98", xSummaryUrl: "https://posfie.com/@tatsuya1970/p/oPKsIPC" },
    ],
  },
  {
    id: "ashida",
    name: "Virtual Ashidagawa Fireworks Festival",
    shortName: "Ashidagawa",
    totalEditions: 3,
    totalParticipants: 514,
    feature: "Ride the discontinued Tomo Railway",
    image: "/images/ashida/GVBncjpboAAS0y1.jpeg",
    editions: [
      { edition: 1, date: "Aug 15, 2024", participants: 199, eventUrl: "https://cluster.mu/e/1c609b06-9488-4b9e-ab9f-add598740ed8", xSummaryUrl: "https://posfie.com/@tatsuya1970/p/W6XifTD", videoUrl: "https://youtu.be/rBgzP7VFL6Q" },
      { edition: 2, date: "Aug 15, 2025", participants: 189, eventUrl: "https://cluster.mu/e/2e6d946c-30e3-4718-a82b-0939097a1884" },
      { edition: 3, date: "Aug 15, 2026", participants: 126, eventUrl: "https://cluster.mu/e/ed4b6014-5826-4305-88c2-693b1d4941d7" },
    ],
  },
  {
    id: "miyajima",
    name: "Virtual Miyajima Fireworks Festival",
    shortName: "Miyajima",
    totalEditions: 1,
    totalParticipants: 68,
    feature: "",
    image: "/images/miyajima/frame_000247.png",
    editions: [{ edition: 1, date: "Sep 28, 2024", participants: 68, eventUrl: "https://cluster.mu/e/e0c21ce4-d991-429f-9e92-58143f4be953", videoUrl: "https://youtu.be/7UfubbRDZsc" }],
  },
];

const scheduleEn: ScheduleItem[] = [
  {
    name: "Virtual Tomonoura Bentenjima Fireworks Festival",
    date: "Sat, May 30, 2026",
    dateObj: new Date("2026-05-30"),
    status: "finished",
    joinUrl: null,
  },
  {
    name: "Virtual Kure Fireworks Festival",
    date: "Sat, Jul 18, 2026",
    dateObj: new Date("2026-07-18"),
    status: "finished",
    joinUrl: null,
    edition: 5,
  },
  {
    name: "Virtual Hiroshima Fireworks Festival",
    date: "Sat, Jul 25, 2026",
    dateObj: new Date("2026-07-25"),
    status: "finished",
    joinUrl: null,
  },
  {
    name: "Virtual Ashidagawa Fireworks Festival",
    date: "Sat, Aug 15, 2026",
    dateObj: new Date("2026-08-15"),
    status: "finished",
    joinUrl: null,
  },
  {
    name: "Virtual Kure Fireworks Festival (Toshi Verse)",
    date: "Sat, Dec 19, 2026, 21:00–21:30 JST · In your browser (no app needed)",
    dateObj: new Date("2026-12-19"),
    status: "upcoming",
    joinUrl: "https://toshi-verse.com/kure/",
  },
];

export const en: Dictionary = {
  locale: "en",
  meta: {
    title: "Virtual Fireworks Festival - Fireworks in the Metaverse",
    description:
      "Build your town's fireworks festival in the metaverse. A low-cost alternative for cancelled events and a way to keep local celebrations going. 16 events held with 4,436 total participants.",
    ogLocale: "en_US",
    keywords: [
      "virtual fireworks festival",
      "metaverse fireworks",
      "cluster fireworks",
      "Hiroshima fireworks",
      "Kure fireworks",
      "PLATEAU metaverse",
      "VR fireworks event",
    ],
    ogImageAlt: "Fireworks at the Virtual Kure Fireworks Festival",
  },
  siteName: "Virtual Fireworks Festival",
  nav: [
    { label: "About", href: "#service" },
    { label: "Track Record", href: "#track-record" },
    { label: "Schedule", href: "#schedule" },
    { label: "Sponsorship", href: "#sponsor-plan" },
    { label: "Hosting", href: "#hosting-plan" },
    { label: "About Us", href: "#about-operator" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
  langSwitch: { label: "日本語", href: "/" },
  hero: {
    tagline: "Virtual Fireworks Festival",
    title: "We can build your town's fireworks festival.",
    titleMobileBreak: false,
    description:
      "We recreate your town's landscape in the metaverse and host a fireworks festival there. Five festivals held across Hiroshima Prefecture since 2021.",
    stats: {
      events: "events held",
      participants: "participants",
      festivals: "festivals",
    },
    cta: "Host it in your town",
    nextEventLabel: "NEXT EVENT",
    videoPoster: "/images/kure/yamato.png",
  },
  service: {
    title: "What is a Virtual Fireworks Festival?",
    paragraphs: [
      "We recreate local landscapes in metaverse spaces such as cluster and launch fireworks above them. Join from a PC, smartphone, or VR headset and enjoy a fireworks festival from home.",
      "Using 3D city model data from PLATEAU by Japan's Ministry of Land, Infrastructure, Transport and Tourism, terrain and buildings are reproduced as they appear on site. Enjoy fireworks in a vast world that includes entire downtown areas, with a real sense of wind and open space.",
      "This is not just a video stream. Stand on the deck of the battleship Yamato, ride a streetcar, and enjoy experiences unique to each location.",
    ],
    platforms:
      "Supported platforms: cluster and others (PC / iOS / Android / Meta Quest)\nA browser-based web version is also available — no app required.",
    imageAlt: "Screenshot of a virtual fireworks festival",
  },
  trackRecord: {
    title: "Track Record",
    subtitle: "Five fireworks festivals since 2021. 4,436 participants in total.",
    datasetDescription:
      "Track record data for Virtual Fireworks Festival events held in Hiroshima Prefecture since 2021. Covers five festival series across Kure, Tomonoura, Hiroshima, Fukuyama, and Miyajima, including event counts and participant numbers.",
    photoPending: "Photo coming soon",
    total: "Total",
    eventLink: "Event",
    xSummaryLink: "X recap",
    videoLink: "Video",
    events: eventsEn,
  },
  schedule: {
    title: "2026 Schedule",
    finished: "Completed",
    today: "Today",
    join: "Join",
    items: scheduleEn,
  },
  sponsor: {
    title: "Sponsorship Plans",
    intro: "We welcome sponsors for our fireworks festivals. Individuals are welcome to apply.",
    taxIncluded: "incl. tax",
    fireworksPlan: {
      title: "Custom Fireworks Plan",
      description:
        "A fireworks display designed exclusively for the sponsor, launched once every hour. The sponsor's name is shown during the launch.",
      imageAlt: "Custom fireworks plan preview",
    },
    telopPlan: {
      title: "On-Screen Message Plan",
      description: "Your name is displayed on screen once every hour.",
      imageAlt: "On-screen message plan preview",
    },
    cta: "Inquire about sponsorship →",
  },
  hosting: {
    title: "Host One in Your Town",
    paragraphs: [
      "We build virtual fireworks festivals for your town — for municipalities whose events were cancelled and for companies planning local events.",
      "We handle everything from building the metaverse venue to running the event on the day. Hybrid events with AR at the physical site are also available.",
    ],
    flowTitle: "How it works",
    flow: "Inquiry → Discovery → Proposal → Production → Rehearsal → Event day",
    cta: "Discuss hosting",
    demoTitle: "Try the demo (Kure Fireworks Festival)",
    demos: [
      { label: "Web demo (no app install required)", href: "https://d15o88vdraqc06.cloudfront.net/" },
      { label: "cluster demo (cluster app required)", href: "https://cluster.mu/w/b2db31ab-9fe4-41fa-965c-5c61a51642f1" },
    ],
    prices: [
      { label: "Venue production", amount: "From ¥300,000", amountJpy: 300000 },
      { label: "Event hosting", amount: "From ¥100,000", amountJpy: 100000 },
    ],
    priceNote: "Varies by scale and scope",
  },
  about: {
    title: "About the Organizer",
    paragraphs: [
      "Virtual Fireworks Festival is organized by Tatsuya Takemura (Takemura Tech Lab), a creator based in Hiroshima. Through metaverse production and prototype development using AI, XR, and IoT, we bring local fireworks festivals into virtual spaces.",
      "For the organizer's profile, services, and speaking engagements, please visit the official website.",
    ],
    websiteLink: "Takemura Tech Lab Official Site",
  },
  contact: {
    title: "Contact",
    description:
      "For hosting inquiries, sponsorship applications, media requests, and other questions, please use the form below. We usually reply within 2–3 business days.",
    emailSubject: "Inquiry about Virtual Fireworks Festival",
    formButton: "Open contact form",
    emailNote: "Or contact us by email",
    emailReveal: "Show email address",
    formUrl: "https://forms.gle/KmNfzytDCk3eVWr5A",
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is a Virtual Fireworks Festival?",
        answer:
          "It is an event where local landscapes are recreated in metaverse spaces such as cluster and fireworks are launched above them. You can join from a PC, smartphone, or VR headset and walk around the venue — not just watch a video stream.",
      },
      {
        question: "How do I participate?",
        answer:
          "Open each event's URL — on cluster or another platform — from the schedule page and enter. For events held on cluster, create a free account in the cluster app (PC / iOS / Android / Meta Quest) and join at no cost.",
      },
      {
        question: "How much does it cost to host an event?",
        answer:
          "For municipalities and companies, venue production starts from ¥300,000 and event hosting starts from ¥100,000. We handle everything from building the metaverse venue to running the event on the day. Pricing varies by scale and scope.",
      },
      {
        question: "Are there sponsorship plans?",
        answer:
          "The Custom Fireworks Plan (¥30,000 incl. tax) launches sponsor-designed fireworks once every hour. The On-Screen Message Plan (¥10,000 incl. tax) displays your name once every hour. Individuals are welcome to apply.",
      },
      {
        question: "Where have events been held?",
        answer:
          "Since 2021, we have hosted five festivals across Hiroshima Prefecture (Kure, Tomonoura, Hiroshima, Ashidagawa, and Miyajima) — 16 events with 4,436 total participants.",
      },
      {
        question: "Who organizes this?",
        answer:
          "Virtual Fireworks Festival is organized by Tatsuya Takemura (Takemura Tech Lab), based in Hiroshima, specializing in metaverse production with AI, XR, and IoT.",
      },
    ],
  },
  footer: {
    operatedBy: "Operated by",
    privacyPolicy: "Privacy Policy",
    legalNotice: "Legal Notice",
    privacyPolicyUrl: "https://www.takemura-techlab.com/privacy_en.html",
    legalNoticeUrl: "https://www.takemura-techlab.com/tokusho_en.html",
  },
  organizer: {
    name: "Tatsuya Takemura",
    brand: "Takemura Tech Lab",
    websiteUrl: "https://www.takemura-techlab.com/index_en.html",
  },
};
