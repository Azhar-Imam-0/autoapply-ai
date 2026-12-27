export type ExamDefinition = {
  slug: string;
  code: string;
  name: string;
  authority: string;
  short: string;
  description: string;
  officialUrl: string;
};

export const EXAMS: ExamDefinition[] = [
  { slug: "rbi-grade-a", code: "RBI_GRADE_A", name: "RBI Grade A", authority: "Reserve Bank of India", short: "RBI", description: "Prepare for the RBI Grade A General CSG examination.", officialUrl: "https://www.rbi.org.in/" },
  { slug: "rbi-grade-b", code: "RBI_GRADE_B", name: "RBI Grade B", authority: "Reserve Bank of India", short: "RBI", description: "Build concepts for Phase I, ESI, Finance and Management.", officialUrl: "https://www.rbi.org.in/" },
  { slug: "sebi-grade-a", code: "SEBI_GRADE_A", name: "SEBI Grade A", authority: "Securities and Exchange Board of India", short: "SEBI", description: "Study the common paper and stream-specific syllabus.", officialUrl: "https://www.sebi.gov.in/" },
  { slug: "nabard-grade-a", code: "NABARD_GRADE_A", name: "NABARD Grade A", authority: "National Bank for Agriculture and Rural Development", short: "NABARD", description: "Prepare for the Generalist stream, including ESI and ARD.", officialUrl: "https://www.nabard.org/" },
];

export type OfficialVideo = {
  id: string;
  title: string;
  examSlugs: string[];
  publisher: string;
  duration: string;
  description: string;
  sourceUrl: string;
  tags: string[];
};

export const OFFICIAL_VIDEOS: OfficialVideo[] = [
  {
    id: "umdk_knaKrc",
    title: "RBI Basics of Know Your Customer (KYC)",
    examSlugs: ["rbi-grade-a", "rbi-grade-b"],
    publisher: "Reserve Bank of India",
    duration: "Official RBI podcast",
    description: "An RBI explainer on Know Your Customer and why it matters in banking.",
    sourceUrl: "https://www.rbi.org.in/",
    tags: ["rbi", "banking", "kyc", "financial inclusion", "central bank"],
  },
  {
    id: "hHeqcl5N2ek",
    title: "RBI Central Bank Digital Currency (CBDC) · Hindi",
    examSlugs: ["rbi-grade-a", "rbi-grade-b"],
    publisher: "Reserve Bank of India",
    duration: "Official RBI explainer",
    description: "An official RBI explainer introducing India's central bank digital currency.",
    sourceUrl: "https://www.rbi.org.in/",
    tags: ["rbi", "central bank", "digital currency", "cbdc", "payments", "finance"],
  },
  {
    id: "vUyTeikO-wM",
    title: "Samajh Se Investing Simple",
    examSlugs: ["sebi-grade-a", "rbi-grade-a", "rbi-grade-b"],
    publisher: "SEBI Awareness · Verified",
    duration: "Official awareness video",
    description: "SEBI explains the importance of understanding financial products before investing.",
    sourceUrl: "https://investor.sebi.gov.in/",
    tags: ["sebi", "securities", "investment", "capital market", "bonds", "stocks", "finance"],
  },
  {
    id: "QTDVI99qLoo",
    title: "NABARD's Corporate Film",
    examSlugs: ["nabard-grade-a"],
    publisher: "NABARD Online",
    duration: "Official NABARD film",
    description: "An introduction to NABARD's work and its role in rural prosperity.",
    sourceUrl: "https://www.nabard.org/",
    tags: ["nabard", "rural", "agriculture", "rural development", "rural credit", "fpo", "shg"],
  },
];

export function getExam(slug: string) {
  return EXAMS.find((exam) => exam.slug === slug);
}

export function slugify(value: string) {
  return value.toLowerCase().trim().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function videosForExam(slug: string) {
  return OFFICIAL_VIDEOS.filter((video) => video.examSlugs.includes(slug));
}
