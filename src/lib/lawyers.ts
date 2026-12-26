export const PRACTICE_AREAS = [
  "Family Law",
  "Criminal Law",
  "Property Law",
  "Business & Commercial",
  "Employment Law",
  "Contract Law",
] as const;

export type PracticeArea = (typeof PRACTICE_AREAS)[number];

export const ADDIS_LOCATIONS = [
  "All Addis Ababa",
  "Bole",
  "Kirkos",
  "Yeka",
  "Arada",
  "Lideta",
] as const;

export interface LawyerDirectoryEntry {
  id: string;
  initials: string;
  image: string;
  fullName: string;
  practiceArea: PracticeArea;
  location: string;
  languages: readonly string[];
  reviewStatus: "Demonstration profile" | "Submitted information";
  summary: string;
  consultationFocus: string;
}

export interface LawyerFilterCriteria {
  query?: string;
  practiceArea?: string;
  location?: string;
}

/**
 * Demonstration lawyer profiles used until PostgreSQL persistence and admin
 * verification workflows (CR-003) are provisioned.
 */
export const SAMPLE_LAWYERS: readonly LawyerDirectoryEntry[] = [
  {
    id: "lr-demo-01",
    initials: "AM",
    image: "/images/counsel-1.jpg",
    fullName: "Demo Counsel — Commercial",
    practiceArea: "Business & Commercial",
    location: "Bole, Addis Ababa",
    languages: ["Amharic", "English"],
    reviewStatus: "Demonstration profile",
    summary: "Company formation, commercial agreements, and regulatory compliance consultations.",
    consultationFocus: "Initial business structuring, commercial contract review, and compliance enquiries.",
  },
  {
    id: "lr-demo-02",
    initials: "DL",
    image: "/images/counsel-2.jpg",
    fullName: "Demo Counsel — Property",
    practiceArea: "Property Law",
    location: "Kirkos, Addis Ababa",
    languages: ["Amharic", "English"],
    reviewStatus: "Submitted information",
    summary: "Lease agreements, land registration enquiries, and property transfer documentation.",
    consultationFocus: "Residential and commercial lease review, title documentation, and transfer guidance.",
  },
  {
    id: "lr-demo-03",
    initials: "SM",
    image: "/images/counsel-2.jpg",
    fullName: "Demo Counsel — Family",
    practiceArea: "Family Law",
    location: "Yeka, Addis Ababa",
    languages: ["Amharic", "Afaan Oromo", "English"],
    reviewStatus: "Demonstration profile",
    summary: "Family mediation, custody arrangements, and civil status representation enquiries.",
    consultationFocus: "Initial family-law guidance, mediation intake, and civil documentation preparation.",
  },
  {
    id: "lr-demo-04",
    initials: "KT",
    image: "/images/counsel-1.jpg",
    fullName: "Demo Counsel — Employment",
    practiceArea: "Employment Law",
    location: "Arada, Addis Ababa",
    languages: ["Amharic", "English"],
    reviewStatus: "Submitted information",
    summary: "Workplace contracts, labour proclamation guidance, and dispute consultation.",
    consultationFocus: "Employment agreement review, workplace policy questions, and dispute intake.",
  },
  {
    id: "lr-demo-05",
    initials: "BG",
    image: "/images/counsel-3.jpg",
    fullName: "Demo Counsel — Criminal",
    practiceArea: "Criminal Law",
    location: "Lideta, Addis Ababa",
    languages: ["Amharic", "Tigrigna", "English"],
    reviewStatus: "Demonstration profile",
    summary: "Initial defense consultations, bail procedures, and court representation intake.",
    consultationFocus: "Urgent initial procedural guidance and representation coordination enquiries.",
  },
  {
    id: "lr-demo-06",
    initials: "HT",
    image: "/images/counsel-3.jpg",
    fullName: "Demo Counsel — Contract",
    practiceArea: "Contract Law",
    location: "Bole, Addis Ababa",
    languages: ["Amharic", "English"],
    reviewStatus: "Submitted information",
    summary: "Service agreements, procurement contract review, and breach-of-contract enquiries.",
    consultationFocus: "Drafting review, obligation analysis, and pre-dispute consultation requests.",
  },
];

function normalize(value?: string): string {
  return (value ?? "").trim().toLowerCase();
}

/**
 * Filters lawyer directory entries by search query, practice area, and Addis Ababa sub-city.
 */
export function filterLawyers(
  criteria: LawyerFilterCriteria,
  entries: readonly LawyerDirectoryEntry[] = SAMPLE_LAWYERS,
): LawyerDirectoryEntry[] {
  const query = normalize(criteria.query);
  const practice = normalize(criteria.practiceArea);
  const location = normalize(criteria.location);

  return entries.filter((entry) => {
    if (practice && practice !== "all" && entry.practiceArea.toLowerCase() !== practice) {
      return false;
    }

    if (
      location &&
      location !== "all" &&
      location !== "all addis ababa" &&
      !entry.location.toLowerCase().includes(location)
    ) {
      return false;
    }

    if (!query) {
      return true;
    }

    const searchable = [
      entry.fullName,
      entry.practiceArea,
      entry.location,
      entry.summary,
      ...entry.languages,
    ]
      .join(" ")
      .toLowerCase();

    return searchable.includes(query);
  });
}
