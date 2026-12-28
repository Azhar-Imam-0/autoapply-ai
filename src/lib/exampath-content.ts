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
  /** Only explicit syllabus terms belong here. Broad exam tags are not topic mappings. */
  topicKeywords: string[];
  publishedAt?: string;
  language?: string;
  videoType?: "foundation" | "concept" | "exam-practice" | "current-update";
  coverage?: string;
};

export type TopicVideoTarget = {
  subject?: string | null;
  topic?: string | null;
  subtopic?: string | null;
};

export const OFFICIAL_VIDEOS: OfficialVideo[] = [
  {
    id: "umdk_knaKrc",
    title: "FLW 2026 — RBI Basics of Know Your Customer (KYC)",
    examSlugs: ["rbi-grade-a", "rbi-grade-b"],
    publisher: "Reserve Bank of India",
    duration: "Official RBI explainer",
    description: "Official RBI basics video introducing Know Your Customer and its role in safe banking.",
    sourceUrl: "https://www.youtube.com/watch?v=umdk_knaKrc",
    tags: ["RBI", "KYC", "customer identification", "banking awareness"],
    topicKeywords: ["banking products and services", "kyc", "know your customer", "customer due diligence"],
    publishedAt: "2026-02-09",
    language: "English",
    videoType: "foundation",
    coverage: "Introductory KYC awareness only. Use the RBI Commercial Banks (KYC) Directions, 2025 and current amendments for full regulatory provisions and AML/CFT requirements.",
  },
  {
    id: "8-PvJCKhIaw",
    title: "RBI Talks: From Paisa to Policy | Demystifying KYC",
    examSlugs: ["rbi-grade-a", "rbi-grade-b"],
    publisher: "Reserve Bank of India",
    duration: "Podcast · 14 minutes",
    description: "Official RBI beginner-friendly explanation of KYC, documentation, KYC methods, CKYCR, periodic re-KYC, fraud prevention and inoperative accounts.",
    sourceUrl: "https://www.youtube.com/watch?v=8-PvJCKhIaw",
    tags: ["RBI", "KYC", "CKYC", "customer due diligence", "periodic re-KYC", "banking"],
    topicKeywords: ["banking products and services", "kyc", "know your customer", "customer due diligence", "central kyc records registry", "ckyc"],
    publishedAt: "2026-01-01",
    language: "English",
    videoType: "foundation",
    coverage: "Official RBI overview of KYC purpose, documents, methods, CKYCR, periodic updating, fraud prevention and inoperative accounts. Not a substitute for the current Master Direction or a full AML/CFT lesson.",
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
    topicKeywords: [],
  },
  {
    id: "vUyTeikO-wM",
    title: "Samajh Se Investing Simple",
    examSlugs: ["sebi-grade-a"],
    publisher: "SEBI Awareness · Verified",
    duration: "Official awareness video",
    description: "SEBI explains the importance of understanding financial products before investing.",
    sourceUrl: "https://investor.sebi.gov.in/",
    tags: ["sebi", "securities", "investment", "capital market", "bonds", "stocks", "finance"],
    topicKeywords: [ "investor awareness", "investor education", "investor protection", "securities market awareness", "general and financial awareness", "financial sector awareness", "financial products"],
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
    topicKeywords: [],
  },
  {
    id: "ZqurYPvAlNk",
    title: "Functions of Banks, Evolution of Banking System in India, RBI and Banking Structure",
    examSlugs: ["rbi-grade-b"],
    publisher: "StudyIQ IAS",
    duration: "27+ minutes",
    description: "A structured foundation covering banking evolution, bank categories, RBI's role and a short MCQ segment. Use as a foundation, not as a source for current regulatory rates.",
    sourceUrl: "https://www.youtube.com/watch?v=ZqurYPvAlNk",
    tags: ["banking structure", "commercial banks", "RRB", "cooperative banks", "RBI"],
    topicKeywords: ["indian banking structure", "scheduled and non-scheduled banks", "public private foreign small finance payments banks"],
    publishedAt: "2025-07-08",
    language: "Hindi",
    videoType: "foundation",
    coverage: "Banking evolution, types of banks, RBI functions and regulation; includes an MCQ segment.",
  },
  {
    id: "PrzfFCW-yVA",
    title: "How the Reserve Bank of India Works — Functions of RBI",
    examSlugs: ["rbi-grade-b"],
    publisher: "Rojgar with Ankit",
    duration: "Video lecture",
    description: "A Hindi explainer of RBI's monetary-policy, currency, government-banking, supervision, forex and developmental roles.",
    sourceUrl: "https://www.youtube.com/watch?v=PrzfFCW-yVA",
    tags: ["RBI", "central bank", "monetary policy", "bank regulation"],
    topicKeywords: ["rbi structure and functions", "history ownership organisation departments central board local boards"],
    publishedAt: "2025-01-09",
    language: "Hindi",
    videoType: "concept",
    coverage: "RBI FUNCTIONS CONCEPT LESSON. Covers monetary policy, currency issuance, government banking, supervision, forex and developmental roles. Supplement with RBI history, ownership, organisation, central board and local boards.",
  },
  {
    id: "N7qMYdV07u0",
    title: "Monetary Policy — Full Lecture 1 | RBI Grade B 2026",
    examSlugs: ["rbi-grade-b"],
    publisher: "WritED",
    duration: "45 minutes",
    description: "A topic-focused lecture covering monetary-policy instruments including CRR, SLR, LAF, repo, SDF, MSF, OMO and MSS.",
    sourceUrl: "https://www.youtube.com/watch?v=N7qMYdV07u0",
    tags: ["monetary policy", "repo", "CRR", "SLR", "LAF", "SDF", "MSF", "OMO"],
    topicKeywords: ["monetary policy", "mpc inflation targeting repo corridor liquidity tools and transmission"],
    publishedAt: "2026-04-21",
    videoType: "concept",
    coverage: "Monetary-policy objectives and instruments, liquidity management and transmission.",
  },
  {
    id: "aJU9guWDXqM",
    title: "CRR New Rules 2026 — Concepts, Updates and Exam Questions",
    examSlugs: ["rbi-grade-b"],
    publisher: "Banking by Rojgar with Ankit",
    duration: "Video lecture",
    description: "A recent CRR-focused session covering the 2026 update, CRR vs SLR, liquidity and inflation impact, plus exam-oriented questions and PYQ practice.",
    sourceUrl: "https://www.youtube.com/watch?v=aJU9guWDXqM",
    tags: ["CRR", "SLR", "monetary policy", "2026 update", "PYQ"],
    topicKeywords: ["monetary policy", "mpc inflation targeting repo corridor liquidity tools and transmission", "crr", "cash reserve ratio"],
    publishedAt: "2026-10-12",
    language: "Hindi",
    videoType: "current-update",
    coverage: "CRR meaning and calculation, CRR vs SLR, 2026 update, liquidity and inflation impact, exam questions and PYQ practice.",
  },
  {
    id: "lV0QdZ-ogMM",
    title: "Types of Banks | Complete One Shot | Banking Awareness",
    examSlugs: ["rbi-grade-b"],
    publisher: "Banking Wallah",
    duration: "Complete one-shot lecture",
    description: "A recent banking-exam lesson focused on types of banks. Use alongside the syllabus checklist to confirm coverage of each bank category.",
    sourceUrl: "https://www.youtube.com/watch?v=lV0QdZ-ogMM",
    tags: ["types of banks", "banking structure", "bank exams"],
    topicKeywords: ["indian banking structure", "scheduled and non-scheduled banks", "public private foreign small finance payments banks"],
    publishedAt: "2026-06-27",
    language: "Hindi",
    videoType: "concept",
    coverage: "Types of banks for banking-exam preparation; verify individual categories against the topic notes.",
  },
  {
    id: "gdIvARdvJwM",
    title: "Basel Norms I, II and III — Banking Regulation",
    examSlugs: ["rbi-grade-b"],
    publisher: "Exam Aspirents",
    duration: "Video lecture",
    description: "Explains Basel I, II and III, capital adequacy, risk-weighted assets, the three pillars, liquidity and leverage requirements.",
    sourceUrl: "https://www.youtube.com/watch?v=gdIvARdvJwM",
    tags: ["Basel", "capital adequacy", "bank regulation", "risk weighted assets"],
    topicKeywords: ["banking regulation", "licensing prudential norms capital adequacy basel framework supervision"],
    publishedAt: "2025-06-21",
    language: "Hindi",
    videoType: "foundation",
    coverage: "Basel framework, capital adequacy, risk-weighted assets, Basel II pillars and Basel III liquidity and leverage.",
  },
  {
    id: "VZHSa7uq8w0",
    title: "NPA in India — Classification, SARFAESI Act and ARCs",
    examSlugs: ["rbi-grade-b"],
    publisher: "Parcham Classes",
    duration: "50 minutes",
    description: "Recent exam-oriented lecture on NPA definitions, asset classification, SARFAESI, asset reconstruction companies and recovery.",
    sourceUrl: "https://www.youtube.com/watch?v=VZHSa7uq8w0",
    tags: ["NPA", "SARFAESI", "ARC", "asset classification", "banking awareness"],
    topicKeywords: ["bank financial health", "npa provisioning restructuring pca crar gnpa nnpa pcr"],
    publishedAt: "2026-11-10",
    language: "Hindi",
    videoType: "concept",
    coverage: "NPA classification, 90-day norm, secured lending, SARFAESI and ARCs; check provisioning and PCA against current RBI material.",
  },
  {
    id: "uIJBVghopqU",
    title: "Payment System in India — UPI, NEFT, RTGS, IMPS and Digital Payments",
    examSlugs: ["rbi-grade-b"],
    publisher: "Parcham PSC",
    duration: "Video lecture",
    description: "Exam-oriented overview of the PSS Act, RBI, NPCI, UPI, NEFT, RTGS, IMPS, AePS, RuPay, BHIM and UPI variants.",
    sourceUrl: "https://www.youtube.com/watch?v=uIJBVghopqU",
    tags: ["payment systems", "UPI", "NEFT", "RTGS", "IMPS", "NPCI", "CBDC"],
    topicKeywords: ["payment systems", "neft rtgs imps upi nach bbps cards npci cbdc"],
    publishedAt: "2026-08-26",
    language: "Hindi",
    videoType: "concept",
    coverage: "Payment and Settlement Systems Act, RBI/NPCI roles, NEFT, RTGS, IMPS, UPI, AePS, RuPay and BHIM.",
  },
  {
    id: "ii_LouIIK2E",
    title: "PM Jan Dhan Yojana and Financial Inclusion",
    examSlugs: ["rbi-grade-b"],
    publisher: "Drishti IAS English",
    duration: "Video lecture",
    description: "Beginner-friendly explanation of PMJDY, JAM Trinity, DBT, banking access and the scheme's role in financial inclusion.",
    sourceUrl: "https://www.youtube.com/watch?v=ii_LouIIK2E",
    tags: ["financial inclusion", "PMJDY", "DBT", "JAM Trinity"],
    topicKeywords: ["financial inclusion", "pmjdy dbt bc model shg bank linkage financial literacy"],
    publishedAt: "2026-09-01",
    language: "English",
    videoType: "concept",
    coverage: "PMJDY, JAM Trinity, DBT, account access and financial inclusion outcomes; does not by itself cover BC and SHG-bank linkage in depth.",
  },
  {
    id: "9wA4hrpUCLY",
    title: "Cooperative Banks in India Explained | Types, Structure & RBI Regulation",
    examSlugs: ["rbi-grade-b"],
    publisher: "Drishti IAS English",
    duration: "Full topic lecture",
    description: "A detailed lecture on cooperative banking history, classification, urban and rural structures, RBI/RCS/NABARD roles, regulation and reforms.",
    sourceUrl: "https://www.youtube.com/watch?v=9wA4hrpUCLY",
    tags: ["cooperative banks", "UCB", "StCB", "DCCB", "PACS", "NABARD", "RBI regulation"],
    topicKeywords: ["cooperative banks and r r bs", "cooperative banks", "urban cooperative banks", "rural cooperative credit", "cooperative banking"],
    publishedAt: "2026-10-26",
    language: "English",
    videoType: "concept",
    coverage: "History, classification, UCBs, StCBs, DCCBs, PACS, rural cooperative structures, regulation, supervision and reforms. Pair with a separate RRB lesson; this video does not cover RRBs in depth."
  },
  {
    id: "GXzlVCjV5ho",
    title: "NBFCs Explained | RBI's New Proposed NBFC Rules",
    examSlugs: ["rbi-grade-b"],
    publisher: "Drishti IAS English",
    duration: "Video lecture · 19 minutes",
    description: "A recent overview of NBFC meaning, types, functions, RBI's Scale-Based Regulation, bank-versus-NBFC differences and proposed ownership/governance changes.",
    sourceUrl: "https://www.youtube.com/watch?v=GXzlVCjV5ho",
    tags: ["NBFC", "non-banking financial companies", "RBI", "Scale-Based Regulation", "financial stability"],
    topicKeywords: ["nbfcs and specialised institutions", "nbfc types", "non banking financial companies", "housing finance companies", "nbfc"],
    publishedAt: "2026-12-14",
    language: "English",
    videoType: "current-update",
    coverage: "Meaning, types, functions, regulatory layers and proposed 2026 ownership/governance changes. Proposed changes must not be presented as final rules; supplement with RBI directions for HFCs, deposit-taking NBFCs and specialised institutions such as SIDBI/NABARD/EXIM/NHB/NaBFID.",
  },


  {
    id: "wEBqyWtfJq8",
    title: "Priority Sector Lending (PSL) in India | Banking Awareness Class-09",
    examSlugs: ["rbi-grade-b"],
    publisher: "KGS Banking Exams · Sukesh Sir",
    duration: "Class lecture",
    description: "A focused lesson on Priority Sector Lending for banking and insurance examinations.",
    sourceUrl: "https://www.youtube.com/watch?v=wEBqyWtfJq8",
    tags: ["priority sector lending", "PSL", "banking products", "bank credit"],
    topicKeywords: ["banking products and services", "priority sector lending", "psl"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Priority Sector Lending only. This is one subtopic within Banking Products and Services, not full coverage of deposits, loans, KYC/AML and customer protection."
  },
  {
    id: "DiV272LWx_I",
    title: "Reserve Bank — Integrated Ombudsman Scheme (2021)",
    examSlugs: ["rbi-grade-b"],
    publisher: "Reserve Bank of India",
    duration: "Official RBI explainer · 12 minutes",
    description: "Official historical explainer of the 2021 Integrated Ombudsman Scheme. Retained only to understand the earlier framework.",
    sourceUrl: "https://www.youtube.com/watch?v=DiV272LWx_I",
    tags: ["RBI Ombudsman", "customer protection", "grievance redressal", "legacy scheme 2021"],
    topicKeywords: [],
    publishedAt: "2021-11-24",
    language: "English",
    videoType: "foundation",
    coverage: "Historical RB-IOS 2021 explainer only. The 2021 scheme was replaced by RB-IOS 2026 with effect from 1 July 2026; do not use this video for current provisions.",
  },
  {
    id: "bBulTfta_TQ",
    title: "Types of Loans & Advances | Banking Awareness",
    examSlugs: ["rbi-grade-b"],
    publisher: "KGS Banking Exams · Sukesh Sir",
    duration: "Class lecture",
    description: "A banking-exam lesson on common types of loans and advances. The source page identifies it as Banking Awareness Class-06.",
    sourceUrl: "https://www.youtube.com/watch?v=bBulTfta_TQ",
    tags: ["loans", "advances", "term loan", "cash credit", "overdraft", "banking products"],
    topicKeywords: ["banking products and services", "loans and advances", "bank credit", "types of loans"],
    publishedAt: "2026-01-22",
    language: "Hindi",
    videoType: "concept",
    coverage: "Broad types of loans and advances. Check the lecture against the topic checklist for term loans, demand loans, cash credit, overdraft, bill discounting, retail/MSME/agriculture lending; current PSL rules require a separate RBI source.",
  },
  {
    id: "ns_8QGCSU_U",
    title: "NEFT, RTGS & IMPS — What Are They? | Banking Awareness",
    examSlugs: ["rbi-grade-b"],
    publisher: "Banking Wallah · Sushmita Ma'am",
    duration: "15-minute lesson",
    description: "A focused comparison of NEFT, RTGS and IMPS, including how the systems work and when each is used.",
    sourceUrl: "https://www.youtube.com/watch?v=ns_8QGCSU_U",
    tags: ["NEFT", "RTGS", "IMPS", "payment systems", "remittances"],
    topicKeywords: ["payment systems", "remittances", "neft", "rtgs", "imps"],
    language: "Hindi",
    videoType: "concept",
    coverage: "NEFT, RTGS and IMPS comparison only. Pair with the separate UPI/NPCI/CBDC lesson and current RBI/NPCI operating rules.",
  },
  {
    id: "5fUwwKRof8Q",
    title: "Money Laundering & AML Laws | Banking Awareness",
    examSlugs: ["rbi-grade-b"],
    publisher: "Bank Exams English Medium Oliveboard",
    duration: "Video lesson",
    description: "A focused banking-awareness session introducing money laundering, anti-money-laundering laws, regulatory concepts and compliance measures.",
    sourceUrl: "https://www.youtube.com/watch?v=5fUwwKRof8Q",
    tags: ["AML", "anti-money laundering", "money laundering", "PMLA", "banking compliance"],
    topicKeywords: ["banking products and services", "aml", "anti money laundering", "money laundering", "banking compliance"],
    publishedAt: "2026-12-18",
    language: "English",
    videoType: "concept",
    coverage: "Introductory AML concepts, laws and compliance measures. Not a substitute for the Prevention of Money-laundering Act, rules, RBI KYC Directions and current FIU-IND requirements.",
  },
  {
    id: "N2JsCIPgq_A",
    title: "RBI Master Direction on KYC Guidelines — Session dated 1 September 2025",
    examSlugs: ["rbi-grade-b"],
    publisher: "BGK Gyaan Kendra",
    duration: "59-minute session",
    description: "Detailed session on the RBI KYC framework and the 2025 Master Direction. Use the official RBI Direction as the controlling source.",
    sourceUrl: "https://www.youtube.com/watch?v=N2JsCIPgq_A",
    tags: ["KYC", "AML", "CDD", "RBI Master Direction", "compliance"],
    topicKeywords: ["banking products and services", "kyc", "know your customer", "customer due diligence", "aml", "anti money laundering"],
    publishedAt: "2025-09-12",
    language: "Hindi",
    videoType: "concept",
    coverage: "Detailed KYC framework session. Verify all provisions against the RBI Commercial Banks (KYC) Directions, 2025 and later amendments; this video alone is not a complete AML/CFT course.",
  },
  {
    id: "L0Gx1kBHLnA",
    title: "RBI's Integrated Ombudsman Scheme, 2026 — Complete Explanation",
    examSlugs: ["rbi-grade-b"],
    publisher: "Veer Ashutosh",
    duration: "Video lecture",
    description: "Exam-oriented explanation of the revised Reserve Bank Integrated Ombudsman Scheme, 2026.",
    sourceUrl: "https://www.youtube.com/watch?v=L0Gx1kBHLnA",
    tags: ["RB-IOS 2026", "RBI Ombudsman", "customer protection", "grievance redressal"],
    topicKeywords: ["banking products and services", "customer protection", "integrated ombudsman scheme", "banking ombudsman", "grievance redressal"],
    language: "Hindi",
    videoType: "current-update",
    coverage: "2026 scheme overview. Confirm complaint eligibility, timelines, regulated-entity coverage and compensation limits against the official RBI RB-IOS 2026 FAQ; unofficial video.",
  },
  {
    id: "PZ8tR2G_WFU",
    title: "Regional Rural Banks (RRB) MCQs | RRB Act, NABARD & Amalgamation",
    examSlugs: ["rbi-grade-b", "nabard-grade-a"],
    publisher: "Bank Promotion Exam Guide",
    duration: "Video lecture · 41 minutes",
    description: "A recent exam-practice lesson with questions on the RRB Act, ownership, RBI and NABARD roles, capital adequacy, Phase IV amalgamation and the 28-RRB structure.",
    sourceUrl: "https://www.youtube.com/watch?v=PZ8tR2G_WFU",
    tags: ["RRB", "RRB Act", "NABARD", "amalgamation", "One State One RRB", "MCQ"],
    topicKeywords: ["cooperative banks and r r bs", "regional rural banks", "rrb", "rural banking"],
    language: "Hindi",
    videoType: "exam-practice",
    coverage: "19 exam-style MCQs covering RRB history, Act, shareholding, RBI/NABARD roles, amalgamation and post-2025 structure. Made for bank promotion exams, so use as supplementary practice; verify facts against official DFS/NABARD/RBI sources.",
  },
  {
    id: "Ba6cg7Sfq3c",
    title: "Regional Rural Banks (RRBs) — Introduction, Objectives, Features and Functions",
    examSlugs: ["rbi-grade-b", "nabard-grade-a"],
    publisher: "Techy Khushi",
    duration: "Video lecture",
    description: "A focused Hindi/English lesson covering the origin, objectives, features and functions of Regional Rural Banks.",
    sourceUrl: "https://www.youtube.com/watch?v=Ba6cg7Sfq3c",
    tags: ["RRB", "Regional Rural Banks", "rural banking", "banking structure", "NABARD"],
    topicKeywords: ["cooperative banks and r r bs", "regional rural banks", "rrb", "rural banking"],
    publishedAt: "2021-08-29",
    language: "Hindi and English",
    videoType: "foundation",
    coverage: "RRB introduction, objectives, features and functions. Does not cover current amalgamation/count data or detailed current shareholding and regulatory changes; use NABARD/DFS sources for updates.",
  },
  {
    id: "nv32_dnF0hY",
    title: "Types of Bank Accounts in One Shot | Savings, Current, FD, RD",
    examSlugs: ["rbi-grade-b"],
    publisher: "Banking Wallah",
    duration: "One-shot lecture",
    description: "A Hindi exam-oriented lesson covering savings, current, fixed deposit, recurring deposit, salary and basic savings bank accounts, with differences and practice questions.",
    sourceUrl: "https://www.youtube.com/watch?v=nv32_dnF0hY",
    tags: ["bank accounts", "savings account", "current account", "fixed deposit", "recurring deposit", "BSBDA"],
    topicKeywords: ["banking products and services", "types of bank accounts", "deposit accounts", "savings account", "current account", "fixed deposit", "recurring deposit"],
    publishedAt: "2026-07-18",
    language: "Hindi",
    videoType: "exam-practice",
    coverage: "Savings, current, FD, RD, salary and BSBDA accounts, their features and differences. Does not cover the full loan/credit product range or KYC/consumer protection.",
  },
  {
    id: "0Qo2nqNVsCs",
    title: "Cash Credit Loan Account vs Bank Overdraft Facility",
    examSlugs: ["rbi-grade-b"],
    publisher: "Asset Yogi",
    duration: "Video lecture",
    description: "A clear visual explanation of cash credit and overdraft facilities, their purpose, limits, duration, interest and key differences.",
    sourceUrl: "https://www.youtube.com/watch?v=0Qo2nqNVsCs",
    tags: ["cash credit", "overdraft", "bank loans", "working capital", "credit facilities"],
    topicKeywords: ["banking products and services", "loans and advances", "cash credit", "overdraft", "credit facilities"],
    publishedAt: "2018-04-05",
    language: "Hindi",
    videoType: "concept",
    coverage: "Cash credit and overdraft facilities only. This is a supporting concept lesson, not a complete coverage of retail, priority-sector, MSME and other bank loans.",
  },

  {
    id: "I7v3LHBYZn8",
    title: "NPCI — National Payments Corporation of India and Its Payment Systems",
    examSlugs: ["rbi-grade-b"],
    publisher: "NaRvi Academy",
    duration: "Video lesson · chapter-based",
    description: "Explains NPCI's formation, objectives, services and major payment rails, with chapters covering NFS, BBPS and NETC.",
    sourceUrl: "https://www.youtube.com/watch?v=I7v3LHBYZn8",
    tags: ["NPCI", "BBPS", "NETC", "NFS", "payment systems", "RuPay"],
    topicKeywords: ["payment systems", "npci", "bbps", "bharat bill payment system", "netc", "national financial switch"],
    publishedAt: "2023-10-22",
    language: "English",
    videoType: "concept",
    coverage: "NPCI's role, formation, objectives and key services. BBPS and NETC are introduced as parts of the NPCI ecosystem; supplement with current NPCI product documentation for operating details."
  },
  {
    id: "OCMS9cTbLMc",
    title: "What is NACH? | Financial & Banking Awareness",
    examSlugs: ["rbi-grade-b"],
    publisher: "Bikki Mahato",
    duration: "Video lesson",
    description: "Focused banking-awareness explanation of the National Automated Clearing House and its recurring/bulk payment use cases.",
    sourceUrl: "https://www.youtube.com/watch?v=OCMS9cTbLMc",
    tags: ["NACH", "NPCI", "bulk payments", "e-mandate", "payment systems"],
    topicKeywords: ["payment systems", "nach", "national automated clearing house", "e mandate", "bulk payments"],
    language: "Hindi",
    videoType: "concept",
    coverage: "NACH purpose and use in recurring or bulk debit/credit transactions. Check current NPCI rules and product features separately."
  },
  {
    id: "qesLMj7NwUw",
    title: "RBI Talks: Understanding Central Bank Digital Currency (CBDC)",
    examSlugs: ["rbi-grade-a", "rbi-grade-b"],
    publisher: "Reserve Bank of India",
    duration: "RBI podcast · 14 minutes",
    description: "Official RBI explanation of CBDC and its role in India's evolving digital payments ecosystem.",
    sourceUrl: "https://www.youtube.com/watch?v=qesLMj7NwUw",
    tags: ["CBDC", "digital rupee", "e₹", "RBI", "payment systems"],
    topicKeywords: ["payment systems", "cbdc", "central bank digital currency", "digital rupee"],
    language: "English",
    videoType: "foundation",
    coverage: "Official RBI introduction to CBDC and its place in the payments ecosystem. Use RBI's CBDC concept note and current pilot updates for detailed features and developments."
  },
  {
    id: "6CbuBelvXM8",
    title: "Types of Bank Deposits — Demand and Fixed Deposits",
    examSlugs: ["rbi-grade-b"],
    publisher: "lets understand stop cramming",
    duration: "Video lesson",
    description: "Hindi explanation of bank deposit categories, including demand deposits and fixed/time deposits.",
    sourceUrl: "https://www.youtube.com/watch?v=6CbuBelvXM8",
    tags: ["bank deposits", "demand deposits", "time deposits", "fixed deposits", "savings"],
    topicKeywords: ["banking products and services", "deposits", "demand deposits", "time deposits", "fixed deposits", "savings deposits"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Deposit classification with a focus on demand and fixed/time deposits. Pair with the existing bank-account lesson for savings, current and recurring deposit account features."
  },
  {
    id: "qubhTWIGJlQ",
    title: "Development Financial Institutions MCQs — NABARD, SIDBI, NHB, EXIM and NaBFID",
    examSlugs: ["rbi-grade-b"],
    publisher: "Bank Promotion Exam Guide",
    duration: "38-minute MCQ lesson",
    description: "Ten statement-based questions with explanations on India's major development financial institutions and RBI-regulated All India Financial Institutions.",
    sourceUrl: "https://www.youtube.com/watch?v=qubhTWIGJlQ",
    tags: ["NABARD", "SIDBI", "NHB", "EXIM Bank", "NaBFID", "AIFI", "DFI", "MCQ"],
    topicKeywords: ["nbfcs and specialised institutions", "nabard", "sidbi", "nhb", "exim bank", "nabfid", "development financial institutions", "all india financial institutions"],
    publishedAt: "2026-10-21",
    language: "English",
    videoType: "exam-practice",
    coverage: "Exam practice covering DFI/AIFI roles, RBI AIFI Directions 2025, EXIM/SIDBI, NHB, NaBFID and NABARD's RIDF. This is a question-led revision lesson, not a beginner's full theory lecture."
  },


  {
    id: "wjeq9hf80sU",
    title: "Bharat Bill Payment System (BBPS): NPCI",
    examSlugs: ["rbi-grade-b"],
    publisher: "Drishti IAS English",
    duration: "Focused explainer",
    description: "Explains what BBPS is, its components and the role of NPCI in India's interoperable bill-payment ecosystem.",
    sourceUrl: "https://www.youtube.com/watch?v=wjeq9hf80sU",
    tags: ["BBPS", "Bharat Bill Payment System", "Bharat Connect", "NPCI", "bill payments"],
    topicKeywords: ["payment systems", "bbps", "bharat bill payment system", "bharat connect"],
    publishedAt: "2023-07-23",
    language: "English",
    videoType: "concept",
    coverage: "Dedicated BBPS lesson covering meaning, components and NPCI role. For current branding, product scope and operating rules, supplement with current RBI/NPCI Bharat Connect documentation."
  },
  {
    id: "wQw0qYX63Eo",
    title: "DICGC Insurance Explained | Bank बंद होने पर कौन देगा पैसा? ₹5 लाख की बैंक गारंटी कैसे मिलती है?",
    examSlugs: ["rbi-grade-b"],
    publisher: "Money9",
    duration: "Video explainer",
    description: "Hindi explainer of DICGC deposit insurance, eligible banks and deposits, the ₹5 lakh limit, multiple accounts, joint accounts and bank failure.",
    sourceUrl: "https://www.youtube.com/watch?v=wQw0qYX63Eo",
    tags: ["DICGC", "deposit insurance", "bank deposits", "₹5 lakh insurance"],
    topicKeywords: ["banking products and services", "dicgc", "deposit insurance", "customer protection"],
    publishedAt: "2026-07-05",
    language: "Hindi",
    videoType: "concept",
    coverage: "Deposit insurance scope, insured deposit types, aggregation of accounts and the statutory ₹5 lakh ceiling. Verify current claim process and legal provisions against DICGC's official guidance."
  },
  {
    id: "Yhnj4hXxUQs",
    title: "What Are Primary Agriculture Credit Society (PACS)? Objectives and Functions Explained",
    examSlugs: ["rbi-grade-b", "nabard-grade-a"],
    publisher: "Ecoholics",
    duration: "Focused explainer",
    description: "Explains PACS, their history, objectives and role in providing agricultural credit and services to members.",
    sourceUrl: "https://www.youtube.com/watch?v=Yhnj4hXxUQs",
    tags: ["PACS", "primary agricultural credit society", "cooperative credit", "rural banking"],
    topicKeywords: ["cooperative banks and r r bs", "cooperative banks", "rural cooperative credit", "pacs", "primary agricultural credit societies"],
    publishedAt: "2023-05-23",
    language: "English",
    videoType: "foundation",
    coverage: "PACS meaning, history, objectives and farmer-facing functions. Does not cover the complete three-tier cooperative credit structure or current digitisation scheme details."
  },
  {
    id: "Rx6SHZ7dLuI",
    title: "Risk Weighted Assets (RWA) in Banking | RBI Grade B Phase 2 | Basel III",
    examSlugs: ["rbi-grade-b"],
    publisher: "Ria's Classes",
    duration: "Concept lesson",
    description: "Step-by-step explanation of risk-weighted assets, risk weights, calculation and the relationship between RWA and capital adequacy under Basel III.",
    sourceUrl: "https://www.youtube.com/watch?v=Rx6SHZ7dLuI",
    tags: ["RWA", "risk weighted assets", "Basel III", "capital adequacy", "CAR"],
    topicKeywords: ["banking regulation", "bank financial health", "risk weighted assets", "capital adequacy", "basel iii", "crar"],
    publishedAt: "2026-01-17",
    language: "English",
    videoType: "concept",
    coverage: "RWA logic, risk weights, calculation and CAR relationship. Supplement with current RBI capital adequacy directions for applicable ratios, buffers and regulatory treatment."
  },
  {
    id: "fE-mxNGAqq4",
    title: "Financial Inclusion, NBFC's and DFI's | Banking | UGC NET/JRF",
    examSlugs: ["rbi-grade-b"],
    publisher: "PanaceaTutor",
    duration: "Topic lecture",
    description: "A structured lesson with chapters on financial inclusion, government initiatives, development finance institutions and NBFCs.",
    sourceUrl: "https://www.youtube.com/watch?v=fE-mxNGAqq4",
    tags: ["financial inclusion", "DFI", "development finance institutions", "NBFC"],
    topicKeywords: ["financial inclusion", "development financial institutions", "nbfcs and specialised institutions", "nbfc", "dfi"],
    publishedAt: "2019-08-09",
    language: "English",
    videoType: "foundation",
    coverage: "Foundational concepts for financial inclusion, government initiatives, DFI classification and NBFCs. Older lesson; update scheme names, institutional mandates and regulatory rules from current official sources."
  },


  {
    id: "PLbl9ZO9ICK9efAch_R_D50Mg6QLoQou1i",
    title: "ESI and Finance for RBI/SEBI/NABARD | Rahul Sir",
    examSlugs: ["rbi-grade-b"],
    publisher: "CGBMentors",
    duration: "Multi-lesson playlist",
    description: "CGBMentors multi-lesson ESI and Finance playlist for RBI Grade B, SEBI Grade A and NABARD Grade A. Use the individual lessons alongside the syllabus checklist; current Economic Survey, Budget, RBI and government data still require separate updates.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLbl9ZO9ICK9efAch_R_D50Mg6QLoQou1i",
    tags: ["ESI", "economic and social issues", "RBI Grade B", "full course"],
    topicKeywords: ["growth and development", "poverty and employment", "indian economic reforms", "external sector and globalisation", "demography and social structure", "social justice and human development", "health and education", "sustainable development", "measurement of national income", "fiscal policy and public finance", "globalisation and balance of payments", "international economic institutions", "social structure and inclusion", "measurement of growth", "poverty alleviation", "employment generation", "sustainable development and environment", "economic history of india", "industrial and labour policy", "monetary and fiscal policy since 1991", "economic survey and union budget", "indian money and financial markets", "role of banks and rbi in development", "public finance and political economy", "industrial development in india", "indian agriculture", "services sector in india", "opening up of the indian economy", "balance of payments", "export import policy", "multiculturalism and demographic trends", "urbanisation and migration", "gender issues and social justice"],
    language: "English",
    videoType: "foundation",
    coverage: "Full-course playlist reference for ESI. Lesson-by-lesson subtopic verification is still required; do not treat current-affairs reports, schemes or official data as covered by this static playlist."
  },
  {
    id: "PLBtFp6a9Py-f6PaaFs-nbrDiC6DW2ZePe",
    title: "RBI Grade B Management — Complete Syllabus Playlist",
    examSlugs: ["rbi-grade-b"],
    publisher: "Dr Amit Lal",
    duration: "138 lectures · 26h 17m",
    description: "RBI Grade B Management complete syllabus playlist by Dr Amit Lal. Independent playlist index confirms 138 sequential lectures totalling 26h 17m, including motivation, communication and many further management modules.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLBtFp6a9Py-f6PaaFs-nbrDiC6DW2ZePe",
    tags: ["management", "organisational behaviour", "RBI Grade B"],
    topicKeywords: ["management foundations", "organisational behaviour", "governance and ethics", "human resource management", "management principles", "motivation", "leadership", "communication", "ethics and corporate governance", "management thought and functions", "personality reinforcement and perception", "motivation theories", "leadership and emotional intelligence", "interpersonal relations and conflict", "organisational change and development", "ethics theories and workplace issues", "ethical principles and corporate governance"],
    language: "English",
    videoType: "foundation",
    coverage: "138-LECTURE FULL MANAGEMENT COURSE. The indexed lesson list confirms 138 lectures and named units including McClelland motivation theory and Communication Process and its Elements. Use the individual lessons in order; the catalogue still distinguishes this course from topic-specific concept videos and PYQ practice."
  },


  {
    id: "PLeer2UdZc4jtHxQ3uu95V-sxQrkEFKIke",
    title: "Banking Awareness Complete Course for All Bank Exams | Oliveboard",
    examSlugs: ["rbi-grade-b"],
    publisher: "Oliveboard",
    duration: "Multi-lesson playlist · legacy course",
    description: "Oliveboard multi-lesson banking-awareness course. The playlist is an older foundation resource; verify all monetary-policy, RBI regulatory, payment-system and institutional details against current official sources.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLeer2UdZc4jtHxQ3uu95V-sxQrkEFKIke",
    tags: ["banking awareness", "RBI", "banking structure", "monetary policy"],
    topicKeywords: ["indian banking structure", "rbi structure and functions", "monetary policy", "banking regulation", "bank financial health", "banking products and services", "payment systems", "financial inclusion", "cooperative banks and rrbs", "nbfcs and specialised institutions", "structure and functions of financial institutions", "functions of rbi", "banking system and aifis", "non banking system", "digital payments", "financial inclusion concepts"],
    language: "Hindi",
    videoType: "foundation",
    coverage: "Long-form banking-awareness playlist. It is a strong foundation, but current RBI directions, payment-system rules, specialised institutions and all listed subtopics must be verified separately."
  },

  {
    id: "5i7J3CyI8fo",
    title: "RBI Grade B 2026 ESI — Lecture 1: Economics Basics",
    examSlugs: ["rbi-grade-b"],
    publisher: "WritED",
    duration: "57 min",
    description: "A beginner-friendly starting lesson introducing the ESI syllabus, scarcity, wealth and welfare perspectives, growth, and microeconomics versus macroeconomics.",
    sourceUrl: "https://www.youtube.com/watch?v=5i7J3CyI8fo",
    tags: ["ESI", "economics basics", "beginner", "RBI Grade B 2026"],
    topicKeywords: ["esi orientation"],
    publishedAt: "2026-02-05",
    language: "Hindi",
    videoType: "foundation",
    coverage: "FOUNDATION ONLY — this is the opening lecture, not complete ESI coverage. It does not complete national income, poverty, employment, Indian agriculture, industry, services, globalisation, social structure, reports or current affairs."
  },
  {
    id: "Spr3jWLgXW8",
    title: "RBI Grade B 2026 Finance — Course Structure and Syllabus Orientation",
    examSlugs: ["rbi-grade-b"],
    publisher: "WritED",
    duration: "38 min",
    description: "Introduces the Finance syllabus, how the series is structured, and how Finance concepts connect to markets and RBI developments.",
    sourceUrl: "https://www.youtube.com/watch?v=Spr3jWLgXW8",
    tags: ["Finance", "RBI Grade B 2026", "course orientation"],
    topicKeywords: ["finance orientation"],
    publishedAt: "2026-02-03",
    language: "Hindi",
    videoType: "foundation",
    coverage: "ORIENTATION ONLY — this video explains the course roadmap and is not a Finance topic lecture. It must never be counted as completion of financial system, markets, risk, derivatives, accounting, inflation or any other syllabus topic."
  },
  {
    id: "8urG2jxWwaQ",
    title: "RBI Grade B 2026 Finance — Inflation: Meaning, Causes and Control",
    examSlugs: ["rbi-grade-b"],
    publisher: "WritED",
    duration: "Approx. 40 min",
    description: "Topic lesson covering the meaning and measurement of inflation, CPI versus WPI, core inflation, demand-pull and cost-push inflation, inflation targeting and RBI's role.",
    sourceUrl: "https://www.youtube.com/watch?v=8urG2jxWwaQ",
    tags: ["inflation", "CPI", "WPI", "monetary policy", "RBI Grade B"],
    topicKeywords: ["inflation", "inflation and macro policy"],
    publishedAt: "2026-02-13",
    language: "Hindi",
    videoType: "concept",
    coverage: "TOPIC LESSON — covers the core inflation concepts listed in the description. It still needs supplementary coverage of detailed WPI/CPI components and trends, historical estimates, inflation-growth trade-offs and current RBI policy data."
  },

  {
    id: "nFUh4bh65DA",
    title: "RBI Grade B Finance — 6-Hour Chaptered One-Shot",
    examSlugs: ["rbi-grade-b"],
    publisher: "ARYAN'S GRADE B",
    duration: "6 hr 20 min",
    description: "A long-form, chaptered finance lesson covering regulators, RBI, commercial and cooperative banks, NBFCs, DFIs, money and capital markets, bonds, forex, international banking, PPP, alternative finance, inclusion, corporate governance, risk, IT, Basel, derivatives and accounting ratios.",
    sourceUrl: "https://www.youtube.com/watch?v=nFUh4bh65DA",
    tags: ["finance", "financial system", "markets", "risk management", "derivatives", "accounting"],
    topicKeywords: ["structure and functions of financial institutions", "functions of rbi", "banking system and aifis", "global financial system developments", "it in banking and finance", "non banking system", "digital payments", "primary and secondary markets", "financial risk management", "basics of derivatives", "global financial markets and international banking", "financial inclusion", "alternative finance and ppp", "corporate governance in banking", "union budget", "accounting and financial statements", "inflation"],
    publishedAt: "2025-06-07",
    language: "Hindi",
    videoType: "concept",
    coverage: "LONG-FORM OVERVIEW, NOT A GUARANTEE OF FULL DETAIL. The chapters explicitly include PPP (04:07:37), alternative finance (04:18:13), financial inclusion (04:28:59), corporate governance (04:44:36), risk management (04:57:04), IT (05:12:59), Basel (05:29:09), derivatives (05:37:23) and accounting/ratios (05:58:20). Use it as a broad lecture; each chapter still needs subtopic-level checking and supplementary detailed lessons where any concept, calculation, regulation or current update is missing."
  },

  {
    id: "qxhmDlTCbYM",
    title: "Agriculture & Rural Development Classes for NABARD Grade A 2025 | Complete ARD for NABARD",
    examSlugs: ["nabard-grade-a"],
    publisher: "EduTap · Regulatory Bodies Examinations",
    duration: "Long-form course · exact runtime not independently confirmed",
    description: "EduTap ARD course for NABARD Grade A 2025. The publisher presents it as a complete ARD course, but the available source extraction did not expose a reliable full chapter list; use it as a broad revision resource, not proof that every syllabus subtopic is taught.",
    sourceUrl: "https://www.youtube.com/watch?v=qxhmDlTCbYM",
    tags: ["NABARD Grade A", "ARD", "agronomy", "soil", "irrigation", "animal husbandry", "fisheries", "forestry"],
    topicKeywords: [ "agronomy and crop production", "seeds and agricultural meteorology", "soil and water conservation", "irrigation and water resources", "plantation and horticulture", "animal husbandry and livestock", "fisheries and aquaculture", "forestry and forest management", "indian agriculture and farm management", "horticulture and plantation crops", "forestry and natural resources", "soil profile", "soil water potential", "soil erosion", "types of irrigation", "crop water requirement", "seed certification", "composite fish culture", "milk production", "poultry and eggs", "weed classification", "dryland agriculture", "cropping pattern", "farming systems", "plant nutrients", "scientific names of crops", "post harvest management of horticulture crops", "agroforestry", "social forestry", "agricultural economics", "cooperative societies", "present scenario of indian agriculture", "recent trends in agriculture", "major agricultural challenges", "viability of agriculture", "factors of production", "farm management concepts", "types of farm management", "present scenario and trends in indian agriculture and allied activities", "major challenges and viability", "farm management concepts and types"],
    publishedAt: "2025-11-17",
    language: "English",
    videoType: "foundation",
    coverage: "BROAD ARD COURSE / REVISION RESOURCE. The accessible source did not let me independently verify a complete chapter-by-chapter syllabus map. Do not count this as proof of full coverage for any ARD topic; use topic-specific lessons and the syllabus checklist to confirm every subtopic, and verify current schemes/data separately."
  },
  {
    id: "Nn3lJjCPu3w",
    title: "NABARD Grade A ARD — 7-Hour Theory, 400 MCQs and PYQs",
    examSlugs: ["nabard-grade-a"],
    publisher: "EduAastra",
    duration: "Approx. 7 hours",
    description: "A consolidated ARD course advertised as covering agriculture basics, cropping patterns, soil, irrigation, inputs, mechanisation, horticulture, animal husbandry, fisheries, forestry, rural development, schemes and NABARD-focused PYQs/MCQs.",
    sourceUrl: "https://www.youtube.com/watch?v=Nn3lJjCPu3w",
    tags: ["NABARD Grade A", "ARD", "400 MCQs", "PYQs", "full syllabus revision"],
    topicKeywords: ["agronomy and crop production", "seeds and agricultural meteorology", "precision and sustainable farming", "soil and water conservation", "irrigation and water resources", "farm engineering and storage", "plantation and horticulture", "animal husbandry and livestock", "fisheries and aquaculture", "forestry and forest management", "agricultural extension", "ecology and climate change", "indian agriculture and farm management", "rural economy and livelihoods", "panchayati raj and rural programmes", "agricultural extension and technology", "agricultural risk management", "animal husbandry and dairy development", "fisheries and allied activities"],
    publishedAt: "2025-12-15",
    language: "Hindi",
    videoType: "exam-practice",
    coverage: "BROAD ARD THEORY + 400 MCQs/PYQs, based on the publisher's syllabus description. The video description groups topics broadly and does not provide a detailed timestamp for every syllabus subtopic. Use alongside the chaptered EduTap ARD session and topic-specific lessons; independently verify current schemes and facts."
  },
  {
    id: "OfxQUm818II",
    title: "SEBI Grade A Paper 2 — 400+ MCQs, Part 1",
    examSlugs: ["sebi-grade-a"],
    publisher: "EduTap · Regulatory Bodies Examinations",
    duration: "Long-form MCQ session",
    description: "Free exam-oriented Paper 2 practice with chapters for Management, Commerce and Accountancy, and Costing.",
    sourceUrl: "https://www.youtube.com/watch?v=OfxQUm818II",
    tags: ["SEBI Grade A", "Paper 2", "Management", "Commerce", "Accountancy", "Costing", "MCQ"],
    topicKeywords: ["management", "commerce and accountancy", "accountancy", "costing"],
    publishedAt: "2025-12-13",
    language: "English",
    videoType: "exam-practice",
    coverage: "PART 1 — chapters explicitly cover Management (from 01:52), Commerce & Accounts (01:56:17) and Costing (03:01:31). This is practice/revision, not full concept teaching. Pair with the Paper 2 Part 2 session and topic-wise theory lessons."
  },
  {
    id: "hk7auZWGtP8",
    title: "SEBI Grade A Paper 2 — 400+ MCQs, Part 2",
    examSlugs: ["sebi-grade-a"],
    publisher: "EduTap · Regulatory Bodies Examinations",
    duration: "Long-form MCQ session",
    description: "Free exam-oriented Paper 2 practice with chapters for Economics, Finance and Companies Law.",
    sourceUrl: "https://www.youtube.com/watch?v=hk7auZWGtP8",
    tags: ["SEBI Grade A", "Paper 2", "Economics", "Finance", "Companies Act", "MCQ"],
    topicKeywords: ["economics", "finance", "companies act", "company law"],
    publishedAt: "2025-12-14",
    language: "English",
    videoType: "exam-practice",
    coverage: "PART 2 — chapters explicitly cover Economics (from 01:57), Finance (03:08:53) and Companies Law (05:16:20). This is practice/revision, not full concept teaching. Pair with the Paper 2 Part 1 session and topic-wise theory lessons."
  },

  {
    "id": "PLr2VV_Q8IsEI9ySFo-BYa1_3EMfY67e4b",
    "title": "RBI ESI Course — Topic-wise Lecture Playlist",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B Officer",
    "duration": "Multi-lesson playlist",
    "description": "A free RBI ESI lecture series. Search-visible playlist entries include a National Income lecture (GDP, GNP, NDP and NNP) and subsequent topic lessons. Follow the individual lessons in sequence.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLr2VV_Q8IsEI9ySFo-BYa1_3EMfY67e4b",
    "tags": [
      "RBI Grade B",
      "ESI",
      "national income",
      "poverty",
      "employment"
    ],
    "topicKeywords": [
      "measurement of national income",
      "measurement of growth",
      "poverty alleviation",
      "employment generation",
      "growth and development"
    ],
    "language": "Hindi",
    "videoType": "foundation",
    "coverage": "TOPIC-WISE ESI SERIES. The playlist title and indexed lesson names are verified, but the full playlist contents were not exposed in the page extraction. Treat it as a lesson collection, not as proof every ESI subtopic is complete."
  },
  {
    "id": "PLuDlnmmBJpZSpywCiEgMy0Wd_DB6eGFoT",
    "title": "Complete ESI Lectures for RBI Grade B 2026",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "YouTube course playlist",
    "duration": "Multi-lesson playlist",
    "description": "A playlist explicitly titled as complete ESI lectures for RBI Grade B 2026. Use it as a structured course alongside the official syllabus checklist.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLuDlnmmBJpZSpywCiEgMy0Wd_DB6eGFoT",
    "tags": [
      "RBI Grade B",
      "ESI",
      "Phase II"
    ],
    "topicKeywords": [
      "measurement of national income",
      "poverty and employment",
      "fiscal policy and public finance",
      "globalisation and balance of payments",
      "social structure and inclusion"
    ],
    "language": "Hindi",
    "videoType": "foundation",
    "coverage": "FULL-COURSE PLAYLIST CLAIM BY PUBLISHER. Individual videos and subtopic completeness still need checking; current Economic Survey, Budget, reports, schemes and data must be updated separately."
  },
  {
    "id": "PL32q_1nDbReoSWg6x9bYDWEF_7CW1Vm5A",
    "title": "RBI Grade B Phase I — Complete Quantitative Aptitude Classes",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "EduTap · Regulatory Bodies Examinations",
    "duration": "Multi-lesson playlist",
    "description": "Playlist surfaced as the complete Quant syllabus for RBI Grade B 2026 Phase I, with free quantitative aptitude preparation classes.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PL32q_1nDbReoSWg6x9bYDWEF_7CW1Vm5A",
    "tags": [
      "RBI Grade B",
      "Phase I",
      "Quantitative Aptitude"
    ],
    "topicKeywords": [
      "quantitative aptitude",
      "arithmetic",
      "percentages",
      "ratios",
      "averages",
      "profit and loss",
      "time and work",
      "time distance",
      "data interpretation",
      "probability"
    ],
    "language": "English",
    "videoType": "foundation",
    "coverage": "QUANT COURSE PLAYLIST. The playlist title is verified; exact lesson coverage for every listed arithmetic and DI subtopic should be checked against the playlist contents before treating the Phase I topic as complete."
  },
  {
    "id": "PLqnuGG-eGNCvzHw7hXneCrRO_xNJ6_7WQ",
    "title": "Banking Awareness Series — All Lectures",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "YouTube course playlist",
    "duration": "Multi-lesson playlist",
    "description": "Banking awareness playlist. Search-visible entries include Indian banking history, monetary policy and banking payment topics.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLqnuGG-eGNCvzHw7hXneCrRO_xNJ6_7WQ",
    "tags": [
      "RBI Grade B",
      "banking awareness",
      "monetary policy",
      "payment systems"
    ],
    "topicKeywords": [
      "indian banking structure",
      "rbi structure and functions",
      "monetary policy",
      "payment systems",
      "banking products and services",
      "banking regulation"
    ],
    "language": "Hindi",
    "videoType": "foundation",
    "coverage": "BANKING AWARENESS SERIES. Indexed lesson titles confirm banking history, monetary policy and payment-system themes. Verify each lesson and supplement current RBI rules, payment rails, KYC/AML and prudential updates."
  },
  {
    "id": "BNkr7yBT4ME",
    "title": "RBI Grade B ESI — National Income (Part 2)",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B 2027 Course",
    "duration": "Topic lesson",
    "description": "RBI Grade B ESI lesson on National Income. The title and description identify this as National Income Part 2; use it with the preceding part and the syllabus list.",
    "sourceUrl": "https://www.youtube.com/watch?v=BNkr7yBT4ME",
    "tags": [
      "ESI",
      "national income",
      "GDP",
      "GVA",
      "RBI Grade B"
    ],
    "topicKeywords": [
      "measurement of national income",
      "measurement of growth",
      "gdp",
      "gva",
      "ndp",
      "nnp",
      "per capita income"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "NATIONAL INCOME PART 2. This is one part of a multi-part lesson sequence, not a standalone complete topic. Add the preceding National Income lesson and check GDP/GVA, nominal-real, measurement methods and limitations."
  },
  {
    "id": "b6ONjOrqjyQ",
    "title": "Poverty and Its Causes — ESI | RBI Grade B",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B Complete Course · Demo",
    "duration": "Demo lesson",
    "description": "RBI Grade B ESI demo lecture introducing poverty and its causes.",
    "sourceUrl": "https://www.youtube.com/watch?v=b6ONjOrqjyQ",
    "tags": [
      "ESI",
      "poverty",
      "RBI Grade B"
    ],
    "topicKeywords": [
      "poverty and employment",
      "poverty alleviation",
      "poverty measurement"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "POVERTY INTRODUCTION / DEMO. The title confirms poverty and causes, but it does not establish complete coverage of poverty lines, measurement methods, multidimensional poverty, programmes and social protection."
  },
  {
    "id": "Se8-DY3oF9s",
    "title": "RBI Grade B ESI — Unemployment | Demo Lecture",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Oliveboard",
    "duration": "Demo lecture",
    "description": "RBI Grade B ESI demo lecture focused on unemployment and employment context.",
    "sourceUrl": "https://www.youtube.com/watch?v=Se8-DY3oF9s",
    "tags": [
      "ESI",
      "unemployment",
      "employment generation"
    ],
    "topicKeywords": [
      "poverty and employment",
      "employment generation",
      "unemployment"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "UNEMPLOYMENT DEMO. The title confirms the topic, but the available description does not verify full coverage of labour force indicators, unemployment types, measurement and employment schemes."
  },
  {
    "id": "UdVvpu-dB9A",
    "title": "Sustainable Development and Environment Issues — Part 2 | RBI Grade B ESI",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B ESI lecture series",
    "duration": "Topic lesson",
    "description": "ESI Phase II session on sustainable development and environmental issues. The description also references poverty alleviation and employment, so check the lesson's chapter boundaries while studying.",
    "sourceUrl": "https://www.youtube.com/watch?v=UdVvpu-dB9A",
    "tags": [
      "ESI",
      "sustainable development",
      "environment",
      "poverty",
      "employment"
    ],
    "topicKeywords": [
      "growth, development and sustainability",
      "sustainable development and environment",
      "sustainable development",
      "environmental externalities",
      "climate policy"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "SUSTAINABLE DEVELOPMENT / ENVIRONMENT LESSON. The title and description identify the topic family, but the extracted metadata does not confirm all climate-policy frameworks, externalities, SDGs and environmental conventions."
  },
  {
    "id": "3gh1O83c6jg",
    "title": "Economic History and 1991 Reforms — ESI Class 16 | RBI Grade B",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B / NABARD ESI lecture",
    "duration": "Topic lesson",
    "description": "Begins the Economic History and Reforms of 1991 chapter, starting with India's pre-reform economic condition and the reform context.",
    "sourceUrl": "https://www.youtube.com/watch?v=3gh1O83c6jg",
    "tags": [
      "ESI",
      "economic history",
      "1991 reforms",
      "industrial policy"
    ],
    "topicKeywords": [
      "indian economic history and reforms",
      "economic history of india",
      "economic reforms",
      "economic planning",
      "industrial and labour policy",
      "opening up of the indian economy"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "ECONOMIC HISTORY / 1991 REFORMS — opening lesson of a chapter sequence. It does not alone complete industrial policy, labour policy, privatisation, monetary/fiscal reforms or structural transformation."
  },
  {
    "id": "uklhTdz-osg",
    "title": "RBI Grade B ESI — Balance of Payments and Export-Import Policy",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B Officer",
    "duration": "Topic lesson",
    "description": "Dedicated ESI lesson on Balance of Payments and Export-Import Policy.",
    "sourceUrl": "https://www.youtube.com/watch?v=uklhTdz-osg",
    "tags": [
      "ESI",
      "balance of payments",
      "export import policy",
      "globalisation"
    ],
    "topicKeywords": [
      "globalisation and balance of payments",
      "balance of payments",
      "external sector",
      "current account",
      "capital account",
      "export import policy"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "BALANCE OF PAYMENTS / EXIM POLICY. The title confirms both areas; verify detailed current/capital account components, exchange-rate regimes, capital flows, trade policy and external vulnerability from supplementary lessons."
  },
  {
    "id": "_4xdxl44brc",
    "title": "World Economy — WTO and IMF | ESI Concept Building Series",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B ESI Concept Building Series",
    "duration": "Topic lesson",
    "description": "Concept-building lesson focused on the world economy, WTO and IMF for RBI Grade B ESI.",
    "sourceUrl": "https://www.youtube.com/watch?v=_4xdxl44brc",
    "tags": [
      "ESI",
      "WTO",
      "IMF",
      "World Bank",
      "international institutions"
    ],
    "topicKeywords": [
      "international economic institutions",
      "imf",
      "world bank",
      "wto",
      "globalisation and balance of payments"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "WORLD ECONOMY / WTO / IMF. The title confirms WTO and IMF; add separate coverage for World Bank Group, regional development banks, mandates, lending windows and international cooperation."
  },
  {
    "id": "Emycu8BWmds",
    "title": "RBI Grade B Finance — Basics of Derivatives | Unit 13",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WishWise Classes",
    "duration": "Topic lesson",
    "description": "Part of a Complete Finance for RBI Grade B 2027 series; this session is specifically on the basics of derivatives.",
    "sourceUrl": "https://www.youtube.com/watch?v=Emycu8BWmds",
    "tags": [
      "Finance",
      "derivatives",
      "hedging",
      "RBI Grade B"
    ],
    "topicKeywords": [
      "basics of derivatives",
      "derivatives",
      "financial instruments",
      "risk management and derivatives"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "DERIVATIVES INTRODUCTION. Covers the basics according to the title; confirm forwards, futures, options, swaps, pricing, hedging uses and risks through the full series."
  },
  {
    "id": "PgM4x6TEevA",
    "title": "RBI Grade B Finance — Risk Management | Unit 3 Part 1",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B Finance lecture",
    "duration": "Topic lesson",
    "description": "Dedicated Finance lesson on risk management for RBI Grade B.",
    "sourceUrl": "https://www.youtube.com/watch?v=PgM4x6TEevA",
    "tags": [
      "Finance",
      "risk management",
      "financial risk"
    ],
    "topicKeywords": [
      "risk management",
      "financial risk management",
      "credit risk",
      "market risk",
      "liquidity risk",
      "operational risk"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "RISK MANAGEMENT PART 1. The title confirms the topic but not the full risk taxonomy, measurement tools, mitigation methods, stress testing and Basel treatment."
  },
  {
    "id": "AR5feUh02x4",
    "title": "RBI Grade B Finance — Financial Ratios",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Finance Simplified · Prateek Sir",
    "duration": "Topic lesson",
    "description": "Dedicated RBI Grade B Finance lesson on financial ratios.",
    "sourceUrl": "https://www.youtube.com/watch?v=AR5feUh02x4",
    "tags": [
      "Finance",
      "accounting",
      "financial ratios"
    ],
    "topicKeywords": [
      "accounting and financial statements",
      "financial ratios",
      "liquidity ratios",
      "profitability ratios",
      "debt equity",
      "roa",
      "roe"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "FINANCIAL RATIOS LESSON. Supplement with balance sheet, profit-and-loss statement, cash-flow statement, ratio formulas, interpretation and all ratios listed in the syllabus."
  },
  {
    "id": "mhDvSPMVOls",
    "title": "Transactional Analysis and Johari Window",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Management concepts lecture",
    "duration": "Topic lesson",
    "description": "Focused lecture on Transactional Analysis and the Johari Window, both named in the RBI Grade B Management interpersonal-relations syllabus.",
    "sourceUrl": "https://www.youtube.com/watch?v=mhDvSPMVOls",
    "tags": [
      "Management",
      "transactional analysis",
      "Johari Window",
      "interpersonal relations"
    ],
    "topicKeywords": [
      "interpersonal relations and conflict",
      "transactional analysis",
      "johari window"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "TRANSACTIONAL ANALYSIS AND JOHARI WINDOW ONLY. Does not cover conflict sources/types/management or the wider organisational behaviour syllabus."
  },
  {
    "id": "PLI5Eewv_Olqs",
    "title": "Complete Finance for RBI Grade B 2027",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WishWise Classes",
    "duration": "Multi-lesson playlist",
    "description": "A course playlist explicitly titled Complete Finance for RBI Grade B 2027. Search-visible lesson titles include Money Market, Capital Market, Secondary Market, Derivatives and Financial Inclusion.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLI5Eewv_Olqs",
    "tags": [
      "Finance",
      "RBI Grade B",
      "financial system",
      "markets",
      "derivatives",
      "financial inclusion"
    ],
    "topicKeywords": [
      "financial system and institutions",
      "financial markets and instruments",
      "market structure and instruments",
      "risk management and derivatives",
      "financial inclusion and fintech",
      "primary and secondary markets",
      "financial risk management",
      "basics of derivatives"
    ],
    "language": "English",
    "videoType": "foundation",
    "coverage": "FULL FINANCE COURSE PLAYLIST CLAIM. Indexed lesson titles confirm money market, capital market, secondary market, derivatives and financial inclusion. Check every unit against the Finance syllabus; playlist title alone is not evidence that each subtopic is complete."
  },
  {
    "id": "PLiTWLl37st6VUBS0EGJj8DTBv-j9hAMU6",
    "title": "RBI Grade B Management Classes — Topic Playlist",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "YouTube course playlist",
    "duration": "Multi-lesson playlist",
    "description": "RBI Grade B-specific Management Classes playlist. Search-visible playlist entries include motivation-theory lessons.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLiTWLl37st6VUBS0EGJj8DTBv-j9hAMU6",
    "tags": [
      "Management",
      "motivation",
      "leadership",
      "RBI Grade B"
    ],
    "topicKeywords": [
      "management foundations",
      "management principles",
      "organisational behaviour",
      "motivation theories",
      "leadership and emotional intelligence",
      "ethics theories and workplace issues",
      "communication"
    ],
    "language": "English",
    "videoType": "foundation",
    "coverage": "RBI GRADE B MANAGEMENT PLAYLIST. The playlist title is verified and indexed lessons include motivation theories. The full playlist contents were not exposed; confirm all management thought, personality, leadership, interpersonal relations, ethics and communication subtopics individually."
  },
  {
    "id": "PLPOW4yzC55NkG3mS3rtAQzgsAJce8m9il",
    "title": "RBI Grade B Reasoning Classes — Important Topics, Tricks and Questions",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Testbook · Sachin Sir",
    "duration": "16 videos",
    "description": "RBI Grade B reasoning playlist with 16 videos. Search results identify coding-decoding and other important reasoning topics.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLPOW4yzC55NkG3mS3rtAQzgsAJce8m9il",
    "tags": [
      "Reasoning",
      "Phase I",
      "RBI Grade B"
    ],
    "topicKeywords": [
      "reasoning ability",
      "puzzles",
      "seating arrangements",
      "syllogisms",
      "inequalities",
      "coding decoding",
      "input output",
      "blood relations",
      "logical reasoning"
    ],
    "language": "English",
    "videoType": "foundation",
    "coverage": "REASONING TOPIC PLAYLIST (16 videos). Useful for Phase I practice and concept learning, but the playlist's full lesson list has not been checked against every reasoning subtopic."
  },
  {
    "id": "PL0oZLcCMn5NOesHtRhMxcw0aLyiXFjoll",
    "title": "English Phase I & II — RBI Grade B English Lessons",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Anuj Jindal",
    "duration": "Multi-lesson playlist",
    "description": "English playlist with indexed RBI Grade B Reading Comprehension lesson. Use for Phase I language preparation and descriptive English only where lesson titles match the syllabus.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PL0oZLcCMn5NOesHtRhMxcw0aLyiXFjoll",
    "tags": [
      "English Language",
      "Reading Comprehension",
      "Phase I",
      "RBI Grade B"
    ],
    "topicKeywords": [
      "english language skills",
      "reading comprehension",
      "vocabulary",
      "grammar",
      "sentence correction",
      "cloze tests",
      "verbal ability"
    ],
    "language": "English",
    "videoType": "foundation",
    "coverage": "ENGLISH LESSON PLAYLIST. Search-visible lesson includes Reading Comprehension. Verify vocabulary, grammar, sentence correction, cloze tests and verbal ability individually; this playlist is not yet confirmed as a complete Phase I English course."
  },
  {
    "id": "BCpiEzuIX2U",
    "title": "RBI Grade B Finance — Financial Inclusion | Part 3",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WishWise Classes",
    "duration": "Topic lesson",
    "description": "Part 3 of the Financial Inclusion unit in the Complete Finance for RBI Grade B 2027 series.",
    "sourceUrl": "https://www.youtube.com/watch?v=BCpiEzuIX2U",
    "tags": [
      "Finance",
      "financial inclusion",
      "RBI Grade B"
    ],
    "topicKeywords": [
      "financial inclusion and fintech",
      "financial inclusion",
      "priority sector lending",
      "financial literacy",
      "consumer protection"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "FINANCIAL INCLUSION PART 3. This is one part of a multi-part unit, not the whole financial inclusion topic. Check BC/PACS/SHG/PSL, digital access, fintech, literacy and consumer protection across the full unit."
  },
  {
    "id": "og2hY3U08OY",
    "title": "RBI Grade B Finance — Non-Banking System",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Anuj Jindal",
    "duration": "Topic lesson",
    "description": "RBI Grade B Finance class focused on the non-banking financial system and institutions.",
    "sourceUrl": "https://www.youtube.com/watch?v=og2hY3U08OY",
    "tags": [
      "Finance",
      "NBFC",
      "non-banking system",
      "RBI Grade B"
    ],
    "topicKeywords": [
      "non-banking system",
      "nbfcs and specialised institutions",
      "nbfc",
      "housing finance companies",
      "specialised financial institutions"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "NON-BANKING SYSTEM. Supplement with NBFC classification, HFCs, regulation, scale-based framework, and individual AIFI mandates (SIDBI, NABARD, EXIM, NHB, NaBFID)."
  },
  {
    "id": "fsDsmxmm8P0",
    "title": "RBI Grade B Finance — Financial Markets",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Anuj Jindal",
    "duration": "Topic lesson",
    "description": "RBI Grade B Finance free class on Financial Markets, within the 2027 Finance series.",
    "sourceUrl": "https://www.youtube.com/watch?v=fsDsmxmm8P0",
    "tags": [
      "Finance",
      "financial markets",
      "money market",
      "capital market"
    ],
    "topicKeywords": [
      "financial markets",
      "financial markets and instruments",
      "market structure and instruments",
      "money market",
      "capital market",
      "primary and secondary markets",
      "forex market"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "FINANCIAL MARKETS LESSON. The title confirms the subject, but the description does not enumerate all instruments, market segments and recent developments; pair with the playlist's money-market and capital-market units."
  },
  {
    "id": "121a8JjE8KY",
    "title": "RBI Grade B Management — Personality",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Anuj Jindal",
    "duration": "Topic lesson",
    "description": "RBI Grade B Management lesson on personality, with theories and determinants identified in the description.",
    "sourceUrl": "https://www.youtube.com/watch?v=121a8JjE8KY",
    "tags": [
      "Management",
      "personality",
      "organisational behaviour"
    ],
    "topicKeywords": [
      "personality, reinforcement and perception",
      "personality",
      "big five model",
      "perception"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "PERSONALITY LESSON. Confirm Big Five, determinants, reinforcement and perceptual errors in the lesson; this does not complete organisational behaviour."
  },
  {
    "id": "PLXLsXwBXH6BnWbHBuUpUok4EhVd8Jkyp1",
    "title": "Complete Indian Polity — Sambhav Batch Free Series",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Sambhav Batch",
    "duration": "Multi-lesson playlist",
    "description": "Free Indian Polity playlist. Search-visible lessons include President, Vice President, Governor and Constitutional Bodies.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLXLsXwBXH6BnWbHBuUpUok4EhVd8Jkyp1",
    "tags": [
      "Polity",
      "Constitution",
      "Phase I"
    ],
    "topicKeywords": [
      "constitutional framework",
      "preamble",
      "schedules",
      "parts",
      "amendments",
      "basic structure",
      "union and state institutions",
      "president",
      "parliament",
      "prime minister",
      "governor",
      "constitutional and statutory bodies",
      "cag",
      "election commission",
      "upsc",
      "finance commission"
    ],
    "language": "Hindi",
    "videoType": "foundation",
    "coverage": "POLITY COURSE PLAYLIST. Indexed lessons confirm President, Vice President, Governor and Constitutional Bodies. Verify every constitutional article, Parliament, state institutions, statutory bodies and amendments against the topic checklist."
  },
  {
    "id": "PLpuxPG4TUOR5jcdxbxWU13y7uAQz6NVur",
    "title": "Modern Indian History — Complete Video Lecture Playlist",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Aadesh Singh Sir",
    "duration": "Multi-lesson playlist",
    "description": "Comprehensive Modern Indian History playlist advertised as covering the full syllabus, including the freedom struggle and modern political developments.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLpuxPG4TUOR5jcdxbxWU13y7uAQz6NVur",
    "tags": [
      "History",
      "Modern Indian History",
      "Phase I"
    ],
    "topicKeywords": [
      "modern indian history",
      "revolt of 1857",
      "reform movements",
      "freedom struggle",
      "independence",
      "indian national movement"
    ],
    "language": "Hindi",
    "videoType": "foundation",
    "coverage": "MODERN HISTORY PLAYLIST. Publisher describes comprehensive coverage of Modern Indian History. Verify 1857, reform movements, major Congress phases, Gandhian movements, revolutionaries and independence/partition."
  },
  {
    "id": "PLYIGtuAVhj4U",
    "title": "Complete Indian Geography — Topic-wise Playlist",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "YouTube course playlist",
    "duration": "Multi-lesson playlist",
    "description": "Complete Indian Geography playlist. Search-visible lessons include minerals and energy resources, soils, agriculture and irrigation.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLYIGtuAVhj4U",
    "tags": [
      "Geography",
      "Indian Geography",
      "Phase I"
    ],
    "topicKeywords": [
      "indian physical geography",
      "physiography",
      "rivers",
      "mountains",
      "soils",
      "climate",
      "monsoon",
      "economic and human geography",
      "agriculture",
      "minerals",
      "industries",
      "population",
      "migration",
      "urbanisation"
    ],
    "language": "English",
    "videoType": "foundation",
    "coverage": "INDIAN GEOGRAPHY PLAYLIST. Indexed lessons include soils, agriculture, irrigation, minerals and energy. Confirm physiography, rivers, climate/monsoon, population and world geography separately."
  },
  {
    "id": "PLmKwZ83G-3jVA4sHy3HdJBNau0SPlcb5O",
    "title": "Reports and Indices — RBI Grade B, NABARD and SEBI",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Oliveboard · Regulatory Bodies Examinations",
    "duration": "Multi-lesson playlist",
    "description": "Reports and Indices playlist explicitly designed for RBI Grade B, NABARD Grade A, SEBI Grade A and other regulatory exams.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLmKwZ83G-3jVA4sHy3HdJBNau0SPlcb5O",
    "tags": [
      "Reports",
      "Indices",
      "Current Affairs",
      "RBI Grade B"
    ],
    "topicKeywords": [
      "reports and indices",
      "major reports and indices",
      "domestic and global reports",
      "rankings",
      "indices",
      "publishers",
      "india rank",
      "international institutions"
    ],
    "language": "English",
    "videoType": "current-update",
    "coverage": "REPORTS AND INDICES SERIES. Playlist title is verified; update rankings, values, methodology and latest editions each exam cycle. Do not treat old editions as current."
  },
  {
    "id": "PL5Eyazk6CS3Yr-9mv5cgaS8Slaluc3Ot8",
    "title": "Government Schemes — RBI Grade B, NABARD and SEBI",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Regulatory exam preparation playlist",
    "duration": "Multi-lesson playlist",
    "description": "Government Schemes playlist explicitly targeted at RBI Grade B, NABARD Grade A, SEBI Grade A and other regulatory examinations.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PL5Eyazk6CS3Yr-9mv5cgaS8Slaluc3Ot8",
    "tags": [
      "Government Schemes",
      "Current Affairs",
      "RBI Grade B"
    ],
    "topicKeywords": [
      "government schemes and policies",
      "central government schemes",
      "ministry",
      "launch year",
      "beneficiaries",
      "funding",
      "schemes and institutions"
    ],
    "language": "English",
    "videoType": "current-update",
    "coverage": "GOVERNMENT SCHEMES SERIES. Verify each scheme's current ministry, eligibility, funding, benefits and latest amendments from official sources; older scheme videos may be outdated."
  },
  {
    "id": "PL8xew4Zu94_BH2CDq15APjR9AysA3sKos",
    "title": "Indian Economy — Full Playlist",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Online Study Point",
    "duration": "Multi-lesson playlist",
    "description": "Indian Economy playlist with indexed lessons on economy basics, sectors, national income, GDP, NNP and GNP.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PL8xew4Zu94_BH2CDq15APjR9AysA3sKos",
    "tags": [
      "Indian Economy",
      "GDP",
      "National Income",
      "Phase I"
    ],
    "topicKeywords": [
      "national income accounting",
      "gdp",
      "gva",
      "ndp",
      "nnp",
      "nominal and real measures",
      "economic planning and reforms",
      "inflation and price indices"
    ],
    "language": "Hindi",
    "videoType": "foundation",
    "coverage": "INDIAN ECONOMY FOUNDATION PLAYLIST. Search-visible titles include economy basics, sectors and national income (GDP/NNP/GNP). Verify base-year changes, methods, inflation indices, fiscal/external sector and current policy separately."
  },
  {
    "id": "yd_vRATTvYc",
    "title": "Government Schemes — October 2025 Compilation | RBI Grade B",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Oliveboard · Regulatory Bodies Examinations",
    "duration": "Compilation lesson",
    "description": "Government schemes compilation for RBI Grade B 2025, NABARD Grade A and SEBI Grade A.",
    "sourceUrl": "https://www.youtube.com/watch?v=yd_vRATTvYc",
    "tags": [
      "Government Schemes",
      "RBI Grade B",
      "NABARD",
      "SEBI"
    ],
    "topicKeywords": [
      "government schemes and policies",
      "central government schemes"
    ],
    "language": "English",
    "videoType": "current-update",
    "coverage": "OCTOBER 2025 SCHEME COMPILATION ONLY. Historical reference; check subsequent changes and 2026 updates before using scheme facts."
  },
  {
    "id": "PLYSuG-KZy7JBDlzPiljyQ_GObXIyIQY7S",
    "title": "Complete Ancient, Medieval and Modern Indian History — UPSC Prelims",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "YouTube history course playlist",
    "duration": "Multi-lesson playlist",
    "description": "History playlist advertised as covering Ancient, Medieval and Modern Indian History from Pre-history onward.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLYSuG-KZy7JBDlzPiljyQ_GObXIyIQY7S",
    "tags": [
      "History",
      "Ancient India",
      "Medieval India",
      "Modern India"
    ],
    "topicKeywords": [
      "ancient and medieval india",
      "major empires",
      "religions",
      "literature",
      "architecture",
      "cultural developments",
      "ancient history",
      "medieval history"
    ],
    "language": "English",
    "videoType": "foundation",
    "coverage": "ANCIENT + MEDIEVAL + MODERN HISTORY PLAYLIST. Publisher claims complete UPSC Prelims history coverage. Verify specific dynasties, religions, literature, architecture and culture topics relevant to RBI Grade B."
  },
  {
    "id": "PL0pqku99PuCMhfCyjXi2_6p0BYj4ty-u5",
    "title": "World Geography — Topic-wise Playlist",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Study Vines",
    "duration": "Multi-lesson playlist",
    "description": "World Geography playlist with indexed lessons on continents, oceans and ocean currents.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PL0pqku99PuCMhfCyjXi2_6p0BYj4ty-u5",
    "tags": [
      "World Geography",
      "Continents",
      "Oceans",
      "Phase I"
    ],
    "topicKeywords": [
      "world geography",
      "continents",
      "oceans",
      "straits",
      "important locations",
      "climatic zones"
    ],
    "language": "Hindi",
    "videoType": "foundation",
    "coverage": "WORLD GEOGRAPHY PLAYLIST. Search-visible lessons include continents, oceans and ocean currents. Confirm straits, important locations and climatic zones; this is not a complete atlas/current-affairs resource."
  },
  {
    "id": "PLXLsXwBXH6BlB-I7Cr5144lVw4duaRJlK",
    "title": "Complete Environment — Sambhav Batch Free Series",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Sambhav Batch",
    "duration": "Multi-lesson playlist",
    "description": "Environment playlist with indexed chapters on ecology, ecosystem, biodiversity conservation and climate change.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLXLsXwBXH6BlB-I7Cr5144lVw4duaRJlK",
    "tags": [
      "Environment",
      "Ecology",
      "Climate Change",
      "Phase I"
    ],
    "topicKeywords": [
      "environment and climate",
      "climate conventions",
      "cop",
      "biodiversity",
      "protected areas",
      "pollution",
      "energy",
      "sustainable development",
      "environment policy",
      "sdgs"
    ],
    "language": "Hindi",
    "videoType": "foundation",
    "coverage": "ENVIRONMENT COURSE PLAYLIST. Indexed topics include ecology, ecosystem, biodiversity and climate change. Add current COP outcomes, conventions, protected-area facts, pollution rules and energy updates separately."
  },
  {
    "id": "PLpuxPG4TUOR6elVandFnVsXVnY-OKB066",
    "title": "International Organisations — Topic-wise Playlist",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "StudyIQ IAS · Dr Vipan Goyal",
    "duration": "Multi-lesson playlist",
    "description": "International Organisations playlist with indexed lessons and MCQ practice, including BRICS, ADB and AIIB.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLpuxPG4TUOR6elVandFnVsXVnY-OKB066",
    "tags": [
      "International Organisations",
      "IMF",
      "World Bank",
      "BRICS",
      "G20",
      "Phase I"
    ],
    "topicKeywords": [
      "international institutions",
      "imf",
      "world bank group",
      "wto",
      "bis",
      "fsb",
      "adb",
      "aiib",
      "ndb",
      "oecd",
      "multilateral groupings",
      "g20",
      "brics",
      "sco",
      "asean",
      "quad",
      "un"
    ],
    "language": "English",
    "videoType": "foundation",
    "coverage": "INTERNATIONAL ORGANISATIONS PLAYLIST. Playlist title is verified and indexed entries include BRICS, ADB and AIIB. Verify each organisation's mandate, membership, headquarters, leadership and current summit outcomes separately."
  },
  {
    "id": "ZdgW1_geWCY",
    "title": "Daily Current Affairs — 22 December 2026 Revision",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Adda247 · Ashish Gautam",
    "duration": "Daily revision session",
    "description": "Daily current-affairs revision with national/international news, banking and economy, appointments, summits, sports, awards and quiz practice.",
    "sourceUrl": "https://www.youtube.com/watch?v=ZdgW1_geWCY",
    "tags": [
      "Current Affairs",
      "Daily Revision",
      "Awards",
      "Appointments",
      "Sports",
      "RBI Grade B"
    ],
    "topicKeywords": [
      "awards appointments sports and miscellany",
      "awards honours and appointments",
      "books sports and important days",
      "places and culture",
      "appointments",
      "sports",
      "important days",
      "books and authors"
    ],
    "language": "Hindi",
    "videoType": "current-update",
    "coverage": "SINGLE-DATE CURRENT AFFAIRS (22 DECEMBER 2026). Useful for that date's updates only; it does not complete the year or replace daily/monthly archives. Verify facts and dates before exam use."
  },
  {
    "id": "PLbl9ZO9ICK9cfT6JGEoYafAYmySU8WbI7",
    "title": "Finance for RBI Grade B — CGBMentors Course Playlist",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "CGBMentors",
    "duration": "12-hour course playlist",
    "description": "CGBMentors Finance course playlist for RBI Grade B. Search-visible topics include financial institutions and alternative finance/PPP-related syllabus areas.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLbl9ZO9ICK9cfT6JGEoYafAYmySU8WbI7",
    "tags": [
      "Finance",
      "RBI Grade B",
      "financial institutions",
      "PPP",
      "financial markets"
    ],
    "topicKeywords": [
      "insurance and pensions",
      "financial system developments",
      "public private partnerships and project appraisal",
      "private and social cost benefit",
      "project appraisal",
      "international banking",
      "global financial system developments",
      "financial regulators"
    ],
    "language": "English",
    "videoType": "foundation",
    "coverage": "RBI GRADE B FINANCE COURSE PLAYLIST. Playlist title and 12-hour course description are verified. Use for financial institutions, global financial developments and alternative finance/PPP, but inspect each lesson for complete topic/subtopic coverage before marking complete."
  },
  {
    "id": "a3bYBEPsTNI",
    "title": "NPS Explained: How It Works, Step by Step",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "CNBC-TV18",
    "duration": "Explainer",
    "description": "Beginner-friendly National Pension System explanation with worked examples and reference to the official NPS Trust website.",
    "sourceUrl": "https://www.youtube.com/watch?v=a3bYBEPsTNI",
    "tags": [
      "Finance",
      "NPS",
      "pensions",
      "PFRDA"
    ],
    "topicKeywords": [
      "insurance and pensions",
      "nps",
      "national pension system",
      "pfrda",
      "pension funds"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "NPS FOUNDATIONS. Covers how NPS works; supplement with PFRDA structure, pension-fund regulation, NPS architecture, subscriber categories, investment choices, exit/withdrawal rules and UPS comparison."
  },
  {
    "id": "1ukW9mDSd74",
    "title": "Insurance Industry — Lecture 1",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Civil Services Exam",
    "duration": "Topic lecture",
    "description": "Introductory lecture on the insurance industry and the basic concept of insurance.",
    "sourceUrl": "https://www.youtube.com/watch?v=1ukW9mDSd74",
    "tags": [
      "Finance",
      "insurance",
      "IRDAI"
    ],
    "topicKeywords": [
      "insurance and pensions",
      "insurance concepts",
      "insurance industry",
      "irdai"
    ],
    "language": "English",
    "videoType": "foundation",
    "coverage": "INSURANCE INTRODUCTION ONLY. Does not complete life/general/health insurance, principles, products, risk pooling, IRDAI functions, solvency or policyholder protection."
  },
  {
    "id": "-kY1KZt1xLU",
    "title": "Establishing the Public Private Partnership (PPP) Framework",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "PPP knowledge resource",
    "duration": "Topic explainer",
    "description": "Explains the framework, rules and institutional responsibilities for selecting, implementing and managing public-private partnership projects.",
    "sourceUrl": "https://www.youtube.com/watch?v=-kY1KZt1xLU",
    "tags": [
      "Finance",
      "PPP",
      "infrastructure finance",
      "project appraisal"
    ],
    "topicKeywords": [
      "public private partnerships and project appraisal",
      "public private partnership",
      "ppp framework",
      "infrastructure financing",
      "project appraisal"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "PPP FRAMEWORK. Covers institutional framework and project implementation. Supplement with PPP models, risk allocation, VGF, HAM, concession agreements and private/social cost-benefit analysis."
  },
  {
    "id": "9lLHweCLoBU",
    "title": "RBI Grade B 2027 — Economy & Finance Live Mint Analysis",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Oliveboard · Regulatory Bodies Examinations",
    "duration": "57-minute daily news analysis",
    "description": "Economy and Finance current-affairs analysis. The page also links to recent Basel III masterclass and weekly Finance Current Affairs sessions.",
    "sourceUrl": "https://www.youtube.com/watch?v=9lLHweCLoBU",
    "tags": [
      "Finance current affairs",
      "RBI Grade B",
      "global financial system",
      "banking"
    ],
    "topicKeywords": [
      "financial system developments",
      "recent developments in global financial system",
      "global financial markets",
      "international banking",
      "financial sector and regulators",
      "economy and official data"
    ],
    "language": "English",
    "videoType": "current-update",
    "coverage": "DATE-SPECIFIC FINANCE CURRENT AFFAIRS SESSION. Use its linked weekly finance updates and Basel III masterclass for current developments; this one recording does not provide complete static theory or historical global financial-system coverage."
  },
  {
    "id": "gaKenqOnJXk",
    "title": "RBI Grade B ESI — Fiscal Policy: Part 2 | Lecture 16",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B 2026 ESI course",
    "duration": "Topic lesson",
    "description": "RBI Grade B ESI lesson on Fiscal Policy, Part 2. The source exposes chapter markers beginning with introductory concepts.",
    "sourceUrl": "https://www.youtube.com/watch?v=gaKenqOnJXk",
    "tags": [
      "ESI",
      "Fiscal Policy",
      "FRBM",
      "Public Finance"
    ],
    "topicKeywords": [
      "fiscal policy and public finance",
      "budget",
      "deficit concepts",
      "taxation",
      "frbm",
      "public debt",
      "fiscal federalism"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "FISCAL POLICY PART 2. This is the second part of a multi-lesson series; use Part 1 and verify government receipts/expenditure, deficit measures, FRBM, debt and fiscal federalism across both."
  },
  {
    "id": "tCBSBRSK_1o",
    "title": "RBI Grade B ESI — Fiscal Policy | Concept Building Series",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Dinkar Sir · ESI Concept Building Series",
    "duration": "Topic lesson",
    "description": "Dedicated ESI concept-building lecture on Fiscal Policy for RBI Grade B.",
    "sourceUrl": "https://www.youtube.com/watch?v=tCBSBRSK_1o",
    "tags": [
      "ESI",
      "Fiscal Policy",
      "public finance"
    ],
    "topicKeywords": [
      "fiscal policy and public finance",
      "fiscal deficit",
      "public debt",
      "government receipts",
      "government expenditure"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "FISCAL POLICY CONCEPT LESSON. Pair with the 2026 fiscal policy lectures for current FRBM targets, budget figures, fiscal federalism and latest policy developments."
  },
  {
    "id": "zo5lFQHqpzQ",
    "title": "Urbanisation and Migration — RBI Grade B / NABARD Grade A",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B Officer ESI lecture",
    "duration": "Topic lesson",
    "description": "Dedicated ESI lesson on Urbanisation and Migration for RBI Grade B and NABARD Grade A.",
    "sourceUrl": "https://www.youtube.com/watch?v=zo5lFQHqpzQ",
    "tags": [
      "ESI",
      "urbanisation",
      "migration",
      "social structure"
    ],
    "topicKeywords": [
      "urbanisation and migration",
      "demography and social structure",
      "migration",
      "urbanisation"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "URBANISATION AND MIGRATION. Covers the named topic; supplement with current urbanisation data, migration patterns, urban policy, housing, informal work and service-delivery issues."
  },
  {
    "id": "zGY0A1TTanM",
    "title": "Union Budget 2026–27 — Complete Revision for RBI Grade B",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B / NABARD / SEBI exam preparation",
    "duration": "Complete revision session",
    "description": "Exam-oriented revision of the Union Budget 2026–27 for RBI Grade B and other regulatory exams.",
    "sourceUrl": "https://www.youtube.com/watch?v=zGY0A1TTanM",
    "tags": [
      "ESI",
      "Union Budget",
      "Finance",
      "Current Affairs"
    ],
    "topicKeywords": [
      "economic survey and union budget",
      "union budget",
      "budget",
      "government receipts",
      "government expenditure",
      "fiscal policy and public finance"
    ],
    "language": "English",
    "videoType": "current-update",
    "coverage": "UNION BUDGET 2026–27 ONLY. Covers the current Budget revision, not the full static public-finance syllabus. Recheck all figures and announcements against the official Budget documents."
  },
  {
    "id": "PLnEbzYE2oPkVRUA2MLG8OfboJZLh04fES",
    "title": "Complete Current Affairs 2026 — RBI, SEBI, NABARD, IBPS and SBI",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Current Affairs 2026 video series",
    "duration": "Year-long playlist",
    "description": "A year-long current-affairs playlist explicitly designed for RBI Grade B, SEBI Grade A, NABARD Grade A/B and banking examinations.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLnEbzYE2oPkVRUA2MLG8OfboJZLh04fES",
    "tags": [
      "Current Affairs",
      "RBI Grade B",
      "Reports",
      "Schemes",
      "Banking",
      "Economy"
    ],
    "topicKeywords": [
      "rbi and banking updates",
      "financial sector and regulators",
      "government schemes and policies",
      "economy and official data",
      "reports and indices",
      "international economy",
      "agriculture and rural economy",
      "social sector and human development",
      "environment and science technology",
      "awards appointments sports and miscellany",
      "general awareness and financial sector",
      "awards",
      "appointments",
      "sports",
      "books and authors",
      "important days",
      "places and culture",
      "unesco sites",
      "gi tags",
      "festivals",
      "dances",
      "monuments",
      "national parks",
      "awards honours",
      "personalities",
      "trophies",
      "sports events",
      "current affairs miscellany",
      "scheme ministry",
      "government schemes",
    ],
    "language": "English",
    "videoType": "current-update",
    "coverage": "2026 CURRENT-AFFAIRS ARCHIVE. The playlist title and exam targeting are verified. It is a dynamic year archive, not a single complete static lecture; confirm each month is present and revise the latest updates close to the exam."
  },
  {
    "id": "XkwluDSeEHo",
    "title": "Current Affairs Today — 25–26 December 2026 Revision",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Adda247 · Ashish Gautam",
    "duration": "Daily revision session",
    "description": "Daily current-affairs revision covering the 25–26 December 2026 period.",
    "sourceUrl": "https://www.youtube.com/watch?v=XkwluDSeEHo",
    "tags": [
      "Current Affairs",
      "RBI Grade B",
      "December 2026"
    ],
    "topicKeywords": [
      "rbi and banking updates",
      "financial sector and regulators",
      "government schemes and policies",
      "economy and official data",
      "reports and indices",
      "international economy",
      "agriculture and rural economy",
      "social sector and human development",
      "environment and science technology",
      "awards appointments sports and miscellany",
      "books sports and important days"
    ],
    "language": "Hindi",
    "videoType": "current-update",
    "coverage": "25–26 DECEMBER 2026 DAILY REVISION ONLY. Use for those dates; not a substitute for the full monthly archive or official source verification."
  },
  {
    "id": "Uj6erO0ZOI0",
    "title": "RBI Grade B 2026 ESI — Poverty | Theory, MCQs and Descriptive",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Oliveboard · Regulatory Bodies Examinations",
    "duration": "Topic session",
    "description": "RBI Grade B Phase II special session on Poverty, combining theory, MCQs and descriptive-answer practice.",
    "sourceUrl": "https://www.youtube.com/watch?v=Uj6erO0ZOI0",
    "tags": [
      "ESI",
      "poverty",
      "poverty measurement",
      "MCQ",
      "descriptive"
    ],
    "topicKeywords": [
      "poverty and employment",
      "poverty measurement",
      "poverty alleviation",
      "poverty in india",
      "social protection"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "POVERTY THEORY + PRACTICE. The title confirms a dedicated poverty session with theory, MCQs and descriptive practice. Verify poverty-line methods, multidimensional poverty, current estimates and each major poverty-alleviation programme."
  },
  {
    "id": "savF0AmyjFU",
    "title": "RBI Guidance on Responsible Adoption of AI in the Financial Sector — 2026",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B / Finance Current Affairs",
    "duration": "Current-affairs lesson",
    "description": "Finance current-affairs session discussing RBI's 2026 Guidance on Responsible Adoption of Artificial Intelligence in the Financial Sector.",
    "sourceUrl": "https://www.youtube.com/watch?v=savF0AmyjFU",
    "tags": [
      "Current Affairs",
      "AI",
      "RBI",
      "Financial Sector"
    ],
    "topicKeywords": [
      "environment and science technology",
      "digital public infrastructure",
      "artificial intelligence",
      "technology policy",
      "financial system developments",
      "it in banking and finance"
    ],
    "language": "English",
    "videoType": "current-update",
    "coverage": "SPECIFIC RBI AI GUIDANCE UPDATE (2026). Covers the named regulatory development; it does not cover all science/technology, climate, energy or biodiversity current affairs."
  },
  {
    "id": "qI16g9vjwI0",
    "title": "Functions of Management — Planning, Organising, Staffing, Directing and Controlling",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Management Studies",
    "duration": "Topic lesson",
    "description": "Focused explanation of the five core management functions: planning, organising, staffing, directing and controlling.",
    "sourceUrl": "https://www.youtube.com/watch?v=qI16g9vjwI0",
    "tags": [
      "Management",
      "functions of management",
      "planning",
      "organising",
      "staffing",
      "directing",
      "controlling"
    ],
    "topicKeywords": [
      "management foundations",
      "management principles",
      "planning organising staffing directing controlling",
      "management functions"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "CORE MANAGEMENT FUNCTIONS. Covers planning, organising, staffing, directing and controlling. Supplement with decision-making, organisational design, management schools, managerial roles and nudge theory."
  },
  {
    "id": "A_6VJN_YLrg",
    "title": "Complete ESI RBI Grade B — Multiculturalism",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED",
    "duration": "Topic lesson",
    "description": "ESI lesson on multiculturalism with chapters on the definition and models of cultural diversity in India.",
    "sourceUrl": "https://www.youtube.com/watch?v=A_6VJN_YLrg",
    "tags": [
      "ESI",
      "multiculturalism",
      "social structure"
    ],
    "topicKeywords": [
      "social structure and inclusion",
      "multiculturalism and demographic trends",
      "multiculturalism"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "MULTICULTURALISM LESSON. The description exposes chapters on definition and models of cultural diversity; supplement with demographic trends and current social indicators."
  },
  {
    "id": "uGmzXctbhWE",
    "title": "RBI Grade B Complete ESI — Social Structure in India",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED",
    "duration": "Topic lesson",
    "description": "RBI Grade B ESI lesson dedicated to Social Structure in India.",
    "sourceUrl": "https://www.youtube.com/watch?v=uGmzXctbhWE",
    "tags": [
      "ESI",
      "social structure",
      "demography"
    ],
    "topicKeywords": [
      "social structure and inclusion",
      "demography and social structure",
      "demographic trends",
      "gender",
      "social justice"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "SOCIAL STRUCTURE OVERVIEW. Use with the dedicated multiculturalism, demographic trends, urbanisation/migration and gender lessons; the title alone does not prove each subtopic is fully covered."
  },
  {
    "id": "3NlebAbAlQc",
    "title": "World Bank and Other Institutions | ESI Lecture 23 | RBI Grade B",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED",
    "duration": "Topic lesson",
    "description": "ESI lesson on the World Bank and other international institutions for regulatory-body exams.",
    "sourceUrl": "https://www.youtube.com/watch?v=3NlebAbAlQc",
    "tags": [
      "ESI",
      "World Bank",
      "international institutions"
    ],
    "topicKeywords": [
      "international economic institutions",
      "international institutions",
      "world bank",
      "regional development banks"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "WORLD BANK AND OTHER INSTITUTIONS. Supplement with IMF, WTO, BIS, FSB and regional development bank mandates and current developments."
  },
  {
    "id": "ZYjGXqsUX9w",
    "title": "International Monetary Fund Explained — Part 2 | RBI Grade B",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED · Mayank Sir",
    "duration": "Topic lesson",
    "description": "IMF lesson covering funding, quota system, Special Drawing Rights and reserve-tranche position.",
    "sourceUrl": "https://www.youtube.com/watch?v=ZYjGXqsUX9w",
    "tags": [
      "ESI",
      "IMF",
      "quota",
      "SDR"
    ],
    "topicKeywords": [
      "international economic institutions",
      "imf",
      "international economic cooperation"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "IMF PART 2. Description confirms quotas, SDRs, funding and reserve-tranche position; pair with Part 1 for mandate, governance, lending and surveillance."
  },
  {
    "id": "Ao6zhO3q-YA",
    "title": "International Monetary Fund Explained — Part 1 | RBI Grade B",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED · Mayank Sir",
    "duration": "Topic lesson",
    "description": "Part 1 of the IMF topic lecture for RBI Grade B ESI.",
    "sourceUrl": "https://www.youtube.com/watch?v=Ao6zhO3q-YA",
    "tags": [
      "ESI",
      "IMF",
      "international institutions"
    ],
    "topicKeywords": [
      "international economic institutions",
      "imf",
      "international economic cooperation"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "IMF PART 1. Study together with Part 2 for quotas, SDRs and reserve-tranche position; confirm governance, surveillance and lending facilities across both."
  },
  {
    "id": "F3jMpZbHLJk",
    "title": "IMF and World Bank — Complete Class | RBI Grade B 2026",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED · Mayank Sir",
    "duration": "Topic lesson",
    "description": "Dedicated ESI class on the IMF and World Bank for RBI Grade B 2026.",
    "sourceUrl": "https://www.youtube.com/watch?v=F3jMpZbHLJk",
    "tags": [
      "ESI",
      "IMF",
      "World Bank",
      "international institutions"
    ],
    "topicKeywords": [
      "international economic institutions",
      "imf",
      "world bank",
      "international economic cooperation"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "IMF + WORLD BANK CLASS. Verify the lesson against institutional mandates, governance, lending windows, membership and regional development bank coverage."
  },
  {
    "id": "9P6OPPZCS00",
    "title": "Foreign Trade Policy and Balance of Payments | RBI Grade B 2026 ESI",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED · Mayank Sir",
    "duration": "Topic lesson",
    "description": "ESI lecture on Foreign Trade Policy and Balance of Payments for RBI Grade B.",
    "sourceUrl": "https://www.youtube.com/watch?v=9P6OPPZCS00",
    "tags": [
      "ESI",
      "foreign trade policy",
      "balance of payments"
    ],
    "topicKeywords": [
      "globalisation and balance of payments",
      "balance of payments",
      "export import policy",
      "trade policy",
      "current account",
      "capital account"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "FOREIGN TRADE POLICY / BOP. Check current-account and capital-account components, exchange rates, trade policy tools, capital flows and external vulnerability."
  },
  {
    "id": "GqVO7aoayZk",
    "title": "Balance of Payments Explained in One Shot | RBI Grade B 2026 ESI",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED · Mayank Sir",
    "duration": "One-shot lesson",
    "description": "One-shot lesson on the Balance of Payments concept for RBI Grade B ESI.",
    "sourceUrl": "https://www.youtube.com/watch?v=GqVO7aoayZk",
    "tags": [
      "ESI",
      "balance of payments",
      "external sector"
    ],
    "topicKeywords": [
      "globalisation and balance of payments",
      "balance of payments",
      "current account",
      "capital account",
      "external sector"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "BOP ONE-SHOT. The publisher describes it as a complete BOP concept lesson; supplement with exchange-rate regimes, capital flows, forex reserves and current trade-policy changes."
  },
  {
    "id": "0B_rbtfkQEU",
    "title": "Fiscal Policy: Part 1 | RBI Grade B 2026 ESI Lecture 15",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED · Mayank Sir",
    "duration": "Topic lesson",
    "description": "First part of the RBI Grade B 2026 ESI Fiscal Policy lecture sequence.",
    "sourceUrl": "https://www.youtube.com/watch?v=0B_rbtfkQEU",
    "tags": [
      "ESI",
      "fiscal policy",
      "public finance"
    ],
    "topicKeywords": [
      "fiscal policy and public finance",
      "government receipts",
      "government expenditure",
      "fiscal deficit",
      "public debt",
      "frbm"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "FISCAL POLICY PART 1. Study with Part 2; check taxation, receipts, expenditure, deficit measures, public debt, FRBM and fiscal federalism across both."
  },
  {
    "id": "JQDK9XkgV1c",
    "title": "Monetary Policy — Part 2 | RBI Grade B 2026 ESI Lecture 14",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED · Mayank Sir",
    "duration": "Topic lesson",
    "description": "Second part of the Monetary Policy lecture sequence for RBI Grade B 2026 ESI.",
    "sourceUrl": "https://www.youtube.com/watch?v=JQDK9XkgV1c",
    "tags": [
      "ESI",
      "monetary policy",
      "RBI"
    ],
    "topicKeywords": [
      "monetary policy",
      "mpc",
      "inflation targeting",
      "repo corridor",
      "liquidity tools",
      "transmission"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "MONETARY POLICY PART 2. Pair with Part 1 and the dedicated monetary policy instruments lecture; confirm MPC, inflation targeting, policy corridor, liquidity tools and transmission."
  },
  {
    "id": "RbErQ2rSoUE",
    "title": "Economic History of India — Part 2 | RBI Grade B 2026 ESI Lecture 13",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED · Mayank Sir",
    "duration": "Topic lesson",
    "description": "ESI lesson on India's economic history and planning, including the mixed-economy model and planning context.",
    "sourceUrl": "https://www.youtube.com/watch?v=RbErQ2rSoUE",
    "tags": [
      "ESI",
      "economic history",
      "economic planning"
    ],
    "topicKeywords": [
      "indian economic history and reforms",
      "economic history of india",
      "economic planning",
      "structural transformation"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "ECONOMIC HISTORY PART 2. Chapter description confirms economic planning and the mixed-economy model; pair with Part 1 and the 1991 reforms lesson."
  },
  {
    "id": "LAro-ndFOC8",
    "title": "Economic History of India — Part 1 | RBI Grade B 2026 ESI Lecture 12",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED · Mayank Sir",
    "duration": "Topic lesson",
    "description": "First lesson in the Economic History of India sequence for RBI Grade B ESI.",
    "sourceUrl": "https://www.youtube.com/watch?v=LAro-ndFOC8",
    "tags": [
      "ESI",
      "economic history",
      "Indian economy"
    ],
    "topicKeywords": [
      "indian economic history and reforms",
      "economic history of india",
      "economic planning",
      "structural transformation"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "ECONOMIC HISTORY PART 1. Study with Part 2 and the 1991 reforms lesson for a full historical sequence; check industrial and labour policy changes separately."
  },
  {
    "id": "3ko8ln4iXC8",
    "title": "Sustainable Development | ESI Live Lecture 11 | RBI Grade B 2026",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED",
    "duration": "Topic lesson",
    "description": "ESI lesson on sustainable development with chapters on development goals and related frameworks.",
    "sourceUrl": "https://www.youtube.com/watch?v=3ko8ln4iXC8",
    "tags": [
      "ESI",
      "sustainable development",
      "SDGs"
    ],
    "topicKeywords": [
      "growth, development and sustainability",
      "sustainable development",
      "sustainable development and environment",
      "sdgs",
      "resource sustainability"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "SUSTAINABLE DEVELOPMENT. Description exposes chapters on development frameworks; pair with Lecture 10 and current environment/climate-policy updates."
  },
  {
    "id": "-_fQ56O0LtQ",
    "title": "Sustainable Development | ESI Live Lecture 10 | RBI Grade B 2026",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED",
    "duration": "Topic lesson",
    "description": "First lesson in the Sustainable Development sequence for RBI Grade B ESI.",
    "sourceUrl": "https://www.youtube.com/watch?v=-_fQ56O0LtQ",
    "tags": [
      "ESI",
      "sustainable development",
      "environment"
    ],
    "topicKeywords": [
      "growth, development and sustainability",
      "sustainable development",
      "sustainable development and environment",
      "environmental externalities",
      "climate policy"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "SUSTAINABLE DEVELOPMENT PART 1. Pair with Lecture 11 and current environment/climate-policy sources for a complete treatment."
  },
  {
    "id": "lQI38A0Ep2A",
    "title": "Unemployment in India | ESI Live Lecture 09 | RBI Grade B 2026",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED · Mayank Sir",
    "duration": "Topic lesson",
    "description": "Dedicated ESI lesson on unemployment in India for RBI Grade B and other regulatory exams.",
    "sourceUrl": "https://www.youtube.com/watch?v=lQI38A0Ep2A",
    "tags": [
      "ESI",
      "unemployment",
      "employment generation"
    ],
    "topicKeywords": [
      "poverty and employment",
      "employment generation",
      "unemployment",
      "labour force indicators",
      "labour market"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "UNEMPLOYMENT LESSON. Check types and measurement of unemployment, labour-force indicators, labour-market trends and employment-generation policies against the full lecture."
  },
  {
    "id": "w-gtWZ06lHs",
    "title": "Poverty in India — Part 2 | ESI Live Lecture 08 | RBI Grade B 2026",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED",
    "duration": "Topic lesson",
    "description": "Second part of the Poverty in India sequence for RBI Grade B ESI.",
    "sourceUrl": "https://www.youtube.com/watch?v=w-gtWZ06lHs",
    "tags": [
      "ESI",
      "poverty",
      "poverty measurement"
    ],
    "topicKeywords": [
      "poverty and employment",
      "poverty alleviation",
      "poverty measurement",
      "poverty in india"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "POVERTY PART 2. Study with Part 1; verify poverty-line methods, multidimensional poverty, estimates, causes and major poverty-alleviation programmes across both."
  },
  {
    "id": "QJ_XJrRL6hs",
    "title": "Poverty in India — Part 1 | ESI Live Lecture 07 | RBI Grade B 2026",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED",
    "duration": "Topic lesson",
    "description": "First part of the Poverty in India sequence for RBI Grade B ESI.",
    "sourceUrl": "https://www.youtube.com/watch?v=QJ_XJrRL6hs",
    "tags": [
      "ESI",
      "poverty",
      "poverty measurement"
    ],
    "topicKeywords": [
      "poverty and employment",
      "poverty alleviation",
      "poverty measurement",
      "poverty in india"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "POVERTY PART 1. Study with Part 2; verify poverty-line methods, multidimensional poverty, estimates, causes and major poverty-alleviation programmes across both."
  },
  {
    "id": "JBFdATHkYVI",
    "title": "National Income — Part 3 | ESI Live Lecture 06 | RBI Grade B 2026",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED · Mayank Sir",
    "duration": "Topic lesson",
    "description": "Third part of the National Income sequence for RBI Grade B ESI.",
    "sourceUrl": "https://www.youtube.com/watch?v=JBFdATHkYVI",
    "tags": [
      "ESI",
      "national income",
      "GDP",
      "GVA"
    ],
    "topicKeywords": [
      "measurement of national income",
      "measurement of growth",
      "gdp",
      "gva",
      "ndp",
      "nnp",
      "per capita income"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "NATIONAL INCOME PART 3. Study with Parts 1 and 2; verify aggregates, nominal/real measures, base year, methods and limitations across the sequence."
  },
  {
    "id": "w0-CRIxl4dw",
    "title": "National Income — Part 2 | ESI Live Lecture 05 | RBI Grade B 2026",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED · Mayank Sir",
    "duration": "Topic lesson",
    "description": "Second part of the National Income sequence for RBI Grade B ESI.",
    "sourceUrl": "https://www.youtube.com/watch?v=w0-CRIxl4dw",
    "tags": [
      "ESI",
      "national income",
      "GDP",
      "GVA"
    ],
    "topicKeywords": [
      "measurement of national income",
      "measurement of growth",
      "gdp",
      "gva",
      "ndp",
      "nnp",
      "per capita income"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "NATIONAL INCOME PART 2. Study with Parts 1 and 3; verify aggregates, nominal/real measures, base year, methods and limitations across the sequence."
  },
  {
    "id": "EfwPtmucEpo",
    "title": "National Income — Part 1 | ESI Live Lecture 04 | RBI Grade B 2026",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED · Mayank Sir",
    "duration": "Topic lesson",
    "description": "First part of the National Income sequence for RBI Grade B ESI.",
    "sourceUrl": "https://www.youtube.com/watch?v=EfwPtmucEpo",
    "tags": [
      "ESI",
      "national income",
      "GDP",
      "GVA"
    ],
    "topicKeywords": [
      "measurement of national income",
      "measurement of growth",
      "gdp",
      "gva",
      "ndp",
      "nnp",
      "per capita income"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "NATIONAL INCOME PART 1. Study with Parts 2 and 3; verify aggregates, nominal/real measures, base year, methods and limitations across the sequence."
  },
  {
    "id": "3yjZAtgjaWg",
    "title": "Demographic Trends in India | ESI RBI Grade B",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WritED",
    "duration": "Topic lesson",
    "description": "ESI lesson on demographic trends in India.",
    "sourceUrl": "https://www.youtube.com/watch?v=3yjZAtgjaWg",
    "tags": [
      "ESI",
      "demography",
      "population"
    ],
    "topicKeywords": [
      "demography and social structure",
      "demographic trends",
      "population",
      "demographic dividend"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "DEMOGRAPHIC TRENDS. Check population growth, age structure, demographic dividend, dependency ratio, fertility, ageing and migration trends in the full lesson."
  },
  {
    "id": "A5YGERjoLbo",
    "title": "Education, Health and Poverty — ESI Concept Building Series | RBI Grade B",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Dinkar Sir · ESI Concept Building Series",
    "duration": "Topic lesson",
    "description": "ESI lecture covering the development and social-sector theme of education, health and poverty for RBI Grade B.",
    "sourceUrl": "https://www.youtube.com/watch?v=A5YGERjoLbo",
    "tags": [
      "ESI",
      "health",
      "education",
      "poverty",
      "social sectors"
    ],
    "topicKeywords": [
      "health and education",
      "public health",
      "education",
      "nutrition",
      "sanitation",
      "social-sector programmes",
      "social sectors in india"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "HEALTH / EDUCATION / POVERTY LESSON. Covers the named social-sector themes; supplement with current health and education indicators, flagship programmes, nutrition and sanitation data."
  },
  {
    "id": "-zMFfzRAPtk",
    "title": "Financial Institutions for RBI Grade B — Lecture 1",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B Officer",
    "duration": "Topic lesson",
    "description": "Dedicated Finance lesson on financial institutions for RBI Grade B.",
    "sourceUrl": "https://www.youtube.com/watch?v=-zMFfzRAPtk",
    "tags": [
      "Finance",
      "financial institutions",
      "AIFI",
      "RBI Grade B"
    ],
    "topicKeywords": [
      "financial institutions and rbi",
      "financial system and institutions",
      "structure and functions of financial institutions",
      "banking system and aifis",
      "financial institutions"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "FINANCIAL INSTITUTIONS OVERVIEW. Pair with the dedicated SIDBI/EXIM session and topic-specific lessons on NABARD, NHB and NaBFID; verify current mandates and RBI regulation."
  },
  {
    "id": "kURDM0QaVz4",
    "title": "Financial Institutions — SIDBI and EXIM Bank | RBI Grade B 2027",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WishWise Classes",
    "duration": "Topic lesson",
    "description": "Part of the Complete Finance for RBI Grade B 2027 series, focused on SIDBI and EXIM Bank.",
    "sourceUrl": "https://www.youtube.com/watch?v=kURDM0QaVz4",
    "tags": [
      "Finance",
      "SIDBI",
      "EXIM Bank",
      "AIFI"
    ],
    "topicKeywords": [
      "financial institutions and rbi",
      "financial system and institutions",
      "sidbi",
      "exim bank",
      "banking system and aifis"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "SIDBI + EXIM BANK. Covers two AIFIs by title; add dedicated NABARD, NHB and NaBFID lessons and compare mandates, products and target sectors."
  },
  {
    "id": "Sn-q5v6TaQc",
    "title": "Process of Performance Appraisal | Human Resource Management",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Dr Amit Lal",
    "duration": "9-minute lesson",
    "description": "Focused HRM lesson explaining the performance-appraisal process with simple examples.",
    "sourceUrl": "https://www.youtube.com/watch?v=Sn-q5v6TaQc",
    "tags": [
      "Management",
      "HRM",
      "performance appraisal"
    ],
    "topicKeywords": [
      "human resource management",
      "performance appraisal",
      "staffing",
      "compensation"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "PERFORMANCE APPRAISAL PROCESS. Supplement with appraisal methods (BARS, 360-degree, MBO), HR planning, recruitment, selection, training, development and compensation."
  },
  {
    "id": "JzDdCgwWDFM",
    "title": "Corporate Governance Theories — Agency, Stakeholder and Stewardship",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Management lecture",
    "duration": "Topic lesson",
    "description": "Explains major corporate-governance theories including Agency, Stakeholder and Stewardship theories.",
    "sourceUrl": "https://www.youtube.com/watch?v=JzDdCgwWDFM",
    "tags": [
      "Management",
      "ethics",
      "corporate governance",
      "agency theory"
    ],
    "topicKeywords": [
      "governance and ethics",
      "ethics and corporate governance",
      "corporate governance",
      "ethical principles and corporate governance",
      "agency theory",
      "stakeholder theory",
      "stewardship theory"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "CORPORATE GOVERNANCE THEORIES. Covers Agency, Stakeholder and Stewardship theories; supplement with board structure, governance mechanisms, ethics programmes, code of conduct, CSR and banking-sector governance."
  },
  {
    "id": "hYdEbS0bPks",
    "title": "Motivation Theories for RBI Grade B Management — Maslow, Herzberg, Vroom and More",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B Officer",
    "duration": "Topic lesson",
    "description": "Dedicated RBI Grade B Management lesson on major motivation theories, including Maslow, Herzberg and Vroom.",
    "sourceUrl": "https://www.youtube.com/watch?v=hYdEbS0bPks",
    "tags": [
      "Management",
      "motivation theories",
      "Maslow",
      "Herzberg",
      "Vroom"
    ],
    "topicKeywords": [
      "motivation theories",
      "motivation",
      "maslow",
      "alderfer erg",
      "mcclelland",
      "herzberg",
      "adams equity",
      "vroom expectancy"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "MOTIVATION THEORIES. The title confirms Maslow, Herzberg and Vroom; check Alderfer ERG, McClelland and Adams equity theory in the lesson or use supplementary lessons."
  },
  {
    "id": "xpxwzsNDU9w",
    "title": "Leadership Theories for RBI Grade B Management",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Testbook · Mahesh Sir",
    "duration": "Topic lesson",
    "description": "Dedicated RBI Grade B Management lecture on leadership theories.",
    "sourceUrl": "https://www.youtube.com/watch?v=xpxwzsNDU9w",
    "tags": [
      "Management",
      "leadership theories",
      "RBI Grade B"
    ],
    "topicKeywords": [
      "leadership and emotional intelligence",
      "leadership theories",
      "trait leadership",
      "behavioural leadership",
      "contingency leadership",
      "charismatic leadership",
      "transactional leadership",
      "transformational leadership"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "LEADERSHIP THEORIES. Verify trait, behavioural, contingency, charismatic, transactional and transformational models plus emotional-intelligence dimensions against the lesson."
  },
  {
    "id": "W2Gg88fSjLA",
    "title": "RBI Grade B Phase II — Management Communication Questions Part 2",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Anuj Jindal",
    "duration": "Question practice",
    "description": "RBI Grade B Phase II Management communication question-practice session.",
    "sourceUrl": "https://www.youtube.com/watch?v=W2Gg88fSjLA",
    "tags": [
      "Management",
      "communication",
      "questions",
      "Phase II"
    ],
    "topicKeywords": [
      "communication",
      "communication process",
      "communication channels",
      "barriers to communication"
    ],
    "language": "English",
    "videoType": "exam-practice",
    "coverage": "COMMUNICATION QUESTION PRACTICE. Use after the communication concept lesson; this is not full theory teaching."
  },
  {
    "id": "Euy9t4GxHHE",
    "title": "RBI Grade B 2025 — Management One Shot",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B Management course",
    "duration": "One-shot revision",
    "description": "A one-shot session advertised as covering the entire RBI Grade B Management syllabus, including motivation theories and other core topics.",
    "sourceUrl": "https://www.youtube.com/watch?v=Euy9t4GxHHE",
    "tags": [
      "Management",
      "one shot",
      "revision",
      "RBI Grade B"
    ],
    "topicKeywords": [
      "management foundations",
      "management principles",
      "organisational behaviour",
      "motivation theories",
      "leadership and emotional intelligence",
      "governance and ethics",
      "human resource management",
      "communication",
      "interpersonal relations and conflict",
      "organisational change and development"
    ],
    "language": "English",
    "videoType": "foundation",
    "coverage": "FULL-SYLLABUS ONE-SHOT REVISION CLAIM (2025). Use as a revision pass, not as a replacement for detailed theory lessons; verify every named model and subtopic and supplement gaps."
  },
  {
    "id": "h3wo2XvPwWc",
    "title": "Lewin's Change Management Model — Three Stages Explained",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Management concept lecture",
    "duration": "Focused explainer",
    "description": "Explains Kurt Lewin's three-stage change model: unfreezing, changing and refreezing.",
    "sourceUrl": "https://www.youtube.com/watch?v=h3wo2XvPwWc",
    "tags": [
      "Management",
      "organisational change",
      "Lewin"
    ],
    "topicKeywords": [
      "organisational change and development",
      "kurt lewin change theory",
      "organisational development",
      "change management"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "LEWIN CHANGE MODEL ONLY. Supplement with organisational development, action research, change strategies, resistance to change and positive models."
  },
  {
    "id": "NhRUmNNiY6U",
    "title": "Workplace Ethics Explained — Real-Life Examples",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Management concept lecture",
    "duration": "Focused explainer",
    "description": "Explains workplace ethics and how ethical behaviour supports trust, teamwork and responsible conduct.",
    "sourceUrl": "https://www.youtube.com/watch?v=NhRUmNNiY6U",
    "tags": [
      "Management",
      "workplace ethics",
      "ethics"
    ],
    "topicKeywords": [
      "ethics theories and workplace issues",
      "ethics at workplace",
      "workplace ethics",
      "ethical issues in business functions"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "WORKPLACE ETHICS INTRODUCTION. Supplement with utilitarianism, rights/duties, justice/fairness, care ethics, virtue ethics, egoism, relativism and formal ethics programmes."
  },
  {
    "id": "Pff1KGQ5tG8",
    "title": "Introduction to Financial Derivatives | RBI Grade B, NABARD and SEBI",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "EduTap · Regulatory Bodies Examinations",
    "duration": "Topic lesson",
    "description": "Dedicated introductory lesson on financial derivatives for regulatory examinations.",
    "sourceUrl": "https://www.youtube.com/watch?v=Pff1KGQ5tG8",
    "tags": [
      "Finance",
      "derivatives",
      "RBI Grade B"
    ],
    "topicKeywords": [
      "risk management and derivatives",
      "basics of derivatives",
      "financial derivatives",
      "forwards futures options swaps"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "DERIVATIVES INTRODUCTION. Use with the RBI Grade B derivatives lesson covering forwards, futures, options and swaps; check hedging, speculation, pricing and risks."
  },
  {
    "id": "Y8nKxIfig5s",
    "title": "Basics of Derivatives — Forwards, Futures, Options and Swaps | RBI Grade B Phase II",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Prisha Academy",
    "duration": "Topic lesson",
    "description": "Detailed explanation of derivative instruments for non-finance learners, covering forwards, futures, options and swaps.",
    "sourceUrl": "https://www.youtube.com/watch?v=Y8nKxIfig5s",
    "tags": [
      "Finance",
      "derivatives",
      "forwards",
      "futures",
      "options",
      "swaps"
    ],
    "topicKeywords": [
      "risk management and derivatives",
      "basics of derivatives",
      "forwards futures options swaps",
      "hedging"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "DERIVATIVES INSTRUMENTS. Covers forwards, futures, options and swaps according to the title and description. Supplement with valuation, use cases, hedging and risk management."
  },
  {
    "id": "kyWUziOQTqk",
    "title": "Money Market — Lecture 2 | Instruments",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Finance lecture series",
    "duration": "Topic lesson",
    "description": "Money-market lecture discussing instruments including commercial paper, commercial bills, treasury bills and call/notice money.",
    "sourceUrl": "https://www.youtube.com/watch?v=kyWUziOQTqk",
    "tags": [
      "Finance",
      "money market",
      "T-bills",
      "commercial paper"
    ],
    "topicKeywords": [
      "money market",
      "financial markets and instruments",
      "market structure and instruments",
      "treasury bills",
      "commercial paper",
      "certificate of deposit"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "MONEY MARKET INSTRUMENTS. Indexed transcript references commercial paper, commercial bills, Treasury bills and call/notice money. Add CDs, repo, market participants, maturity and current RBI rules."
  },
  {
    "id": "Lova6ySjnCA",
    "title": "Accounting 2 — Balance Sheet | Old RBI Grade B Finance",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Turbo Series · RBI Grade B",
    "duration": "Topic lesson",
    "description": "RBI Grade B Finance accounting lesson focused on the balance sheet.",
    "sourceUrl": "https://www.youtube.com/watch?v=Lova6ySjnCA",
    "tags": [
      "Finance",
      "accounting",
      "balance sheet",
      "financial statements"
    ],
    "topicKeywords": [
      "accounting and financial statements",
      "balance sheet",
      "financial statements",
      "assets liabilities equity"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "BALANCE SHEET LESSON. Pair with profit-and-loss, cash-flow and financial-ratio lessons; older course material should be checked against the current syllabus and accounting standards."
  },
  {
    "id": "Y5Y6FkzdA4w",
    "title": "Private and Social Cost-Benefit Analysis | RBI Grade B 2027 Finance",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "WishWise Classes",
    "duration": "Topic lesson",
    "description": "Unit 15 of the Complete Finance for RBI Grade B 2027 series, focused on private and social cost-benefit analysis.",
    "sourceUrl": "https://www.youtube.com/watch?v=Y5Y6FkzdA4w",
    "tags": [
      "Finance",
      "project appraisal",
      "cost benefit analysis",
      "PPP"
    ],
    "topicKeywords": [
      "public private partnerships and project appraisal",
      "private and social cost benefit",
      "project appraisal",
      "cost benefit analysis"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "PRIVATE / SOCIAL COST-BENEFIT ANALYSIS. Dedicated unit lesson. Pair with the PPP framework, risk allocation and financing lessons for complete alternative-finance/project-appraisal coverage."
  },
  {
    "id": "mUWKPlBj6QU",
    "title": "RBI Monetary Policy — December 2026 | Repo Rate, GDP and Inflation",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Oliveboard · Regulatory Bodies Examinations",
    "duration": "35-minute current-affairs lesson",
    "description": "Analysis of the December 2026 RBI monetary-policy decision, including repo rate, GDP and inflation announcements.",
    "sourceUrl": "https://www.youtube.com/watch?v=mUWKPlBj6QU",
    "tags": [
      "Finance Current Affairs",
      "RBI monetary policy",
      "repo rate",
      "December 2026"
    ],
    "topicKeywords": [
      "monetary policy",
      "rbi and banking updates",
      "repo rate",
      "inflation targeting",
      "policy rates"
    ],
    "language": "English",
    "videoType": "current-update",
    "coverage": "DECEMBER 2026 POLICY UPDATE ONLY. Use for current policy announcements; not a substitute for static monetary-policy concepts, instruments, transmission or MPC theory."
  },
  {
    "id": "PLTwkWM97zyaMrqBSLAs2hBxO3CoI-etTU",
    "title": "Management Lectures for RBI — Dr Amit Lal",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Dr Amit Lal",
    "duration": "Multi-lesson playlist",
    "description": "Management lectures for RBI Grade B. Indexed lesson titles include Communication and its Importance and Communication Process and its Elements.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLTwkWM97zyaMrqBSLAs2hBxO3CoI-etTU",
    "tags": [
      "Management",
      "RBI Grade B",
      "communication",
      "corporate governance",
      "motivation"
    ],
    "topicKeywords": [
      "management foundations",
      "management principles",
      "communication",
      "communication process and its elements",
      "communication and its importance",
      "communication channels",
      "barriers to communication",
      "human resource management",
      "staffing",
      "organisational behaviour",
      "motivation theories",
      "corporate governance",
      "governance and ethics"
    ],
    "language": "English",
    "videoType": "foundation",
    "coverage": "MANAGEMENT COURSE PLAYLIST. Search-visible index confirms communication lessons and corporate-governance/management topics. Check the lesson list for each specific theory before considering any subtopic fully covered."
  },
  {
    "id": "4UPshVloxpc",
    "title": "Rural Economy Decoder — Indian Agriculture and Allied Sectors",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Oliveboard · Regulatory Bodies Examinations",
    "duration": "Topic lesson",
    "description": "Rural-economy lesson covering Indian agriculture and allied sectors, with relevance to rural credit and agricultural development.",
    "sourceUrl": "https://www.youtube.com/watch?v=4UPshVloxpc",
    "tags": [
      "ESI",
      "Indian agriculture",
      "rural economy",
      "allied sectors"
    ],
    "topicKeywords": [
      "indian agriculture",
      "agriculture sector in india",
      "agriculture and rural economy",
      "agriculture credit",
      "allied sectors"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "INDIAN AGRICULTURE / ALLIED SECTORS. Publisher targets NABARD 2026 but the content is relevant to RBI ESI. Supplement with agricultural productivity, credit, pricing, irrigation, land reforms and current schemes."
  },
  {
    "id": "vuzfCqPlhaM",
    "title": "Industrial Policy in India — Evolution and Impact",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Indian Economy lecture",
    "duration": "Topic lesson",
    "description": "Explains the evolution of India's industrial policy from early policy frameworks through later reforms.",
    "sourceUrl": "https://www.youtube.com/watch?v=vuzfCqPlhaM",
    "tags": [
      "ESI",
      "industrial policy",
      "economic reforms"
    ],
    "topicKeywords": [
      "industrial development in india",
      "industrial and labour policy",
      "economic reforms",
      "industrial policy"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "INDUSTRIAL POLICY. Covers the evolution of industrial policy; supplement with labour policy, labour codes, disinvestment, privatisation and current industrial incentives."
  },
  {
    "id": "a2mA85pB8GY",
    "title": "Sectors of Indian Economy — Primary, Secondary and Tertiary",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Sunrise Sectors",
    "duration": "Topic lesson",
    "description": "Explains the primary, secondary and tertiary sectors and how each contributes to India's growth and employment.",
    "sourceUrl": "https://www.youtube.com/watch?v=a2mA85pB8GY",
    "tags": [
      "Indian Economy",
      "primary sector",
      "secondary sector",
      "tertiary sector"
    ],
    "topicKeywords": [
      "services sector in india",
      "sectors of indian economy",
      "services sector structure",
      "industrial development in india",
      "indian agriculture"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "SECTORS OF THE INDIAN ECONOMY. Covers primary, secondary and tertiary sector classification and contributions. Supplement with detailed services subsectors, exports, employment and current sector data."
  },
  {
    "id": "yTsxeX0qvRg",
    "title": "Economic Growth Versus Development | ESI Lecture 5 | RBI Grade B and NABARD",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Rittika Chawla · ESI Series",
    "duration": "Topic lesson",
    "description": "Dedicated ESI concept lesson explaining economic growth versus development.",
    "sourceUrl": "https://www.youtube.com/watch?v=yTsxeX0qvRg",
    "tags": [
      "ESI",
      "economic growth",
      "economic development"
    ],
    "topicKeywords": [
      "growth and development",
      "measurement of growth",
      "inclusive growth",
      "economic development"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "GROWTH VS DEVELOPMENT. Covers the distinction between growth and development; supplement with growth measurement, inclusive growth, HDI and sustainable-development indicators."
  },
  {
    "id": "pGjGpLKa3IU",
    "title": "Political Economy — RBI Free ESI Course Part 17",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B Officer · ESI course",
    "duration": "Topic lesson",
    "description": "RBI Grade B ESI course lesson on Political Economy, delivered in Hindi.",
    "sourceUrl": "https://www.youtube.com/watch?v=pGjGpLKa3IU",
    "tags": [
      "ESI",
      "political economy",
      "public finance"
    ],
    "topicKeywords": [
      "public finance and political economy",
      "political economy",
      "policy institutions"
    ],
    "language": "Hindi",
    "videoType": "concept",
    "coverage": "POLITICAL ECONOMY. Dedicated lesson on political economy; pair with fiscal policy/public finance lessons for budget, taxation, expenditure, public debt and FRBM."
  },
  {
    "id": "4Eay9cpDs9w",
    "title": "Fiscal Policy Since 1991 — 40 MCQs | RBI Grade B ESI",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B ESI question series",
    "duration": "40 MCQs",
    "description": "Forty exam-focused MCQs on fiscal policy since 1991 for RBI Grade B Phase II ESI.",
    "sourceUrl": "https://www.youtube.com/watch?v=4Eay9cpDs9w",
    "tags": [
      "ESI",
      "fiscal policy since 1991",
      "MCQs"
    ],
    "topicKeywords": [
      "monetary and fiscal policy since 1991",
      "fiscal policy since 1991",
      "fiscal policy"
    ],
    "language": "English",
    "videoType": "exam-practice",
    "coverage": "FISCAL POLICY SINCE 1991 PRACTICE ONLY. Use after theory lessons; not a substitute for fiscal reforms, FRBM, taxation, expenditure and deficit concepts."
  },
  {
    "id": "flVgw7BUgm0",
    "title": "Monetary Policy Since 1991 — 40 MCQs | RBI Grade B ESI",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B ESI question series",
    "duration": "40 MCQs",
    "description": "Forty concept-based and exam-focused MCQs on monetary policy since 1991 for RBI Grade B Phase II ESI.",
    "sourceUrl": "https://www.youtube.com/watch?v=flVgw7BUgm0",
    "tags": [
      "ESI",
      "monetary policy since 1991",
      "MCQs"
    ],
    "topicKeywords": [
      "monetary and fiscal policy since 1991",
      "monetary policy since 1991",
      "monetary policy"
    ],
    "language": "English",
    "videoType": "exam-practice",
    "coverage": "MONETARY POLICY SINCE 1991 PRACTICE ONLY. Use after concept lessons; it does not replace the history of reforms, inflation targeting, MPC, policy tools or transmission."
  },
  {
    "id": "PLavNoUnETM3Dy60LhdB4Cj-H9ZvtgBpth",
    "title": "Reserve Bank of India and RBI Initiatives — Official Playlist",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Reserve Bank of India · Official YouTube channel",
    "duration": "Official video playlist",
    "description": "Official RBI playlist containing videos on the Reserve Bank and RBI initiatives.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLavNoUnETM3Dy60LhdB4Cj-H9ZvtgBpth",
    "tags": [
      "RBI",
      "official videos",
      "RBI initiatives",
      "financial inclusion"
    ],
    "topicKeywords": [
      "rbi structure and functions",
      "role of banks and rbi in development",
      "developmental role of rbi",
      "financial inclusion and education",
      "rural credit",
      "rbi initiatives"
    ],
    "language": "English",
    "videoType": "foundation",
    "coverage": "OFFICIAL RBI VIDEO COLLECTION. Use for RBI initiatives and developmental-role context. It is a collection rather than a complete syllabus course; check each individual video against the exact subtopic."
  },
  {
    "id": "aWD_8QLSReE",
    "title": "Banking Crisis in India — RBI's Role Explained",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Banking and financial system explainer",
    "duration": "Topic lesson",
    "description": "Explains the RBI's role during banking stress and crises, including financial stability and public confidence.",
    "sourceUrl": "https://www.youtube.com/watch?v=aWD_8QLSReE",
    "tags": [
      "Finance",
      "RBI",
      "banking crisis",
      "financial stability"
    ],
    "topicKeywords": [
      "bank financial health",
      "banking regulation",
      "financial stability",
      "prudential supervision",
      "rbi structure and functions"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "RBI ROLE IN BANKING CRISES. Relevant to supervision and financial stability; supplement with PCA, prompt corrective action, resolution frameworks, DICGC, provisioning and crisis-management rules."
  },
  {
    "id": "xvEI0mbNE88",
    "title": "Preamble Explained — Meaning, Features and Constitutional Significance",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Drishti IAS English",
    "duration": "13 minutes",
    "description": "Chaptered concept lesson on the Preamble, Objectives Resolution, constitutional keywords, 42nd Amendment and Supreme Court interpretation.",
    "sourceUrl": "https://www.youtube.com/watch?v=xvEI0mbNE88",
    "tags": [
      "Polity",
      "Constitution",
      "Preamble",
      "42nd Amendment"
    ],
    "topicKeywords": [
      "constitutional framework",
      "preamble",
      "features of constitution",
      "basic structure",
      "constitutional amendments"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "PREAMBLE CONCEPT LESSON. Verified chapters cover origin, structure, sovereign/socialist/secular/democratic/republic, justice/liberty/equality/fraternity, Supreme Court interpretation and amendability. It does not cover all schedules, parts or constitutional articles."
  },
  {
    "id": "n1m_XMqWug8",
    "title": "Constitutional Bodies in India — AG, CAG, ECI, UPSC and Finance Commission",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Drishti UPPCS",
    "duration": "Topic lesson",
    "description": "Focused lesson on major constitutional bodies and their functions.",
    "sourceUrl": "https://www.youtube.com/watch?v=n1m_XMqWug8",
    "tags": [
      "Polity",
      "CAG",
      "Election Commission",
      "UPSC",
      "Finance Commission"
    ],
    "topicKeywords": [
      "constitutional and statutory bodies",
      "constitutional bodies",
      "cag",
      "election commission",
      "upsc",
      "finance commission"
    ],
    "language": "Hindi",
    "videoType": "concept",
    "coverage": "CONSTITUTIONAL BODIES. Title confirms AG, CAG, ECI, UPSC and Finance Commission. Add separate lessons for statutory bodies such as CVC, CIC and Lokpal; verify constitutional articles and current office holders."
  },
  {
    "id": "w4-CplBCpzg",
    "title": "Modern Indian History — Freedom Struggle from 1857 to 1947",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Dr Vipan Goyal · StudyIQ",
    "duration": "Topic lesson",
    "description": "Modern history lecture on the Indian freedom struggle from the Revolt of 1857 to Independence.",
    "sourceUrl": "https://www.youtube.com/watch?v=w4-CplBCpzg",
    "tags": [
      "History",
      "Modern India",
      "Freedom struggle"
    ],
    "topicKeywords": [
      "modern indian history",
      "revolt of 1857",
      "freedom struggle",
      "indian national movement",
      "independence"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "FREEDOM STRUGGLE 1857–1947. Covers the broad national movement timeline. Supplement with detailed reform movements, Governor-Generals, Congress sessions, revolutionary organisations and constitutional developments."
  },
  {
    "id": "PLpuxPG4TUOR554zM5gm0RCZ9-jd4F3RT2",
    "title": "Ancient Indian History — Complete Topic-wise Lecture Playlist",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "StudyIQ IAS · Aadesh Singh",
    "duration": "Multi-lesson course",
    "description": "Playlist indexed with prehistoric India, Vedic ages, Jainism, Buddhism, Mahajanapadas, Ashoka, Sangam, Gupta, Harsha, Cholas and other dynasties.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLpuxPG4TUOR554zM5gm0RCZ9-jd4F3RT2",
    "tags": [
      "History",
      "Ancient India",
      "dynasties",
      "religions",
      "culture"
    ],
    "topicKeywords": [
      "ancient and medieval india",
      "ancient india",
      "ancient history",
      "indian empires",
      "religions",
      "literature",
      "architecture",
      "cultural developments"
    ],
    "language": "English",
    "videoType": "foundation",
    "coverage": "ANCIENT HISTORY COURSE. Indexed lessons confirm prehistoric India, Vedic periods, Jainism, Buddhism, Mahajanapadas, Maurya/Ashoka, Sangam, Gupta, Harsha, Palas, Pratiharas, Rashtrakutas and Cholas. Pair with a separate medieval-history course for Sultanate, Mughal and regional kingdoms."
  },
  {
    "id": "wXme_Q4vko8",
    "title": "Indian Physical Geography — Drainage and Monsoon",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Civil Services Exam",
    "duration": "Topic lesson",
    "description": "English lecture covering Indian physical geography, drainage systems and monsoon, with physiographic context.",
    "sourceUrl": "https://www.youtube.com/watch?v=wXme_Q4vko8",
    "tags": [
      "Geography",
      "Indian geography",
      "rivers",
      "monsoon"
    ],
    "topicKeywords": [
      "indian physical geography",
      "physiography",
      "rivers",
      "drainage",
      "climate",
      "monsoon"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "INDIAN PHYSICAL GEOGRAPHY. Title/description confirm physiography, drainage and monsoon. Supplement with soils, mountains, plateaus, coastal plains, islands and detailed climate systems."
  },
  {
    "id": "-Z_SIq0UcAw",
    "title": "Important Straits of the World — World Geography",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Pamel Ma'am · World Geography",
    "duration": "Topic lesson",
    "description": "Focused world geography lesson on important straits and the water bodies they connect.",
    "sourceUrl": "https://www.youtube.com/watch?v=-Z_SIq0UcAw",
    "tags": [
      "Geography",
      "world geography",
      "straits",
      "oceans"
    ],
    "topicKeywords": [
      "world geography",
      "straits",
      "continents",
      "oceans",
      "important locations"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "WORLD STRAITS. Covers important straits and connected water bodies. Pair with the existing world geography course for continents, oceans, currents and climatic zones; use an atlas for location practice."
  },
  {
    "id": "Din7IYCAikc",
    "title": "International Institutions — BRICS, G20, ASEAN, SCO, WTO and UN Bodies",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Sleepy Classes IAS",
    "duration": "3 hours 10 minutes",
    "description": "Chaptered international organisations lecture covering ASEAN, BRICS, BIMSTEC, SAARC, G20, G7, SCO, QUAD, WTO, ADB, AIIB, NDB, UN bodies and other institutions.",
    "sourceUrl": "https://www.youtube.com/watch?v=Din7IYCAikc",
    "tags": [
      "International Awareness",
      "G20",
      "BRICS",
      "SCO",
      "ASEAN",
      "UN"
    ],
    "topicKeywords": [
      "multilateral groupings",
      "international organisations",
      "g20",
      "brics",
      "sco",
      "asean",
      "quad",
      "un",
      "regional organisations"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "INTERNATIONAL ORGANISATIONS CONCEPT LECTURE. Verified chapters cover major regional groupings and institutions. Comments flag outdated membership/summit information and map errors; use it for static concepts only and verify every current membership, summit and India position from official sources."
  },
  {
    "id": "PLpuxPG4TUOR6s3utcf3VrvOtxjnA1SUWA",
    "title": "Quantitative Aptitude for RBI Grade B — Topic-wise Classes",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "StudyIQ IAS · Karan Sardana",
    "duration": "16-video course",
    "description": "Indexed RBI Grade B classes cover simplification, series, quadratic equations, percentages, profit and loss, ages, partnership, time and work, time and distance, boats and streams, mixture/alligation and simple/compound interest.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLpuxPG4TUOR6s3utcf3VrvOtxjnA1SUWA",
    "tags": [
      "Quantitative Aptitude",
      "arithmetic",
      "RBI Grade B"
    ],
    "topicKeywords": [
      "quantitative aptitude",
      "arithmetic",
      "percentages",
      "ratios",
      "averages",
      "profit and loss",
      "time and work",
      "time and distance",
      "data interpretation"
    ],
    "language": "English",
    "videoType": "foundation",
    "coverage": "RBI QUANT TOPIC COURSE. Indexed playlist confirms 15 teaching lessons across major arithmetic topics, series and quadratic equations. Add separate DI, probability and any missing syllabus units; do not treat this as the entire quant syllabus."
  },
  {
    "id": "drR6cnVNMns",
    "title": "Cloze Test — RBI Grade B English 2026 | 200 Questions",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Exam Prepare",
    "duration": "Practice session",
    "description": "RBI Grade B 2026 English session with 200 cloze-test questions.",
    "sourceUrl": "https://www.youtube.com/watch?v=drR6cnVNMns",
    "tags": [
      "English",
      "cloze test",
      "practice"
    ],
    "topicKeywords": [
      "english language skills",
      "cloze test",
      "grammar",
      "vocabulary",
      "verbal ability"
    ],
    "language": "English",
    "videoType": "exam-practice",
    "coverage": "CLOZE TEST PRACTICE ONLY. Provides 200 exam-style questions, not a full English grammar or vocabulary concept course. Use alongside reading-comprehension and grammar lessons."
  },
  {
    "id": "PLM9OY0jASMM0dTc4diJ_eEQ7Ff2zE3MFd",
    "title": "Reading Comprehension — Topic-wise English Playlist",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "English With Rani Ma'am",
    "duration": "Multi-lesson playlist",
    "description": "Playlist focused on reading comprehension and related English question types.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLM9OY0jASMM0dTc4diJ_eEQ7Ff2zE3MFd",
    "tags": [
      "English",
      "reading comprehension",
      "verbal ability"
    ],
    "topicKeywords": [
      "english language skills",
      "reading comprehension",
      "comprehension",
      "vocabulary",
      "verbal ability"
    ],
    "language": "English",
    "videoType": "foundation",
    "coverage": "READING COMPREHENSION PLAYLIST. Focused on RC; pair with grammar, sentence correction, vocabulary and cloze-test resources for the full Phase I English syllabus."
  },
  {
    "id": "PL2cFluBYj3_YqeIAYrUuiqAQ3K-IZUR8t",
    "title": "Complete Indian Polity — Topic-wise Course",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Indian Polity video course",
    "duration": "Multi-lesson playlist",
    "description": "Complete Indian polity playlist with lessons on constitutional institutions including Governor and Prime Minister/Council of Ministers.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PL2cFluBYj3_YqeIAYrUuiqAQ3K-IZUR8t",
    "tags": [
      "Polity",
      "President",
      "Parliament",
      "Prime Minister",
      "Governor",
      "state legislature"
    ],
    "topicKeywords": [
      "union and state institutions",
      "president",
      "parliament",
      "prime minister",
      "council of ministers",
      "governor",
      "state legislature",
      "constitutional framework"
    ],
    "language": "Hindi",
    "videoType": "foundation",
    "coverage": "POLITY COURSE PLAYLIST. Search index confirms lessons on Governor and Prime Minister/Council of Ministers. Use alongside the Preamble and constitutional-bodies lessons; verify Parliament, President, state legislature and constitutional articles lesson by lesson."
  },
  {
    "id": "PLpa6haDcbTK_G7I2rr1Zi5hBuvtr5OC56",
    "title": "Complete Medieval Indian History — Early Medieval to Mughal Decline",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Medieval History course",
    "duration": "Multi-lesson playlist",
    "description": "Playlist description states coverage from the early medieval period through the decline of the Mughal Empire.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLpa6haDcbTK_G7I2rr1Zi5hBuvtr5OC56",
    "tags": [
      "History",
      "Medieval India",
      "Delhi Sultanate",
      "Mughal Empire",
      "culture"
    ],
    "topicKeywords": [
      "ancient and medieval india",
      "medieval india",
      "delhi sultanate",
      "mughal empire",
      "architecture",
      "cultural developments",
      "literature"
    ],
    "language": "English",
    "videoType": "foundation",
    "coverage": "MEDIEVAL HISTORY COURSE. Playlist description claims coverage from early medieval India to Mughal decline. Pair with the ancient-history playlist and verify dynasties, Bhakti/Sufi movements, regional kingdoms, literature and architecture."
  },
  {
    "id": "pyty8xvT0XE",
    "title": "Seating Arrangement — RBI Grade B 2027 Reasoning Concept and Practice",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B Reasoning free class",
    "duration": "Topic lesson",
    "description": "RBI Grade B 2027 reasoning session focused on seating-arrangement concepts and exam practice.",
    "sourceUrl": "https://www.youtube.com/watch?v=pyty8xvT0XE",
    "tags": [
      "Reasoning",
      "seating arrangement",
      "puzzles"
    ],
    "topicKeywords": [
      "reasoning ability",
      "seating arrangements",
      "puzzles",
      "logical reasoning"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "SEATING ARRANGEMENT. Dedicated RBI Grade B class. Supplement with circular/linear/floor-based arrangements, multi-variable puzzles, syllogism, inequalities, coding-decoding, input-output and blood relations."
  },
  {
    "id": "P6jWngyL5EA",
    "title": "Sentence Errors — Detailed English Grammar Analysis for Bank Exams",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Tarun Grover · English Prep",
    "duration": "Topic lesson",
    "description": "Detailed analysis of sentence errors and grammar for bank exams including RBI.",
    "sourceUrl": "https://www.youtube.com/watch?v=P6jWngyL5EA",
    "tags": [
      "English",
      "grammar",
      "sentence correction",
      "error spotting"
    ],
    "topicKeywords": [
      "english language skills",
      "grammar",
      "sentence correction",
      "error spotting",
      "vocabulary"
    ],
    "language": "Hindi",
    "videoType": "concept",
    "coverage": "SENTENCE ERROR / GRAMMAR CONCEPT LESSON. Use for grammar and error detection; supplement with vocabulary, cloze, para-jumbles and reading comprehension."
  },
  {
    "id": "Xtn1MnXeN6w",
    "title": "RBI Monetary Policy — Transmission Mechanism with Real Data",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B DEPR lecture",
    "duration": "Topic lesson",
    "description": "Explains how RBI policy rates affect credit, inflation and growth, including monetary-policy transmission and reforms.",
    "sourceUrl": "https://www.youtube.com/watch?v=Xtn1MnXeN6w",
    "tags": [
      "ESI",
      "Finance",
      "monetary policy",
      "transmission"
    ],
    "topicKeywords": [
      "monetary and fiscal policy since 1991",
      "monetary policy",
      "policy transmission",
      "repo rate",
      "inflation targeting",
      "financial system developments"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "MONETARY POLICY AND TRANSMISSION. Description confirms repo-rate transmission to credit, inflation and growth, with MPC and SDF context. Pair with the 1991-onward policy history and fiscal-policy lessons; this video does not teach fiscal policy."
  },
  {
    "id": "Bqyek4dnycM",
    "title": "Role and Functions of the Reserve Bank of India",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "NCFE India",
    "duration": "Topic lesson",
    "description": "Explains RBI's monetary authority, currency issuance, banker and debt-manager roles, financial stability and developmental functions.",
    "sourceUrl": "https://www.youtube.com/watch?v=Bqyek4dnycM",
    "tags": [
      "ESI",
      "Finance",
      "RBI",
      "developmental role"
    ],
    "topicKeywords": [
      "role of banks and rbi in development",
      "rbi structure and functions",
      "developmental role of rbi",
      "financial inclusion",
      "rural credit",
      "banking regulation"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "RBI FUNCTIONS AND DEVELOPMENTAL ROLE. Description confirms monetary authority, currency, banker/debt manager, financial stability and developmental role. Supplement with banks' role in credit creation, priority-sector lending, rural credit and financial inclusion."
  },
  {
    "id": "sFvlFlAICNo",
    "title": "7 C's of Effective Communication — Business Communication",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Business Communication lesson",
    "duration": "Topic lesson",
    "description": "Explains the 7 Cs of effective professional communication.",
    "sourceUrl": "https://www.youtube.com/watch?v=sFvlFlAICNo",
    "tags": [
      "Management",
      "communication",
      "7 Cs"
    ],
    "topicKeywords": [
      "communication",
      "communication process",
      "barriers to communication",
      "oral and written communication",
      "verbal and non verbal communication"
    ],
    "language": "English",
    "videoType": "concept",
    "coverage": "EFFECTIVE COMMUNICATION PRINCIPLES. Covers the 7 Cs. Supplement with communication process, formal/informal channels, upward/downward/lateral directions, verbal/non-verbal modes, barriers and IT-mediated communication."
  },
  {
    "id": "PLhOV35q-2SSi65WQ9AIULrbAYGU67fm_8",
    "title": "Government Schemes — RBI Grade B and NABARD Grade A 2026",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "Prakash Sir · Regulatory Exams",
    "duration": "Multi-lesson playlist",
    "description": "Dedicated government-schemes playlist for RBI Grade B and NABARD Grade A 2026 preparation.",
    "sourceUrl": "https://www.youtube.com/playlist?list=PLhOV35q-2SSi65WQ9AIULrbAYGU67fm_8",
    "tags": [
      "Current Affairs",
      "government schemes",
      "ministries",
      "beneficiaries"
    ],
    "topicKeywords": [
      "government schemes and policies",
      "central government schemes",
      "government schemes",
      "scheme ministry",
      "beneficiaries",
      "funding"
    ],
    "language": "English",
    "videoType": "current-update",
    "coverage": "GOVERNMENT SCHEMES CURRENT-AFFAIRS PLAYLIST. Exam-specific 2026 playlist. Scheme facts change: verify each ministry, eligibility, funding and latest guidelines from official ministry sources."
  },
  {
    "id": "ngbN7C73ZjE",
    "title": "March 2026 Finance Current Affairs and RBI Notifications",
    "examSlugs": [
      "rbi-grade-b"
    ],
    "publisher": "RBI Grade B finance current-affairs session",
    "duration": "Monthly current-affairs session",
    "description": "Monthly finance current affairs and RBI notifications, circulars and press releases for RBI Grade B.",
    "sourceUrl": "https://www.youtube.com/watch?v=ngbN7C73ZjE",
    "tags": [
      "Current Affairs",
      "RBI notifications",
      "finance",
      "monthly revision"
    ],
    "topicKeywords": [
      "financial system developments",
      "rbi notifications",
      "reports and indices",
      "finance current affairs"
    ],
    "language": "English",
    "videoType": "current-update",
    "coverage": "MARCH 2026 FINANCE CURRENT AFFAIRS ONLY. Historical monthly revision. Do not use as current coverage after March 2026; check the latest RBI notifications and monthly archive."
  },

  {
    id: "9qgMqM1NESY",
    title: "Full Commerce & Accountancy Course in One Video | SEBI & PFRDA 2026",
    examSlugs: ["sebi-grade-a"],
    publisher: "RPA Academy",
    duration: "Long-form full course",
    description: "A long-form course covering accounting fundamentals, cash flow, share capital transactions, ESOP, buy-back, accounting standards, depreciation, fund flow, costing, final accounts and ratio analysis.",
    sourceUrl: "https://www.youtube.com/watch?v=9qgMqM1NESY",
    tags: ["SEBI Grade A", "Commerce", "Accountancy", "Accounting Standards", "Costing"],
    topicKeywords: ["commerce and accountancy", "accounting and financial statements", "corporate accounting", "accounting standards", "cash flow", "fund flow", "ratio analysis", "share capital", "costing"],
    language: "English",
    videoType: "foundation",
    coverage: "Broad Commerce & Accountancy course with costing coverage. Check the SEBI syllabus checklist alongside it: not every prescribed standard, chapter or subtopic is guaranteed to be covered in equal depth."
  },
  {
    id: "qcu72dMlWrY",
    title: "Finance Masterclass | Finance for RBI, SEBI, IFSCA and PFRDA",
    examSlugs: ["sebi-grade-a"],
    publisher: "RPA Academy",
    duration: "Long-form masterclass",
    description: "Covers derivatives, PPP, NBFCs, corporate governance, Basel norms, financial risk management, time value of money, cash flow, fund flow, ratios and digital payments.",
    sourceUrl: "https://www.youtube.com/watch?v=qcu72dMlWrY",
    tags: ["SEBI Grade A", "Finance", "Derivatives", "Financial Markets", "PPP", "NBFC"],
    topicKeywords: ["finance", "financial system", "financial markets", "derivatives", "public private partnership", "financial inclusion", "non banking financial institutions", "cash flow", "fund flow", "ratio analysis", "financial risk"],
    language: "English",
    videoType: "concept",
    coverage: "Broad finance masterclass with timestamps for derivatives, PPP, NBFCs, Basel, risk, TVM, cash flow, fund flow, ratios and digital payments. Supplement with the latest SEBI/RBI regulations, tax and fiscal-policy topics, and the official syllabus."
  },
  {
    id: "4S7x5X4Q6pQ",
    title: "NABARD Grade A Phase II 2025 | Complete ESI in One Shot",
    examSlugs: ["nabard-grade-a"],
    publisher: "Podcast Prep · Mind Maps",
    duration: "Long-form ESI revision",
    description: "Covers Indian economy, inflation, employment, poverty alleviation, population, agriculture, industry, rural banking, globalisation, social structure, education and social justice.",
    sourceUrl: "https://www.youtube.com/watch?v=4S7x5X4Q6pQ",
    tags: ["NABARD Grade A", "ESI", "Indian Economy", "Rural Banking", "Social Issues"],
    topicKeywords: ["economic and social issues", "indian economy", "inflation", "poverty", "employment", "population", "industry", "rural banking", "globalisation", "social structure", "education", "social justice", "human development"],
    language: "English",
    videoType: "exam-practice",
    coverage: "Broad ESI revision session with topic timestamps. Update it with current official statistics, recent government programmes, reports, indices and policy changes before relying on it for the current examination."
  },

  {
    id: "H_MVWVr_tgU",
    title: "Companies Act 2013 One Shot | SEBI Grade A",
    examSlugs: ["sebi-grade-a"],
    publisher: "RPA Academy",
    duration: "Long-form chapter-wise lecture",
    description: "Covers the Companies Act chapters prescribed for the SEBI General Stream: prospectus and allotment, share capital and debentures, dividend, audit, directors, board powers and NCLT/NCLAT.",
    sourceUrl: "https://www.youtube.com/watch?v=H_MVWVr_tgU",
    tags: ["SEBI Grade A", "Companies Act 2013", "Corporate Governance", "Company Law"],
    topicKeywords: ["companies act", "companies act 2013", "company law", "corporate governance", "prospectus", "share capital", "dividend", "audit", "directors", "board powers", "nclt"],
    language: "English",
    videoType: "concept",
    coverage: "Mapped to the notified Chapters III, IV, VIII, X, XI, XII and XXVII. Confirm amendments and current statutory text separately."
  },
  {
    id: "9YqC4x5lJpo",
    title: "Management One-Shot | SEBI, PFRDA and IFSCA",
    examSlugs: ["sebi-grade-a"],
    publisher: "RPA Academy",
    duration: "Long-form management lecture",
    description: "Covers management processes, leadership, HRD, motivation, morale, incentives and communication with topic timestamps.",
    sourceUrl: "https://www.youtube.com/watch?v=9YqC4x5lJpo",
    tags: ["SEBI Grade A", "Management", "Leadership", "HRD", "Motivation", "Communication"],
    topicKeywords: ["management principles", "organisational behaviour", "human resource", "human resource development", "leadership", "motivation", "morale", "incentives", "communication"],
    language: "English",
    videoType: "foundation",
    coverage: "Broad management course matching the SEBI General Stream syllabus areas. Supplement with practice on communication barriers, channels, manager roles and theory comparisons."
  },

  // SEBI Grade A — free, syllabus-aligned long-form playlists. Playlists embed
  // as YouTube series; broad courses are labelled as a starting course, not
  // falsely certified as complete coverage of every notification subtopic.
  {
    id: "PL5Eyazk6CS3YW-hdcS-Iq51OLazou7m-C",
    title: "SEBI Grade A — Commerce & Accountancy lecture playlist",
    examSlugs: ["sebi-grade-a"],
    publisher: "EduTap · Regulatory Bodies Examinations",
    duration: "Multi-video topic playlist",
    description: "Free topic-wise Commerce and Accountancy classes for the SEBI Grade A General Stream. Use the syllabus checklist to track accounting fundamentals, financial statements, corporate accounting and standards.",
    sourceUrl: "https://www.youtube.com/playlist?list=PL5Eyazk6CS3YW-hdcS-Iq51OLazou7m-C",
    tags: ["SEBI Grade A", "Commerce", "Accountancy", "Paper 2", "playlist"],
    topicKeywords: [ "commerce and accountancy", "accounting and financial statements", "corporate accounting", "accounting standards", "inventories", "revenue recognition", "fixed assets", "foreign exchange transactions", "investments", "company financial statements", "issue of bonus shares", "issue of right shares", "employee stock option plans", "esops"],
    language: "English",
    videoType: "concept",
    coverage: "Dedicated Commerce & Accountancy playlist. Treat as the main lecture sequence; verify every prescribed accounting standard and subtopic against the current SEBI syllabus rather than assuming the playlist alone is exhaustive."
  },
  {
    id: "PLbl9ZO9ICK9cb_VBWxRqzPz3ZnaM3Rpdh",
    title: "SEBI Grade A — Costing concept classes",
    examSlugs: ["sebi-grade-a"],
    publisher: "Sapna Ma'am · YouTube playlist",
    duration: "Multi-video topic playlist",
    description: "Topic-wise Costing classes including cost concepts, methods, control and analysis.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLbl9ZO9ICK9cb_VBWxRqzPz3ZnaM3Rpdh",
    tags: ["SEBI Grade A", "Costing", "Cost accounting", "Paper 2"],
    topicKeywords: ["costing", "cost and management accounting", "methods of costing", "cost control and analysis"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Costing lecture sequence. Pair with practice on material, labour and overhead costing, marginal/standard costing, budgets, variance analysis and the exact notification syllabus."
  },
  {
    id: "PL0oZLcCMn5NMLuOubbSmIVDhd-6oMAhJH",
    title: "SEBI Grade A — Paper 2 crash-course playlist",
    examSlugs: ["sebi-grade-a"],
    publisher: "Anuj Jindal",
    duration: "Multi-video course playlist",
    description: "SEBI Grade A Paper 2 crash-course classes. Use as a cross-subject revision layer across the General Stream.",
    sourceUrl: "https://www.youtube.com/playlist?list=PL0oZLcCMn5NMLuOubbSmIVDhd-6oMAhJH",
    tags: ["SEBI Grade A", "Paper 2", "General Stream", "crash course"],
    topicKeywords: ["commerce and accountancy", "management", "finance", "costing", "companies act", "economics"],
    language: "English",
    videoType: "exam-practice",
    coverage: "Broad Paper 2 crash-course playlist. Revision resource only; it does not replace full concept lessons or current legal/regulatory updates for all six subjects."
  },
  {
    id: "PL5Eyazk6CS3ZzsVinEGGpXYAB3sjpz0sD",
    title: "SEBI Grade A — Commerce & Accountancy revision series",
    examSlugs: ["sebi-grade-a"],
    publisher: "EduTap · Regulatory Bodies Examinations",
    duration: "Multi-video revision playlist",
    description: "Commerce and Accountancy marathon/revision classes, useful after the full concept sequence.",
    sourceUrl: "https://www.youtube.com/playlist?list=PL5Eyazk6CS3ZzsVinEGGpXYAB3sjpz0sD",
    tags: ["SEBI Grade A", "Commerce", "Accountancy", "revision"],
    topicKeywords: ["commerce and accountancy", "accounting and financial statements", "corporate accounting", "accounting standards"],
    language: "English",
    videoType: "exam-practice",
    coverage: "Revision and marathon support; do not use as the sole first-time teaching resource."
  },
  {
    id: "PLmKwZ83G-3jUvKtPuaaGsFjQ0t2MV6DpQ",
    title: "SEBI Grade A — Quantitative Aptitude practice playlist",
    examSlugs: ["sebi-grade-a"],
    publisher: "YouTube topic playlist",
    duration: "Multi-video practice playlist",
    description: "SEBI-focused Quantitative Aptitude question practice. Use after learning arithmetic, data interpretation and calculation methods.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLmKwZ83G-3jUvKtPuaaGsFjQ0t2MV6DpQ",
    tags: ["SEBI Grade A", "Quantitative Aptitude", "Paper 1", "practice"],
    topicKeywords: ["quantitative aptitude", "quant", "data interpretation", "arithmetic"],
    language: "Hindi",
    videoType: "exam-practice",
    coverage: "Practice-focused playlist; supplement with complete foundation lessons for every quantitative topic in the syllabus."
  },
  {
    id: "PLmKwZ83G-3jVTjCXM-5zxf5y3rvXL1uun",
    title: "SEBI Grade A — Reasoning Ability practice playlist",
    examSlugs: ["sebi-grade-a"],
    publisher: "YouTube topic playlist",
    duration: "Multi-video practice playlist",
    description: "SEBI-focused Reasoning Ability question practice and lecture sequence.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLmKwZ83G-3jVTjCXM-5zxf5y3rvXL1uun",
    tags: ["SEBI Grade A", "Reasoning Ability", "Paper 1", "practice"],
    topicKeywords: ["reasoning ability", "reasoning", "logical reasoning", "puzzles", "seating arrangement"],
    language: "Hindi",
    videoType: "exam-practice",
    coverage: "Practice-focused playlist; use topic notes and foundation teaching for all reasoning types before relying on timed sets."
  },
  {
    id: "PL5Eyazk6CS3ZLUQZMqWJF2noLerFILhKq",
    title: "SEBI Grade A — A to Z preparation playlist",
    examSlugs: ["sebi-grade-a"],
    publisher: "EduTap · Regulatory Bodies Examinations",
    duration: "Multi-video exam playlist",
    description: "SEBI Grade A A-to-Z series spanning exam orientation and subject preparation. This is an index/support playlist, not a substitute for subject-wise full courses.",
    sourceUrl: "https://www.youtube.com/playlist?list=PL5Eyazk6CS3ZLUQZMqWJF2noLerFILhKq",
    tags: ["SEBI Grade A", "A to Z", "exam preparation", "Paper 1", "Paper 2"],
    topicKeywords: ["quantitative aptitude", "reasoning ability", "english language", "general awareness", "commerce and accountancy", "management", "finance", "costing", "companies act", "economics"],
    language: "English",
    videoType: "foundation",
    coverage: "Exam-wide navigation and preparation series. Topic completeness must be confirmed from the dedicated subject playlists and syllabus checklist."
  },

  // NABARD Grade A — dedicated full-syllabus ARD and ESI playlists plus
  // current-affairs and exam-wide support. Static lectures are paired with
  // current official data/schemes in the written material.
  {
    id: "PL6UO8P0F6ELUTnrcshRSaA8JufD3fsEju",
    title: "NABARD Grade A — C4S ARD Full Syllabus Playlist (40 Free Classes)",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "Multi-video chapter playlist",
    description: "C4S publishes 40 free ARD classes mapped to the official NABARD syllabus sequence, with chapter lessons, MCQs, topic-wise PYQs and daily discussions.",
    sourceUrl: "https://www.youtube.com/playlist?list=PL6UO8P0F6ELUTnrcshRSaA8JufD3fsEju",
    tags: ["NABARD Grade A", "ARD", "Agriculture", "Rural Development", "full syllabus"],
    topicKeywords: ["agriculture and rural development", "agronomy and crop production", "seeds and agricultural meteorology", "soil and water conservation", "irrigation and water resources", "farm engineering and storage", "plantation and horticulture", "animal husbandry and livestock", "fisheries and aquaculture", "forestry and forest management", "agricultural extension", "rural development"],
    language: "English",
    videoType: "concept",
    coverage: "The 40-class collection spans the official ARD sections, but the format varies: some sections have full concept lessons while others are represented by daily discussions or PYQ/MCQ sessions. Use the individual mapped classes and syllabus checklist; do not assume every subtopic has a full lecture."
  },
  {
    id: "PLHV4yNWrOkojqUmaRxC5KArbH_1ms8QM2",
    title: "NABARD Grade A — ESI free course playlist",
    examSlugs: ["nabard-grade-a"],
    publisher: "YouTube ESI course playlist",
    duration: "Multi-video course playlist",
    description: "Structured ESI course sequence, including introduction to the syllabus, Indian economy and economic/social issues.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLHV4yNWrOkojqUmaRxC5KArbH_1ms8QM2",
    tags: ["NABARD Grade A", "ESI", "Economic and Social Issues", "course"],
    topicKeywords: [ "economic and social issues", "indian economy", "economic issues", "social issues", "poverty", "employment", "inflation", "financial inclusion", "rural economy and livelihoods", "rural economy", "rural backwardness", "rural workforce", "occupational structure", "rural labour", "handloom", "rural development programmes", "panchayati raj", "mgnrega", "nrlm", "social structure", "demographic trends", "urbanisation", "migration", "population growth", "population policy", "poverty measurement", "poverty alleviation programmes", "employment generation", "industrial policy", "labour policy", "globalisation", "privatisation", "economic reforms", "rural and urban poverty", "social movements", "positive discrimination", "human development index", "health infrastructure", "education policy", "concept and characteristics of rural areas", "farmers", "agricultural labourers", "artisans", "handicrafts", "traders", "forest dwellers", "rural non farm sector", "gender issues", "joint family system", "social infrastructure", "sc st obc issues", "social and demographic features", "structural and institutional features", "economic underdevelopment", "opening up of the economy", "industrial performance", "regional imbalances in industrial development", "public sector enterprises"],
    language: "English",
    videoType: "concept",
    coverage: "Static ESI course playlist. Supplement with current Budget, Economic Survey, government schemes, reports, indices and current affairs for the exam year."
  },
  {
    id: "PL5Eyazk6CS3Y-Q3zjrYZ9EjnZ8i44Fm_e",
    title: "NABARD Grade A — A to Z exam preparation playlist",
    examSlugs: ["nabard-grade-a"],
    publisher: "EduTap · Regulatory Bodies Examinations",
    duration: "Multi-video exam playlist",
    description: "Exam-wide A-to-Z preparation series for NABARD Grade A, linking ARD, ESI, General Awareness and preparation guidance.",
    sourceUrl: "https://www.youtube.com/playlist?list=PL5Eyazk6CS3Y-Q3zjrYZ9EjnZ8i44Fm_e",
    tags: ["NABARD Grade A", "A to Z", "ARD", "ESI", "General Awareness"],
    topicKeywords: ["agriculture and rural development", "economic and social issues", "general awareness", "current affairs"],
    language: "English",
    videoType: "foundation",
    coverage: "Exam-wide index and preparation series. Use the dedicated ARD and ESI playlists for teaching; use current official sources for changing schemes, statistics and reports."
  },
  {
    id: "PLMvWFa1k8weo",
    title: "NABARD Grade A — General Awareness and current-affairs playlist",
    examSlugs: ["nabard-grade-a"],
    publisher: "EduTap · Regulatory Bodies Examinations",
    duration: "Multi-video current-affairs playlist",
    description: "NABARD/RBI General Awareness marathon and current-affairs classes.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLMvWFa1k8weo",
    tags: ["NABARD Grade A", "General Awareness", "current affairs", "monthly revision"],
    topicKeywords: ["general awareness", "current affairs", "government schemes", "reports and indices", "agriculture current affairs", "rural development current affairs"],
    language: "English",
    videoType: "current-update",
    coverage: "Current-affairs support playlist. Organise monthly sessions by exam year and verify every scheme, report, index and statistic against its original official source."
  },
  {
    id: "1CoNjKPDICw",
    title: "NABARD Grade A — Agriculture & Rural Development full-topic classes",
    examSlugs: ["nabard-grade-a"],
    publisher: "YouTube topic lecture",
    duration: "Long-form lecture",
    description: "Recent ARD class promoted as covering important Agriculture and Rural Development topics for Phase I and Phase II.",
    sourceUrl: "https://www.youtube.com/watch?v=1CoNjKPDICw",
    tags: ["NABARD Grade A", "ARD", "agriculture", "rural development"],
    topicKeywords: ["agriculture and rural development", "agronomy and crop production", "animal husbandry and livestock", "irrigation and water resources", "rural development"],
    language: "English",
    videoType: "concept",
    coverage: "Broad ARD class, not verified as a complete replacement for the full topic playlist. Use it as supplementary coverage only."
  },
  {
    id: "A1iCZ9mxO40",
    title: "NABARD Grade A 2026 — ARD 15-session preparation series",
    examSlugs: ["nabard-grade-a"],
    publisher: "YouTube topic series",
    duration: "15-session programme",
    description: "A 15-session ARD preparation programme designed to cover the majority of important agriculture and rural-development topics.",
    sourceUrl: "https://www.youtube.com/watch?v=A1iCZ9mxO40",
    tags: ["NABARD Grade A", "ARD", "15 sessions", "preparation"],
    topicKeywords: ["agriculture and rural development", "agronomy and crop production", "soil and water conservation", "animal husbandry and livestock", "rural development"],
    language: "English",
    videoType: "concept",
    coverage: "Covers the majority of important ARD topics, not necessarily every syllabus line. Keep the full-syllabus playlist and written checklist as the completion standard."
  },
  {
    id: "PL4t_secZTPn59VVBODG4IuLzLZ21IRwCZ",
    title: "NABARD Grade A — Reasoning Ability classes",
    examSlugs: ["nabard-grade-a"],
    publisher: "Adda247",
    duration: "Multi-video playlist",
    description: "Reasoning topic practice playlist referenced in a NABARD Grade A preparation session.",
    sourceUrl: "https://www.youtube.com/playlist?list=PL4t_secZTPn59VVBODG4IuLzLZ21IRwCZ",
    tags: ["NABARD Grade A", "Reasoning", "Phase 1"],
    topicKeywords: [ "reasoning ability", "reasoning", "logical reasoning", "puzzles", "seating arrangement", "error spotting", "sentence improvement", "fillers"],
    language: "Hindi",
    videoType: "exam-practice",
    coverage: "Practice playlist; verify that every syllabus topic has a concept lesson and sufficient practice before marking complete."
  },
  {
    id: "PL91_aCpmpP5nZ15GB4NlJYS-Wj-Nm-Y34",
    title: "NABARD Grade A & B — exam preparation classes",
    examSlugs: ["nabard-grade-a"],
    publisher: "YouTube exam preparation channel",
    duration: "Multi-video playlist",
    description: "NABARD Grade A and B exam-preparation playlist with subject-wise classes and guidance.",
    sourceUrl: "https://www.youtube.com/playlist?list=PL91_aCpmpP5nZ15GB4NlJYS-Wj-Nm-Y34",
    tags: ["NABARD Grade A", "Phase 1", "Phase 2", "exam preparation"],
    topicKeywords: ["quantitative aptitude", "reasoning ability", "english language", "general awareness", "economic and social issues", "agriculture and rural development"],
    language: "English",
    videoType: "foundation",
    coverage: "Broad exam playlist, not independently verified as a complete course for each listed subject. Use dedicated subject resources and the syllabus checklist to identify gaps."
  },


  {
    id: "PLE9WfizlEQXLap59tChZnMi47rgL9fMx0",
    title: "SEBI Grade A — Companies Act 2013 section-wise lectures",
    examSlugs: ["sebi-grade-a"],
    publisher: "YouTube section-wise lecture series",
    duration: "Multi-video chapter playlist",
    description: "Section-wise Companies Act, 2013 lecture sequence identified for SEBI Grade A preparation.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLE9WfizlEQXLap59tChZnMi47rgL9fMx0",
    tags: ["SEBI Grade A", "Companies Act 2013", "company law", "section wise"],
    topicKeywords: [ "companies act", "companies act 2013", "company law", "corporate governance", "prospectus", "allotment of securities", "share capital and debentures", "dividend", "audit and auditors", "appointment of directors", "board meetings", "meetings of board and its powers", "nclt", "nclat"],
    language: "English",
    videoType: "concept",
    coverage: "Section-wise lecture sequence. Confirm coverage of the exact SEBI-notified chapters—prospectus/allotment, share capital/debentures, dividend, audit, directors, board meetings and NCLT/NCLAT—and use current bare-act amendments."
  },
  {
    id: "PL4t_secZTPn4I4x3uWVTYsRK8_Xf2n3j-",
    title: "SEBI Grade A — Economics classes",
    examSlugs: ["sebi-grade-a"],
    publisher: "Amanjyot · YouTube playlist",
    duration: "Multi-video topic playlist",
    description: "SEBI General Stream Economics class sequence covering core economics concepts.",
    sourceUrl: "https://www.youtube.com/playlist?list=PL4t_secZTPn4I4x3uWVTYsRK8_Xf2n3j-",
    tags: ["SEBI Grade A", "Economics", "General Stream", "Paper 2"],
    topicKeywords: [ "microeconomics", "macroeconomics", "national income", "consumption function", "investment function", "multiplier", "accelerator", "monetary policy", "fiscal policy", "production and costs", "cost curves", "foreign exchange", "exchange rates", "balance of payments", "public finance", "direct taxes", "indirect taxes", "gst", "non tax revenue", "consumer price index", "cpi", "wholesale price index", "wpi", "direct and indirect taxes", "inflation trends", "inflation consequences and remedies", "union budget", "economic survey", "public finance estimates", "inflation estimates"],
    language: "English",
    videoType: "concept",
    coverage: "Dedicated Economics class playlist. Verify every micro/macro topic against the syllabus and supplement dated macroeconomic data and policy changes."
  },
  {
    id: "PLbNPrri7UH-s",
    title: "NABARD Grade A — Computer Knowledge topic playlist",
    examSlugs: ["nabard-grade-a"],
    publisher: "Chapterss",
    duration: "5-video playlist",
    description: "Short topic playlist for Computer Knowledge, including fundamentals and exam-oriented question practice.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLbNPrri7UH-s",
    tags: ["NABARD Grade A", "Computer Knowledge", "Phase 1"],
    topicKeywords: ["computer knowledge", "computer fundamentals", "hardware", "software", "operating systems", "cybersecurity"],
    language: "English",
    videoType: "concept",
    coverage: "Five-video playlist is a compact starter, not full coverage of every computer syllabus item. Supplement networking, internet, office applications, databases and cybersecurity with additional lessons and practice."
  },
  {
    id: "PLiTWLl37st6VpeNLjlsz1JDyed67gsryN",
    title: "NABARD Grade A — Computer Knowledge full lecture playlist",
    examSlugs: ["nabard-grade-a"],
    publisher: "Vivek Pandey · Regulatory Bodies & SO",
    duration: "Long-form multi-video playlist",
    description: "NABARD Grade A Computer Knowledge classes, with a longer lecture sequence.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLiTWLl37st6VpeNLjlsz1JDyed67gsryN",
    tags: ["NABARD Grade A", "Computer Knowledge", "Phase 1"],
    topicKeywords: ["computer knowledge", "computer fundamentals", "hardware", "software", "operating systems", "networks", "internet", "cybersecurity", "office applications"],
    language: "English",
    videoType: "concept",
    coverage: "Long-form computer lecture playlist. Audit the actual chapter list against fundamentals, hardware/software, OS, networking, internet, security and office tools before marking the topic complete."
  },
  {
    id: "KYsCPcER5I4",
    title: "NABARD Grade A — Decision Making one-shot",
    examSlugs: ["nabard-grade-a"],
    publisher: "YouTube exam-practice lecture",
    duration: "One-shot lecture",
    description: "NABARD Grade A Phase 1 Decision Making session advertised as complete coverage for the qualifying section.",
    sourceUrl: "https://www.youtube.com/watch?v=KYsCPcER5I4",
    tags: ["NABARD Grade A", "Decision Making", "Phase 1", "exam practice"],
    topicKeywords: ["decision making", "situational judgement", "prioritisation", "resource allocation", "ethical choices"],
    language: "English",
    videoType: "exam-practice",
    coverage: "One-shot revision and question practice. Pair with concept notes on ethical choices, prioritisation, resource allocation and administrative judgement."
  },


  // Additional deep-dive sequences found during the syllabus gap audit.
  {
    id: "PLiTWLl37st6Wg7AG80-TGbWEYMg7_6uLD",
    title: "SEBI Grade A — Management full lecture playlist",
    examSlugs: ["sebi-grade-a"],
    publisher: "Amanjyot",
    duration: "Multi-video subject course",
    description: "Dedicated SEBI Grade A Management classes covering leadership, communication, motivation and human-resource development.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLiTWLl37st6Wg7AG80-TGbWEYMg7_6uLD",
    tags: ["SEBI Grade A", "Management", "HRD", "Leadership", "Paper 2"],
    topicKeywords: [ "management principles", "management and leadership", "human resource development", "human resource and organisational behaviour", "motivation", "communication", "organisational behaviour", "nature and scope of management", "management processes", "planning", "organising", "staffing", "directing", "controlling", "managerial roles", "leadership styles", "leadership theories", "recruitment", "training", "performance appraisal", "motivation theories", "morale", "incentives", "organisational culture", "concept and goals of human resource development", "channels of communication", "barriers to communication", "information technology in hr", "management and leadership styles", "successful leader versus effective leader", "role of a manager", "concept and goals of hr development", "role of information technology", "styles and theories", "concept and goals of hrd"],
    language: "English",
    videoType: "concept",
    coverage: "Dedicated subject playlist. Check all listed chapters against the notification, including planning, organising, staffing, directing, controlling, motivation theories, morale, incentives, communication and organisational behaviour."
  },
  {
    id: "PLJBHjotgyAUqdCZ6gSWJdmUCNYdz4PgqX",
    title: "SEBI Grade A — Management topic classes and MCQs",
    examSlugs: ["sebi-grade-a"],
    publisher: "Abhipedia",
    duration: "Multi-video subject playlist",
    description: "Management topic lectures and exam-oriented questions, including motivation and communication.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLJBHjotgyAUqdCZ6gSWJdmUCNYdz4PgqX",
    tags: ["SEBI Grade A", "Management", "MCQ", "Paper 2"],
    topicKeywords: ["management principles", "management and leadership", "human resource development", "human resource and organisational behaviour", "motivation", "communication"],
    language: "English",
    videoType: "exam-practice",
    coverage: "Supplementary topic classes and MCQs; use after the full Management concept sequence."
  },
  {
    id: "PLUkh9m2BorqnDenjSLZ2DHIXrdxoN4Bn_",
    title: "SEBI Grade A — Corporate Finance full course",
    examSlugs: ["sebi-grade-a"],
    publisher: "Aswath Damodaran · NYU Stern",
    duration: "37-session course playlist",
    description: "University-level corporate finance course covering core financial decisions, valuation and cost of capital.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLUkh9m2BorqnDenjSLZ2DHIXrdxoN4Bn_",
    tags: ["SEBI Grade A", "Finance", "Corporate Finance", "Valuation"],
    topicKeywords: [ "finance", "corporate finance", "corporate finance and valuation", "capital budgeting", "cost of capital", "capital structure", "working capital", "valuation", "time value of money", "risk and return", "working capital management", "financial leverage"],
    language: "English",
    videoType: "concept",
    coverage: "Detailed corporate-finance foundation. It is not a SEBI-specific course; supplement financial markets, regulators, public finance, inclusion, derivatives and India-specific syllabus points separately."
  },
  {
    id: "PL5Eyazk6CS3aSjHp0Dh0TnljalAOlg1Z7",
    title: "SEBI Grade A — Costing full topic playlist",
    examSlugs: ["sebi-grade-a"],
    publisher: "EduTap · Regulatory Bodies Examinations",
    duration: "Multi-video subject playlist",
    description: "SEBI-focused Costing lectures, syllabus and revision classes.",
    sourceUrl: "https://www.youtube.com/playlist?list=PL5Eyazk6CS3aSjHp0Dh0TnljalAOlg1Z7",
    tags: ["SEBI Grade A", "Costing", "Cost Accounting", "Paper 2"],
    topicKeywords: [ "costing", "cost accounting", "cost and management accounting", "cost accounting and decision tools", "standard costing", "marginal costing", "budgets", "budgetary control", "job costing", "batch costing", "contract costing", "cost concepts", "cost classification", "cost behaviour", "cost control", "decision making", "introduction to cost accounting", "cost decisions", "cost classification and behaviour", "cost control and decisions", "introduction to cost and management accounting", "kaizen costing", "5s", "cellular manufacturing", "one piece flow"],
    language: "English",
    videoType: "concept",
    coverage: "Dedicated SEBI Costing sequence. Verify methods of costing, standard/marginal costing, budgets and budgetary control; add separate lessons for lean systems, JIT, Kaizen, 5S, TPM, Six Sigma and BPR if not present in the playlist."
  },
  {
    id: "PLM8FLds3m9Jmr061NeTG0vsSnJiwNQ86T",
    title: "SEBI Grade A — Commerce & Accountancy topic lectures",
    examSlugs: ["sebi-grade-a"],
    publisher: "NPS Grade B and SEBI Grade A",
    duration: "Multi-video topic playlist",
    description: "Subject-specific Commerce and Accountancy classes including financial statement analysis and cash-flow topics.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLM8FLds3m9Jmr061NeTG0vsSnJiwNQ86T",
    tags: ["SEBI Grade A", "Commerce", "Accountancy", "Financial Statements"],
    topicKeywords: [ "commerce and accountancy", "accounting and financial statements", "accounting standards and reporting", "cash flow", "fund flow", "ratio analysis", "corporate accounting", "share capital transactions", "accounting as a financial information system", "accounting principles and concepts", "balance sheet", "statement of profit and loss", "company final accounts", "cash flow statements", "fund flow statements", "liquidity ratios", "solvency ratios", "activity ratios", "profitability ratios", "bonus shares", "rights shares", "employee stock options", "buy-back of securities", "financial statement analysis", "issue of bonus and right shares", "right shares"],
    language: "English",
    videoType: "concept",
    coverage: "Topic-wise supplementary sequence. Cross-check all accounting standards, company accounts, share transactions and cash/fund-flow coverage against the complete notification."
  },
  {
    id: "PLwW4X2V1pV_2aaObCahSB6vbDQLA_DFdM",
    title: "NABARD Grade A — Rural banking and financial institutions",
    examSlugs: ["nabard-grade-a"],
    publisher: "Agriculture RS Rajput",
    duration: "Multi-video ESI and ARD playlist",
    description: "NABARD-oriented rural banking and financial-institution lectures, including rural credit and institutional finance.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLwW4X2V1pV_2aaObCahSB6vbDQLA_DFdM",
    tags: ["NABARD Grade A", "ESI", "ARD", "Rural Credit", "Financial Inclusion"],
    topicKeywords: [ "agricultural credit and rural institutions", "agricultural finance and rural credit", "rural financial inclusion", "agricultural credit", "rural institutions", "rural banking", "financial inclusion", "cooperative credit", "pacs", "nabard refinance", "kisan credit card", "rrbs", "self help groups", "crop loans", "kcc", "regional rural banks", "primary agricultural credit societies", "cooperative credit structure", "fpo finance", "farmer producer organisations", "joint liability groups", "jlgs", "shgs", "microfinance", "financial literacy", "last mile delivery", "institutional rural credit", "non institutional rural credit", "agricultural finance", "banking and financial-sector reforms", "imf", "world bank", "cooperatives", "fpos", "rural development institutions"],
    language: "English",
    videoType: "concept",
    coverage: "Dedicated rural banking and financial-institutions teaching sequence. Pair with updated NABARD/RBI rules, current schemes and official data."
  },
  {
    id: "PLQJqjSXvpcl2h9B8puzYMgWX3PRYc2sO7",
    title: "NABARD Grade A — ARD chapter-wise full class series",
    examSlugs: ["nabard-grade-a"],
    publisher: "WishWise Classes",
    duration: "Multi-video chapter course",
    description: "Chapter-wise Agriculture and Rural Development series with classes on ecology, climate change and forestry alongside core ARD topics.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLQJqjSXvpcl2h9B8puzYMgWX3PRYc2sO7",
    tags: ["NABARD Grade A", "ARD", "Forestry", "Ecology", "Climate Change"],
    topicKeywords: [ "agriculture and rural development", "ecology and climate change", "forestry and forest management", "forestry and natural resources", "soil and water conservation", "agronomy and crop production", "animal husbandry and livestock", "fisheries and aquaculture", "plantation and horticulture", "agricultural extension", "silviculture", "forest mensuration", "forest management", "forest economics", "social forestry", "agroforestry", "joint forest management", "forest policy", "forest legislation", "india state of forest report", "climate change", "watershed development and sustainable management"],
    language: "English",
    videoType: "concept",
    coverage: "Chapter-wise ARD teaching sequence. Verify each chapter and subtopic against the current syllabus; use the separate full-syllabus ARD playlist as the primary course index."
  },
  {
    id: "YRhHY876In4",
    title: "NABARD Grade A — Forestry, Ecology and Climate Change",
    examSlugs: ["nabard-grade-a", "rbi-grade-b"],
    publisher: "NABARD Grade A 2026 Complete ARD Free Classes",
    duration: "Long-form topic lecture",
    description: "Dedicated ARD class on forestry, ecology and climate change.",
    sourceUrl: "https://www.youtube.com/watch?v=YRhHY876In4",
    tags: ["NABARD Grade A", "ARD", "Forestry", "Ecology", "Climate Change"],
    topicKeywords: [ "ecology and climate change", "forestry and forest management", "forestry and natural resources", "agroforestry", "biodiversity", "climate change", "ecology", "natural resources", "sustainable resource management", "greenhouse gases", "climate analysis", "adaptation and mitigation", "climate impacts on agriculture", "carbon credits", "ipcc", "unfccc", "cop meetings", "climate finance", "napcc", "sapcc", "adaptation versus mitigation", "climate change adaptation", "climate change mitigation", "impacts on agriculture and rural livelihoods"],
    language: "English",
    videoType: "concept",
    coverage: "Topic-specific class. Supplement forest policy/legislation, silviculture, social forestry, joint forest management, IPCC/UNFCCC, climate finance and India commitments where not covered."
  },
  {
    id: "Y4NxGiKW10M",
    title: "NABARD Grade A — Fisheries and Agricultural Economics",
    examSlugs: ["nabard-grade-a"],
    publisher: "EduTap · Regulatory Bodies Examinations",
    duration: "Long-form topic lecture",
    description: "ARD class in the 2026 free-classes series covering fisheries and agricultural economics.",
    sourceUrl: "https://www.youtube.com/watch?v=Y4NxGiKW10M",
    tags: ["NABARD Grade A", "ARD", "Fisheries", "Agricultural Economics"],
    topicKeywords: [ "fisheries and allied activities", "fisheries and aquaculture", "agricultural economics and marketing", "agricultural marketing", "aquaculture", "freshwater fisheries", "brackish water fisheries", "marine fisheries", "fisheries resources", "fisheries management", "agricultural finance"],
    language: "English",
    videoType: "concept",
    coverage: "Combined fisheries and agricultural-economics class. Use the separate fish-culture and MSP/marketing lessons for deeper coverage of individual subtopics."
  },
  {
    id: "GatjlYasnR0",
    title: "NABARD Grade A — Agricultural Extension and Rural Development",
    examSlugs: ["nabard-grade-a"],
    publisher: "NABARD Grade A 2026 Complete ARD Free Classes",
    duration: "Long-form topic lecture",
    description: "ARD free-class lesson covering agricultural extension and rural development.",
    sourceUrl: "https://www.youtube.com/watch?v=GatjlYasnR0",
    tags: ["NABARD Grade A", "ARD", "Agricultural Extension", "Rural Development"],
    topicKeywords: [ "agricultural extension", "agricultural extension and technology", "rural development", "panchayati raj", "rural programmes", "kvks", "extension methods", "methods and delivery systems", "evaluation of extension programmes", "agricultural research", "mgnrega", "nrlm", "rural drinking water programmes", "swachh bharat", "rural housing"],
    language: "English",
    videoType: "concept",
    coverage: "Topic-specific extension and rural-development class. Check KVK functions, extension methods/evaluation, Panchayati Raj, MGNREGA, NRLM and rural programmes individually."
  },
  {
    id: "0rcMIcVpdSc",
    title: "NABARD Grade A — Complete ARD preparation overview and course",
    examSlugs: ["nabard-grade-a"],
    publisher: "YouTube ARD course",
    duration: "Long-form course overview",
    description: "Recently published free ARD preparation course introduction. Use it to navigate the full chapter sequence.",
    sourceUrl: "https://www.youtube.com/watch?v=0rcMIcVpdSc",
    tags: ["NABARD Grade A", "ARD", "Full Course", "Course Overview"],
    topicKeywords: ["agriculture and rural development", "agronomy and crop production", "animal husbandry and livestock", "fisheries and aquaculture", "forestry and forest management", "irrigation and water resources", "soil and water conservation", "agricultural extension", "horticulture"],
    language: "English",
    videoType: "foundation",
    coverage: "Course overview only; do not treat this single video as the complete ARD course. Follow its chapter links and verify every syllabus item."
  },
  {
    id: "PLdY8bBoNgvOwN8BvZA34DT4W9ud-lNV3N",
    title: "NABARD Grade A — Natural Resource Management and climate-smart agriculture",
    examSlugs: ["nabard-grade-a"],
    publisher: "Natural Resource Management lecture series",
    duration: "Multi-video subject playlist",
    description: "Topic-focused videos on natural-resource management, water-sensitive planning and climate-smart agriculture.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLdY8bBoNgvOwN8BvZA34DT4W9ud-lNV3N",
    tags: ["NABARD Grade A", "ARD", "Natural Resource Management", "Climate Smart Agriculture"],
    topicKeywords: [ "soil and water conservation", "soil and water resources", "ecology and climate change", "climate-resilient and sustainable agriculture", "precision and sustainable farming", "watershed management", "natural resources", "precision farming", "system of crop intensification", "organic farming", "climate resilient practices", "sustainable agriculture", "adaptation strategies", "disaster resilience"],
    language: "English",
    videoType: "concept",
    coverage: "Supplementary natural-resource series; it is not an exam-specific full ARD course. Use it for relevant concepts and cross-check the remaining syllabus."
  },
  {
    id: "wPkIHDF5bvU",
    title: "SEBI Grade A — Descriptive English: Precis Writing",
    examSlugs: ["sebi-grade-a"],
    publisher: "EduTap — Regulatory Bodies Examinations",
    duration: "Focused lesson",
    description: "Exam-specific guidance on the SEBI Grade A Phase II descriptive-English précis task.",
    sourceUrl: "https://www.youtube.com/watch?v=wPkIHDF5bvU",
    tags: ["SEBI Grade A", "Descriptive English", "Precis Writing", "Phase II"],
    topicKeywords: ["descriptive english writing", "precis writing", "précis writing", "comprehension"],
    language: "English",
    videoType: "concept",
    coverage: "Focused précis-writing strategy. Pair with timed practice and separate essay and reading-comprehension lessons; this is not the full descriptive-English course."
  },
  {
    id: "0yQnHDCVGVk",
    title: "SEBI Grade A — Descriptive English: Essay Writing",
    examSlugs: ["sebi-grade-a"],
    publisher: "EduTap — Regulatory Bodies Examinations",
    duration: "Focused lesson",
    description: "Exam-specific guidance on essay writing for SEBI Grade A Phase II.",
    sourceUrl: "https://www.youtube.com/watch?v=0yQnHDCVGVk",
    tags: ["SEBI Grade A", "Descriptive English", "Essay Writing", "Phase II"],
    topicKeywords: ["descriptive english writing", "essay writing"],
    language: "English",
    videoType: "concept",
    coverage: "Focused essay-writing strategy. Pair with précis and reading-comprehension lessons plus timed writing practice."
  },
  {
    id: "BO9K6_O1Bs8",
    title: "SEBI Grade A — Descriptive English full-length practice marathon",
    examSlugs: ["sebi-grade-a"],
    publisher: "EduTap — Regulatory Bodies Examinations",
    duration: "Practice marathon",
    description: "Full-length descriptive-English practice covering essay, précis and reading comprehension.",
    sourceUrl: "https://www.youtube.com/watch?v=BO9K6_O1Bs8",
    tags: ["SEBI Grade A", "Descriptive English", "Essay", "Precis", "Reading Comprehension"],
    topicKeywords: ["descriptive english writing", "essay writing", "precis writing", "reading comprehension", "comprehension"],
    language: "English",
    videoType: "exam-practice",
    coverage: "Integrated exam-pattern practice across essay, précis and reading comprehension. Use after learning each format; not a replacement for foundational instruction."
  },
  {
    id: "YE7DtrKnSFE",
    title: "NABARD Grade A — Descriptive English: Precis Writing",
    examSlugs: ["nabard-grade-a"],
    publisher: "EduTap — Regulatory Bodies Examinations",
    duration: "Focused lesson",
    description: "NABARD Phase II lesson explaining how to write a précis for the descriptive-English paper.",
    sourceUrl: "https://www.youtube.com/watch?v=YE7DtrKnSFE",
    tags: ["NABARD Grade A", "Descriptive English", "Precis Writing", "Phase II"],
    topicKeywords: ["descriptive english writing", "precis writing", "précis writing", "comprehension"],
    language: "English",
    videoType: "concept",
    coverage: "Focused NABARD précis-writing lesson. Pair with separate essay and letter-writing lessons and timed practice."
  },
  {
    id: "3_yaBk3_CR4",
    title: "NABARD Grade A — Descriptive English: Letter Writing",
    examSlugs: ["nabard-grade-a"],
    publisher: "EduTap — Regulatory Bodies Examinations",
    duration: "Focused lesson",
    description: "NABARD Grade A descriptive-English lesson on formal letter writing.",
    sourceUrl: "https://www.youtube.com/watch?v=3_yaBk3_CR4",
    tags: ["NABARD Grade A", "Descriptive English", "Letter Writing", "Phase II"],
    topicKeywords: ["descriptive english writing", "letter writing", "business correspondence", "drafting"],
    language: "English",
    videoType: "concept",
    coverage: "Focused formal-letter lesson. Pair with essay, précis and comprehension lessons; check the latest exam format before practice."
  },
  {
    id: "jQPJ5wi7db8",
    title: "Primary and Secondary Market for RBI Grade B and SEBI Grade A",
    examSlugs: ["sebi-grade-a", "rbi-grade-b"],
    publisher: "EPFO & Regulatory Bodies · Testbook",
    duration: "43 minutes",
    description: "A dedicated lecture on primary and secondary securities markets for regulatory-exam preparation.",
    sourceUrl: "https://www.youtube.com/watch?v=jQPJ5wi7db8",
    tags: ["SEBI Grade A", "primary market", "secondary market", "securities market"],
    topicKeywords: ["primary and secondary markets", "ipo book building listing trading settlement", "primary market", "secondary market"],
    language: "Hindi",
    videoType: "concept",
    coverage: "A focused 43-minute lecture on primary and secondary markets. Use the SEBI topic notes for finer distinctions, current issue rules, clearing and settlement updates."
  },
  {
    id: "jIYRZQenjFE",
    title: "SEBI Grade A — Primary Market: Theory, PYQs and MCQs",
    examSlugs: ["sebi-grade-a"],
    publisher: "EduAastra",
    duration: "16 minutes",
    description: "A SEBI Grade A General Awareness course chapter dedicated to the primary market.",
    sourceUrl: "https://www.youtube.com/watch?v=jIYRZQenjFE",
    tags: ["SEBI Grade A", "primary market", "IPO", "PYQs", "MCQs"],
    topicKeywords: ["primary and secondary markets", "primary market", "ipo book building", "ipo"],
    language: "Hindi",
    videoType: "exam-practice",
    coverage: "Short course chapter on the primary market with theory and practice. It is a supplement, not a complete treatment of all issue regulations and settlement procedures."
  },
  {
    id: "XYu08wfWJQ0",
    title: "SEBI Grade A — Secondary Market and Stock Market Indices",
    examSlugs: ["sebi-grade-a"],
    publisher: "EduAastra",
    duration: "18 minutes",
    description: "A SEBI Grade A General Awareness course chapter on the secondary market and stock-market indices.",
    sourceUrl: "https://www.youtube.com/watch?v=XYu08wfWJQ0",
    tags: ["SEBI Grade A", "secondary market", "stock market indices"],
    topicKeywords: ["primary and secondary markets", "secondary market", "trading and settlement", "stock market indices"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused secondary-market and indices chapter. Pair with detailed notes on order types, clearing corporations, settlement and current market rules."
  },
  {
    id: "ql1OrGREI38",
    title: "SEBI Guidelines for Book Building Process",
    examSlugs: ["sebi-grade-a"],
    publisher: "Gulyani Classes",
    duration: "21 minutes",
    description: "A focused lecture on the book-building process and its regulatory context.",
    sourceUrl: "https://www.youtube.com/watch?v=ql1OrGREI38",
    tags: ["SEBI Grade A", "book building", "IPO", "price discovery"],
    topicKeywords: ["primary and secondary markets", "book building", "ipo book building"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Book-building-focused supplementary lesson. The upload is older; confirm all procedural and regulatory details against current SEBI ICDR regulations."
  },
  {
    id: "ij0_6z0ZT4o",
    title: "Address Investor Grievances with the SCORES 2.0 System",
    examSlugs: ["sebi-grade-a"],
    publisher: "BSE India",
    duration: "Investor education video",
    description: "Explains the SCORES 2.0 investor grievance process, including complaint filing, tracking and the review mechanism.",
    sourceUrl: "https://www.youtube.com/watch?v=ij0_6z0ZT4o",
    tags: ["SEBI Grade A", "SCORES 2.0", "investor protection", "grievance redressal"],
    topicKeywords: ["investor protection and grievance redressal", "scores", "grievance redressal"],
    language: "English",
    videoType: "concept",
    coverage: "Focused SCORES 2.0 process explainer. Use current SEBI instructions for the latest complaint categories, timelines and escalation rules."
  },
  {
    id: "o1Uju5rBtrw",
    title: "Investing Demystified — Intermediaries",
    examSlugs: ["sebi-grade-a"],
    publisher: "NSE India",
    duration: "Investor education video",
    description: "Shows how brokers, exchanges, clearing and settlement systems, depositories and DPs fit together in an investor trade.",
    sourceUrl: "https://www.youtube.com/watch?v=o1Uju5rBtrw",
    tags: ["SEBI Grade A", "market intermediaries", "brokers", "depositories", "clearing", "settlement"],
    topicKeywords: ["market intermediaries", "stock brokers", "depositories", "custodians", "investment advisers"],
    language: "English",
    videoType: "concept",
    coverage: "Concise market-infrastructure explainer covering accounts, order execution, clearing/settlement and depositories/DPs. Supplement with full SEBI registration and role-specific rules for merchant bankers, custodians and investment advisers."
  },
  {
    id: "PlEWl4nsnWQ",
    title: "Securities Markets — An Investor's Perspective | Level 1",
    examSlugs: ["sebi-grade-a", "rbi-grade-b"],
    publisher: "NSE India",
    duration: "Chapter-based investor education course",
    description: "A structured introductory course covering investment products, inflation, diversification, risk, compounding, SIPs, mutual funds and investor scams.",
    sourceUrl: "https://www.youtube.com/watch?v=PlEWl4nsnWQ",
    tags: ["SEBI Grade A", "securities markets", "mutual funds", "investment products", "investor awareness"],
    topicKeywords: ["mutual funds and investment products", "financial sector and markets", "investor protection and grievance redressal"],
    language: "English",
    videoType: "foundation",
    coverage: "Beginner investor-awareness course with chapters on investment products, mutual funds and scams. It is not a full SEBI Grade A Paper 2 course and does not replace product regulations or valuation theory."
  },
  {
    id: "PL6UO8P0F6ELXrOcnu-yhsg5zRJsexZaSa",
    title: "NABARD Grade A — Daily ARD Mains Discussions and PYQ Series",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure",
    duration: "Multi-video topic discussion playlist",
    description: "Fourteen days of ARD mains discussions followed by topic-wise previous-question analysis and application-focused discussions.",
    sourceUrl: "https://www.youtube.com/playlist?list=PL6UO8P0F6ELXrOcnu-yhsg5zRJsexZaSa",
    tags: ["NABARD Grade A", "ARD", "Phase II", "Mains", "PYQ analysis"],
    topicKeywords: ["agronomy and crop production", "soil and water conservation", "seeds and agricultural meteorology", "ecology and climate change", "agricultural economics and marketing",  "rural development institutions and programmes"],
    language: "English",
    videoType: "exam-practice",
    coverage: "Mains discussion and PYQ supplement. It is not a substitute for the complete chapter-wise ARD concept playlist; use it after learning the relevant topic."
  },
  {
    id: "3e3jbXStNrE",
    title: "NABARD Grade A — Introduction to Computer: Concepts and MCQs",
    examSlugs: ["nabard-grade-a"],
    publisher: "EduTap — Regulatory Bodies Examinations",
    duration: "Focused lesson",
    description: "Computer-awareness introduction with core concepts and exam-style practice.",
    sourceUrl: "https://www.youtube.com/watch?v=3e3jbXStNrE",
    tags: ["NABARD Grade A", "Computer Knowledge", "Computer Fundamentals"],
    topicKeywords: ["computer knowledge", "computer fundamentals", "hardware", "software"],
    language: "English",
    videoType: "concept",
    coverage: "Foundational computer lesson. Supplement with separate operating-system, networking, internet, office applications, database and cybersecurity classes."
  },
  {
    id: "wcoYFGgxWL8",
    title: "NABARD Grade A — Computer Hardware Concepts and MCQs",
    examSlugs: ["nabard-grade-a"],
    publisher: "EduTap — Regulatory Bodies Examinations",
    duration: "Focused lesson",
    description: "Hardware concepts with exam-style multiple-choice practice.",
    sourceUrl: "https://www.youtube.com/watch?v=wcoYFGgxWL8",
    tags: ["NABARD Grade A", "Computer Knowledge", "Hardware"],
    topicKeywords: ["computer knowledge", "hardware", "input output devices", "memory"],
    language: "English",
    videoType: "concept",
    coverage: "Hardware-focused class; pair with the fundamentals, software, OS and networking lessons."
  },
  {
    id: "-ZCEjgw6r8w",
    title: "Computer Awareness — Database Management Systems",
    examSlugs: ["nabard-grade-a"],
    publisher: "WishWise Classes",
    duration: "Focused lesson",
    description: "DBMS concepts for banking and NABARD computer-awareness preparation.",
    sourceUrl: "https://www.youtube.com/watch?v=-ZCEjgw6r8w",
    tags: ["NABARD Grade A", "Computer Knowledge", "DBMS", "Databases"],
    topicKeywords: ["computer knowledge", "database", "dbms", "software"],
    language: "English",
    videoType: "concept",
    coverage: "Dedicated database lesson covering DBMS fundamentals. Supplement with networking, office tools, operating systems and cybersecurity."
  },
  {
    id: "dPTG1l6eNds",
    title: "Computer Awareness — Cyber Security and Awareness",
    examSlugs: ["nabard-grade-a"],
    publisher: "WishWise Classes",
    duration: "Focused lesson",
    description: "Cybersecurity concepts and common online threats for banking and NABARD exams.",
    sourceUrl: "https://www.youtube.com/watch?v=dPTG1l6eNds",
    tags: ["NABARD Grade A", "Computer Knowledge", "Cybersecurity"],
    topicKeywords: ["computer knowledge", "cybersecurity", "internet", "security"],
    language: "English",
    videoType: "concept",
    coverage: "Focused cybersecurity class; check current digital-payment safety guidance separately."
  },
  {
    id: "zSN46G3UP-g",
    title: "NABARD Grade A — Computer Knowledge Marathon",
    examSlugs: ["nabard-grade-a"],
    publisher: "EduTap — Regulatory Bodies Examinations",
    duration: "Marathon revision",
    description: "Long-form computer-awareness revision for NABARD Grade A.",
    sourceUrl: "https://www.youtube.com/watch?v=zSN46G3UP-g",
    tags: ["NABARD Grade A", "Computer Knowledge", "Revision"],
    topicKeywords: ["computer knowledge", "computer fundamentals", "hardware", "software", "operating systems", "cybersecurity"],
    language: "English",
    videoType: "exam-practice",
    coverage: "Marathon revision, not a substitute for detailed first-time teaching. Use after the topic-specific concept lessons."
  },
  {
    id: "PLspGXahxbrNw6jvHoV-kirYsqrQTI8Wyz",
    title: "Computer Awareness — Complete Banking Exam Chapter-wise Playlist",
    examSlugs: ["nabard-grade-a"],
    publisher: "Sachin Arora",
    duration: "91-video chapter-wise playlist",
    description: "A broad banking-exam computer-awareness playlist with topic-wise theory and MCQ sessions.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLspGXahxbrNw6jvHoV-kirYsqrQTI8Wyz",
    tags: ["NABARD Grade A", "Computer Knowledge", "Computer Awareness", "Banking Exams"],
    topicKeywords: ["computer knowledge", "computer fundamentals", "hardware", "software", "operating systems", "networks", "internet", "office applications", "database", "cybersecurity"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Broad 91-video banking-exam computer-awareness playlist. It is not NABARD-exclusive; follow the NABARD syllabus checklist and skip irrelevant banking-only content."
  },
  {
    id: "IpNIze7kAJw",
    title: "NABARD Grade A — Decision Making PYQs 2024 Discussion",
    examSlugs: ["nabard-grade-a"],
    publisher: "Oliveboard",
    duration: "PYQ discussion",
    description: "Discussion of NABARD Grade A Decision Making questions from the 2024 examination.",
    sourceUrl: "https://www.youtube.com/watch?v=IpNIze7kAJw",
    tags: ["NABARD Grade A", "Decision Making", "2024 PYQs"],
    topicKeywords: ["decision making", "situational judgement", "ethical choices", "administrative decision making"],
    language: "English",
    videoType: "exam-practice",
    coverage: "Year-specific PYQ discussion. Use alongside concept lessons; confirm memory-based question wording against reliable sources."
  },
  {
    id: "mHHD9OYQYTc",
    title: "NABARD Grade A — Decision Making PYQs 2023 Discussion",
    examSlugs: ["nabard-grade-a"],
    publisher: "Oliveboard",
    duration: "PYQ discussion",
    description: "Discussion of NABARD Grade A Decision Making questions from the 2023 examination.",
    sourceUrl: "https://www.youtube.com/watch?v=mHHD9OYQYTc",
    tags: ["NABARD Grade A", "Decision Making", "2023 PYQs"],
    topicKeywords: ["decision making", "situational judgement", "ethical choices", "administrative decision making"],
    language: "English",
    videoType: "exam-practice",
    coverage: "Year-specific PYQ discussion; treat recalled questions as memory-based unless supported by an official paper."
  },
  {
    id: "GHaqW4yAxg0",
    title: "NABARD Grade A — Types of Decision-Making Questions",
    examSlugs: ["nabard-grade-a"],
    publisher: "Oliveboard",
    duration: "Focused revision lesson",
    description: "Explains common decision-making question types and how to approach them.",
    sourceUrl: "https://www.youtube.com/watch?v=GHaqW4yAxg0",
    tags: ["NABARD Grade A", "Decision Making", "Question Types"],
    topicKeywords: ["decision making", "situational judgement", "prioritisation", "resource allocation"],
    language: "English",
    videoType: "concept",
    coverage: "Question-type overview. Supplement with detailed practice on behavioral, managerial, data-arrangement, eligibility and mathematical decision-making."
  },
  {
    id: "GCh6mT_1E1k",
    title: "Chapter 7: Seed Production, Seed Processing & Seed Village Concept",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure",
    duration: "Chapter-wise ARD lecture",
    description: "Dedicated ARD lesson covering breeder, foundation and certified seed, seed multiplication, quality, processing, storage and seed villages.",
    sourceUrl: "https://www.youtube.com/watch?v=GCh6mT_1E1k",
    tags: ["NABARD Grade A", "ARD", "seed production", "seed processing", "seed village"],
    topicKeywords: [ "seeds and agricultural meteorology", "seed production", "seed processing", "seed village", "seed quality", "seed processing and certification", "seed certification standards"],
    language: "English",
    videoType: "concept",
    coverage: "Focused chapter lesson with seed production, processing, seed classes and seed-village coverage. Supplement with seed certification standards, germination/vigour testing and agricultural meteorology."
  },
  {
    id: "HUcPJFqBIFE",
    title: "Alternate Sources of Finance, Social Cost-Benefit Analysis and PPP",
    examSlugs: ["sebi-grade-a", "rbi-grade-b"],
    publisher: "RPA Academy",
    duration: "Focused SEBI Finance class",
    description: "Covers alternative finance, infrastructure funding, social versus private cost-benefit, externalities, shadow pricing and PPP models.",
    sourceUrl: "https://www.youtube.com/watch?v=HUcPJFqBIFE",
    tags: ["SEBI Grade A", "Finance", "alternative finance", "PPP", "cost-benefit analysis"],
    topicKeywords: ["financial inclusion and alternative finance", "alternate source of finance", "public private partnership", "private and social cost benefit"],
    language: "English",
    videoType: "concept",
    coverage: "Focused syllabus-matched class for alternative finance, social appraisal and PPP. Does not cover all financial inclusion or taxation topics."
  },
  {
    id: "iGpELa4x9iI",
    title: "Complete Finance Revision through MCQs — RBI Grade B & SEBI Grade A",
    examSlugs: ["sebi-grade-a"],
    publisher: "RPA Academy",
    duration: "Comprehensive revision session",
    description: "Revision through application-based MCQs covering regulators, markets, monetary and fiscal policy, FRBM, inflation, financial inclusion, GST, derivatives, risk management and PPP.",
    sourceUrl: "https://www.youtube.com/watch?v=iGpELa4x9iI",
    tags: ["SEBI Grade A", "Finance", "MCQ revision", "WPI", "CPI", "GST", "FRBM", "derivatives"],
    topicKeywords: ["financial sector and markets", "financial system and markets", "public finance and inflation", "financial inclusion and alternative finance", "corporate finance and valuation"],
    language: "English",
    videoType: "exam-practice",
    coverage: "Broad MCQ revision for finance. Use after concept lessons; not a first-principles course and not a substitute for the full syllabus."
  },
  {
    id: "FLQILRlGImc",
    title: "Financial Inclusion — Regulatory Exam Lecture",
    examSlugs: ["sebi-grade-a", "rbi-grade-b"],
    publisher: "PaperTyari",
    duration: "Focused topic lecture",
    description: "Focused explanation of financial inclusion and its role in access to formal finance.",
    sourceUrl: "https://www.youtube.com/watch?v=FLQILRlGImc",
    tags: ["SEBI Grade A", "Finance", "financial inclusion"],
    topicKeywords: ["financial inclusion and alternative finance", "financial inclusion", "technology-enabled financial inclusion"],
    language: "English",
    videoType: "concept",
    coverage: "Focused financial-inclusion lesson. Supplement with current Indian schemes, digital public infrastructure, business correspondents, priority-sector lending and consumer protection."
  },
  {
    id: "qfR07yZNeDY",
    title: "Alternate Sources of Finance",
    examSlugs: ["sebi-grade-a", "rbi-grade-b"],
    publisher: "PaperTyari",
    duration: "Focused topic lecture",
    description: "Explains alternative sources of finance beyond conventional bank borrowing.",
    sourceUrl: "https://www.youtube.com/watch?v=qfR07yZNeDY",
    tags: ["SEBI Grade A", "Finance", "alternative finance"],
    topicKeywords: ["financial inclusion and alternative finance", "alternate source of finance"],
    language: "English",
    videoType: "concept",
    coverage: "Focused topic supplement. Pair with the longer PPP and social cost-benefit lesson for complete syllabus coverage."
  },
  {
    id: "OZU8g2Nt5Hw",
    title: "Public Private Partnership (PPP)",
    examSlugs: ["sebi-grade-a"],
    publisher: "PaperTyari",
    duration: "Focused topic lecture",
    description: "Topic-specific lecture on public-private partnership structures and project delivery.",
    sourceUrl: "https://www.youtube.com/watch?v=OZU8g2Nt5Hw",
    tags: ["SEBI Grade A", "Finance", "PPP"],
    topicKeywords: ["financial inclusion and alternative finance", "public private partnership", "PPP"],
    language: "English",
    videoType: "concept",
    coverage: "Focused PPP supplement. Review model types, risk allocation, viability-gap funding and current policy frameworks alongside it."
  },
  {
    id: "sweGjOHZxxc",
    title: "Inflation and Its Causes",
    examSlugs: ["sebi-grade-a", "rbi-grade-b"],
    publisher: "StudyIQ IAS",
    duration: "Focused economics lecture",
    description: "Explains major causes of inflation and the distinction between demand-side and supply-side pressures.",
    sourceUrl: "https://www.youtube.com/watch?v=sweGjOHZxxc",
    tags: ["SEBI Grade A", "Economics", "inflation", "monetary policy"],
    topicKeywords: ["money inflation and business cycles", "public finance and inflation", "inflation", "Phillips curve"],
    language: "English",
    videoType: "concept",
    coverage: "Focused inflation lesson. Supplement with CPI/WPI construction, inflation expectations, Phillips curve and RBI policy transmission."
  },
  {
    id: "jSyhus05DCM",
    title: "Share Capital, Bonus Shares, Rights Shares, ESOPs and Buy-back",
    examSlugs: ["sebi-grade-a"],
    publisher: "CA Raman Luthra Classes",
    duration: "Topic-wise MCQ practice",
    description: "Exam-focused practice covering the main share-capital transactions named in the SEBI Commerce and Accountancy syllabus.",
    sourceUrl: "https://www.youtube.com/watch?v=jSyhus05DCM",
    tags: ["SEBI Grade A", "Commerce", "share capital", "bonus shares", "rights shares", "ESOP", "buyback"],
    topicKeywords: ["share capital transactions", "corporate accounting and financial statements"],
    language: "English",
    videoType: "exam-practice",
    coverage: "MCQ practice and revision, not a complete beginner accounting lesson. Use after studying the accounting treatment and relevant Companies Act/SEBI provisions."
  },
  {
    id: "1TJrNnk4iuA",
    title: "Accounting Standards: Inventories and Revenue Recognition",
    examSlugs: ["sebi-grade-a"],
    publisher: "CA Raman Luthra Classes",
    duration: "Topic-wise MCQ practice",
    description: "Exam-oriented questions on inventory accounting and revenue recognition standards.",
    sourceUrl: "https://www.youtube.com/watch?v=1TJrNnk4iuA",
    tags: ["SEBI Grade A", "Commerce", "Accounting Standards", "Inventories", "Revenue Recognition"],
    topicKeywords: ["accounting standards and reporting"],
    language: "English",
    videoType: "exam-practice",
    coverage: "Focused standards practice. Supplement with depreciation, fixed assets, foreign exchange, investments and the full applicable accounting-standard framework."
  },
  {
    id: "60oriCdTA8A",
    title: "General Awareness | Complete Revision for SEBI Grade A 2025 Phase 1",
    examSlugs: ["sebi-grade-a"],
    publisher: "Oliveboard Regulatory Exams",
    duration: "Revision session",
    description: "SEBI-focused General Awareness revision covering banking and financial awareness, regulators, government schemes, reports, indices, national and international current affairs and static GK.",
    sourceUrl: "https://www.youtube.com/watch?v=60oriCdTA8A",
    tags: ["SEBI Grade A", "General Awareness", "financial awareness", "current affairs", "regulators", "reports and indices"],
    topicKeywords: ["general and financial awareness", "current affairs", "financial awareness", "securities market developments", "reports and indices"],
    language: "English",
    videoType: "exam-practice",
    coverage: "SEBI-focused revision resource. Its current-affairs content is dated January 2026 and must be supplemented with later 2026 developments, official SEBI/RBI circulars, Budget, Economic Survey and current reports. Do not treat it as a live current-affairs feed."
  },
  {
    id: "sSnkDvB8sIA",
    title: "August 2026 RBI & SEBI News | Monthly Current Affairs",
    examSlugs: ["sebi-grade-a"],
    publisher: "GA with Sheetal Mam",
    duration: "Monthly current-affairs session",
    description: "Monthly current-affairs session focused on RBI and SEBI developments for banking and regulatory-exam preparation.",
    sourceUrl: "https://www.youtube.com/watch?v=sSnkDvB8sIA",
    tags: ["SEBI Grade A", "RBI", "SEBI", "August 2026", "monthly current affairs"],
    topicKeywords: ["general and financial awareness", "current affairs", "financial awareness", "securities market developments"],
    language: "Hindi",
    videoType: "current-update",
    coverage: "Dated August 2026 update only. Use it as one monthly revision item, not as coverage of the full current-affairs period. Verify all circulars and regulatory changes against official SEBI and RBI releases."
  },
  {
    id: "pT8v06lmXWo",
    title: "PMFBY 2026 Complete | Pradhan Mantri Fasal Bima Yojana",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure",
    duration: "Focused scheme lecture",
    description: "NABARD-oriented explanation of PMFBY, including objectives, risk coverage, premium framework, claims and current scheme points.",
    sourceUrl: "https://www.youtube.com/watch?v=pT8v06lmXWo",
    tags: ["NABARD Grade A", "ARD", "PMFBY", "crop insurance", "agricultural risk management"],
    topicKeywords: [ "agricultural risk management", "crop insurance", "pmfby", "weather based crop insurance", "climate resilience", "weather and production risk", "farm risk mitigation", "crop risk", "climate risk", "disaster resilience", "adaptation strategies"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused PMFBY scheme lesson. Pair with official PMFBY operational guidelines and FAQs for current eligibility, notified crops, risks, exclusions and claim rules; does not cover every agricultural production, price and credit risk."
  },
  {
    id: "UHyFrQ9CSt8",
    title: "30 Days Scheme Challenge | PMFBY Explained | NABARD Grade A 2026",
    examSlugs: ["nabard-grade-a"],
    publisher: "WritED",
    duration: "Scheme lesson",
    description: "NABARD-focused PMFBY lesson covering objectives, covered risks, farmer premium rates, claims, technology and exam-style questions.",
    sourceUrl: "https://www.youtube.com/watch?v=UHyFrQ9CSt8",
    tags: ["NABARD Grade A", "ARD", "PMFBY", "crop insurance", "government schemes"],
    topicKeywords: ["agricultural risk management", "crop insurance", "pmfby", "weather based crop insurance"],
    publishedAt: "2026-10-24",
    language: "English",
    videoType: "concept",
    coverage: "Focused 2026 PMFBY teaching and exam practice. Use official PMFBY sources for current operational details; this is one component of agricultural risk management, not the entire topic."
  },
  {
    id: "EMJfPFqKWpI",
    title: "Film on Climate Change & Crop Insurance (Hindi) — PMFBY",
    examSlugs: ["nabard-grade-a", "rbi-grade-b"],
    publisher: "PMFBY",
    duration: "Official scheme explainer",
    description: "Government scheme-channel film introducing climate change and crop insurance under PMFBY.",
    sourceUrl: "https://www.youtube.com/watch?v=EMJfPFqKWpI",
    tags: ["PMFBY", "crop insurance", "climate change", "agricultural risk"],
    topicKeywords: ["agricultural risk management", "crop insurance", "pmfby", "climate resilience"],
    publishedAt: "2024-06-05",
    language: "Hindi",
    videoType: "foundation",
    coverage: "Official introductory film on climate change and crop insurance. It is not a complete or current guide to PMFBY rules; use the latest official operational guidelines and FAQs."
  },

  {
    id: "89ju0Dl_3l8",
    title: "How Futures Markets Work: Why Farmers Need Hedgers and Speculators",
    examSlugs: ["nabard-grade-a"],
    publisher: "Market to Market",
    duration: "Focused futures-market lesson",
    description: "Explains how producers and commercial firms use commodity futures to reduce price risk, including hedging, speculators, liquidity and price discovery.",
    sourceUrl: "https://www.youtube.com/watch?v=89ju0Dl_3l8",
    tags: ["NABARD Grade A", "ARD", "agricultural price risk", "commodity futures", "hedging"],
    topicKeywords: ["agricultural risk management", "price volatility", "price risk", "futures and hedging", "commodity futures"],
    language: "English",
    videoType: "concept",
    coverage: "Useful conceptual introduction to futures, hedgers, speculators, liquidity and price discovery. The examples are not an Indian regulatory tutorial; supplement with Indian commodity-market rules, SEBI/NCDEX material, FPO access constraints and current policy."
  },

  {
    id: "q2a1B34KNx0",
    title: "NABARD Grade A ARD Static Revision 2025 | Animal Husbandry and Poultry",
    examSlugs: ["nabard-grade-a"],
    publisher: "EduTap",
    duration: "ARD revision session",
    description: "Exam-focused revision of animal husbandry and poultry concepts and important questions.",
    sourceUrl: "https://www.youtube.com/watch?v=q2a1B34KNx0",
    tags: ["NABARD Grade A", "topic-matched video"],
    topicKeywords: ["animal husbandry and fisheries","livestock and allied activities","dairy and poultry."],
    language: "Hindi",
    videoType: "exam-practice",
    coverage: "A revision and question-practice session, not a full course for all livestock, breeds, nutrition, diseases and fisheries."
  },
  {
    id: "96GfDAMjIUk",
    title: "Animal Husbandry Statistics 2025 | NABARD ARD Data Series",
    examSlugs: ["nabard-grade-a"],
    publisher: "ixamBee",
    duration: "ARD data session",
    description: "Animal husbandry statistics and indicators for NABARD ARD preparation.",
    sourceUrl: "https://www.youtube.com/watch?v=96GfDAMjIUk",
    tags: ["NABARD Grade A", "topic-matched video"],
    topicKeywords: [ "animal husbandry and fisheries", "livestock", "dairy", "poultry", "fisheries."],
    language: "English",
    videoType: "current-update",
    coverage: "Dated 2025 statistics session. Verify all figures against the latest Department of Animal Husbandry and Dairying and fisheries reports."
  },
  {
    id: "xmu04_zHIHI",
    title: "Animal Husbandry and Fisheries | ARD Concepts and MCQs",
    examSlugs: ["nabard-grade-a"],
    publisher: "ixamBee",
    duration: "ARD concept and MCQ session",
    description: "Concept revision and MCQs on animal husbandry and fisheries.",
    sourceUrl: "https://www.youtube.com/watch?v=xmu04_zHIHI",
    tags: ["NABARD Grade A", "topic-matched video"],
    topicKeywords: ["animal husbandry and fisheries","livestock","dairy","poultry","fisheries","aquaculture."],
    language: "English",
    videoType: "exam-practice",
    coverage: "Focused revision and practice. Supplement with full lessons on breeds, nutrition, diseases, breeding, dairy economics and fisheries."
  },
  {
    id: "08OIs6_zdVE",
    title: "RIDF — Rural Infrastructure Development Fund | NABARD and RBI",
    examSlugs: ["nabard-grade-a"],
    publisher: "Grade A UNCUT",
    duration: "Focused scheme lecture",
    description: "Explains NABARD's Rural Infrastructure Development Fund and its role in financing rural infrastructure.",
    sourceUrl: "https://www.youtube.com/watch?v=08OIs6_zdVE",
    tags: ["NABARD Grade A", "topic-matched video"],
    topicKeywords: [ "rural infrastructure and development", "rural infrastructure finance", "ridf", "nabard.", "rural infrastructure and public services", "rural roads", "drinking water", "sanitation", "housing", "electrification", "institutional delivery and development outcomes"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused RIDF lesson, not complete coverage of roads, irrigation, water, sanitation, health, education and rural connectivity."
  },
  {
    id: "d37zo8Bk0AY",
    title: "25 Years of RIDF — Full Version",
    examSlugs: ["nabard-grade-a"],
    publisher: "NABARD Online",
    duration: "Official institutional film",
    description: "NABARD's institutional film on the history and role of the Rural Infrastructure Development Fund.",
    sourceUrl: "https://www.youtube.com/watch?v=d37zo8Bk0AY",
    tags: ["NABARD Grade A", "topic-matched video"],
    topicKeywords: ["rural infrastructure and development","rural infrastructure finance","ridf","nabard."],
    language: "English",
    videoType: "foundation",
    coverage: "Official historical overview. It is not a current RIDF operational handbook; check the latest NABARD guidelines for eligible activities and conditions."
  },
  {
    id: "zo5lFQHqpzQ",
    title: "Urbanisation and Migration | RBI/NABARD ESI",
    examSlugs: ["nabard-grade-a"],
    publisher: "Paper Tyari",
    duration: "Focused ESI lecture",
    description: "Explains urbanisation and migration as social and economic development issues.",
    sourceUrl: "https://www.youtube.com/watch?v=zo5lFQHqpzQ",
    tags: ["NABARD Grade A", "topic-matched video"],
    topicKeywords: ["social justice and human development","social sector and human development","urbanisation","migration."],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lecture on urbanisation and migration; does not cover the full social-justice syllabus."
  },
  {
    id: "CNOWEopjlUQ",
    title: "Demographic Trends | Social Issues",
    examSlugs: ["nabard-grade-a", "rbi-grade-b"],
    publisher: "BYJU'S Exam Prep",
    duration: "Focused ESI lecture",
    description: "Explains demographic trends and their implications for social and economic development.",
    sourceUrl: "https://www.youtube.com/watch?v=CNOWEopjlUQ",
    tags: ["NABARD Grade A", "topic-matched video"],
    topicKeywords: ["social justice and human development","social sector and human development","demographic trends."],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused demographic lecture; update all population indicators using the latest official Census and survey publications."
  },
  {
    id: "8o53R9V-E3Y",
    title: "Multiculturalism | Economic and Social Issues",
    examSlugs: ["nabard-grade-a"],
    publisher: "BYJU'S Exam Prep",
    duration: "Focused ESI lecture",
    description: "Introduces multiculturalism and its implications for social cohesion and development.",
    sourceUrl: "https://www.youtube.com/watch?v=8o53R9V-E3Y",
    tags: ["NABARD Grade A", "topic-matched video"],
    topicKeywords: ["social justice and human development","social sector and human development","multiculturalism."],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused conceptual lecture; supplement with constitutional safeguards, social justice policies and current official data."
  },
  {
    id: "O0VgSyYuxL0",
    title: "Film on Socially Secure Village",
    examSlugs: ["nabard-grade-a"],
    publisher: "Ministry of Panchayati Raj",
    duration: "Official government film",
    description: "Government film introducing the socially secure village theme and local institutions.",
    sourceUrl: "https://www.youtube.com/watch?v=O0VgSyYuxL0",
    tags: ["NABARD Grade A", "topic-matched video"],
    topicKeywords: ["social justice and human development","social sector and human development","social justice","rural development."],
    language: "Hindi",
    videoType: "foundation",
    coverage: "Official introductory film, not a full lecture on constitutional safeguards, vulnerable groups or human-development measurement."
  },
  {
    id: "7CwLeFxo8VA",
    title: "Human Resource Development and Social Sector Issues",
    examSlugs: ["nabard-grade-a", "rbi-grade-b"],
    publisher: "Mrunal",
    duration: "Focused ESI lecture",
    description: "Explains human-resource development and social-sector themes for competitive examinations.",
    sourceUrl: "https://www.youtube.com/watch?v=7CwLeFxo8VA",
    tags: ["NABARD Grade A", "topic-matched video"],
    topicKeywords: [ "social justice and human development", "social sector and human development", "human development", "health infrastructure", "education policy"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Older lecture; use it for foundational concepts only and update all schemes, indices and statistics from current official sources."
  },
  {
    id: "xx6vNyHEv9U",
    title: "Foreign Exchange and Exchange Rates | Balance of Payments",
    examSlugs: ["sebi-grade-a"],
    publisher: "Grooming Education Academy",
    duration: "Focused economics lecture",
    description: "Explains balance of payments, foreign exchange, exchange-rate determination and floating exchange rates.",
    sourceUrl: "https://www.youtube.com/watch?v=xx6vNyHEv9U",
    tags: ["SEBI Grade A", "topic-matched video"],
    topicKeywords: [ "external sector and policy", "balance of payments", "foreign-exchange markets", "exchange rates.", "forex", "foreign exchange markets", "exchange rate regimes", "exchange rate policy"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Foundational macroeconomics lesson; supplement with current Indian exchange-rate arrangements, RBI intervention and FEMA framework."
  },
  {
    id: "NVVZqxU1L3k",
    title: "Foreign Exchange and the Economy: Evolution and Exchange Rates",
    examSlugs: ["sebi-grade-a", "rbi-grade-b"],
    publisher: "Open Dialogue by Axis Bank",
    duration: "Expert discussion",
    description: "Explains how inflation, interest rates, trade and capital flows affect foreign exchange rates and the wider economy.",
    sourceUrl: "https://www.youtube.com/watch?v=NVVZqxU1L3k",
    tags: ["SEBI Grade A", "topic-matched video"],
    topicKeywords: ["external sector and policy","balance of payments","foreign-exchange markets","exchange rates","capital flows."],
    language: "English",
    videoType: "concept",
    coverage: "Expert discussion with useful India-focused examples. It is not a substitute for the formal BoP accounting framework or current RBI regulations."
  },
  {
    id: "oEq9VxPKLqI",
    title: "Balance of Payments and Current Account Deficit",
    examSlugs: ["sebi-grade-a", "rbi-grade-b"],
    publisher: "Mrunal",
    duration: "Focused economics lecture",
    description: "Explains BoP methodology, current account components, trade balance, FDI/FPI and foreign-exchange reserves.",
    sourceUrl: "https://www.youtube.com/watch?v=oEq9VxPKLqI",
    tags: ["SEBI Grade A", "topic-matched video"],
    topicKeywords: ["external sector and policy","balance of payments","current account","foreign-exchange markets."],
    language: "Hindi",
    videoType: "concept",
    coverage: "Older foundational lecture; verify current Indian BoP statistics and accounting presentation from RBI releases."
  },
  {
    id: "oRaSH1Zd4qQ",
    title: "Rupee Devaluation and Exchange Rate Regimes",
    examSlugs: ["sebi-grade-a", "rbi-grade-b"],
    publisher: "Mrunal",
    duration: "Focused economics lecture",
    description: "Explains fixed and floating exchange-rate regimes, depreciation, devaluation, appreciation and managed floating.",
    sourceUrl: "https://www.youtube.com/watch?v=oRaSH1Zd4qQ",
    tags: ["SEBI Grade A", "topic-matched video"],
    topicKeywords: ["external sector and policy","foreign-exchange markets","exchange-rate regimes."],
    language: "Hindi",
    videoType: "concept",
    coverage: "Foundational lecture. Use current RBI sources for the present exchange-rate framework and intervention data."
  },
  {
    id: "xQnQ1AEXovg",
    title: "SEBI Free Economics Course Part 3 — National Income Concepts and Measurement",
    examSlugs: ["sebi-grade-a", "rbi-grade-b"],
    publisher: "Affairs Mind",
    duration: "Focused economics lecture",
    description: "Explains national-income concepts and measurement for SEBI Grade A economics.",
    sourceUrl: "https://www.youtube.com/watch?v=xQnQ1AEXovg",
    tags: ["SEBI Grade A", "topic-matched video"],
    topicKeywords: ["macroeconomics and national income","national-income concepts and measurement","gdp."],
    language: "Hindi",
    videoType: "concept",
    coverage: "Part 3 of an older free course; verify current national-accounting base year and methodology from MoSPI."
  },
  {
    id: "54N4BokHR2c",
    title: "SEBI Free Economics Course Part 4 — Classical and Keynesian Output and Employment",
    examSlugs: ["sebi-grade-a"],
    publisher: "Affairs Mind",
    duration: "Focused economics lecture",
    description: "Explains classical and Keynesian approaches to output and employment.",
    sourceUrl: "https://www.youtube.com/watch?v=54N4BokHR2c",
    tags: ["SEBI Grade A", "topic-matched video"],
    topicKeywords: ["macroeconomics and national income","classical and keynesian approaches","output and employment."],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused foundational lecture; it does not cover every national-income topic or all multiplier/accelerator variants."
  },
  {
    id: "C7_JHlsqFlM",
    title: "Market Intermediaries",
    examSlugs: ["sebi-grade-a"],
    publisher: "Zerodha Varsity",
    duration: "Concept lecture",
    description: "Explains the roles of stockbrokers, exchanges, clearing corporations, banks and SEBI in the securities-market ecosystem.",
    sourceUrl: "https://www.youtube.com/watch?v=C7_JHlsqFlM",
    tags: ["SEBI Grade A", "topic-matched video"],
    topicKeywords: [ "market intermediaries", "stock brokers", "merchant bankers", "depositories", "custodians", "investment advisers.", "financial regulators and their roles", "role and functions of financial-sector regulatory bodies", "market functions", "market instruments", "disclosure and enforcement"],
    language: "English",
    videoType: "concept",
    coverage: "Useful ecosystem overview. Supplement with each intermediary's current SEBI registration and conduct regulations."
  },
  {
    id: "r8gqIpaZOjA",
    title: "Microeconomics — Goods, Demand and Supply Elasticity",
    examSlugs: ["sebi-grade-a"],
    publisher: "Mrunal",
    duration: "Focused economics lecture",
    description: "Explains types of goods, demand and supply elasticity, Giffen and Veblen goods and market behaviour.",
    sourceUrl: "https://www.youtube.com/watch?v=r8gqIpaZOjA",
    tags: ["SEBI Grade A", "topic-matched video"],
    topicKeywords: ["microeconomics","demand and supply","elasticity","consumer behaviour","market structures."],
    language: "Hindi",
    videoType: "concept",
    coverage: "Older foundational lecture; supplement with production, costs, market structures and current exam-level numerical practice."
  },
  {
    id: "QMtbUSfRWBY",
    title: "Lecture 11: The IS-LM-PC Model",
    examSlugs: ["sebi-grade-a"],
    publisher: "MIT OpenCourseWare",
    duration: "University lecture",
    description: "Explains the IS-LM-PC model, output gap, inflation dynamics and monetary-policy adjustment.",
    sourceUrl: "https://www.youtube.com/watch?v=QMtbUSfRWBY",
    tags: ["SEBI Grade A", "topic-matched video"],
    topicKeywords: ["money, inflation and business cycles","is-lm framework","phillips curve","business cycles","stabilisation policy."],
    language: "English",
    videoType: "concept",
    coverage: "University-level lecture. It is a model extension and should be paired with separate introductory lessons on money demand, inflation and the basic IS-LM model."
  },
  {
    id: "7zvc1ECNHAo",
    title: "IS-LM-PC Model | Macroeconomics",
    examSlugs: ["sebi-grade-a"],
    publisher: "Klaus Prettner",
    duration: "University lecture",
    description: "Explains the IS-LM-PC model, output gap, inflation expectations and monetary/fiscal adjustment.",
    sourceUrl: "https://www.youtube.com/watch?v=7zvc1ECNHAo",
    tags: ["SEBI Grade A", "topic-matched video"],
    topicKeywords: ["money, inflation and business cycles","is-lm framework","phillips curve","business cycles."],
    language: "English",
    videoType: "concept",
    coverage: "Supplementary university-level explanation, not a complete treatment of all inflation measures or Indian monetary-policy institutions."
  },
  {
    id: "B3MfKteYfZU",
    title: "Do You Know How Much You Pay for Your Mutual Fund? BER vs TER",
    examSlugs: ["sebi-grade-a"],
    publisher: "Mutual Funds by Zerodha Varsity",
    duration: "Focused mutual-fund lecture",
    description: "Explains TER, BER, direct versus regular plans and how ongoing costs affect mutual-fund returns.",
    sourceUrl: "https://www.youtube.com/watch?v=B3MfKteYfZU",
    tags: ["SEBI Grade A", "topic-matched video"],
    topicKeywords: ["mutual funds and investment products","mutual fund structure","expense ratio","etfs."],
    language: "English",
    videoType: "concept",
    coverage: "Current 2026 explainer on costs; use the latest SEBI mutual-fund regulations for regulatory limits and definitions."
  },
  {
    id: "omJXTcPoYxs",
    title: "What Is NAV (Net Asset Value)? How to Calculate NAV?",
    examSlugs: ["sebi-grade-a"],
    publisher: "DSP Mutual Fund",
    duration: "Focused mutual-fund lecture",
    description: "Explains the meaning and calculation of mutual-fund NAV.",
    sourceUrl: "https://www.youtube.com/watch?v=omJXTcPoYxs",
    tags: ["SEBI Grade A", "topic-matched video"],
    topicKeywords: ["mutual funds and investment products","nav","mutual fund structure."],
    language: "English",
    videoType: "concept",
    coverage: "Short introductory video. Pair with the TER/BER lesson and separate ETF, AIF and REIT material."
  },
  {
    id: "BpP0tUdv3xA",
    title: "75 Years: Laws that Shaped India — The SEBI Act, 1992",
    examSlugs: ["sebi-grade-a"],
    publisher: "Sansad TV",
    duration: "Official parliamentary discussion",
    description: "A discussion of the SEBI Act, statutory powers, adjudication and settlement proceedings with former SEBI leadership and legal experts.",
    sourceUrl: "https://www.youtube.com/watch?v=BpP0tUdv3xA",
    tags: ["SEBI Grade A", "topic-matched video"],
    topicKeywords: [ "sebi act", "regulatory powers", "investor protection", "market development", "objectives"],
    language: "English",
    videoType: "concept",
    coverage: "Official parliamentary discussion and legal context. Read the current amended SEBI Act and regulations for precise statutory provisions."
  },

  {
    id: "PLArOhflonI-GxRd26o0YHhOb6czgvNN9M",
    title: "Complete Quantitative Aptitude for Bank Exams — Topic-wise Foundation Playlist",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Career Definer",
    duration: "33-video playlist · approx. 33 hours",
    description: "Structured quantitative aptitude foundation playlist covering arithmetic, number systems, probability and common bank-exam question types.",
    sourceUrl: "https://www.youtube.com/playlist?list=PLArOhflonI-GxRd26o0YHhOb6czgvNN9M",
    tags: ["Quantitative Aptitude","Foundation","Bank exams"],
    topicKeywords: [ "quantitative aptitude", "percentages", "ratio", "averages", "time and work", "time distance", "data interpretation", "probability", "number series", "profit loss", "arithmetic"],
    language: "Hindi",
    videoType: "foundation",
    coverage: "Broad bank-exam foundation playlist, not an official SEBI/NABARD course. Use the exam syllabus checklist to identify additional topics and complete exam-level practice.",  },
  {
    id: "PL4t_secZTPn4zWkKd3SFMB3BmwDkdxIU3",
    title: "Reasoning Ability — Back to Basics Foundation Playlist",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Exams",
    duration: "Topic-wise playlist",
    description: "Foundational reasoning lessons for common bank and regulatory-exam question types.",
    sourceUrl: "https://www.youtube.com/playlist?list=PL4t_secZTPn4zWkKd3SFMB3BmwDkdxIU3",
    tags: ["Reasoning","Foundation","Bank exams"],
    topicKeywords: ["reasoning ability","logical reasoning","puzzles","seating arrangement","syllogism","inequalities","coding","blood relations","direction","analytical reasoning"],
    language: "Hindi",
    videoType: "foundation",
    coverage: "General banking-exam foundation playlist. It is not SEBI/NABARD-specific; verify each lesson against the target exam's topic list and supplement with advanced sets.",  },
  {
    id: "SfFipRzNNv8",
    title: "SEBI Grade A — Seating Arrangement and Puzzle Approach",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Exams",
    duration: "Focused reasoning lesson",
    description: "Explains approaches to seating-arrangement and puzzle questions for regulatory and banking examinations.",
    sourceUrl: "https://www.youtube.com/watch?v=SfFipRzNNv8",
    tags: ["Reasoning","Puzzles","Seating arrangement"],
    topicKeywords: ["puzzles","seating arrangements","seating arrangement","analytical reasoning"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Older focused lesson (2022). Useful for foundational approaches; supplement with current multi-variable and high-difficulty puzzle practice.",  },
  {
    id: "prG3v524vRk",
    title: "SEBI Grade A English — Complete Phase I English Marathon",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Regulatory Bodies & SO",
    duration: "Marathon lesson",
    description: "Exam-focused English lesson covering reading comprehension, vocabulary, grammar, error detection, cloze tests and para jumbles.",
    sourceUrl: "https://www.youtube.com/watch?v=prG3v524vRk",
    tags: ["English","Grammar","Reading comprehension"],
    topicKeywords: [ "english language", "reading comprehension", "grammar", "vocabulary", "sentence structure", "cloze tests", "verbal ability", "para jumbles", "error spotting", "sentence improvement", "fillers", "grammar rules"],
    language: "English/Hindi",
    videoType: "concept",
    coverage: "Broad English marathon published for the 2025 cycle. Use it as a structured overview, then practise each question type separately.",  },
  {
    id: "0XUPVmKcMmQ",
    title: "SEBI Grade A English — Grammar, Reading Comprehension and Vocabulary",
    examSlugs: ["sebi-grade-a","nabard-grade-a", "rbi-grade-b"],
    publisher: "Adda247 Regulatory Bodies & SO",
    duration: "Marathon lesson",
    description: "A second exam-oriented English session covering grammar rules, reading comprehension and vocabulary.",
    sourceUrl: "https://www.youtube.com/watch?v=0XUPVmKcMmQ",
    tags: ["English","Grammar","Vocabulary"],
    topicKeywords: [ "english language", "reading comprehension", "grammar", "vocabulary", "error detection", "error spotting", "sentence improvement", "fillers", "grammar rules"],
    language: "English/Hindi",
    videoType: "exam-practice",
    coverage: "Exam-focused revision for the 2025 cycle, not a complete grammar course. Pair with foundational grammar and timed practice.",  },
  {
    id: "yTQojceN3_o",
    title: "Simplification — Basic Concepts and Questions",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Foundational simplification methods and worked examples.",
    sourceUrl: "https://www.youtube.com/watch?v=yTQojceN3_o",
    tags: ["Quantitative Aptitude","Simplification"],
    topicKeywords: ["simplification","bodmas","numerical reasoning"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson for simplification. Supplement with approximation, surds, indices and timed question sets.",  },
  {
    id: "PCm6WzprBhw",
    title: "Approximation — Basic Concepts and Questions",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Approximation methods used in quantitative aptitude.",
    sourceUrl: "https://www.youtube.com/watch?v=PCm6WzprBhw",
    tags: ["Quantitative Aptitude","Approximation"],
    topicKeywords: ["approximation","simplification"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused approximation lesson; supplement with calculation-speed drills and mixed arithmetic.",  },
  {
    id: "Sh2JbCMmCYs",
    title: "Ratio and Proportion — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Introduces ratio, proportion and common bank-exam applications.",
    sourceUrl: "https://www.youtube.com/watch?v=Sh2JbCMmCYs",
    tags: ["Quantitative Aptitude","Ratio"],
    topicKeywords: ["ratio","proportion","partnership"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused foundation class; add compound ratios, variation and advanced partnership practice.",  },
  {
    id: "d-nwtIrNGWA",
    title: "Problems on Ages — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Age-based arithmetic word problems and equation formation.",
    sourceUrl: "https://www.youtube.com/watch?v=d-nwtIrNGWA",
    tags: ["Quantitative Aptitude","Ages"],
    topicKeywords: ["problems on ages","ages","linear equations"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused topic lesson; supplement with multi-person and ratio-based age problems.",  },
  {
    id: "iD-HM6KSxsc",
    title: "Number Series — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Number-series patterns and missing-term questions.",
    sourceUrl: "https://www.youtube.com/watch?v=iD-HM6KSxsc",
    tags: ["Quantitative Aptitude","Number series"],
    topicKeywords: ["number series","missing numbers","numerical reasoning"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused topic lesson; supplement with mixed, alternating, wrong-number and advanced series.",  },
  {
    id: "QgA0pO2HfRA",
    title: "Partnership — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Partnership arithmetic using investment, time and profit-sharing ratios.",
    sourceUrl: "https://www.youtube.com/watch?v=QgA0pO2HfRA",
    tags: ["Quantitative Aptitude","Partnership"],
    topicKeywords: ["partnership","ratio","profit sharing"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson; supplement with changing investments and advanced partnership cases.",  },
  {
    id: "sp9flGA6mp8",
    title: "Averages — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Average, combined average and common arithmetic applications.",
    sourceUrl: "https://www.youtube.com/watch?v=sp9flGA6mp8",
    tags: ["Quantitative Aptitude","Averages"],
    topicKeywords: ["averages","weighted averages","data interpretation"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused foundation lesson; supplement with weighted, replacement and group-average problems.",  },
  {
    id: "8JSLfvVOlyU",
    title: "Mixture and Alligation — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Mixture and alligation methods with worked arithmetic examples.",
    sourceUrl: "https://www.youtube.com/watch?v=8JSLfvVOlyU",
    tags: ["Quantitative Aptitude","Mixture"],
    topicKeywords: ["mixture","alligation"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson; supplement with replacement, repeated dilution and advanced ratio questions.",  },
  {
    id: "NDLbAN9TeFg",
    title: "Percentage — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Percentage conversion, comparisons and arithmetic applications.",
    sourceUrl: "https://www.youtube.com/watch?v=NDLbAN9TeFg",
    tags: ["Quantitative Aptitude","Percentage"],
    topicKeywords: ["percentages","percentage","profit loss","data interpretation"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson; supplement with successive percentage change, population, expenditure and percentage-based DI.",  },
  {
    id: "imNFjHwfuok",
    title: "Profit and Loss — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a", "rbi-grade-b"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Cost price, selling price, profit, loss and percentage calculations.",
    sourceUrl: "https://www.youtube.com/watch?v=imNFjHwfuok",
    tags: ["Quantitative Aptitude","Profit and Loss"],
    topicKeywords: ["profit loss","profit and loss","discount"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson; supplement with marked price, successive discounts, false weights and advanced cases.",  },
  {
    id: "AUXOvVJomU4",
    title: "Discount — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Discount calculations and their relationship with marked price and selling price.",
    sourceUrl: "https://www.youtube.com/watch?v=AUXOvVJomU4",
    tags: ["Quantitative Aptitude","Discount"],
    topicKeywords: ["discount","profit loss"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson; supplement with successive discounts and profit-loss combinations.",  },
  {
    id: "SL4cQE6QNos",
    title: "Simple Interest — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Simple-interest formula, principal, rate, time and amount.",
    sourceUrl: "https://www.youtube.com/watch?v=SL4cQE6QNos",
    tags: ["Quantitative Aptitude","Simple Interest"],
    topicKeywords: ["simple interest","interest"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson; supplement with instalments and principal/rate/time transformations.",  },
  {
    id: "w8ONK_4IPGE",
    title: "Compound Interest — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Compound interest, compounding periods and amount calculations.",
    sourceUrl: "https://www.youtube.com/watch?v=w8ONK_4IPGE",
    tags: ["Quantitative Aptitude","Compound Interest"],
    topicKeywords: ["compound interest","interest"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson; supplement with half-yearly/quarterly compounding, depreciation and CI-SI comparisons.",  },
  {
    id: "tbiJ03-clBk",
    title: "Time and Work — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Work-rate methods, efficiency and combined work problems.",
    sourceUrl: "https://www.youtube.com/watch?v=tbiJ03-clBk",
    tags: ["Quantitative Aptitude","Time and Work"],
    topicKeywords: [ "time and work", "work rates", "efficiency", "pipes and cisterns", "time-work"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson; supplement with alternate-day work, wages and advanced pipes/cisterns.",  },
  {
    id: "NaQkRLAp2QI",
    title: "Pipes and Cisterns — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Inlet, outlet, tank-filling and combined pipe-rate problems.",
    sourceUrl: "https://www.youtube.com/watch?v=NaQkRLAp2QI",
    tags: ["Quantitative Aptitude","Pipes and Cisterns"],
    topicKeywords: ["pipes and cisterns","time and work"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson; supplement with leakage and alternating-pipe cases.",  },
  {
    id: "xCdgWTUzqPU",
    title: "Speed, Time and Distance — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Speed, distance, time and relative-speed applications.",
    sourceUrl: "https://www.youtube.com/watch?v=xCdgWTUzqPU",
    tags: ["Quantitative Aptitude","Speed and Distance"],
    topicKeywords: ["time distance","speed distance","time speed distance","boats and streams","trains"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused foundation lesson; supplement with races, circular tracks, trains, boats and streams.",  },
  {
    id: "_dC8enI_30E",
    title: "Train Problems — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Train-crossing, platform and relative-speed problems.",
    sourceUrl: "https://www.youtube.com/watch?v=_dC8enI_30E",
    tags: ["Quantitative Aptitude","Trains"],
    topicKeywords: ["trains","time distance","speed distance"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson; supplement with mixed relative-speed questions.",  },
  {
    id: "rrhAw0D3G_8",
    title: "Boats and Streams — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Upstream, downstream and still-water speed calculations.",
    sourceUrl: "https://www.youtube.com/watch?v=rrhAw0D3G_8",
    tags: ["Quantitative Aptitude","Boats and Streams"],
    topicKeywords: ["boats and streams","time distance","speed distance"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson; supplement with round-trip and varying-current problems.",  },
  {
    id: "pgkqxbKg-Tk",
    title: "Permutation — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Fundamental counting principle and permutations.",
    sourceUrl: "https://www.youtube.com/watch?v=pgkqxbKg-Tk",
    tags: ["Quantitative Aptitude","Permutation"],
    topicKeywords: ["permutation","permutations and combinations","counting"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson; supplement with restrictions, repeated objects and circular arrangements.",  },
  {
    id: "wLLQqVDqHno",
    title: "Combination — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Combinations and selection-based counting problems.",
    sourceUrl: "https://www.youtube.com/watch?v=wLLQqVDqHno",
    tags: ["Quantitative Aptitude","Combination"],
    topicKeywords: ["combination","permutations and combinations","counting"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson; supplement with selection restrictions and mixed P&C questions.",  },
  {
    id: "WOVY8ukwCHE",
    title: "Probability — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Basic probability, sample spaces and event calculations.",
    sourceUrl: "https://www.youtube.com/watch?v=WOVY8ukwCHE",
    tags: ["Quantitative Aptitude","Probability"],
    topicKeywords: ["probability","permutations and combinations"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson; supplement with independent/dependent events, conditional probability and advanced problems.",  },
  {
    id: "wtzLMDcNd6A",
    title: "Data Interpretation — Foundation Class",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Classes",
    duration: "Focused concept lesson",
    description: "Data interpretation from tables and charts using percentages, ratios and averages.",
    sourceUrl: "https://www.youtube.com/watch?v=wtzLMDcNd6A",
    tags: ["Quantitative Aptitude","Data Interpretation"],
    topicKeywords: ["data interpretation","tables","charts","graphs"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused DI lesson; supplement with caselets, missing DI, mixed graphs and calculation-heavy sets.",  },
  {
    id: "7emWGsPAsS8",
    title: "Agronomy and Field Crops — NABARD ARD Foundation Class",
    examSlugs: ["nabard-grade-a"],
    publisher: "WritED",
    duration: "Approx. 1 hour",
    description: "Detailed introduction to agronomy, crop classification, crop seasons, crop relationships, crop intensity, plant terminology and tillage.",
    sourceUrl: "https://www.youtube.com/watch?v=7emWGsPAsS8",
    tags: ["NABARD Grade A","ARD","Agronomy"],
    topicKeywords: ["agronomy and crop production","agronomy","field crops","crop classification","kharif","rabi","zaid","cropping systems"],
    language: "English",
    videoType: "concept",
    coverage: "Topic-specific foundation class with chapter timestamps. It does not cover the full crop-production syllabus, all crop practices or every agro-climatic zone.",  },
  {
    id: "4VXhPjN-Wf0",
    title: "Soil Science and Soil Fertility — NABARD ARD",
    examSlugs: ["nabard-grade-a"],
    publisher: "CLARITY",
    duration: "Focused ARD lecture",
    description: "Covers major soil types, soil fertility, fertilisers, soil erosion, soil conservation and watershed management.",
    sourceUrl: "https://www.youtube.com/watch?v=4VXhPjN-Wf0",
    tags: ["NABARD Grade A","ARD","Soil science"],
    topicKeywords: ["soil and water conservation","soil and water resources","soil types","soil fertility","fertilisers","soil erosion","watershed management"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Syllabus-aligned lecture from 2021. Core concepts remain useful, but update soil-health programmes, fertiliser policy and current data.",  },
  {
    id: "uDFE0DGUpao",
    title: "Post-Harvest Management of Horticulture Crops — NABARD ARD",
    examSlugs: ["nabard-grade-a"],
    publisher: "EduTap",
    duration: "Focused ARD lecture",
    description: "Topic-specific lesson on post-harvest management of horticultural crops.",
    sourceUrl: "https://www.youtube.com/watch?v=uDFE0DGUpao",
    tags: ["NABARD Grade A","ARD","Horticulture"],
    topicKeywords: [ "horticulture and plantation crops", "plantation and horticulture", "post harvest management", "post-harvest management", "horticulture value chains"],
    language: "English",
    videoType: "concept",
    coverage: "Focused post-harvest lesson. It does not replace production technology for fruits, vegetables, spices, plantation crops or protected cultivation.",  },
  {
    id: "PUJ67n3CdYQ",
    title: "Composite Fish Culture — NABARD ARD",
    examSlugs: ["nabard-grade-a"],
    publisher: "EduTap",
    duration: "Focused ARD lecture",
    description: "Explains composite fish culture and its role in pond-based aquaculture.",
    sourceUrl: "https://www.youtube.com/watch?v=PUJ67n3CdYQ",
    tags: ["NABARD Grade A","ARD","Fisheries"],
    topicKeywords: ["fisheries and allied activities","fisheries and aquaculture","composite fish culture","aquaculture"],
    language: "English",
    videoType: "concept",
    coverage: "Focused composite-fish-culture lesson, not a complete fisheries course. Supplement with fish breeding, hatcheries, pond management, fish health and marine/brackish-water aquaculture.",  },
  {
    id: "hKO7qDyoQ5M",
    title: "Animal Husbandry — NABARD ARD Lecture",
    examSlugs: ["nabard-grade-a"],
    publisher: "Aspirants 365",
    duration: "Focused ARD lecture",
    description: "Topic-specific animal husbandry lecture for NABARD ARD preparation.",
    sourceUrl: "https://www.youtube.com/watch?v=hKO7qDyoQ5M",
    tags: ["NABARD Grade A","ARD","Animal husbandry"],
    topicKeywords: ["animal husbandry and dairy development","animal husbandry and fisheries","animal husbandry and livestock","livestock","dairy","poultry"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused animal-husbandry lecture. Check the syllabus notes for breeds, feeds/fodders, nutrition, reproduction, disease prevention, veterinary services and dairy economics.",
  },
  {
    id: "ncumCzmj9AU",
    title: "Syllogism — Basic Concepts and Rules",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Exams",
    duration: "Focused concept lesson",
    description: "Introduces syllogism statements, Venn-diagram reasoning and conclusion testing.",
    sourceUrl: "https://www.youtube.com/watch?v=ncumCzmj9AU",
    tags: ["Reasoning","Syllogism"],
    topicKeywords: ["syllogism","logical reasoning"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Foundation lesson; supplement with possibility cases, reverse syllogism and advanced statement combinations.",  },
  {
    id: "ekwPDGyd79s",
    title: "Inequality — Basic Rules and Concepts",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Exams",
    duration: "Focused concept lesson",
    description: "Explains direct inequality symbols and conclusion-based questions.",
    sourceUrl: "https://www.youtube.com/watch?v=ekwPDGyd79s",
    tags: ["Reasoning","Inequality"],
    topicKeywords: ["inequalities","inequality","logical reasoning"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson; supplement with coded and reverse inequalities.",  },
  {
    id: "WZU5Ns0mMWE",
    title: "Coded Inequality — Reasoning Concepts",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Exams",
    duration: "Focused concept lesson",
    description: "Coded inequality symbols and decoding-based conclusion questions.",
    sourceUrl: "https://www.youtube.com/watch?v=WZU5Ns0mMWE",
    tags: ["Reasoning","Coded Inequality"],
    topicKeywords: ["coded inequality","inequalities"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused subtopic lesson; supplement with mixed coded/direct inequality practice.",  },
  {
    id: "rxrZs3zxO54",
    title: "Reverse Inequality — Reasoning Concepts",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Exams",
    duration: "Focused concept lesson",
    description: "Reverse inequality relationships and conclusion evaluation.",
    sourceUrl: "https://www.youtube.com/watch?v=rxrZs3zxO54",
    tags: ["Reasoning","Reverse Inequality"],
    topicKeywords: ["reverse inequality","inequalities"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused subtopic lesson; supplement with coded inequality and multi-statement sets.",  },
  {
    id: "BNTKNpaKfzE",
    title: "Alphanumeric Series — Reasoning Tricks and Concepts",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Exams",
    duration: "Focused concept lesson",
    description: "Alphanumeric series patterns and position-based reasoning.",
    sourceUrl: "https://www.youtube.com/watch?v=BNTKNpaKfzE",
    tags: ["Reasoning","Alphanumeric Series"],
    topicKeywords: ["alphanumeric series","coding","analytical reasoning"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused topic lesson; supplement with mixed letter-number-symbol series.",  },
  {
    id: "E60NWLSnBVI",
    title: "Coding-Decoding — Basic Concepts",
    examSlugs: ["sebi-grade-a","nabard-grade-a", "rbi-grade-b"],
    publisher: "Adda247 Banking Exams",
    duration: "Focused concept lesson",
    description: "Coding-decoding patterns and logical transformations.",
    sourceUrl: "https://www.youtube.com/watch?v=E60NWLSnBVI",
    tags: ["Reasoning","Coding Decoding"],
    topicKeywords: ["coding-decoding","coding decoding","coding","logical reasoning"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Foundation lesson; supplement with new-pattern, Chinese coding and conditional coding questions.",  },
  {
    id: "J1k2LfcA5wc",
    title: "Blood Relations — Basic Concepts and Tricks",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Exams",
    duration: "Focused concept lesson",
    description: "Family-tree methods and relationship identification.",
    sourceUrl: "https://www.youtube.com/watch?v=J1k2LfcA5wc",
    tags: ["Reasoning","Blood Relations"],
    topicKeywords: ["blood relations","blood relation","logical reasoning"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Foundation lesson; supplement with coded, generation-based and complex family-tree questions.",  },
  {
    id: "W74D_q9UQos",
    title: "Coded Blood Relations — Reasoning",
    examSlugs: ["sebi-grade-a","nabard-grade-a", "rbi-grade-b"],
    publisher: "Adda247 Banking Exams",
    duration: "Focused concept lesson",
    description: "Coded family relationships and decoding techniques.",
    sourceUrl: "https://www.youtube.com/watch?v=W74D_q9UQos",
    tags: ["Reasoning","Coded Blood Relations"],
    topicKeywords: ["coded blood relation","blood relations"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused subtopic lesson; supplement with multi-person family-tree questions.",  },
  {
    id: "QcTbQ5SIVSI",
    title: "Order and Ranking — Basic Concepts",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Exams",
    duration: "Focused concept lesson",
    description: "Ranking from left/right, total positions and relative-order problems.",
    sourceUrl: "https://www.youtube.com/watch?v=QcTbQ5SIVSI",
    tags: ["Reasoning","Order and Ranking"],
    topicKeywords: ["order and ranking","ranking","logical reasoning"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson; supplement with comparison and mixed ranking questions.",  },
  {
    id: "gKeJdNkt1Vo",
    title: "Direction and Distance — Reasoning Concepts",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Exams",
    duration: "Focused concept lesson",
    description: "Direction sense, turns, distance and angle-based reasoning.",
    sourceUrl: "https://www.youtube.com/watch?v=gKeJdNkt1Vo",
    tags: ["Reasoning","Direction"],
    topicKeywords: ["direction","direction and distance","logical reasoning"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused foundation lesson; supplement with shortest-distance and multi-turn problems.",  },
  {
    id: "aHEWcn_bPYc",
    title: "Seating Arrangement — Reasoning Foundation",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Exams",
    duration: "Focused concept lesson",
    description: "Seating arrangement patterns and structured solving methods.",
    sourceUrl: "https://www.youtube.com/watch?v=aHEWcn_bPYc",
    tags: ["Reasoning","Seating Arrangement"],
    topicKeywords: ["seating arrangement","seating arrangements","puzzles"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused foundation lesson; supplement with circular, square, parallel-row, floor and variable-based arrangements.",  },
  {
    id: "fstADw3sBdk",
    title: "Puzzles — Basic Concepts and Solving Approach",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Exams",
    duration: "Focused concept lesson",
    description: "Puzzle-solving fundamentals and common arrangement structures.",
    sourceUrl: "https://www.youtube.com/watch?v=fstADw3sBdk",
    tags: ["Reasoning","Puzzles"],
    topicKeywords: ["puzzles","logical reasoning","analytical reasoning"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Foundation lesson; supplement with floor/flat, box, scheduling, month, comparison and high-difficulty mixed puzzles.",  },
  {
    id: "u4p6VBRUK3E",
    title: "Data Sufficiency — Reasoning Concepts",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Banking Exams",
    duration: "Focused concept lesson",
    description: "How to test whether given statements are sufficient to answer a question.",
    sourceUrl: "https://www.youtube.com/watch?v=u4p6VBRUK3E",
    tags: ["Reasoning","Data Sufficiency"],
    topicKeywords: ["data sufficiency","logical reasoning"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson; supplement with two-statement, three-statement and quantitative data-sufficiency formats.",
  },
  {
    id: "R5LyRD-nIZs",
    title: "NABARD ARD June 2026 Current Affairs",
    examSlugs: ["nabard-grade-a"],
    publisher: "Anuj Jindal",
    duration: "Monthly current-affairs session",
    description: "June 2026 agriculture and rural development current affairs, schemes, fisheries, exports and NABARD-related updates.",
    sourceUrl: "https://www.youtube.com/watch?v=R5LyRD-nIZs",
    tags: ["NABARD Grade A","ARD","Current Affairs","June 2026"],
    topicKeywords: ["current affairs", "rural and agricultural current affairs","agriculture current affairs","rural credit","government schemes","agriculture schemes","fisheries","rural development"],
    language: "English",
    videoType: "current-update",
    coverage: "Month-specific June 2026 update. It is not a full-year current-affairs course; combine with other months and verify figures against official releases.",
  },
  {
    id: "X1gb5dZrUko",
    title: "Important Government Schemes for NABARD Grade A 2026",
    examSlugs: ["nabard-grade-a", "rbi-grade-b"],
    publisher: "EduTap",
    duration: "Focused current-affairs revision",
    description: "Revision session on important government schemes relevant to NABARD Grade A 2026, including agriculture and rural-development initiatives.",
    sourceUrl: "https://www.youtube.com/watch?v=X1gb5dZrUko",
    tags: ["NABARD Grade A","Government Schemes","Current Affairs"],
    topicKeywords: ["rural and agricultural current affairs","rural and financial current affairs","government schemes","agricultural schemes","rural programmes"],
    language: "English",
    videoType: "current-update",
    coverage: "Focused schemes revision. Use official scheme guidelines and the latest ministry updates for eligibility, outlays and implementation status.",
  },
  {
    id: "spyecEuDJXY",
    title: "Banking and Finance Current Affairs — July to October 2026",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "Adda247 Regulatory Bodies & SO",
    duration: "Four-month current-affairs revision",
    description: "Covers RBI circulars and monetary policy, SEBI notifications, PIB developments, financial-sector news, economic indicators and banking awareness from July to October 2026.",
    sourceUrl: "https://www.youtube.com/watch?v=spyecEuDJXY",
    tags: ["SEBI Grade A","NABARD Grade A","Banking","Finance","Current Affairs"],
    topicKeywords: [ "general and financial awareness", "rural and financial current affairs", "financial sector and markets", "financial system and markets", "recent developments in the financial sector", "banking and finance current affairs", "sebi updates", "rbi updates", "current national and international events", "financial and economic news", "union budget", "economic survey", "government schemes", "public finance", "inflation", "fiscal policy", "monetary policy", "indices and recent policy developments", "rural infrastructure and institutions"],
    language: "English/Hindi",
    videoType: "current-update",
    coverage: "Four-month update for July–October 2026 only. It does not cover the entire current-affairs window; supplement with November–December updates and official RBI/SEBI releases.",
  },

  {
    id: "-LznItHqeLI",
    title: "Agricultural Extension — Full Theory, KVKs, Methods and PYQs",
    examSlugs: ["nabard-grade-a"],
    publisher: "EduAastra",
    duration: "Full-topic lecture",
    description: "Detailed agricultural extension class covering extension fundamentals, rural sociology, extension methods, extension approaches, KVKs, ATMA, communication models, ICT in agriculture and programme delivery.",
    sourceUrl: "https://www.youtube.com/watch?v=-LznItHqeLI",
    tags: ["NABARD Grade A","ARD","Agricultural Extension"],
    topicKeywords: ["agricultural extension","extension systems and methods","extension methods","evaluation of extension programmes","krishi vigyan kendras","kvks","agricultural technology dissemination","atmas","rural sociology","extension communication","digital agriculture"],
    language: "English/Hindi",
    videoType: "concept",
    coverage: "Topic-specific lecture with a detailed syllabus checklist. It is a 2025-cycle class; update schemes, institutional names and digital-agriculture initiatives from current official sources.",
  },
  {
    id: "jgg5sdjiyPc",
    title: "Agricultural Marketing — Definition, Scope and Importance",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "Introduces agricultural marketing, its scope, importance and functions, including the features that distinguish agricultural markets.",
    sourceUrl: "https://www.youtube.com/watch?v=jgg5sdjiyPc",
    tags: ["NABARD Grade A","ARD","Agricultural Marketing"],
    topicKeywords: ["agricultural economics and marketing","agricultural marketing","marketing functions","farm marketing"],
    language: "English",
    videoType: "concept",
    coverage: "University foundation lecture. Supplement with Indian mandi structure, e-NAM, MSP, APMC reforms, FPO marketing and current price-policy updates.",
  },
  {
    id: "MV3VL9gtgsc",
    title: "Agricultural Market Structure, Marketing Mix and Classification",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "Explains market structure, segmentation, marketing mix and classification of agricultural markets.",
    sourceUrl: "https://www.youtube.com/watch?v=MV3VL9gtgsc",
    tags: ["NABARD Grade A","ARD","Agricultural Marketing"],
    topicKeywords: ["agricultural marketing","agricultural markets","market structure","market classification","marketing mix"],
    language: "English",
    videoType: "concept",
    coverage: "Focused academic lesson. Pair with Indian agricultural market institutions, regulated markets, e-NAM and cooperative marketing.",
  },
  {
    id: "-V-Y5klejSg",
    title: "Agricultural Demand, Supply and Producer Surplus",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "Explains demand and supply for farm commodities, producer surplus, marketable surplus and marketed surplus.",
    sourceUrl: "https://www.youtube.com/watch?v=-V-Y5klejSg",
    tags: ["NABARD Grade A","ARD","Agricultural Economics"],
    topicKeywords: ["agricultural economics and marketing","factors of agricultural production","agricultural markets","demand and supply","marketable surplus","marketed surplus"],
    language: "English",
    videoType: "concept",
    coverage: "Focused economics lesson. Supplement with price elasticity, farm-gate price formation and Indian MSP/procurement policy.",
  },
  {
    id: "qWlhzTI0ooo",
    title: "Agricultural Pricing and Market Promotion",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "Covers pricing considerations, cost-based and competition-based pricing, market promotion and branding of agricultural commodities.",
    sourceUrl: "https://www.youtube.com/watch?v=qWlhzTI0ooo",
    tags: ["NABARD Grade A","ARD","Agricultural Marketing"],
    topicKeywords: ["agricultural marketing","agricultural price policy","price policy","marketing promotion","agricultural branding"],
    language: "English",
    videoType: "concept",
    coverage: "Focused pricing lesson. It does not replace the detailed MSP formula, CACP methodology or procurement-policy lesson.",
  },
  {
    id: "8h6nUcGN15k",
    title: "Agricultural Marketing Costs, Margins and Price Spread",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "Explains marketing costs, marketing margins, price spread and marketing-channel efficiency.",
    sourceUrl: "https://www.youtube.com/watch?v=8h6nUcGN15k",
    tags: ["NABARD Grade A","ARD","Agricultural Marketing"],
    topicKeywords: ["agricultural marketing","marketing costs","marketing margins","price spread","marketing efficiency"],
    language: "English",
    videoType: "concept",
    coverage: "Focused academic lesson. Supplement with Indian commodity-specific channel examples and current market infrastructure.",
  },
  {
    id: "1-ngDk6f-c4",
    title: "Types of Agencies and Their Roles in Agricultural Marketing",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "Introduces market agencies, marketing channels, channel levels, market integration and efficiency.",
    sourceUrl: "https://www.youtube.com/watch?v=1-ngDk6f-c4",
    tags: ["NABARD Grade A","ARD","Agricultural Marketing"],
    topicKeywords: ["agricultural marketing","market agencies","agricultural marketing institutions","marketing channels","cooperative marketing"],
    language: "English",
    videoType: "concept",
    coverage: "Focused lesson. Supplement with FCI, CWC, SWC, CACP, DMI, NAFED, e-NAM and FPO marketing roles.",
  },
  {
    id: "83sbEnSvXsE",
    title: "Minimum Support Price — Complete Class for NABARD ARD",
    examSlugs: ["nabard-grade-a"],
    publisher: "Agri2Culture Family",
    duration: "Complete topic class",
    description: "Explains MSP objectives, history, CACP, CCEA approval, A2/A2+FL/C2 cost concepts, Swaminathan Commission recommendation, crops covered, procurement agencies and MSP limitations.",
    sourceUrl: "https://www.youtube.com/watch?v=83sbEnSvXsE",
    tags: ["NABARD Grade A","ARD","MSP","Agricultural Price Policy"],
    topicKeywords: ["agricultural economics and marketing","price policy and msp","minimum support price","msp","cacp","a2","a2+fl","c2 cost","procurement price","agricultural price policy"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Detailed MSP topic class with cost concepts and procurement context. Verify the latest official MSP crop list, cost estimates and procurement updates for the exam year.",
  },
  {
    id: "pI1x9S3Oh9s",
    title: "Agricultural Price Policy and Administered Prices",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "Explains administered agricultural prices, MSP, CACP recommendations, buffer stocks, procurement and issue prices.",
    sourceUrl: "https://www.youtube.com/watch?v=pI1x9S3Oh9s",
    tags: ["NABARD Grade A","ARD","MSP","Price Policy"],
    topicKeywords: ["agricultural economics and marketing","price policy and msp","agricultural price policy","minimum support price","procurement price","buffer stocks"],
    language: "English",
    videoType: "concept",
    coverage: "Focused price-policy lecture. Use current PIB and CACP releases for the latest crop-wise MSP decisions.",
  },

  {
    id: "dyNlxZyEHNA",
    title: "NABARD Grade A 2026 — Animal Husbandry and Poultry, Part 1",
    examSlugs: ["nabard-grade-a"],
    publisher: "EduTap · Regulatory Bodies Examinations",
    duration: "ARD topic lecture",
    description: "Part 1 of EduTap's 2026 ARD free-class series on animal husbandry and poultry.",
    sourceUrl: "https://www.youtube.com/watch?v=dyNlxZyEHNA",
    tags: ["NABARD Grade A","ARD","Animal Husbandry","Poultry"],
    topicKeywords: [ "animal husbandry and dairy development", "animal husbandry and fisheries", "animal husbandry and livestock", "livestock", "poultry", "dairy", "animal husbandry systems and breeds", "animal breeds", "feeds and fodders", "animal nutrition", "disease control", "veterinary services", "mixed farming"],
    language: "English",
    videoType: "concept",
    coverage: "Part 1 of a multi-part series. Complete Part 2 and use the syllabus checklist for breeds, nutrition, feeds/fodders, reproduction, animal health and veterinary services.",
  },
  {
    id: "m7TAdWSToWM",
    title: "NABARD Grade A 2026 — Animal Husbandry and Poultry, Part 2",
    examSlugs: ["nabard-grade-a"],
    publisher: "EduTap · Regulatory Bodies Examinations",
    duration: "ARD topic lecture",
    description: "Part 2 of EduTap's 2026 ARD free-class series on animal husbandry and poultry.",
    sourceUrl: "https://www.youtube.com/watch?v=m7TAdWSToWM",
    tags: ["NABARD Grade A","ARD","Animal Husbandry","Poultry"],
    topicKeywords: [ "animal husbandry and dairy development", "animal husbandry and fisheries", "animal husbandry and livestock", "livestock", "poultry", "dairy", "animal husbandry systems and breeds", "animal breeds", "feeds and fodders", "animal nutrition", "disease control", "veterinary services", "mixed farming"],
    language: "English",
    videoType: "concept",
    coverage: "Part 2 of a multi-part series. Together with Part 1, it provides structured topic teaching; verify that all breeds, feeds/fodders, nutrition, reproduction and disease-control subtopics are covered.",
  },
  {
    id: "c1L-eSvr9Jk",
    title: "NABARD ARD — Water Resources and Irrigation Management",
    examSlugs: ["nabard-grade-a"],
    publisher: "CLARITY",
    duration: "Complete topic lecture",
    description: "Covers water resources, irrigation types and methods, water-use efficiency, micro-irrigation, irrigation scheduling, command-area development and MCQs.",
    sourceUrl: "https://www.youtube.com/watch?v=c1L-eSvr9Jk",
    tags: ["NABARD Grade A","ARD","Irrigation","Water Resources"],
    topicKeywords: [ "irrigation and water resources", "water resources", "types of irrigation", "irrigation management", "crop-water requirements", "command area development", "micro-irrigation", "water use efficiency", "types and sources of irrigation", "irrigation pumps", "major medium and minor irrigation systems", "irrigation and water-resource conservation"],
    language: "English",
    videoType: "concept",
    coverage: "Topic-specific lecture from 2020. Supplement with current irrigation programmes, water-resource data and detailed pump/irrigation-system material.",
  },
  {
    id: "sbXHIOdIQuM",
    title: "NABARD ARD — Farm Power and Agricultural Engineering",
    examSlugs: ["nabard-grade-a"],
    publisher: "CLARITY",
    duration: "Complete topic lecture",
    description: "Covers farm power sources, machinery, tractors, engines, efficiency, renewable farm power and MCQs.",
    sourceUrl: "https://www.youtube.com/watch?v=sbXHIOdIQuM",
    tags: ["NABARD Grade A","ARD","Farm Power","Agricultural Engineering"],
    topicKeywords: [ "farm engineering and storage", "farm machinery and power", "farm power", "human power", "animal power", "mechanical power", "electrical power", "wind power", "solar power", "biomass power", "agricultural engineering", "mechanisation", "biofuels", "water harvesting structures", "farm ponds", "agro processing", "controlled and modified storage", "perishable food storage", "godowns", "bins", "grain silos"],
    language: "English",
    videoType: "concept",
    coverage: "Topic-specific lecture from 2020. Supplement with biofuels, water-harvesting structures, agro-processing, controlled storage, godowns, bins and grain silos.",
  },
  {
    id: "3OEKcOQrX40",
    title: "NABARD Grade A 2026 — Plantation and Horticulture Crops, Part 1",
    examSlugs: ["nabard-grade-a"],
    publisher: "EduTap · Regulatory Bodies Examinations",
    duration: "ARD topic lecture",
    description: "Part 1 of the 2026 ARD free-class series on plantation and horticulture crops.",
    sourceUrl: "https://www.youtube.com/watch?v=3OEKcOQrX40",
    tags: ["NABARD Grade A","ARD","Horticulture","Plantation Crops"],
    topicKeywords: ["horticulture and plantation crops","plantation and horticulture","fruits","vegetables","spices","plantation crops","production technology"],
    language: "English",
    videoType: "concept",
    coverage: "Part 1 of a multi-part series. Supplement with Part 2, protected cultivation, post-harvest management, processing and value-chain topics.",
  },
  {
    id: "ecd1fdAwDDk",
    title: "Importance and Scope of Fruit and Plantation Crops",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "Introduces fruit and plantation crops, their importance, scope, production status and nutritional value.",
    sourceUrl: "https://www.youtube.com/watch?v=ecd1fdAwDDk",
    tags: ["NABARD Grade A","ARD","Horticulture"],
    topicKeywords: ["horticulture and plantation crops","plantation and horticulture","fruits","plantation crops","horticulture branches"],
    language: "English",
    videoType: "concept",
    coverage: "University foundation lecture. Supplement with crop-wise production technology, vegetables, spices, protected cultivation and post-harvest management.",
  },
  {
    id: "39dxhBwTmoE",
    title: "Production Technology of Mango and Banana",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused crop-production lecture",
    description: "Crop-specific production technology for mango and banana, including varieties, propagation and crop management.",
    sourceUrl: "https://www.youtube.com/watch?v=39dxhBwTmoE",
    tags: ["NABARD Grade A","ARD","Fruit Crops"],
    topicKeywords: ["horticulture and plantation crops","production technology","mango","banana","fruit crops"],
    language: "English",
    videoType: "concept",
    coverage: "Crop-specific lesson for mango and banana only. Add other fruit, vegetable, spice and plantation-crop lessons to complete the crop list.",
  },
  {
    id: "0qLwATBWTCg",
    title: "Production Technology of Cocoa",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused crop-production lecture",
    description: "Production and processing concepts for cocoa as a plantation crop.",
    sourceUrl: "https://www.youtube.com/watch?v=0qLwATBWTCg",
    tags: ["NABARD Grade A","ARD","Plantation Crops"],
    topicKeywords: ["horticulture and plantation crops","plantation and horticulture","cocoa","plantation crops","production technology"],
    language: "English",
    videoType: "concept",
    coverage: "Crop-specific plantation-crop lesson. Supplement with tea, coffee, rubber, coconut, arecanut and cashew.",
  },
  {
    id: "-Iw6R0pho4c",
    title: "Production Technology of Cashew",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused crop-production lecture",
    description: "Cashew cultivation, production technology and processing.",
    sourceUrl: "https://www.youtube.com/watch?v=-Iw6R0pho4c",
    tags: ["NABARD Grade A","ARD","Plantation Crops"],
    topicKeywords: ["horticulture and plantation crops","plantation and horticulture","cashew","plantation crops","production technology"],
    language: "English",
    videoType: "concept",
    coverage: "Crop-specific lesson. Supplement with other plantation crops and protected cultivation.",
  },
  {
    id: "j-gpYFBktuc",
    title: "Rubber Tapping and Production",
    examSlugs: ["nabard-grade-a"],
    publisher: "TNAU Agritech / CUTM Courseware",
    duration: "Focused crop-production lecture",
    description: "Rubber plantation and tapping techniques, including latex production and processing basics.",
    sourceUrl: "https://www.youtube.com/watch?v=j-gpYFBktuc",
    tags: ["NABARD Grade A","ARD","Plantation Crops"],
    topicKeywords: ["horticulture and plantation crops","plantation and horticulture","rubber","plantation crops","production technology"],
    language: "English",
    videoType: "concept",
    coverage: "Focused rubber-crop lesson. Supplement with tea, coffee, cocoa, coconut, arecanut and cashew.",
  },
  {
    id: "-Is-Y84Bl_Q",
    title: "Aquaculture — Basics, Definition and Scope",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "Introduces aquaculture, its definition, scope and role in fish production.",
    sourceUrl: "https://www.youtube.com/watch?v=-Is-Y84Bl_Q",
    tags: ["NABARD Grade A","ARD","Fisheries","Aquaculture"],
    topicKeywords: ["fisheries and allied activities","fisheries and aquaculture","aquaculture","aquaculture systems"],
    language: "English",
    videoType: "concept",
    coverage: "Foundation lesson. Supplement with inland, brackish-water and marine systems, breeding, hatcheries, fish health and post-harvest value chains.",
  },
  {
    id: "Y3GaZhYr6TM",
    title: "History and Development of Aquaculture",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "History and present development of aquaculture at national and global levels.",
    sourceUrl: "https://www.youtube.com/watch?v=Y3GaZhYr6TM",
    tags: ["NABARD Grade A","ARD","Fisheries","Aquaculture"],
    topicKeywords: ["fisheries and allied activities","fisheries and aquaculture","aquaculture history","aquaculture development"],
    language: "English",
    videoType: "concept",
    coverage: "Background lesson. Supplement with current Indian fisheries production, schemes and institutional developments.",
  },
  {
    id: "EB6UEWhadsM",
    title: "Aquaculture Systems — Pond and Pen Culture",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "Introduces pond and pen aquaculture systems.",
    sourceUrl: "https://www.youtube.com/watch?v=EB6UEWhadsM",
    tags: ["NABARD Grade A","ARD","Fisheries","Aquaculture"],
    topicKeywords: ["fisheries and allied activities","fisheries and aquaculture","pond culture","pen culture","aquaculture systems"],
    language: "English",
    videoType: "concept",
    coverage: "Focused aquaculture-system lesson. Supplement with cage, running-water, integrated and zero-water-exchange systems.",
  },
  {
    id: "YBQSFphHD34",
    title: "Cage Culture in Aquaculture",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "Explains cage-based aquaculture systems.",
    sourceUrl: "https://www.youtube.com/watch?v=YBQSFphHD34",
    tags: ["NABARD Grade A","ARD","Fisheries","Aquaculture"],
    topicKeywords: ["fisheries and allied activities","fisheries and aquaculture","cage culture","aquaculture systems"],
    language: "English",
    videoType: "concept",
    coverage: "Focused cage-culture lesson; supplement with other inland, brackish-water and marine systems.",
  },
  {
    id: "Sff1TP0Y6oo",
    title: "Zero Water Exchange Aquaculture Systems",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "Introduces zero-water-exchange aquaculture systems.",
    sourceUrl: "https://www.youtube.com/watch?v=Sff1TP0Y6oo",
    tags: ["NABARD Grade A","ARD","Fisheries","Aquaculture"],
    topicKeywords: ["fisheries and allied activities","fisheries and aquaculture","zero water exchange","aquaculture systems"],
    language: "English",
    videoType: "concept",
    coverage: "Focused system lesson. Supplement with water quality, stocking, feeding, biosecurity and disease management.",
  },
  {
    id: "6YMiy7LUln8",
    title: "Pond Management — Pre-Stocking and Post-Stocking",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "Covers preparation and management of aquaculture ponds before and after stocking.",
    sourceUrl: "https://www.youtube.com/watch?v=6YMiy7LUln8",
    tags: ["NABARD Grade A","ARD","Fisheries","Pond Management"],
    topicKeywords: ["fisheries and allied activities","fisheries and aquaculture","pond management","stocking","aquaculture management"],
    language: "English",
    videoType: "concept",
    coverage: "Focused pond-management lesson. Supplement with hatchery management, feeding, water quality and fish health.",
  },
  {
    id: "NQ7NvZCFLA0",
    title: "Water and Soil Quality for Fish Production",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "Explains water and soil quality in relation to aquaculture productivity.",
    sourceUrl: "https://www.youtube.com/watch?v=NQ7NvZCFLA0",
    tags: ["NABARD Grade A","ARD","Fisheries","Water Quality"],
    topicKeywords: ["fisheries and allied activities","fisheries and aquaculture","water quality","soil quality","fish production","aquaculture management"],
    language: "English",
    videoType: "concept",
    coverage: "Focused water/soil-quality lesson. Supplement with fish disease, breeding, hatchery and post-harvest topics.",
  },

  {
    id: "lZhvpD2p-dQ",
    title: "NABARD ARD Chapter 1 — Agriculture: Definition, Meaning and Branches",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "Chapter lecture",
    description: "Introduces agriculture, its meaning, branches and foundational concepts.",
    sourceUrl: "https://www.youtube.com/watch?v=lZhvpD2p-dQ",
    tags: ["NABARD Grade A","ARD","Agriculture"],
    topicKeywords: ["agronomy and crop production","agriculture definition","meaning and branches of agriculture","agriculture branches"],
    language: "English/Hindi",
    videoType: "concept",
    coverage: "Foundational chapter lesson. Continue with agronomy, crop classification, crop systems and production factors.",
  },
  {
    id: "wg4gpMnzFcs",
    title: "NABARD ARD Chapter 2 — Agronomy Fully Explained",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "Chapter lecture",
    description: "Explains agronomy, its scope and core principles for NABARD ARD.",
    sourceUrl: "https://www.youtube.com/watch?v=wg4gpMnzFcs",
    tags: ["NABARD Grade A","ARD","Agronomy"],
    topicKeywords: [ "agronomy and crop production", "agronomy", "scope and principles of agronomy", "crop production practices", "agronomic practices"],
    language: "English/Hindi",
    videoType: "concept",
    coverage: "Focused agronomy chapter. Supplement with detailed crop-production practices and crop-specific agronomy.",
  },
  {
    id: "xaif7hlM25g",
    title: "NABARD ARD Chapter 3 — Classification of Field Crops",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "Chapter lecture",
    description: "Covers classification of field crops and their agricultural importance.",
    sourceUrl: "https://www.youtube.com/watch?v=xaif7hlM25g",
    tags: ["NABARD Grade A","ARD","Field Crops"],
    topicKeywords: ["agronomy and crop production","classification of field crops","field crops"],
    language: "English/Hindi",
    videoType: "concept",
    coverage: "Focused field-crop classification lesson. Supplement with crop seasons, varieties and production practices.",
  },

  {
    id: "Joh68XsZh4M",
    title: "NABARD ARD Chapter 4 — Agro-Climatic and Agro-Ecological Zones",
    examSlugs: ["nabard-grade-a", "rbi-grade-b"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "Chapter lecture",
    description: "Explains agro-climatic and agro-ecological zones with important exam questions.",
    sourceUrl: "https://www.youtube.com/watch?v=Joh68XsZh4M",
    tags: ["NABARD Grade A","ARD","Agro-climatic Zones"],
    topicKeywords: ["agronomy and crop production","agro-climatic zones","agro-ecological zones"],
    language: "English/Hindi",
    videoType: "concept",
    coverage: "Focused chapter lesson. Update current zone classifications and related official datasets where relevant.",
  },
  {
    id: "WI7Wci0jzjI",
    title: "NABARD ARD Chapter 5 — Cropping Pattern: Types and Examples",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "Chapter lecture",
    description: "Covers cropping pattern, cropping systems and examples.",
    sourceUrl: "https://www.youtube.com/watch?v=WI7Wci0jzjI",
    tags: ["NABARD Grade A","ARD","Cropping Systems"],
    topicKeywords: ["agronomy and crop production","cropping systems","cropping pattern","crop rotation"],
    language: "English/Hindi",
    videoType: "concept",
    coverage: "Focused cropping-systems lesson. Supplement with intercropping, mixed cropping, multiple cropping and intensity calculations.",
  },
  {
    id: "HTHXHYrSZj4",
    title: "NABARD ARD Chapter 6 — Dryland Agriculture",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "Chapter lecture",
    description: "Explains dryland agriculture concepts, constraints and management strategies.",
    sourceUrl: "https://www.youtube.com/watch?v=HTHXHYrSZj4",
    tags: ["NABARD Grade A","ARD","Dryland Agriculture"],
    topicKeywords: ["agronomy and crop production","dryland agriculture","rainfed farming"],
    language: "English/Hindi",
    videoType: "concept",
    coverage: "Focused dryland lesson. Supplement with drought-proofing, watershed practices and climate-resilient crop choices.",
  },
  {
    id: "WF1neYob4GQ",
    title: "NABARD ARD Chapter 11 — Factors Affecting Crop Production",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "Chapter lecture",
    description: "Covers factors that influence crop production and yield.",
    sourceUrl: "https://www.youtube.com/watch?v=WF1neYob4GQ",
    tags: ["NABARD Grade A","ARD","Crop Production"],
    topicKeywords: ["agronomy and crop production","factors affecting crop production","crop production factors"],
    language: "English/Hindi",
    videoType: "concept",
    coverage: "Focused crop-production chapter. Supplement with crop-wise practices and current production estimates.",
  },
  {
    id: "A0FMTNkj0pM",
    title: "NABARD ARD Chapter 8 — Agricultural Meteorology",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "Chapter lecture",
    description: "Introduces agricultural meteorology, weather parameters and their relevance to crop production.",
    sourceUrl: "https://www.youtube.com/watch?v=A0FMTNkj0pM",
    tags: ["NABARD Grade A","ARD","Agrometeorology"],
    topicKeywords: ["seeds and agricultural meteorology","agricultural meteorology","weather parameters","agrometeorology"],
    language: "English/Hindi",
    videoType: "concept",
    coverage: "Focused agrometeorology chapter. Supplement with instruments, monsoon, El Niño/La Niña and crop-weather relationships.",
  },
  {
    id: "dPPH88jZ9v4",
    title: "NABARD ARD Chapter 9 — Crop-Weather Advisory",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "Chapter lecture",
    description: "Explains crop-weather relationships and crop-weather advisory concepts.",
    sourceUrl: "https://www.youtube.com/watch?v=dPPH88jZ9v4",
    tags: ["NABARD Grade A","ARD","Crop Weather"],
    topicKeywords: ["seeds and agricultural meteorology","crop-weather advisory","crop weather relationships","weather-based farm advisories"],
    language: "English/Hindi",
    videoType: "concept",
    coverage: "Focused advisory lesson. Supplement with current IMD agro-meteorological services and digital advisory platforms.",
  },
  {
    id: "uw8cJVcvifE",
    title: "NABARD ARD Chapter 10 — Organic Agriculture",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "Chapter lecture",
    description: "Introduces organic agriculture, principles and practices.",
    sourceUrl: "https://www.youtube.com/watch?v=uw8cJVcvifE",
    tags: ["NABARD Grade A","ARD","Organic Farming"],
    topicKeywords: ["climate-resilient and sustainable agriculture","organic farming","organic agriculture","natural farming"],
    language: "English/Hindi",
    videoType: "concept",
    coverage: "Focused organic-agriculture lesson. Supplement with certification, PGS-India, NPOP, natural-farming schemes and current policy.",
  },
  {
    id: "Fwxxzr5v4o4",
    title: "NABARD ARD Chapter 13 — System of Crop Intensification and Precision Farming",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "Chapter lecture",
    description: "Covers the System of Crop Intensification and precision-farming concepts.",
    sourceUrl: "https://www.youtube.com/watch?v=Fwxxzr5v4o4",
    tags: ["NABARD Grade A","ARD","Precision Farming"],
    topicKeywords: [ "climate-resilient and sustainable agriculture", "precision farming", "system of crop intensification", "sri method", "sustainable agriculture", "climate resilient agriculture", "efficient use of inputs", "sustainable production systems"],
    language: "English/Hindi",
    videoType: "concept",
    coverage: "Focused modern-farming chapter. Supplement with digital agriculture, remote sensing, sensors, drones and current government missions.",
  },
  {
    id: "gs-qP--j-I8",
    title: "NABARD ARD Chapter 12 — Soil and Water Conservation, Part 1",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "Chapter lecture",
    description: "Part 1 of the soil and water conservation chapter.",
    sourceUrl: "https://www.youtube.com/watch?v=gs-qP--j-I8",
    tags: ["NABARD Grade A","ARD","Soil and Water"],
    topicKeywords: [ "soil and water conservation", "soil types", "soil fertility", "fertilisers", "soil erosion", "fertility and nutrients", "soil nutrients", "water harvesting and conservation practices"],
    language: "English/Hindi",
    videoType: "concept",
    coverage: "Part 1 of the two-part soil and water conservation chapter. Watch Part 2 as well; supplement with soil profiles, soil-water properties and watershed structures.",
  },
  {
    id: "s-XtjVNtbpM",
    title: "NABARD ARD Chapter 12 — Soil and Water Conservation, Part 2",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "Chapter lecture",
    description: "Part 2 of the soil and water conservation chapter.",
    sourceUrl: "https://www.youtube.com/watch?v=s-XtjVNtbpM",
    tags: ["NABARD Grade A","ARD","Soil and Water"],
    topicKeywords: [ "soil and water conservation", "soil conservation", "watershed management", "water conservation", "fertility and nutrients", "soil nutrients", "water harvesting and conservation practices"],
    language: "English/Hindi",
    videoType: "concept",
    coverage: "Part 2 of the two-part soil and water conservation chapter. Supplement with soil fertility, fertiliser policy and current watershed programmes.",
  },
  {
    id: "4IJfNtoJEQQ",
    title: "NABARD ARD — Soil and Water Conservation MCQ Session",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "MCQ session",
    description: "Topic-wise MCQs on soil and water conservation.",
    sourceUrl: "https://www.youtube.com/watch?v=4IJfNtoJEQQ",
    tags: ["NABARD Grade A","ARD","Soil and Water","MCQ"],
    topicKeywords: ["soil and water conservation","soil fertility","watershed management"],
    language: "English/Hindi",
    videoType: "exam-practice",
    coverage: "Practice session; use after completing the two concept chapters.",
  },
  {
    id: "p_fhpV4sn3E",
    title: "NABARD Grade A — Horticulture Marathon Lecture",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "Marathon lecture",
    description: "Exam-oriented horticulture marathon for NABARD ARD.",
    sourceUrl: "https://www.youtube.com/watch?v=p_fhpV4sn3E",
    tags: ["NABARD Grade A","ARD","Horticulture"],
    topicKeywords: [ "horticulture and plantation crops", "plantation and horticulture", "horticulture production technology", "protected cultivation", "greenhouse cultivation", "polyhouse cultivation", "agronomic practices"],
    language: "English/Hindi",
    videoType: "exam-practice",
    coverage: "Marathon revision; supplement with crop-specific production technology and post-harvest classes.",
  },
  {
    id: "FdZM3hoe5-A",
    title: "NABARD ARD — Nutrient Deficiency Symptoms MCQs",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "MCQ session",
    description: "Exam-focused questions on nutrient deficiency symptoms in crops.",
    sourceUrl: "https://www.youtube.com/watch?v=FdZM3hoe5-A",
    tags: ["NABARD Grade A","ARD","Plant Nutrition"],
    topicKeywords: ["agronomy and crop production","plant nutrients","nutrient deficiency symptoms","soil fertility"],
    language: "English/Hindi",
    videoType: "exam-practice",
    coverage: "Question practice only; pair with a full lesson on essential nutrients, deficiency/toxicity symptoms and nutrient management.",
  },
  {
    id: "12ZZGncRvtc",
    title: "NABARD ARD — Fisheries PYQ and MCQ Session",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "MCQ session",
    description: "Fishery questions and PYQ-based revision for NABARD Grade A.",
    sourceUrl: "https://www.youtube.com/watch?v=12ZZGncRvtc",
    tags: ["NABARD Grade A","ARD","Fisheries","MCQ"],
    topicKeywords: ["fisheries and allied activities","fisheries and aquaculture","fisheries PYQs","fishery MCQs"],
    language: "English/Hindi",
    videoType: "exam-practice",
    coverage: "Practice/revision session, not a complete fisheries concept course. Use with the aquaculture concept lessons.",
  },
  {
    id: "-vqR_EP40ek",
    title: "NABARD ARD — Seed Science, Forestry, Economics and Environment PYQs",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "PYQ explanation session",
    description: "Explains topic-wise previous-year questions across seed science, forestry, agricultural economics and environment.",
    sourceUrl: "https://www.youtube.com/watch?v=-vqR_EP40ek",
    tags: ["NABARD Grade A","ARD","PYQs"],
    topicKeywords: ["seeds and agricultural meteorology","forestry and forest management","forestry and natural resources","agricultural economics and marketing","ecology and climate change","seed science","forestry","environment","agricultural economics"],
    language: "English/Hindi",
    videoType: "exam-practice",
    coverage: "PYQ explanation and revision. It is not a full concept course for any one of these subjects.",
  },
  {
    id: "pK_m6wO2uo0",
    title: "NABARD ARD — Environment and Agricultural Economics PYQs",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "PYQ explanation session",
    description: "Topic-wise previous-year questions on environment and agricultural economics.",
    sourceUrl: "https://www.youtube.com/watch?v=pK_m6wO2uo0",
    tags: ["NABARD Grade A","ARD","PYQs"],
    topicKeywords: ["ecology and climate change","agricultural economics and marketing","environment","agricultural economics"],
    language: "English/Hindi",
    videoType: "exam-practice",
    coverage: "PYQ explanation and revision; supplement with concept classes and current policy data.",
  },
  {
    id: "QtyelCngbq0",
    title: "NABARD ARD — Agriculture Census and Statistics",
    examSlugs: ["nabard-grade-a"],
    publisher: "Clarity 4 Sure (C4S)",
    duration: "Focused data session",
    description: "Agriculture Census data and related exam-relevant statistics.",
    sourceUrl: "https://www.youtube.com/watch?v=QtyelCngbq0",
    tags: ["NABARD Grade A","ARD","Agriculture Census"],
    topicKeywords: ["indian agriculture and farm management","agriculture census","agricultural statistics","agricultural structure"],
    language: "English/Hindi",
    videoType: "current-update",
    coverage: "Dated data session. Check the latest Agriculture Census and official MoA statistics before using figures in answers.",
  },

  {
    id: "tlqIe7MMM2o",
    title: "Master English Writing — Essay, Letter, Precis and Reading Comprehension",
    examSlugs: ["sebi-grade-a","nabard-grade-a", "rbi-grade-b"],
    publisher: "EduGrade Learning",
    duration: "Descriptive writing lesson",
    description: "A structured lesson covering essay, letter, précis and reading-comprehension writing for regulatory and banking examinations.",
    sourceUrl: "https://www.youtube.com/watch?v=tlqIe7MMM2o",
    tags: ["SEBI Grade A","NABARD Grade A","Descriptive English"],
    topicKeywords: ["descriptive english writing","essay writing","letter writing","precis writing","reading comprehension","report writing"],
    language: "English",
    videoType: "concept",
    coverage: "Foundation lesson for descriptive writing. Supplement with timed writing practice, word limits, examiner-style evaluation and current-affairs content.",
  },
  {
    id: "oMG6WU1rgSQ",
    title: "Master English Writing — Essay Writing, Lecture II",
    examSlugs: ["sebi-grade-a","nabard-grade-a"],
    publisher: "EduGrade Learning",
    duration: "Essay-writing lesson",
    description: "A follow-up lesson focused on essay writing for regulatory and banking exams.",
    sourceUrl: "https://www.youtube.com/watch?v=oMG6WU1rgSQ",
    tags: ["SEBI Grade A","NABARD Grade A","Essay Writing"],
    topicKeywords: ["descriptive english writing","essay writing","drafting","clarity","answer structuring"],
    language: "English",
    videoType: "concept",
    coverage: "Essay-specific lesson. Pair with précis, letter, report and comprehension lessons and write timed answers for review.",
  },
  {
    id: "xZfCnSqoULY",
    title: "SEBI Grade A Quant — Quadratic Equations: Basics and Tricks",
    examSlugs: ["sebi-grade-a"],
    publisher: "ixamBee",
    duration: "Focused concept lesson",
    description: "Covers quadratic-equation basics, comparison methods and common exam question patterns.",
    sourceUrl: "https://www.youtube.com/watch?v=xZfCnSqoULY",
    tags: ["SEBI Grade A","Quantitative Aptitude","Quadratic Equations"],
    topicKeywords: ["quantitative aptitude","quadratic equations","equations"],
    language: "Hindi",
    videoType: "concept",
    coverage: "Focused lesson from 2022. Supplement with advanced comparison questions and timed practice.",
  },
  {
    id: "g5LHB0S4tbg",
    title: "NSE Investing Demystified — Securities Market Products",
    examSlugs: ["sebi-grade-a"],
    publisher: "National Stock Exchange of India",
    duration: "Focused official awareness video",
    description: "Explains equity markets, small/mid/large-cap stocks, debt markets, bonds, money-market instruments, mutual funds, ETFs, REITs, InvITs and derivatives.",
    sourceUrl: "https://www.youtube.com/watch?v=g5LHB0S4tbg",
    tags: ["SEBI Grade A","Financial Markets","NSE","Investor Awareness"],
    topicKeywords: [ "financial sector and markets", "financial system and markets", "bond and equity markets", "market instruments", "mutual funds and investment products", "aifs and reits", "reits", "invit", "derivatives markets", "futures and swaps", "money market instruments", "securities market products", "instruments and recent developments", "financial instruments"],
    language: "English",
    videoType: "concept",
    coverage: "Official NSE investor-education overview of major product categories. Supplement with detailed market structure, trading, clearing, settlement, regulation and product-specific rules.",
  },
  {
    id: "kSZhQbV-eIE",
    title: "Just-in-Time and Lean Operations — Waste, Kaizen, Kanban and Pull Systems",
    examSlugs: ["sebi-grade-a"],
    publisher: "Dr. Bharatendra Rai",
    duration: "Focused operations-management lecture",
    description: "Covers lean operations, sources of waste, Kaizen, JIT goals, small lot sizes, SMED, push/pull systems, Kanban and implementation challenges.",
    sourceUrl: "https://www.youtube.com/watch?v=kSZhQbV-eIE",
    tags: ["SEBI Grade A","Costing","Lean Systems","JIT"],
    topicKeywords: [ "lean systems and process improvement", "lean systems", "just in time", "jit", "kaizen", "kanban", "cellular manufacturing", "one piece flow", "waste reduction", "process improvement", "single piece flow", "unidirectional flow"],
    language: "English",
    videoType: "concept",
    coverage: "Detailed JIT/lean lecture. Supplement with TPM, Six Sigma, BPR and any SEBI-specific syllabus examples not covered here.",
  },
  {
    id: "UOuTBCrW2kY",
    title: "Total Productive Maintenance — Definition, Objectives and Pillars",
    examSlugs: ["sebi-grade-a"],
    publisher: "Operations Management — IIT Roorkee",
    duration: "Focused operations-management lecture",
    description: "Explains TPM objectives, pillars and expected benefits.",
    sourceUrl: "https://www.youtube.com/watch?v=UOuTBCrW2kY",
    tags: ["SEBI Grade A","Costing","TPM"],
    topicKeywords: [ "lean systems and process improvement", "total productive maintenance", "tpm", "maintenance management", "5s", "five s", "workplace organisation"],
    language: "English",
    videoType: "concept",
    coverage: "Focused TPM lesson. Supplement with OEE, autonomous maintenance, planned maintenance and implementation examples.",
  },
  {
    id: "iEM0df_0-0o",
    title: "Six Sigma — Concepts, Standard Deviation and Process Improvement",
    examSlugs: ["sebi-grade-a"],
    publisher: "NPTEL-NOC IIT Madras",
    duration: "Focused quality-management lecture",
    description: "Introduces Six Sigma methodology, standard deviation, normal distribution and defect reduction.",
    sourceUrl: "https://www.youtube.com/watch?v=iEM0df_0-0o",
    tags: ["SEBI Grade A","Costing","Six Sigma"],
    topicKeywords: ["lean systems and process improvement","six sigma","dmaic","process improvement","quality management"],
    language: "English",
    videoType: "concept",
    coverage: "Introductory Six Sigma lesson. Supplement with DMAIC stages, process measurement, control charts, implementation and BPR.",
  },

  {
    id: "nodzp-cMErw",
    title: "Business Process Reengineering — Concepts, Purpose and Implementation Steps",
    examSlugs: ["sebi-grade-a"],
    publisher: "The Business Coach",
    duration: "Focused concept lesson",
    description: "Explains BPR, process mapping, identifying inefficient workflows, planning, analysis, implementation and change management.",
    sourceUrl: "https://www.youtube.com/watch?v=nodzp-cMErw",
    tags: ["SEBI Grade A","Costing","BPR","Process Improvement"],
    topicKeywords: ["lean systems and process improvement","business process reengineering","bpr","process innovation","process redesign","process improvement"],
    language: "English",
    videoType: "concept",
    coverage: "Focused BPR introduction with a practical implementation sequence. Supplement with BPR models, process mapping, change management and Indian regulatory-exam examples.",
  },

  {
    id: "p3P3D_kIrC4",
    title: "NABARD ARD — Farm Mechanisation, Biofuels, Agro-Processing and Storage",
    examSlugs: ["nabard-grade-a"],
    publisher: "CLARITY",
    duration: "Complete topic lecture",
    description: "Covers farm machinery and power sources, human/animal/mechanical/electrical/wind/solar/biomass power, biofuels, water harvesting structures, farm ponds, watershed management, agro-processing, controlled/modified storage, perishable-food storage, godowns, bins and grain silos.",
    sourceUrl: "https://www.youtube.com/watch?v=p3P3D_kIrC4",
    tags: ["NABARD Grade A","ARD","Farm Engineering","Storage"],
    topicKeywords: ["farm engineering and storage","mechanisation","farm machinery and power","biofuels","water harvesting structures","farm ponds","watershed management","agro processing","controlled and modified storage","perishable food storage","godowns","bins","grain silos"],
    language: "English",
    videoType: "concept",
    coverage: "Direct syllabus-matched lecture for the farm and agricultural engineering section. Supplement with current technology, rural storage schemes and current data.",
  },
  {
    id: "bFkZn5mkS80",
    title: "NABARD ARD — Farm Engineering Part 2: Water Harvesting and Storage",
    examSlugs: ["nabard-grade-a"],
    publisher: "Anuj Jindal",
    duration: "Focused topic lecture",
    description: "Covers water harvesting techniques, agro-processing, controlled and modified-atmosphere storage and storage structures.",
    sourceUrl: "https://www.youtube.com/watch?v=bFkZn5mkS80",
    tags: ["NABARD Grade A","ARD","Farm Engineering","Storage"],
    topicKeywords: ["farm engineering and storage","water harvesting structures","farm ponds","agro processing","controlled and modified storage","perishable food storage","godowns","bins","grain silos"],
    language: "English",
    videoType: "concept",
    coverage: "Focused engineering/storage lesson. Pair with the farm-power lecture for the full section.",
  },
  {
    id: "ePkjfg9ShNs",
    title: "Stored Grain Management — Traditional and Modern Storage Structures",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "Explains traditional and modern grain-storage structures, including bins, godowns, silos and improved storage methods.",
    sourceUrl: "https://www.youtube.com/watch?v=ePkjfg9ShNs",
    tags: ["NABARD Grade A","ARD","Storage"],
    topicKeywords: ["farm engineering and storage","storage structures","godowns","bins","grain silos","stored grain management"],
    language: "English",
    videoType: "concept",
    coverage: "Focused stored-grain structures lesson. Supplement with perishable-food storage, controlled atmosphere and rural warehouse financing.",
  },
  {
    id: "RpkNDlb4Vys",
    title: "Stored Grain Losses — Moisture, Temperature and Storage Period",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "Explains factors affecting stored-grain losses, including moisture, temperature, storage period and sanitation.",
    sourceUrl: "https://www.youtube.com/watch?v=RpkNDlb4Vys",
    tags: ["NABARD Grade A","ARD","Storage"],
    topicKeywords: ["farm engineering and storage","stored grain losses","storage management","grain storage"],
    language: "English",
    videoType: "concept",
    coverage: "Focused lesson on grain losses. Supplement with fumigation, sanitation, aeration, pest management and safe storage standards.",
  },
  {
    id: "F3YCpJX1LPg",
    title: "Storage Structures — Bins, Godowns and Silos",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "Explains traditional and modern storage structures and improved grain-storage methods.",
    sourceUrl: "https://www.youtube.com/watch?v=F3YCpJX1LPg",
    tags: ["NABARD Grade A","ARD","Storage"],
    topicKeywords: ["farm engineering and storage","storage structures","godowns","bins","grain silos"],
    language: "English",
    videoType: "concept",
    coverage: "Focused storage-structure lesson; pair with stored-grain management and loss-prevention classes.",
  },
  {
    id: "ZkJfmO9MHQE",
    title: "Principles of Stored Grain Management",
    examSlugs: ["nabard-grade-a"],
    publisher: "CUTM Courseware",
    duration: "Focused university lecture",
    description: "Covers cleaning, drying, aeration, fumigation, sanitation and monitoring in stored-grain management.",
    sourceUrl: "https://www.youtube.com/watch?v=ZkJfmO9MHQE",
    tags: ["NABARD Grade A","ARD","Storage"],
    topicKeywords: ["farm engineering and storage","stored grain management","grain storage","fumigation","aeration","storage sanitation"],
    language: "English",
    videoType: "concept",
    coverage: "Focused stored-grain management lesson. Supplement with perishable-food storage and controlled/modified atmosphere.",
  },


  {
    id: "BRdXMtlnl30",
    title: "Lean System, Kaizen and Just-in-Time — SEBI Costing Concepts",
    examSlugs: ["sebi-grade-a"],
    publisher: "RPA Academy",
    duration: "Focused concept lesson",
    description: "SEBI-focused lesson on lean systems, Kaizen, Just-in-Time and the costing impact of process innovation.",
    sourceUrl: "https://www.youtube.com/watch?v=BRdXMtlnl30",
    tags: ["SEBI Grade A", "Costing", "Lean", "Kaizen", "JIT"],
    topicKeywords: ["lean systems", "lean system", "just in time", "jit", "kaizen costing", "process improvement"],
    publishedAt: "2025-07-31",
    language: "English",
    videoType: "concept",
    coverage: "Focused coverage of lean principles, Kaizen, JIT and innovation-costing concepts. Pair with the chapter lecture below for TPM, cellular manufacturing, Six Sigma and BPR."
  },
  {
    id: "BQOxTEK6El4",
    title: "Total Productive Maintenance (TPM) — Cost Accounting",
    examSlugs: ["sebi-grade-a"],
    publisher: "GURSUR Education",
    duration: "Focused concept lesson",
    description: "A dedicated lesson on Total Productive Maintenance within the Lean System and Innovation syllabus.",
    sourceUrl: "https://www.youtube.com/watch?v=BQOxTEK6El4",
    tags: ["SEBI Grade A", "Costing", "TPM", "Total Productive Maintenance"],
    topicKeywords: ["total productive maintenance", "tpm", "lean systems", "process improvement"],
    publishedAt: "2024-06-24",
    language: "English",
    videoType: "concept",
    coverage: "Dedicated TPM concept lesson. Supplement with the complete Lean System chapter for the remaining syllabus items."
  },
  {
    id: "bZInXXsefhQ",
    title: "Lean System — JIT, Kaizen, 5S, TPM, Cellular Manufacturing, Six Sigma and BPR",
    examSlugs: ["sebi-grade-a"],
    publisher: "AIR1CA Career Institute",
    duration: "Chapter revision lecture",
    description: "Chapter-level revision covering JIT, Kaizen, 5S, TPM, cellular manufacturing, Six Sigma and Business Process Re-engineering.",
    sourceUrl: "https://www.youtube.com/watch?v=bZInXXsefhQ",
    tags: ["SEBI Grade A", "Costing", "Lean System", "JIT", "Six Sigma", "BPR"],
    topicKeywords: ["lean systems", "lean system", "just in time", "jit", "kaizen costing", "5s", "total productive maintenance", "tpm", "cellular manufacturing", "one piece flow", "six sigma", "process innovation", "business process re engineering", "bpr"],
    language: "English",
    videoType: "concept",
    coverage: "Chapter 3 revision lecture explicitly lists JIT, Kaizen, 5S, TPM, cellular manufacturing, Six Sigma and BPR. Use as a syllabus-wide chapter review, not as a substitute for first-principles lessons on each technique."
  },
  {
    id: "TLZJadGVx4",
    title: "Fundamentals of Food Process Engineering",
    examSlugs: ["nabard-grade-a"],
    publisher: "NPTEL · IIT Kharagpur",
    duration: "University lecture",
    description: "An academic lecture on food process engineering, relevant to agro-processing and value addition in agricultural produce.",
    sourceUrl: "https://www.youtube.com/watch?v=TLZJadGVx4",
    tags: ["NABARD Grade A", "ARD", "Agro-processing", "Food process engineering"],
    topicKeywords: ["farm engineering and storage", "agro processing", "agro processing and value addition", "food processing", "food process engineering"],
    language: "English",
    videoType: "concept",
    coverage: "Academic foundation in food process engineering. Supplement with India-specific agro-processing value chains, post-harvest handling, processing machinery, food safety and government support schemes."
  },
  {
    id: "P1ObphNAL3A",
    title: "5S Methodology — Workplace Organisation and Lean Basics",
    examSlugs: ["sebi-grade-a"],
    publisher: "Educationleaves",
    duration: "Focused concept video",
    description: "Introduces the 5S workplace-organisation method and its role in lean operations.",
    sourceUrl: "https://www.youtube.com/watch?v=P1ObphNAL3A",
    tags: ["SEBI Grade A","Costing","Lean Systems","5S"],
    topicKeywords: ["lean systems and process improvement","5s","workplace organisation","lean manufacturing"],
    language: "English",
    videoType: "concept",
    coverage: "Introductory 5S lesson. Supplement with implementation steps, audits, sustainment and exam-level applications.",
  },
  {
    id: "VeX13fZwmQs",
    title: "Cellular Manufacturing — Unidirectional Flow, Capacity Planning and Layout",
    examSlugs: ["sebi-grade-a"],
    publisher: "NPTEL — IIT Madras",
    duration: "Focused manufacturing-systems lecture",
    description: "Explains cellular manufacturing, unidirectional flow, capacity planning and cell layout.",
    sourceUrl: "https://www.youtube.com/watch?v=VeX13fZwmQs",
    tags: ["SEBI Grade A","Costing","Cellular Manufacturing"],
    topicKeywords: ["lean systems and process improvement","cellular manufacturing","one piece flow","unidirectional flow","capacity planning","manufacturing layout"],
    language: "English",
    videoType: "concept",
    coverage: "Focused NPTEL lecture. Supplement with cell formation, production-flow analysis, Kanban, JIT and one-piece transportation.",
  },
  {
    id: "gixa9MHNPaM",
    title: "Lean Manufacturing — Five Functions and Lean Production Basics",
    examSlugs: ["sebi-grade-a"],
    publisher: "Educationleaves",
    duration: "Focused concept video",
    description: "Introduces lean manufacturing principles and the core functions of lean production.",
    sourceUrl: "https://www.youtube.com/watch?v=gixa9MHNPaM",
    tags: ["SEBI Grade A","Costing","Lean Manufacturing"],
    topicKeywords: ["lean systems and process improvement","lean systems","lean manufacturing","process improvement","waste reduction"],
    language: "English",
    videoType: "concept",
    coverage: "Introductory lean-manufacturing overview. Pair with detailed JIT, Kaizen, 5S, TPM, Six Sigma and BPR lessons.",
  },
  {
    id: "OAz7oYQVRoQ",
    title: "Principles of Fish Preservation and Processing — Part 1",
    examSlugs: ["nabard-grade-a"],
    publisher: "Bihar Animal Sciences University — College of Fisheries",
    duration: "University lecture",
    description: "Lecture by the Department of Fish Processing Technology introducing the principles of fish preservation and processing.",
    sourceUrl: "https://www.youtube.com/watch?v=OAz7oYQVRoQ",
    tags: ["NABARD Grade A","ARD","Fisheries","Post-Harvest Technology"],
    topicKeywords: ["fisheries and allied activities","fisheries and aquaculture","post-harvest technology","fish preservation","fish processing","fish value chains","post-harvest technology and allied rural livelihoods"],
    language: "English",
    videoType: "concept",
    coverage: "Part 1 of a two-part university lecture. Supplement with Part 2, chilling/freezing, drying, salting, smoking, canning, quality control, HACCP and value-added products.",
  },
  {
    id: "Qd6L7E1UhpI",
    title: "Principles of Fish Preservation and Processing — Part 2",
    examSlugs: ["nabard-grade-a"],
    publisher: "Bihar Animal Sciences University — College of Fisheries",
    duration: "University lecture",
    description: "Follow-up lecture by the Department of Fish Processing Technology on fish preservation and processing.",
    sourceUrl: "https://www.youtube.com/watch?v=Qd6L7E1UhpI",
    tags: ["NABARD Grade A","ARD","Fisheries","Post-Harvest Technology"],
    topicKeywords: ["fisheries and allied activities","fisheries and aquaculture","post-harvest technology","fish preservation","fish processing","fish value chains","post-harvest technology and allied rural livelihoods"],
    language: "English",
    videoType: "concept",
    coverage: "Part 2 of a two-part university lecture. Pair with Part 1 and add current Indian fish-processing, export and quality-control standards.",
  },
  {
    id: "sx6MD7JS43g",
    title: "Fish Immunology — Aquatic Animal Health",
    examSlugs: ["nabard-grade-a"],
    publisher: "Bihar Animal Sciences University — College of Fisheries",
    duration: "University lecture",
    description: "Lecture on fish immunology by an aquaculture faculty member at the College of Fisheries, Kishanganj.",
    sourceUrl: "https://www.youtube.com/watch?v=sx6MD7JS43g",
    tags: ["NABARD Grade A","ARD","Fisheries","Fish Health"],
    topicKeywords: ["fisheries and allied activities","fisheries and aquaculture","fish health","fish immunology","aquatic animal health"],
    language: "English",
    videoType: "concept",
    coverage: "Focused fish-immunology lesson. Supplement with common fish diseases, parasitic and bacterial infections, vaccination, diagnostics and biosecurity.",
  },
  {
    id: "PBO1iTPiy4o",
    title: "Fish Immunology — Blood and Immune Components",
    examSlugs: ["nabard-grade-a"],
    publisher: "Bihar Animal Sciences University — College of Fisheries",
    duration: "University lecture",
    description: "Follow-up lecture on fish blood and immunology.",
    sourceUrl: "https://www.youtube.com/watch?v=PBO1iTPiy4o",
    tags: ["NABARD Grade A","ARD","Fisheries","Fish Health"],
    topicKeywords: ["fisheries and allied activities","fisheries and aquaculture","fish health","fish immunology","fish blood"],
    language: "English",
    videoType: "concept",
    coverage: "Focused fish-immunology lesson. Pair with the introductory fish-immunology lecture and disease-management resources.",
  },
  {
    id: "PUJ67n3CdYQ",
    title: "Composite Fish Culture — NABARD Grade A ARD",
    examSlugs: ["nabard-grade-a"],
    publisher: "EduTap — Regulatory Bodies Examinations",
    duration: "Focused exam lesson",
    description: "NABARD-focused lesson on composite fish culture. YouTube confirmed the video is embeddable.",
    sourceUrl: "https://www.youtube.com/watch?v=PUJ67n3CdYQ",
    tags: ["NABARD Grade A", "ARD", "Fisheries", "Composite Fish Culture"],
    topicKeywords: ["fisheries and aquaculture", "composite fish culture", "fisheries and allied activities"],
    language: "English",
    videoType: "concept",
    coverage: "Dedicated composite fish culture lesson. Supplement with species compatibility, pond preparation, stocking density, feeding, production and constraints."
  },
  {
    id: "MdGCZlP_gnQ",
    title: "Aquaculture Systems — NABARD Grade A ARD Simplified",
    examSlugs: ["nabard-grade-a"],
    publisher: "Oliveboard",
    duration: "Focused exam lesson",
    description: "NABARD-focused aquaculture systems lesson. YouTube confirmed the video is embeddable.",
    sourceUrl: "https://www.youtube.com/watch?v=MdGCZlP_gnQ",
    tags: ["NABARD Grade A", "ARD", "Fisheries", "Aquaculture"],
    topicKeywords: ["fisheries and aquaculture", "aquaculture systems", "aquaculture"],
    language: "English",
    videoType: "concept",
    coverage: "Focused aquaculture systems lesson. Supplement with freshwater, brackish-water and marine aquaculture, cage culture, pen culture, RAS and integrated fish farming."
  },
  {
    id: "BfPRG0g5wZg",
    title: "Fisheries Part 1 — Importance, Capture Fisheries and Aquaculture",
    examSlugs: ["nabard-grade-a"],
    publisher: "Anuj Jindal",
    duration: "Long-form exam lesson",
    description: "NABARD ARD fisheries lesson covering importance, capture fisheries and aquaculture foundations.",
    sourceUrl: "https://www.youtube.com/watch?v=BfPRG0g5wZg",
    tags: ["NABARD Grade A", "ARD", "Fisheries"],
    topicKeywords: ["fisheries and aquaculture", "fisheries and allied activities", "capture fisheries"],
    language: "English",
    videoType: "concept",
    coverage: "Part 1 of a fisheries series. Use with Parts 2 and 3 for the broader aquaculture and pond-management sequence. Embed status not individually confirmed."
  },
  {
    id: "lQPi25emY7s",
    title: "Fisheries Part 2 — Aquaculture and Culture Systems",
    examSlugs: ["nabard-grade-a"],
    publisher: "Anuj Jindal",
    duration: "Long-form exam lesson",
    description: "Continuation of the NABARD ARD fisheries series on aquaculture and its types.",
    sourceUrl: "https://www.youtube.com/watch?v=lQPi25emY7s",
    tags: ["NABARD Grade A", "ARD", "Fisheries", "Aquaculture"],
    topicKeywords: ["fisheries and aquaculture", "aquaculture systems", "aquaculture"],
    language: "English",
    videoType: "concept",
    coverage: "Part 2 of a fisheries series. Embed status not individually confirmed."
  },
  {
    id: "ShOfJzk-DGo",
    title: "Fisheries Part 3 — Pond Management, Fish Feed and Pre-stocking",
    examSlugs: ["nabard-grade-a"],
    publisher: "Anuj Jindal",
    duration: "Long-form exam lesson",
    description: "NABARD ARD lesson on pond management, fish feed and pre-stocking management.",
    sourceUrl: "https://www.youtube.com/watch?v=ShOfJzk-DGo",
    tags: ["NABARD Grade A", "ARD", "Fisheries", "Fish Nutrition"],
    topicKeywords: ["fisheries and aquaculture", "fish nutrition", "pond management", "fish feed"],
    language: "English",
    videoType: "concept",
    coverage: "Part 3 of a fisheries series. Embed status not individually confirmed."
  },
  {
    id: "irqA1WHR8ws",
    title: "Induced Breeding in Fishes — Hypophysation, Introduction and Significance",
    examSlugs: ["nabard-grade-a"],
    publisher: "Biolearnia",
    duration: "Focused university-style lesson",
    description: "Detailed fisheries lesson on induced breeding and hypophysation.",
    sourceUrl: "https://www.youtube.com/watch?v=irqA1WHR8ws",
    tags: ["NABARD Grade A", "ARD", "Fisheries", "Fish Breeding"],
    topicKeywords: ["fisheries and aquaculture", "induced breeding", "fish breeding", "hypophysation"],
    language: "English",
    videoType: "concept",
    coverage: "Focused induced-breeding lesson. Supplement with broodstock selection, pituitary extract, synthetic hormones, hatchery management and seed production. Embed status not individually confirmed."
  },
  {
    id: "vmF4itPzm7A",
    title: "Hatchlings, Fry, Fingerlings and Hatchery Seed Production",
    examSlugs: ["nabard-grade-a"],
    publisher: "Let's Scientify",
    duration: "Focused concept lesson",
    description: "Fish life stages, hatchery seed production and induced breeding concepts.",
    sourceUrl: "https://www.youtube.com/watch?v=vmF4itPzm7A",
    tags: ["NABARD Grade A", "ARD", "Fisheries", "Hatchery"],
    topicKeywords: ["fisheries and aquaculture", "fish breeding", "hatchery seed production", "fish seed"],
    language: "English",
    videoType: "concept",
    coverage: "Focused hatchery and fish-seed lesson. Embed status not individually confirmed."
  },
  {
    id: "zfX3vXR5MfU",
    title: "Making Transgenic Fish to Detect Pollutants in Water",
    examSlugs: ["nabard-grade-a"],
    publisher: "TEDx Talks",
    duration: "TEDx educational talk",
    description: "Explains a transgenic zebrafish application for detecting environmental pollutants.",
    sourceUrl: "https://www.youtube.com/watch?v=zfX3vXR5MfU",
    tags: ["NABARD Grade A", "ARD", "Fisheries Biotechnology", "Transgenic Fish"],
    topicKeywords: ["fisheries and aquaculture", "transgenic fish", "biotechnology", "genetic engineering in fisheries"],
    language: "English",
    videoType: "concept",
    coverage: "Illustrative biotechnology application, not a full technical lesson. Supplement with recombinant DNA, gene transfer, molecular markers, selective breeding and biosafety. Embed status not individually confirmed."
  },
  {
    id: "PkE_2iGRcMc",
    title: "Fisheries — NABARD Grade A Phase 2, including Transgenic Fish",
    examSlugs: ["nabard-grade-a"],
    publisher: "Anuj Jindal",
    duration: "Long-form exam lesson",
    description: "NABARD fisheries lecture with a chapter on transgenic fish and related fisheries concepts.",
    sourceUrl: "https://www.youtube.com/watch?v=PkE_2iGRcMc",
    tags: ["NABARD Grade A", "ARD", "Fisheries", "Transgenic Fish"],
    topicKeywords: ["fisheries and aquaculture", "transgenic fish", "fisheries biotechnology", "biotechnology"],
    language: "English",
    videoType: "concept",
    coverage: "Exam-focused fisheries overview with a transgenic-fish chapter. Supplement with detailed biotechnology and biosafety notes. Embed status not individually confirmed."
  },

  {
    id: "jQPJ5wi7db8",
    title: "Primary and Secondary Market — Finance for SEBI Grade A",
    examSlugs: ["sebi-grade-a"],
    publisher: "EPFO & Regulatory Bodies",
    duration: "43:55",
    description: "Exam-oriented explanation of primary and secondary markets for regulatory-body examinations.",
    sourceUrl: "https://www.youtube.com/watch?v=jQPJ5wi7db8",
    tags: ["SEBI Grade A", "Securities Market", "Primary Market", "Secondary Market"],
    topicKeywords: ["primary market", "primary markets", "secondary market", "secondary markets", "securities market"],
    language: "English",
    videoType: "concept",
    coverage: "Dedicated exam-oriented lesson on primary and secondary markets. Supplement with issue mechanisms, book building, IPO/FPO, rights issues, trading systems, market indices and current SEBI regulations. Embed status not individually confirmed."
  },
  {
    id: "YfF5od45EvM",
    title: "SEBI Grade A — Securities Market: Bond Market",
    examSlugs: ["sebi-grade-a"],
    publisher: "Oliveboard",
    duration: "39:30",
    description: "SEBI Grade A lesson on bond markets, with topic chapters. YouTube Embed option was confirmed in the Share panel.",
    sourceUrl: "https://www.youtube.com/watch?v=YfF5od45EvM",
    tags: ["SEBI Grade A", "Securities Market", "Bond Market"],
    topicKeywords: ["bond market", "debt market", "fixed income securities", "securities market"],
    language: "English",
    videoType: "concept",
    coverage: "Dedicated bond-market lesson. Supplement with government securities, corporate bonds, yield, duration, credit ratings, money market instruments and recent regulatory changes. Embed option confirmed."
  },
  {
    id: "th-0qkOZ9NI",
    title: "SEBI Grade A — Securities Market: Capital Market Part I",
    examSlugs: ["sebi-grade-a", "rbi-grade-b"],
    publisher: "Oliveboard",
    duration: "21:06",
    description: "Capital-market lesson from the Oliveboard SEBI Grade A series.",
    sourceUrl: "https://www.youtube.com/watch?v=th-0qkOZ9NI",
    tags: ["SEBI Grade A", "Securities Market", "Capital Market"],
    topicKeywords: ["capital market", "securities market", "primary market", "secondary market"],
    language: "English",
    videoType: "concept",
    coverage: "Part I of a two-part capital-market sequence. Supplement with Part II and topic-specific lessons for instruments, intermediaries and trading infrastructure. Embed status not individually confirmed."
  },
  {
    id: "moWZ37p2y8Q",
    title: "SEBI Grade A — Securities Market: Capital Market Part II",
    examSlugs: ["sebi-grade-a", "rbi-grade-b"],
    publisher: "Oliveboard",
    duration: "26:51",
    description: "Continuation of Oliveboard's SEBI Grade A capital-market series.",
    sourceUrl: "https://www.youtube.com/watch?v=moWZ37p2y8Q",
    tags: ["SEBI Grade A", "Securities Market", "Capital Market"],
    topicKeywords: ["capital market", "securities market", "stock exchange", "market intermediaries"],
    language: "English",
    videoType: "concept",
    coverage: "Part II of a two-part capital-market sequence. Supplement with current exchange, intermediary and SEBI regulatory material. Embed status not individually confirmed."
  },
  {
    id: "1ZrF6GCLDL4",
    title: "Clearing and Settlement Process — Zerodha Varsity",
    examSlugs: ["sebi-grade-a"],
    publisher: "Zerodha Varsity",
    duration: "Focused lesson",
    description: "Explains the clearing and settlement process in the securities market.",
    sourceUrl: "https://www.youtube.com/watch?v=1ZrF6GCLDL4",
    tags: ["SEBI Grade A", "Securities Market", "Clearing", "Settlement"],
    topicKeywords: ["clearing and settlement", "settlement process", "clearing corporation", "trade settlement"],
    language: "English",
    videoType: "concept",
    coverage: "Focused clearing and settlement lesson. Supplement with T+1/T+0 settlement, clearing corporations, margining, pay-in/pay-out, depositories and current exchange circulars. Embed status not individually confirmed."
  },
  {
    id: "9BOAiuZeUc0",
    title: "NISM Equity Derivatives — Clearing and Settlement System",
    examSlugs: ["sebi-grade-a"],
    publisher: "ICFM — Stock Market Institute",
    duration: "46:46",
    description: "NISM-oriented lecture on the clearing and settlement system for equity derivatives.",
    sourceUrl: "https://www.youtube.com/watch?v=9BOAiuZeUc0",
    tags: ["SEBI Grade A", "Securities Market", "Derivatives", "Clearing", "Settlement"],
    topicKeywords: ["clearing and settlement", "derivatives clearing", "equity derivatives", "settlement process"],
    language: "English",
    videoType: "concept",
    coverage: "Detailed clearing and settlement lesson with an equity-derivatives focus. Supplement with cash-market settlement and current exchange rules. Embed status not individually confirmed."
  },
  {
    id: "v1aPF2mBCOM",
    title: "Commodity Market — Securities Market Awareness",
    examSlugs: ["sebi-grade-a"],
    publisher: "Oliveboard",
    duration: "21:12",
    description: "Exam-oriented introduction to commodity markets.",
    sourceUrl: "https://www.youtube.com/watch?v=v1aPF2mBCOM",
    tags: ["SEBI Grade A", "Securities Market", "Commodity Market"],
    topicKeywords: ["commodity market", "derivatives market", "derivatives", "securities market"],
    language: "English",
    videoType: "concept",
    coverage: "Focused commodity-market lesson. Supplement with futures, options, hedging, exchange mechanisms, contract specifications and current regulations. Embed status not individually confirmed."
  },
  {
    id: "U1g0G5BDKno",
    title: "Kisan Credit Card (KCC) Scheme | Important Government Schemes & MCQs",
    examSlugs: ["nabard-grade-a", "rbi-grade-b"],
    publisher: "EduTap",
    duration: "Scheme explainer and MCQ lesson",
    description: "A focused Kisan Credit Card scheme lesson covering the purpose and farmer-credit framework. It is an older lesson, so check eligibility, interest-subvention rules, limits and current guidelines against the latest official notifications.",
    sourceUrl: "https://www.youtube.com/watch?v=U1g0G5BDKno",
    tags: ["NABARD Grade A", "Kisan Credit Card", "Agricultural Credit", "Government Schemes"],
    topicKeywords: ["agricultural credit and rural institutions", "agricultural finance and rural credit", "kisan credit card", "kcc", "crop loans"],
    language: "English",
    videoType: "concept",
    coverage: "Focused KCC scheme lesson. Update all rates, eligibility, limits and interest-subvention details from current government and RBI/NABARD sources."
  },
  {
    id: "hYusrBuKV70",
    title: "Farm Loans Available at 4% — NABARD Explains How Farmers Can Access Cheaper Credit",
    examSlugs: ["nabard-grade-a"],
    publisher: "Business Today",
    duration: "News explainer",
    description: "A recent explainer on NABARD's role in improving access to lower-cost agricultural credit and support for smaller lending institutions.",
    sourceUrl: "https://www.youtube.com/watch?v=hYusrBuKV70",
    tags: ["NABARD Grade A", "Agricultural Credit", "Rural Finance", "Farm Loans"],
    topicKeywords: ["agricultural credit and rural institutions", "agricultural finance and rural credit", "agricultural credit", "farm loans", "rural credit", "nabard refinance"],
    language: "English",
    videoType: "current-update",
    coverage: "Current-affairs example of agricultural-credit access. This is not a complete theory lesson on PACS, RRBs, KCC, cooperative credit or NABARD refinance; verify the 4% claim and scheme conditions against current official guidelines."
  },
  {
    id: "o1Uju5rBtrw",
    title: "Investing Demystified — Intermediaries: Clearing, Settlement and Depositories",
    examSlugs: ["sebi-grade-a"],
    publisher: "National Stock Exchange of India (NSE)",
    duration: "4:22",
    description: "NSE's investor-education lesson explaining order execution, clearing and settlement, depositories, depository participants and the role of banks in the settlement cycle.",
    sourceUrl: "https://www.youtube.com/watch?v=o1Uju5rBtrw",
    tags: ["SEBI Grade A", "Securities Market", "Intermediaries", "Clearing", "Settlement", "Depositories"],
    topicKeywords: ["primary and secondary markets", "market intermediaries", "clearing and settlement", "depositories", "depository participants", "trade settlement", "stock brokers"],
    language: "English",
    videoType: "concept",
    publishedAt: "2025-12-22",
    coverage: "Official NSE explainer focused on the post-trade market infrastructure. Pair with separate lessons on IPO/book building, merchant bankers, custodians, investment advisers and current SEBI regulations."
  },
  {
    id: "WuP4N-vivs8",
    title: "Previous Year Questions on Securities Market — SEBI Grade A",
    examSlugs: ["sebi-grade-a"],
    publisher: "EduTap — Regulatory Bodies Examinations",
    duration: "38:38",
    description: "Question-solving session based on earlier SEBI Grade A securities-market examination questions.",
    sourceUrl: "https://www.youtube.com/watch?v=WuP4N-vivs8",
    tags: ["SEBI Grade A", "Securities Market", "Exam Practice"],
    topicKeywords: ["securities market", "primary market", "secondary market", "capital market"],
    language: "English",
    videoType: "exam-practice",
    coverage: "Exam-practice session, not a substitute for concept teaching. Check each explanation against the current syllabus and regulations. Embed status not individually confirmed."
  },
  {
    id: "BAG_9KON4jQ",
    title: "Accounting Standard for Depreciation Part 1 — SEBI Grade A",
    examSlugs: ["sebi-grade-a"],
    publisher: "CGB Mentors",
    duration: "Topic lesson",
    description: "A focused accounting-standards lecture on depreciation for SEBI Grade A preparation.",
    sourceUrl: "https://www.youtube.com/watch?v=BAG_9KON4jQ",
    tags: ["SEBI Grade A", "Topic-specific lesson"],
    topicKeywords: ["accounting standard","depreciation","fixed assets"],
    language: "English",
    videoType: "concept",
    coverage: "Covers depreciation accounting standards, Part 1. Use current notified standards and syllabus notes for the complete unit."
  },
  {
    id: "4UQgaQz0ZkU",
    title: "Cash Flow and Ratios — Quick Revision",
    examSlugs: ["sebi-grade-a", "rbi-grade-b"],
    publisher: "Target 80/80 Accountancy",
    duration: "Topic lesson",
    description: "A focused revision lesson covering cash-flow statements and financial ratios.",
    sourceUrl: "https://www.youtube.com/watch?v=4UQgaQz0ZkU",
    tags: ["SEBI Grade A", "Topic-specific lesson"],
    topicKeywords: ["cash flow","financial statements","ratio analysis"],
    language: "English",
    videoType: "exam-practice",
    coverage: "Revision resource for cash-flow statements and ratio analysis; not a substitute for full concept teaching or practice."
  },
  {
    id: "CbXYNB1Gd7c",
    title: "Overview of Costing, Objective & Scope — SEBI Grade A",
    examSlugs: ["sebi-grade-a"],
    publisher: "Oliveboard",
    duration: "Topic lesson",
    description: "A SEBI Grade A demo lecture introducing costing, its objectives and scope.",
    sourceUrl: "https://www.youtube.com/watch?v=CbXYNB1Gd7c",
    tags: ["SEBI Grade A", "Topic-specific lesson"],
    topicKeywords: ["costing","cost concepts","cost accounting"],
    language: "English",
    videoType: "concept",
    coverage: "Introductory costing lesson covering objectives and scope. Continue with methods, cost control, marginal/standard costing and decision tools."
  },
  {
    id: "JgpXhk9FlZY",
    title: "Motivation Theories (Management) for RBI and SEBI",
    examSlugs: ["sebi-grade-a", "rbi-grade-b"],
    publisher: "Anuj Sir",
    duration: "Topic lesson",
    description: "A focused management lecture on motivation theories for regulatory-exam preparation.",
    sourceUrl: "https://www.youtube.com/watch?v=JgpXhk9FlZY",
    tags: ["SEBI Grade A", "Topic-specific lesson"],
    topicKeywords: ["motivation theories","motivation","human resource development"],
    language: "English",
    videoType: "concept",
    coverage: "Concept lesson on motivation theories. Pair with lessons on morale, incentives, communication, HRD and organisational culture."
  },
  {
    id: "tKt5J2iOOcQ",
    title: "Leadership Theories — SEBI Grade A",
    examSlugs: ["sebi-grade-a"],
    publisher: "Regulatory exam lecture",
    duration: "Topic lesson",
    description: "A SEBI Grade A management lesson focused on leadership theories.",
    sourceUrl: "https://www.youtube.com/watch?v=tKt5J2iOOcQ",
    tags: ["SEBI Grade A", "Topic-specific lesson"],
    topicKeywords: ["leadership theories","leadership","management"],
    language: "English",
    videoType: "concept",
    coverage: "Focused lecture on leadership theories; supplement with leadership styles, managerial roles and effective versus successful leadership."
  },
  {
    id: "SzxMa3SRHB0",
    title: "Animal Husbandry Terms & Breeding Systems — Day 1",
    examSlugs: ["nabard-grade-a"],
    publisher: "NABARD Exam Grade A",
    duration: "Topic lesson",
    description: "A focused ARD lecture on livestock terminology and breeding systems.",
    sourceUrl: "https://www.youtube.com/watch?v=SzxMa3SRHB0",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["animal husbandry","breeding systems","livestock breeds"],
    language: "English",
    videoType: "concept",
    coverage: "Part 1 of a 35-day animal-husbandry lecture series. Covers terminology and breeding systems; not complete livestock coverage."
  },
  {
    id: "2VbIGKbbaS0",
    title: "Cattle Breeds, Estrus Cycle & Ruminant Digestion — Day 2",
    examSlugs: ["nabard-grade-a"],
    publisher: "NABARD Exam Grade A",
    duration: "Topic lesson",
    description: "A focused ARD lesson on cattle breeds, reproductive cycle and ruminant digestion.",
    sourceUrl: "https://www.youtube.com/watch?v=2VbIGKbbaS0",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["cattle breeds","animal husbandry","animal reproduction"],
    language: "English",
    videoType: "concept",
    coverage: "Part 2 of a 35-day animal-husbandry lecture series; covers cattle breeds, estrus cycle and ruminant digestion."
  },
  {
    id: "gjsx07RyWdo",
    title: "National Programme for Dairy Development (NPDD)",
    examSlugs: ["nabard-grade-a"],
    publisher: "Oliveboard",
    duration: "Topic lesson",
    description: "A scheme-focused lesson on the National Programme for Dairy Development.",
    sourceUrl: "https://www.youtube.com/watch?v=gjsx07RyWdo",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["dairy development","national programme for dairy development","animal husbandry"],
    language: "English",
    videoType: "current-update",
    coverage: "Government-scheme explainer for NPDD. This is a current-affairs supplement, not a complete dairy-science lesson."
  },
  {
    id: "1kibGeX35z8",
    title: "NABARD Grade A 2026 — Complete Forestry in 60 Minutes",
    examSlugs: ["nabard-grade-a"],
    publisher: "NABARD Exam Grade A",
    duration: "Topic lesson",
    description: "A focused forestry revision and current-affairs session for NABARD Grade A ARD.",
    sourceUrl: "https://www.youtube.com/watch?v=1kibGeX35z8",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["forestry","forest management","social forestry","agroforestry"],
    language: "English",
    videoType: "exam-practice",
    coverage: "60-minute forestry revision with static concepts and current affairs. Supplement with detailed forest policy, legislation, silviculture and joint forest management."
  },
  {
    id: "9-MZ-RPxFh0",
    title: "Social Forestry — ARD for NABARD Grade A",
    examSlugs: ["nabard-grade-a"],
    publisher: "NABARD Exam Grade A",
    duration: "Topic lesson",
    description: "A topic-specific ARD lecture on social forestry.",
    sourceUrl: "https://www.youtube.com/watch?v=9-MZ-RPxFh0",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["social forestry","forestry","agroforestry"],
    language: "English",
    videoType: "concept",
    coverage: "Focused lesson on social forestry; supplement with agroforestry, joint forest management and forest economics."
  },
  {
    id: "xtpJqlhr1GM",
    title: "MGNREGA: India's Lifeline for Rural Employment",
    examSlugs: ["nabard-grade-a"],
    publisher: "Public policy explainer",
    duration: "Topic lesson",
    description: "An explainer on MGNREGA and its role in rural employment.",
    sourceUrl: "https://www.youtube.com/watch?v=xtpJqlhr1GM",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["mgnrega","rural employment","employment generation"],
    language: "English",
    videoType: "current-update",
    coverage: "Focused scheme explainer on MGNREGA and rural employment. Check current wage rates, person-days and implementation data from official sources."
  },
  {
    id: "Q-RnssNhqKq",
    title: "National Rural Livelihood Mission (DAY-NRLM) — Government Scheme",
    examSlugs: ["nabard-grade-a"],
    publisher: "Government schemes lecture",
    duration: "Topic lesson",
    description: "A NABARD/RBI/SEBI exam-oriented lesson on DAY-NRLM and rural livelihood institutions.",
    sourceUrl: "https://www.youtube.com/watch?v=Q-RnssNhqKq",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["national rural livelihood mission","day nrlm","rural livelihoods","self help groups"],
    language: "English",
    videoType: "concept",
    coverage: "Scheme-focused lesson on DAY-NRLM and rural livelihoods; pair with SHG-bank linkage, JLGs and current ministry guidelines."
  },
  {
    id: "jrf5ub9vUdc",
    title: "Natural, Sustainable & Permaculture Farming — NABARD ARD",
    examSlugs: ["nabard-grade-a"],
    publisher: "NABARD Exam Grade A",
    duration: "Topic lesson",
    description: "A focused ARD lesson on natural, sustainable and permaculture farming systems.",
    sourceUrl: "https://www.youtube.com/watch?v=jrf5ub9vUdc",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["sustainable agriculture","natural farming","permaculture farming"],
    language: "English",
    videoType: "concept",
    coverage: "Concept lesson on natural and sustainable farming. Supplement with organic certification, climate-resilient practices and System of Crop Intensification."
  },
  {
    id: "rt-yiuQzRcc",
    title: "Concept of Agro-Climatic Zones — NABARD Grade A",
    examSlugs: ["nabard-grade-a", "rbi-grade-b"],
    publisher: "NABARD ARD educator",
    duration: "Topic lesson",
    description: "A focused concept lesson on agro-climatic zones for NABARD Grade A ARD.",
    sourceUrl: "https://www.youtube.com/watch?v=rt-yiuQzRcc",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["agro climatic zones","agronomy","crop production"],
    language: "English",
    videoType: "concept",
    coverage: "Focused lesson on agro-climatic zones; supplement with crop-wise production practices and cropping systems."
  },
  {
    id: "jiGKXpTtFx4",
    title: "Accounting for Share Capital for SEBI Grade A",
    examSlugs: ["sebi-grade-a"],
    publisher: "SEBI Grade A educator",
    duration: "Topic lesson",
    description: "Focused accounting lesson on share capital, including bonus/right shares, ESOPs and buybacks.",
    sourceUrl: "https://www.youtube.com/watch?v=jiGKXpTtFx4",
    tags: ["SEBI Grade A", "Topic-specific lesson"],
    topicKeywords: ["share capital","bonus shares","right shares","esops","buyback"],
    language: "English",
    videoType: "concept",
    coverage: "Topic lesson on accounting for share capital and corporate actions. Check the current Companies Act and accounting treatment in the syllabus notes."
  },
  {
    id: "V1sKWnQWMB0",
    title: "SEBI Grade A 2020 Live Session #27: Derivatives",
    examSlugs: ["sebi-grade-a"],
    publisher: "CGB Mentors",
    duration: "Topic lesson",
    description: "SEBI Grade A finance lecture focused on derivatives.",
    sourceUrl: "https://www.youtube.com/watch?v=V1sKWnQWMB0",
    tags: ["SEBI Grade A", "Topic-specific lesson"],
    topicKeywords: ["derivatives","options","futures","forwards","swaps"],
    language: "English",
    videoType: "concept",
    coverage: "Focused derivatives lesson. Use current market regulations and separate practice for forwards, futures, options and swaps."
  },
  {
    id: "1ogeJTg7we0",
    title: "Growth and Development — ESI for NABARD and RBI",
    examSlugs: ["nabard-grade-a"],
    publisher: "Praveen Sir",
    duration: "Topic lesson",
    description: "ESI concept lesson on economic growth versus development and inclusive growth.",
    sourceUrl: "https://www.youtube.com/watch?v=1ogeJTg7we0",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["economic development","economic growth","inclusive growth"],
    language: "English",
    videoType: "concept",
    coverage: "Concept lesson on growth, development and inclusive growth; supplement with structural change, reforms and current macroeconomic data."
  },
  {
    id: "yTsxeX0qvRg",
    title: "Economic Growth Versus Development — ESI Lecture 5",
    examSlugs: ["nabard-grade-a"],
    publisher: "Rittika Chawla",
    duration: "Topic lesson",
    description: "ESI concept lesson for RBI Grade B and NABARD Grade A on economic growth versus development.",
    sourceUrl: "https://www.youtube.com/watch?v=yTsxeX0qvRg",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["economic growth","economic development","inclusive growth"],
    language: "English",
    videoType: "concept",
    coverage: "Focused ESI lesson on growth versus development; supplement with Indian-economy structure and current indicators."
  },
  {
    id: "wGDcpLVxWHM",
    title: "Cropping System Part 1 — NABARD Grade A ARD",
    examSlugs: ["nabard-grade-a"],
    publisher: "NABARD Exam Grade A",
    duration: "Topic lesson",
    description: "Topic-specific ARD lesson on cropping systems.",
    sourceUrl: "https://www.youtube.com/watch?v=wGDcpLVxWHM",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["cropping systems","cropping system","crop production"],
    language: "English",
    videoType: "concept",
    coverage: "Part 1 lesson on cropping systems. Check the full sequence for types, intensity, rotations and regional examples."
  },
  {
    id: "pOjOeGuFyv4",
    title: "Farming System & Types of Farming Systems — NABARD ARD",
    examSlugs: ["nabard-grade-a"],
    publisher: "NABARD Exam Grade A",
    duration: "Topic lesson",
    description: "Concept lesson explaining farming systems and their types for NABARD/AFO/ADO preparation.",
    sourceUrl: "https://www.youtube.com/watch?v=pOjOeGuFyv4",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["farming systems","farming system","farm management"],
    language: "English",
    videoType: "concept",
    coverage: "Concept lesson on farming systems and types; supplement with farm planning, production factors and farm-management economics."
  },
  {
    id: "0gHsk182BxE",
    title: "Fisheries Sector — Why in News? — NABARD Grade A 2026",
    examSlugs: ["nabard-grade-a"],
    publisher: "Oliveboard",
    duration: "Topic lesson",
    description: "Current-affairs lesson on recent developments in the fisheries sector.",
    sourceUrl: "https://www.youtube.com/watch?v=0gHsk182BxE",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["fisheries sector","fisheries development","fisheries","rural livelihoods"],
    language: "English",
    videoType: "current-update",
    coverage: "Current-affairs supplement on fisheries-sector developments; pair with static aquaculture, fish health and value-chain lessons."
  },
  {
    id: "2H9bPswF0Ts",
    title: "Farm Management for Pre-PG, AFO, IFFCO, NSC and NABARD",
    examSlugs: ["nabard-grade-a"],
    publisher: "Agriculture education lecture",
    duration: "Topic lesson",
    description: "A focused lesson on farm planning, farm budgeting and types of farming systems.",
    sourceUrl: "https://www.youtube.com/watch?v=2H9bPswF0Ts",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["farm management","farm planning","farm budgeting","farming systems"],
    language: "English",
    videoType: "concept",
    coverage: "Focused farm-management lesson covering planning and budgeting. Supplement with farm economics, production factors and agricultural marketing."
  },
  {
    id: "grW5Sad8NkE",
    title: "How to Write Essay in NABARD Grade A Descriptive English",
    examSlugs: ["nabard-grade-a"],
    publisher: "NABARD exam preparation educator",
    duration: "Topic lesson",
    description: "A practical lesson on essay writing and descriptive-English writing skills for NABARD Grade A.",
    sourceUrl: "https://www.youtube.com/watch?v=grW5Sad8NkE",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["essay writing","descriptive english","writing skills"],
    language: "English",
    videoType: "concept",
    coverage: "Writing-skills lesson for descriptive English. Pair with separate précis, comprehension and report-writing practice."
  },
  {
    id: "yX8BOrCvSPk",
    title: "RBI & SEBI Finance Theory — Forex Market",
    examSlugs: ["sebi-grade-a"],
    publisher: "Anuj Jindal",
    duration: "Topic lesson",
    description: "A focused finance lecture on the foreign-exchange market for RBI and SEBI examinations.",
    sourceUrl: "https://www.youtube.com/watch?v=yX8BOrCvSPk",
    tags: ["SEBI Grade A", "Topic-specific lesson"],
    topicKeywords: ["forex market","foreign exchange","exchange rates"],
    language: "English",
    videoType: "concept",
    coverage: "Focused forex-market concept lesson. Check current exchange-rate regimes and RBI/SEBI regulatory updates separately."
  },
  {
    id: "sc5Plvg3v-M",
    title: "SEBI Grade A — Indian Financial System",
    examSlugs: ["sebi-grade-a", "rbi-grade-b"],
    publisher: "Bank Exams Today",
    duration: "Topic lesson",
    description: "A SEBI Grade A lesson on India's financial system.",
    sourceUrl: "https://www.youtube.com/watch?v=sc5Plvg3v-M",
    tags: ["SEBI Grade A", "Topic-specific lesson"],
    topicKeywords: ["indian financial system","financial system","financial institutions"],
    language: "English",
    videoType: "foundation",
    coverage: "Overview of the Indian financial system. Supplement with individual lessons on regulators, money market, bond market, equity market and derivatives."
  },
  {
    id: "k8QGqfuuWo8",
    title: "NABARD Grade A 2023 — Nature of Indian Economy",
    examSlugs: ["nabard-grade-a"],
    publisher: "NABARD ESI educator",
    duration: "Topic lesson",
    description: "A focused ESI lesson on the nature, structural and institutional features of the Indian economy.",
    sourceUrl: "https://www.youtube.com/watch?v=k8QGqfuuWo8",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["nature of indian economy","indian economy","structural features"],
    language: "English",
    videoType: "concept",
    coverage: "Topic lesson on the nature and structure of the Indian economy. Supplement with current macroeconomic data and recent policy reforms."
  },
  {
    id: "FlIhUpdiuy0",
    title: "NABARD Grade A 2023 — Opening Up the Indian Economy",
    examSlugs: ["nabard-grade-a", "rbi-grade-b"],
    publisher: "NABARD ESI educator",
    duration: "Topic lesson",
    description: "A focused ESI lesson on economic underdevelopment, opening up the Indian economy and economic reforms.",
    sourceUrl: "https://www.youtube.com/watch?v=FlIhUpdiuy0",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["opening up the indian economy","economic reforms","economic underdevelopment"],
    language: "English",
    videoType: "concept",
    coverage: "Historical and conceptual lesson on liberalisation and economic reforms; update with current policy and macroeconomic context."
  },
  {
    id: "nKZL0s7o1Lc",
    title: "Rural Economy Decoder — NABARD Grade A 2026",
    examSlugs: ["nabard-grade-a"],
    publisher: "NABARD Grade A educator",
    duration: "Topic lesson",
    description: "A current-affairs lesson series focused on rural-economy developments.",
    sourceUrl: "https://www.youtube.com/watch?v=nKZL0s7o1Lc",
    tags: ["NABARD Grade A", "Topic-specific lesson"],
    topicKeywords: ["rural economy","rural livelihoods","rural development"],
    language: "English",
    videoType: "current-update",
    coverage: "Rural-economy current-affairs support; verify each programme and data point against official NABARD/government publications."
  },
  {
    id: "J0krO9IufX8",
    title: "Chapter 1 — Introduction to Corporate Finance",
    examSlugs: ["sebi-grade-a"],
    publisher: "Corporate finance lecture",
    duration: "Topic lesson",
    description: "A foundational lecture introducing corporate finance and the core financial decisions of a firm.",
    sourceUrl: "https://www.youtube.com/watch?v=J0krO9IufX8",
    tags: ["SEBI Grade A", "Topic-specific lesson"],
    topicKeywords: ["corporate finance","financial decisions","capital budgeting"],
    language: "English",
    videoType: "foundation",
    coverage: "Foundational corporate-finance lecture. Supplement with valuation, cost of capital, capital structure and working-capital management."
  },
  {
    id: "ppnjUicPHV0",
    title: "What Is Capital Budgeting? Uses, Risks and Methods",
    examSlugs: ["sebi-grade-a"],
    publisher: "Corporate finance educator",
    duration: "Topic lesson",
    description: "A focused explanation of capital budgeting, investment appraisal and common methods.",
    sourceUrl: "https://www.youtube.com/watch?v=ppnjUicPHV0",
    tags: ["SEBI Grade A", "Topic-specific lesson"],
    topicKeywords: ["capital budgeting","investment appraisal","capital investment"],
    language: "English",
    videoType: "concept",
    coverage: "Concept lesson on capital-budgeting methods and investment appraisal; pair with numerical practice and cost-of-capital topics."
  },
  {
    id: "0WKmQGGDnl8",
    title: "SEBI Grade A 2026 — Basics of Cost Accounting, Part 1",
    examSlugs: ["sebi-grade-a"],
    publisher: "Sapna Ma'am · SEBI Grade A lecture",
    duration: "Topic lesson",
    description: "A recent focused lesson introducing the fundamentals of cost accounting for SEBI Grade A.",
    sourceUrl: "https://www.youtube.com/watch?v=0WKmQGGDnl8",
    tags: ["SEBI Grade A", "Costing", "Cost Accounting"],
    topicKeywords: ["cost accounting", "cost concepts", "cost and management accounting"],
    language: "English",
    videoType: "concept",
    coverage: "Part 1 foundational cost-accounting lesson. Continue with methods of costing, cost classification, marginal/standard costing, budgets and decision tools."
  },

  {
    id: "xWseKgOL_C0",
    title: "Non-Performing Assets (NPA): Types, Causes and Provisioning",
    examSlugs: ["rbi-grade-b"],
    publisher: "Paper Tyari",
    duration: "Topic lesson",
    description: "Non-Performing Assets (NPA): Types, Causes and Provisioning",
    sourceUrl: "https://www.youtube.com/watch?v=xWseKgOL_C0",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["NPA","provisioning","non performing assets"],
    language: "English",
    videoType: "concept",
    coverage: "Detailed lesson covering bank assets, NPA categories, SMA classification, provisioning, causes and impact. Check current RBI prudential circulars separately."
  },
  {
    id: "Ppr7IIKPDG4",
    title: "Prompt Corrective Action (PCA) Norms — RBI Grade B",
    examSlugs: ["rbi-grade-b"],
    publisher: "Banking Wallah",
    duration: "Topic lesson",
    description: "Prompt Corrective Action (PCA) Norms — RBI Grade B",
    sourceUrl: "https://www.youtube.com/watch?v=Ppr7IIKPDG4",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["PCA","prompt corrective action","bank financial health"],
    language: "English",
    videoType: "concept",
    coverage: "RBI Grade B finance lecture on Prompt Corrective Action norms. Confirm the latest PCA framework and amendments from RBI."
  },
  {
    id: "tgah2tx6_50",
    title: "Commercial Paper, Commercial Bills and Certificates of Deposit",
    examSlugs: ["rbi-grade-b"],
    publisher: "Tathastu-ICS",
    duration: "Topic lesson",
    description: "Commercial Paper, Commercial Bills and Certificates of Deposit",
    sourceUrl: "https://www.youtube.com/watch?v=tgah2tx6_50",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["commercial paper","commercial bill","certificate of deposit"],
    language: "English",
    videoType: "concept",
    coverage: "Focused lesson on short-term money-market instruments."
  },
  {
    id: "__fI1BX7tRM",
    title: "T-Bills, Government Securities and Money Market Instruments",
    examSlugs: ["rbi-grade-b"],
    publisher: "Economics lecture",
    duration: "Topic lesson",
    description: "T-Bills, Government Securities and Money Market Instruments",
    sourceUrl: "https://www.youtube.com/watch?v=__fI1BX7tRM",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["treasury bills","government securities","money market"],
    language: "English",
    videoType: "concept",
    coverage: "Lesson covering T-bills, government securities, zero-coupon bonds and money-market instruments."
  },
  {
    id: "wG_2vwgj1GE",
    title: "Call Loans, Treasury Bills and Certificates of Deposit",
    examSlugs: ["rbi-grade-b"],
    publisher: "Economics lecture",
    duration: "Topic lesson",
    description: "Call Loans, Treasury Bills and Certificates of Deposit",
    sourceUrl: "https://www.youtube.com/watch?v=wG_2vwgj1GE",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["call loans","treasury bills","certificates of deposit"],
    language: "English",
    videoType: "concept",
    coverage: "Focused lesson on call money, Treasury bills and certificates of deposit."
  },
  {
    id: "jhfHLvc1J2M",
    title: "All About NPS — National Pension System",
    examSlugs: ["rbi-grade-b"],
    publisher: "Pension explainer",
    duration: "Topic lesson",
    description: "All About NPS — National Pension System",
    sourceUrl: "https://www.youtube.com/watch?v=jhfHLvc1J2M",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["NPS","national pension scheme","pension"],
    language: "English",
    videoType: "concept",
    coverage: "Explains the National Pension System, its market-linked nature and the PFRDA regulatory framework."
  },
  {
    id: "3-M6TeLdFKg",
    title: "Basics of Insurance for IRDAI and IFSCA",
    examSlugs: ["rbi-grade-b"],
    publisher: "Regulatory exam lecture",
    duration: "Topic lesson",
    description: "Basics of Insurance for IRDAI and IFSCA",
    sourceUrl: "https://www.youtube.com/watch?v=3-M6TeLdFKg",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["insurance","IRDAI","insurance concepts"],
    language: "English",
    videoType: "concept",
    coverage: "Foundational insurance concepts and regulator overview."
  },
  {
    id: "Y_epgN5ZF8I",
    title: "PFRDA — Pension Fund Regulatory and Development Authority",
    examSlugs: ["rbi-grade-b"],
    publisher: "Regulatory explainer",
    duration: "Topic lesson",
    description: "PFRDA — Pension Fund Regulatory and Development Authority",
    sourceUrl: "https://www.youtube.com/watch?v=Y_epgN5ZF8I",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["PFRDA","pension fund regulatory","pension"],
    language: "English",
    videoType: "concept",
    coverage: "Explains the pension regulator and its role in India's pension system."
  },
  {
    id: "_dqffPvenPE",
    title: "RBI Risk-Based Premium Framework for Deposit Insurance",
    examSlugs: ["rbi-grade-b"],
    publisher: "RBI Grade B current-affairs explainer",
    duration: "Topic lesson",
    description: "RBI Risk-Based Premium Framework for Deposit Insurance",
    sourceUrl: "https://www.youtube.com/watch?v=_dqffPvenPE",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["deposit insurance","risk based premium","insurance"],
    language: "English",
    videoType: "current-update",
    coverage: "Current-affairs lesson on risk-based deposit-insurance premiums. Verify latest DICGC/RBI details before exam use."
  },
  {
    id: "DdprkrVJuQ4",
    title: "Public Expenditure and Public Debt",
    examSlugs: ["rbi-grade-b"],
    publisher: "StudyIQ Education",
    duration: "Topic lesson",
    description: "Public Expenditure and Public Debt",
    sourceUrl: "https://www.youtube.com/watch?v=DdprkrVJuQ4",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["public expenditure","public debt","budget"],
    language: "English",
    videoType: "concept",
    coverage: "Explains public expenditure and public debt for economy and finance examinations."
  },
  {
    id: "rvwgYvq_qpk",
    title: "Fiscal Deficit, Primary Deficit and Revenue Deficit",
    examSlugs: ["rbi-grade-b"],
    publisher: "Economy lecture",
    duration: "Topic lesson",
    description: "Fiscal Deficit, Primary Deficit and Revenue Deficit",
    sourceUrl: "https://www.youtube.com/watch?v=rvwgYvq_qpk",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["fiscal deficit","primary deficit","revenue deficit"],
    language: "English",
    videoType: "concept",
    coverage: "Focused explanation of major budget deficit concepts."
  },
  {
    id: "rYbRHq9OVmU",
    title: "Fiscal Responsibility and Budget Management (FRBM) Act",
    examSlugs: ["rbi-grade-b"],
    publisher: "Economy lecture",
    duration: "Topic lesson",
    description: "Fiscal Responsibility and Budget Management (FRBM) Act",
    sourceUrl: "https://www.youtube.com/watch?v=rYbRHq9OVmU",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["FRBM","fiscal responsibility","budget management"],
    language: "English",
    videoType: "concept",
    coverage: "Explains the FRBM Act and its fiscal-discipline framework. Check current amendments and targets."
  },
  {
    id: "IuvOH1__IPQ",
    title: "Preamble of the Indian Constitution",
    examSlugs: ["rbi-grade-b"],
    publisher: "Polity lecture",
    duration: "Topic lesson",
    description: "Preamble of the Indian Constitution",
    sourceUrl: "https://www.youtube.com/watch?v=IuvOH1__IPQ",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["preamble","constitutional framework","constitution"],
    language: "English",
    videoType: "concept",
    coverage: "Focused lesson on the Preamble, its origin and constitutional significance."
  },
  {
    id: "ArwCOG9EjFc",
    title: "Indian Parliament: Lok Sabha and Rajya Sabha",
    examSlugs: ["rbi-grade-b"],
    publisher: "Study Vines Official",
    duration: "Topic lesson",
    description: "Indian Parliament: Lok Sabha and Rajya Sabha",
    sourceUrl: "https://www.youtube.com/watch?v=ArwCOG9EjFc",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["parliament","lok sabha","rajya sabha"],
    language: "English",
    videoType: "concept",
    coverage: "Lesson on Parliament, Lok Sabha, Rajya Sabha and their key functions."
  },
  {
    id: "HiIK4Ka1WuQ",
    title: "Historical Background of the Indian Constitution",
    examSlugs: ["rbi-grade-b"],
    publisher: "Drishti IAS English",
    duration: "Topic lesson",
    description: "Historical Background of the Indian Constitution",
    sourceUrl: "https://www.youtube.com/watch?v=HiIK4Ka1WuQ",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["historical background","constitution","constituent assembly"],
    language: "English",
    videoType: "concept",
    coverage: "Explains the historical background and making of the Indian Constitution."
  },
  {
    id: "2l5gU3LYpug",
    title: "Repo Rate, CRR, SLR and Open Market Operations",
    examSlugs: ["rbi-grade-b"],
    publisher: "Shyam K Sir",
    duration: "Topic lesson",
    description: "Repo Rate, CRR, SLR and Open Market Operations",
    sourceUrl: "https://www.youtube.com/watch?v=2l5gU3LYpug",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["repo rate","CRR","SLR","open market operations"],
    language: "English",
    videoType: "concept",
    coverage: "Explains core monetary-policy instruments and their role in liquidity management."
  },
  {
    id: "x7r5uLDG5dQ",
    title: "Functions of RBI — RBI Grade B Finance",
    examSlugs: ["rbi-grade-b"],
    publisher: "Oliveboard Regulatory",
    duration: "Topic lesson",
    description: "Functions of RBI — RBI Grade B Finance",
    sourceUrl: "https://www.youtube.com/watch?v=x7r5uLDG5dQ",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["functions of RBI","RBI functions","reserve bank of india"],
    language: "English",
    videoType: "concept",
    coverage: "RBI Grade B lecture on the Reserve Bank's functions."
  },
  {
    id: "tWB-lQ81zL4",
    title: "Monetary Policy of RBI — Mind Map",
    examSlugs: ["rbi-grade-b"],
    publisher: "Drishti IAS English",
    duration: "Topic lesson",
    description: "Monetary Policy of RBI — Mind Map",
    sourceUrl: "https://www.youtube.com/watch?v=tWB-lQ81zL4",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["monetary policy","repo rate","monetary policy instruments"],
    language: "English",
    videoType: "concept",
    coverage: "Overview of RBI monetary policy and its main instruments."
  },
  {
    id: "AXFbcwnFATk",
    title: "RBI Monetary Policy: Inflation Targeting, Repo Rate and MPC",
    examSlugs: ["rbi-grade-b"],
    publisher: "Sleepy Classes IAS",
    duration: "Topic lesson",
    description: "RBI Monetary Policy: Inflation Targeting, Repo Rate and MPC",
    sourceUrl: "https://www.youtube.com/watch?v=AXFbcwnFATk",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["inflation targeting","repo rate","MPC"],
    language: "English",
    videoType: "concept",
    coverage: "Explains monetary-policy objectives, inflation targeting, repo rate and Monetary Policy Committee structure."
  },
  {
    id: "djBe2cmfS5A",
    title: "How RBI Manages Money Supply",
    examSlugs: ["rbi-grade-b"],
    publisher: "FinShiksha",
    duration: "Topic lesson",
    description: "How RBI Manages Money Supply",
    sourceUrl: "https://www.youtube.com/watch?v=djBe2cmfS5A",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["money supply","CRR","SLR","monetary policy"],
    language: "English",
    videoType: "concept",
    coverage: "Short lesson on reserve ratios, policy rates and open-market operations."
  },
  {
    id: "Xtn1MnXeN6w",
    title: "RBI Monetary Policy Transmission Mechanism",
    examSlugs: ["rbi-grade-b"],
    publisher: "Ecoholics",
    duration: "Topic lesson",
    description: "RBI Monetary Policy Transmission Mechanism",
    sourceUrl: "https://www.youtube.com/watch?v=Xtn1MnXeN6w",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["monetary policy transmission","transmission mechanism","repo rate"],
    language: "English",
    videoType: "concept",
    coverage: "Explains how repo-rate changes affect credit, inflation and growth."
  },
  {
    id: "tdRbdx2yU8Q",
    title: "RBI Explained: Structure, Functions and Key Sections",
    examSlugs: ["rbi-grade-b"],
    publisher: "Exam explainer",
    duration: "Topic lesson",
    description: "RBI Explained: Structure, Functions and Key Sections",
    sourceUrl: "https://www.youtube.com/watch?v=tdRbdx2yU8Q",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["RBI structure","RBI functions","reserve bank"],
    language: "English",
    videoType: "concept",
    coverage: "Overview of RBI structure, functions and key legal provisions."
  },
  {
    id: "gZS7nrxuADE",
    title: "Monetary Policy Tools and Key Concepts",
    examSlugs: ["rbi-grade-b"],
    publisher: "Drishti IAS English",
    duration: "Topic lesson",
    description: "Monetary Policy Tools and Key Concepts",
    sourceUrl: "https://www.youtube.com/watch?v=gZS7nrxuADE",
    tags: ["RBI Grade B", "Topic-specific lesson"],
    topicKeywords: ["monetary policy tools","repo rate","CRR","SLR"],
    language: "English",
    videoType: "concept",
    coverage: "Explains key monetary-policy tools. Supplement with current RBI circulars and policy updates."
  },
];


/**
 * Homepage is a small editorial shelf, not the full topic-video catalogue.
 * Only videos published by the regulator / institution itself (or its official
 * investor-awareness channel) belong here. Coaching and third-party explainers
 * remain available only inside their mapped syllabus topics.
 */
export const HOME_FEATURED_VIDEO_IDS = [
  "umdk_knaKrc",       // RBI official KYC awareness
  "8-PvJCKhIaw",       // RBI Talks: KYC
  "qesLMj7NwUw",       // RBI Talks: CBDC
  "hHeqcl5N2ek",       // RBI CBDC explainer
  "vUyTeikO-wM",       // SEBI investor awareness
  "QTDVI99qLoo",       // NABARD corporate film
] as const;

export function videosForHome() {
  return HOME_FEATURED_VIDEO_IDS
    .map((id) => OFFICIAL_VIDEOS.find((video) => video.id === id))
    .filter((video): video is OfficialVideo => Boolean(video));
}

export function getExam(slug: string) {
  return EXAMS.find((exam) => exam.slug === slug);
}

export function slugify(value: string) {
  return value.toLowerCase().trim().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function videosForExam(slug: string) {
  return OFFICIAL_VIDEOS.filter((video) => video.examSlugs.includes(slug));
}

/** Returns only videos explicitly mapped to words in this syllabus entry. */
export function videosForTopic(slug: string, topic: TopicVideoTarget) {
  // Match against the actual syllabus topic and its subtopic only.
  // Including the parent subject caused broad subject-level videos (for example,
  // a generic SEBI awareness clip) to appear on every child topic page.
  const topicText = [topic.topic, topic.subtopic]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

  if (!topicText) return [];
  const paddedTopicText = ` ${topicText} `;

  const typePriority: Record<NonNullable<OfficialVideo["videoType"]>, number> = {
    concept: 0,
    foundation: 1,
    "current-update": 2,
    "exam-practice": 3,
  };

  const broadCoursePattern = /\bplaylist\b|\bfree course\b|\bfull course\b|\bmasterclass\b|\bmarathon\b|\brevision series\b|\bexam preparation classes\b|\bfull.?topic classes\b|\bfull.?topic playlist\b/i;
  const broadCourseIds = new Set([
    "qxhmDlTCbYM",
    "Nn3lJjCPu3w",
    "PL6UO8P0F6ELUTnrcshRSaA8JufD3fsEju",
    "0rcMIcVpdSc",
  ]);
  const genericSingleKeywords = new Set([
    "security", "awareness", "ratio", "ratios", "ability", "class", "classes", "foundation", "basics", "topic", "finance", "financial", "market", "markets",
    "banking", "bank", "rural", "social", "economic", "economy",
    "agriculture", "development", "policy", "income", "credit",
    "general", "current affairs", "education", "institution", "institutions",
    "government", "schemes", "production", "services"
  ]);
  const matched = OFFICIAL_VIDEOS.filter((video) =>
    video.examSlugs.includes(slug) &&
    !broadCourseIds.has(video.id) &&
    !broadCoursePattern.test(video.title) &&
    video.topicKeywords.some((keyword) => {
      const normalizedKeyword = keyword.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
      const wordCount = normalizedKeyword.split(" ").filter(Boolean).length;
      const isAcronym = /^[A-Z0-9]{2,5}$/.test(keyword.trim());
      if (!normalizedKeyword || (wordCount === 1 && !isAcronym && genericSingleKeywords.has(normalizedKeyword))) return false;
      const keywordWords = normalizedKeyword.split(" ").filter(Boolean);
      const topicHasKeyword =
        paddedTopicText.includes(` ${normalizedKeyword} `) ||
        (keywordWords.length === 2 && keywordWords.every((word) => paddedTopicText.includes(` ${word} `)));
      const stopWords = new Set(["the", "and", "for", "with", "from", "into", "its", "how", "what", "why", "are", "was", "were", "this", "that", "part", "grade", "exam", "class", "lesson", "india", "indian"]);
      const titleWords = video.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").split(/\s+/).filter((word) => word.length > 2 && !stopWords.has(word));
      const topicWords = topicText.split(/\s+/).filter((word) => word.length > 2 && !stopWords.has(word));
      const titleTopicOverlap = new Set(titleWords.filter((word) => topicWords.includes(word)));
      const hasSpecificTitleOverlap = titleTopicOverlap.size >= 2;
      return (topicHasKeyword &&
        video.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").includes(normalizedKeyword)) ||
        hasSpecificTitleOverlap;
    })
  ).sort((a, b) =>
    (typePriority[a.videoType || "foundation"] ?? 1) -
    (typePriority[b.videoType || "foundation"] ?? 1)
  );

  // Keep one entry per video ID and suppress duplicate titles from alternate records.
  const seenIds = new Set<string>();
  const seenTitles = new Set<string>();
  return matched.filter((video) => {
    const titleKey = video.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (seenIds.has(video.id) || seenTitles.has(titleKey)) return false;
    seenIds.add(video.id);
    seenTitles.add(titleKey);
    return true;
  });
}
