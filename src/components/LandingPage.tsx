"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { CONSULTATION_MODES } from "../lib/enquiries";
import {
  ADDIS_LOCATIONS,
  PRACTICE_AREAS,
  SAMPLE_LAWYERS,
  type LawyerDirectoryEntry,
} from "../lib/lawyers";

interface SubmittedEnquiryReceipt {
  referenceId: string;
  practiceArea: string;
  preferredDate: string;
  consultationMode: string;
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="icon" viewBox="0 0 20 20" fill="none">
      <path
        d="M4 10h11M10.5 5.5 15 10l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" className="icon" viewBox="0 0 20 20" fill="none">
      <circle cx="9" cy="9" r="5.75" stroke="currentColor" strokeWidth="1.65" />
      <path d="m13.5 13.5 3.5 3.5" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg aria-hidden="true" className="icon-sm" viewBox="0 0 20 20" fill="none">
      <path
        d="M10 17.2s5.25-4.3 5.25-8.45a5.25 5.25 0 1 0-10.5 0c0 4.15 5.25 8.45 5.25 8.45Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="10" cy="8.75" r="1.75" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function ScaleMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" className="brand-svg">
        <path
          d="M12 4v16M7 20h10M5 8h14M7 8l-2.5 5h5L7 8Zm10 0-2.5 5h5L17 8Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Hero search inputs (synced to directory filters on submit)
  const [heroQuery, setHeroQuery] = useState("");
  const [heroPractice, setHeroPractice] = useState<string>("All");
  const [heroLocation, setHeroLocation] = useState<string>("All Addis Ababa");

  // Directory filters & API state (/api/lawyers)
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPractice, setSelectedPractice] = useState<string>("All");
  const [selectedLocation, setSelectedLocation] = useState<string>("All Addis Ababa");
  const [lawyers, setLawyers] = useState<readonly LawyerDirectoryEntry[]>(SAMPLE_LAWYERS);
  const [loadingLawyers, setLoadingLawyers] = useState(false);
  const [directoryError, setDirectoryError] = useState<string | null>(null);
  const hasInteractedRef = useRef(false);

  // Profile details modal
  const [activeProfile, setActiveProfile] = useState<LawyerDirectoryEntry | null>(null);

  // Consultation enquiry form state (/api/enquiries)
  const [selectedLawyer, setSelectedLawyer] = useState<LawyerDirectoryEntry | null>(null);
  const [clientName, setClientName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [enquiryPractice, setEnquiryPractice] = useState<string>(PRACTICE_AREAS[0]);
  const [preferredDate, setPreferredDate] = useState("");
  const [consultationMode, setConsultationMode] = useState<string>(CONSULTATION_MODES[0]);
  const [summary, setSummary] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedEnquiryReceipt | null>(null);

  const fetchFilteredLawyers = useCallback(
    async (
      criteria: { query: string; practiceArea: string; location: string },
      signal?: AbortSignal,
    ) => {
      setLoadingLawyers(true);
      setDirectoryError(null);

      try {
        const params = new URLSearchParams();
        if (criteria.query.trim()) params.set("q", criteria.query.trim());
        if (criteria.practiceArea && criteria.practiceArea !== "All") {
          params.set("practice", criteria.practiceArea);
        }
        if (criteria.location && criteria.location !== "All Addis Ababa") {
          params.set("location", criteria.location);
        }

        const qs = params.toString();
        const response = await fetch(`/api/lawyers${qs ? `?${qs}` : ""}`, { signal });
        const payload = (await response.json()) as {
          lawyers?: LawyerDirectoryEntry[];
          error?: string;
        };

        if (!response.ok) {
          setDirectoryError(payload.error ?? "Unable to load legal professional profiles.");
          return;
        }

        setLawyers(payload.lawyers ?? []);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setDirectoryError("Network error while querying /api/lawyers. Please retry.");
        }
      } finally {
        setLoadingLawyers(false);
      }
    },
    [],
  );

  useEffect(() => {
    if (!hasInteractedRef.current) {
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      void fetchFilteredLawyers(
        {
          query: searchQuery,
          practiceArea: selectedPractice,
          location: selectedLocation,
        },
        controller.signal,
      );
    }, 150);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery, selectedPractice, selectedLocation, fetchFilteredLawyers]);

  useEffect(() => {
    if (!activeProfile) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProfile(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProfile]);

  const closeMenu = () => setMenuOpen(false);

  const handleHeroSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    hasInteractedRef.current = true;
    setSearchQuery(heroQuery);
    setSelectedPractice(heroPractice);
    setSelectedLocation(heroLocation);
    document.getElementById("discovery")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const applyPracticeFilter = (practice: string, scrollToDirectory = false) => {
    hasInteractedRef.current = true;
    setSelectedPractice(practice);
    setHeroPractice(practice);
    if (scrollToDirectory) {
      document.getElementById("discovery")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const resetDirectoryFilters = () => {
    hasInteractedRef.current = true;
    setSearchQuery("");
    setSelectedPractice("All");
    setSelectedLocation("All Addis Ababa");
    setHeroQuery("");
    setHeroPractice("All");
    setHeroLocation("All Addis Ababa");
  };

  const handleSelectLawyerForEnquiry = (lawyer: LawyerDirectoryEntry) => {
    setActiveProfile(null);
    setSelectedLawyer(lawyer);
    setEnquiryPractice(lawyer.practiceArea);
    setReceipt(null);
    document.getElementById("enquiry-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleEnquirySubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setFormError(null);
    setReceipt(null);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName,
          contactEmail,
          contactPhone,
          practiceArea: enquiryPractice,
          lawyerId: selectedLawyer?.id,
          preferredDate,
          consultationMode,
          summary,
        }),
      });

      const payload = (await response.json()) as {
        error?: string;
        fieldErrors?: Record<string, string>;
        referenceId?: string;
        enquiry?: {
          practiceArea: string;
          preferredDate: string;
          consultationMode: string;
        };
      };

      if (!response.ok) {
        setFieldErrors(payload.fieldErrors ?? {});
        setFormError(payload.error ?? "Unable to validate consultation enquiry.");
        return;
      }

      if (payload.referenceId && payload.enquiry) {
        setReceipt({
          referenceId: payload.referenceId,
          practiceArea: payload.enquiry.practiceArea,
          preferredDate: payload.enquiry.preferredDate,
          consultationMode: payload.enquiry.consultationMode,
        });
        setClientName("");
        setContactEmail("");
        setContactPhone("");
        setPreferredDate("");
        setSummary("");
        setSelectedLawyer(null);
      }
    } catch {
      setFormError("Network error while submitting your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-shell">
      {/* 1. Professional Navigation Bar */}
      <header className="nav-shell">
        <nav className="nav container" aria-label="Primary navigation">
          <a className="brand" href="#top" onClick={closeMenu}>
            <ScaleMark />
            <span className="brand-text">
              <strong>Legal Representation</strong>
              <small>Addis Ababa, Ethiopia</small>
            </span>
          </a>

          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          <div className={`nav-links ${menuOpen ? "open" : ""}`} id="primary-menu">
            <div className="nav-center">
              <a href="#top" onClick={closeMenu}>Home</a>
              <a href="#discovery" onClick={closeMenu}>Find Lawyers</a>
              <a href="#how-it-works" onClick={closeMenu}>How It Works</a>
              <a href="#why-choose" onClick={closeMenu}>About</a>
              <a href="#contact" onClick={closeMenu}>Contact</a>
            </div>
            <div className="nav-actions">
              <a className="button button-gold button-sm" href="#consultation" onClick={closeMenu}>
                Request Consultation
              </a>
            </div>
          </div>
        </nav>
      </header>

      <main>
        {/* 2. Hero Section */}
        <section className="hero-section" id="top">
          <div className="container hero-grid">
            <div className="hero-content">
              <p className="eyebrow">Addis Ababa · Legal Representation Platform</p>
              <h1>Find trusted legal counsel in Addis Ababa with clarity.</h1>
              <p className="hero-lede">
                Search legal professionals by practice area and sub-city, review structured profile details, and coordinate initial consultation enquiries through one organized platform.
              </p>

              <form className="hero-search-bar" onSubmit={handleHeroSearchSubmit} role="search" aria-label="Quick lawyer search">
                <div className="hero-search-field">
                  <SearchIcon />
                  <label className="sr-only" htmlFor="hero-query">Keyword or legal issue</label>
                  <input
                    id="hero-query"
                    type="search"
                    value={heroQuery}
                    onChange={(event) => setHeroQuery(event.target.value)}
                    placeholder="Practice area, language, or keyword..."
                  />
                </div>
                <div className="hero-search-select">
                  <label className="sr-only" htmlFor="hero-practice">Practice area</label>
                  <select
                    id="hero-practice"
                    value={heroPractice}
                    onChange={(event) => setHeroPractice(event.target.value)}
                  >
                    <option value="All">All practice areas</option>
                    {PRACTICE_AREAS.map((area) => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                </div>
                <div className="hero-search-select">
                  <label className="sr-only" htmlFor="hero-location">Sub-city</label>
                  <select
                    id="hero-location"
                    value={heroLocation}
                    onChange={(event) => setHeroLocation(event.target.value)}
                  >
                    {ADDIS_LOCATIONS.map((location) => (
                      <option key={location} value={location}>{location}</option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="button button-navy">
                  Search Lawyers <ArrowIcon />
                </button>
              </form>

              <div className="hero-actions">
                <a className="button button-gold" href="#discovery">
                  Explore Directory <ArrowIcon />
                </a>
                <a className="button button-outline" href="#consultation">
                  Submit Consultation Enquiry
                </a>
              </div>
              <p className="hero-disclosure">
                Foundation demonstration environment: profiles and enquiry validation operate without live bar certification or database storage until CR-003 is provisioned.
              </p>
            </div>

            <div className="hero-media">
              <div className="hero-image-frame">
                <Image
                  src="/images/hero-legal.jpg"
                  alt="Contemporary legal consultation lounge in deep navy and warm wood tones"
                  width={960}
                  height={720}
                  priority
                  className="hero-image"
                />
                <div className="hero-overlay-card">
                  <span className="overlay-tag">Structured Intake</span>
                  <strong>Transparent Consultation Workflow</strong>
                  <p>Filter by Addis Ababa sub-city, language, and legal domain before sending an initial enquiry.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 & 4. Interactive Lawyer Discovery + Featured Lawyer Cards */}
        <section className="section discovery-section" id="discovery">
          <div className="container">
            <div className="section-header-split">
              <div>
                <p className="eyebrow">Legal Directory</p>
                <h2>Discover legal professionals by practice and location.</h2>
              </div>
              <p className="section-intro">
                Powered by <code>GET /api/lawyers</code>. Select a practice area, enter keywords, or filter by Addis Ababa sub-city to review available demonstration profiles.
              </p>
            </div>

            <div className="directory-toolbar">
              <div className="practice-pills" role="group" aria-label="Filter by practice area">
                <button
                  type="button"
                  className={`pill ${selectedPractice === "All" ? "active" : ""}`}
                  onClick={() => applyPracticeFilter("All")}
                >
                  All Areas
                </button>
                {PRACTICE_AREAS.map((area) => (
                  <button
                    type="button"
                    key={area}
                    className={`pill ${selectedPractice === area ? "active" : ""}`}
                    onClick={() => applyPracticeFilter(area)}
                  >
                    {area}
                  </button>
                ))}
              </div>

              <div className="directory-inputs">
                <div className="input-with-icon">
                  <SearchIcon />
                  <label className="sr-only" htmlFor="directory-search">Filter lawyers by keyword</label>
                  <input
                    id="directory-search"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => {
                      hasInteractedRef.current = true;
                      setSearchQuery(event.target.value);
                    }}
                    placeholder="Filter by keyword, practice, or language (e.g., Amharic)..."
                  />
                </div>
                <label className="sr-only" htmlFor="directory-location">Filter by Addis Ababa sub-city</label>
                <select
                  id="directory-location"
                  value={selectedLocation}
                  onChange={(event) => {
                    hasInteractedRef.current = true;
                    setSelectedLocation(event.target.value);
                  }}
                >
                  {ADDIS_LOCATIONS.map((location) => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
                {(searchQuery || selectedPractice !== "All" || selectedLocation !== "All Addis Ababa") && (
                  <button type="button" className="button button-outline button-sm" onClick={resetDirectoryFilters}>
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div className="directory-status-bar" aria-live="polite">
              <span>
                {loadingLawyers
                  ? "Searching legal professional directory..."
                  : `Showing ${lawyers.length} demonstration ${lawyers.length === 1 ? "profile" : "profiles"}`}
              </span>
              <span className="status-note">Review labels remain distinct from official bar certification</span>
            </div>

            {directoryError && (
              <div className="state-banner state-error" role="alert">
                <p>{directoryError}</p>
                <button
                  type="button"
                  className="button button-outline button-sm"
                  onClick={() =>
                    void fetchFilteredLawyers({
                      query: searchQuery,
                      practiceArea: selectedPractice,
                      location: selectedLocation,
                    })
                  }
                >
                  Retry search
                </button>
              </div>
            )}

            {loadingLawyers ? (
              <div className="lawyer-grid" aria-busy="true">
                {[1, 2, 3].map((item) => (
                  <div className="lawyer-card skeleton-card" key={item}>
                    <div className="skeleton-media" />
                    <div className="skeleton-line wide" />
                    <div className="skeleton-line medium" />
                    <div className="skeleton-line short" />
                  </div>
                ))}
              </div>
            ) : lawyers.length === 0 ? (
              <div className="state-banner state-empty">
                <h3>No matching profiles found</h3>
                <p>No demonstration profiles match your current keyword, practice area, or sub-city filter.</p>
                <button type="button" className="button button-navy button-sm" onClick={resetDirectoryFilters}>
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className="lawyer-grid">
                {lawyers.map((lawyer) => (
                  <article className="lawyer-card" key={lawyer.id}>
                    <div className="lawyer-card-top">
                      <div className="lawyer-avatar-wrap">
                        <Image
                          src={lawyer.image}
                          alt={`${lawyer.fullName} portrait preview`}
                          width={160}
                          height={192}
                          className="lawyer-avatar"
                        />
                      </div>
                      <div className="lawyer-heading">
                        <span className="status-badge">{lawyer.reviewStatus}</span>
                        <h3>{lawyer.fullName}</h3>
                        <p className="practice-tag">{lawyer.practiceArea}</p>
                        <p className="location-line">
                          <PinIcon />
                          <span>{lawyer.location}</span>
                        </p>
                      </div>
                    </div>

                    <p className="lawyer-summary">{lawyer.summary}</p>

                    <div className="language-row">
                      {lawyer.languages.map((language) => (
                        <span key={language}>{language}</span>
                      ))}
                    </div>

                    <div className="lawyer-card-actions">
                      <button
                        type="button"
                        className="profile-link-btn"
                        onClick={() => setActiveProfile(lawyer)}
                      >
                        View Profile Details
                      </button>
                      <button
                        type="button"
                        className="button button-navy button-sm"
                        onClick={() => handleSelectLawyerForEnquiry(lawyer)}
                      >
                        Enquire <ArrowIcon />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 5. How It Works (Three Steps) */}
        <section className="section how-section" id="how-it-works">
          <div className="container">
            <div className="section-header-center">
              <p className="eyebrow">How It Works</p>
              <h2>Three structured steps from discovery to consultation.</h2>
              <p>Designed to replace scattered referrals with clear information and validated consultation intake.</p>
            </div>

            <div className="steps-grid">
              {[
                {
                  number: "01",
                  title: "Discover & Filter",
                  description:
                    "Search by legal practice area, Addis Ababa sub-city, or spoken language to narrow relevant professional profiles.",
                },
                {
                  number: "02",
                  title: "Review Profile Details",
                  description:
                    "Inspect submitted practice focus, service locations, languages, and transparent platform review status before reaching out.",
                },
                {
                  number: "03",
                  title: "Request Consultation",
                  description:
                    "Submit a structured initial enquiry with your preferred date and consultation format to receive an instant reference ID.",
                },
              ].map((step) => (
                <article className="step-card" key={step.number}>
                  <span className="step-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Why Choose Our Platform */}
        <section className="section why-section" id="why-choose">
          <div className="container why-grid">
            <div className="why-media">
              <div className="why-image-wrap">
                <Image
                  src="/images/about-legal.jpg"
                  alt="Organized legal reference books, consultation folders, and brass pen on a walnut desk"
                  width={840}
                  height={640}
                  className="why-image"
                />
              </div>
            </div>

            <div className="why-content">
              <p className="eyebrow">Why Choose Our Platform</p>
              <h2>Built for clarity, transparency, and responsible legal intake.</h2>
              <p className="why-lede">
                Finding legal representation in Addis Ababa should be straightforward and respectful of client privacy. Every workflow is built around verifiable structure rather than unsubstantiated claims.
              </p>

              <div className="pillars-grid">
                {[
                  {
                    title: "Local Addis Ababa Context",
                    body: "Filter across Bole, Kirkos, Yeka, Arada, and Lideta with Amharic, Afaan Oromo, Tigrigna, and English language visibility.",
                  },
                  {
                    title: "Unambiguous Review Status",
                    body: "Submitted profile data is explicitly distinguished from administrative review and does not substitute for official bar licensing.",
                  },
                  {
                    title: "Validated Enquiry Intake",
                    body: "Structured input validation checks dates, contact details, and practice alignment before generating a consultation reference.",
                  },
                  {
                    title: "Privacy-First Architecture",
                    body: "Designed around data minimization, role-based access separation, and strict protection of personal enquiry information.",
                  },
                ].map((pillar) => (
                  <article className="pillar-card" key={pillar.title}>
                    <span className="pillar-accent" aria-hidden="true" />
                    <h3>{pillar.title}</h3>
                    <p>{pillar.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Consultation Call-to-Action & Interactive Enquiry Form */}
        <section className="section consultation-section" id="consultation">
          <div className="container consultation-layout">
            <div className="consultation-cta-copy">
              <p className="eyebrow eyebrow-gold">Initial Consultation</p>
              <h2>Ready to coordinate your initial legal enquiry?</h2>
              <p className="consultation-lede">
                Use the validated consultation request form to specify your practice area, preferred date, and consultation format. Submitting an enquiry starts coordination and does not, by itself, establish an attorney-client relationship.
              </p>
              <ul className="consultation-highlights">
                <li>Validated via <code>POST /api/enquiries</code></li>
                <li>Supports In-person (Addis Ababa), Online, and Phone callback</li>
                <li>Generates an immediate <code>ENQ-YYYYMMDD-XXXX</code> reference ID</li>
              </ul>
              <a className="button button-gold" href="#discovery">
                Compare Profiles First <ArrowIcon />
              </a>
            </div>

            <div className="enquiry-card" id="enquiry-form">
              <div className="enquiry-card-head">
                <h3>Request a Consultation</h3>
                <p>Demonstration validation mode (PostgreSQL persistence scheduled under CR-003).</p>
                {selectedLawyer && (
                  <div className="selected-lawyer-chip">
                    <span>
                      Selected: <strong>{selectedLawyer.fullName}</strong> ({selectedLawyer.location})
                    </span>
                    <button type="button" onClick={() => setSelectedLawyer(null)}>
                      Clear
                    </button>
                  </div>
                )}
              </div>

              <form className="enquiry-form" onSubmit={handleEnquirySubmit} noValidate>
                <div className="enquiry-grid">
                  <div className="field-group">
                    <label htmlFor="enquiry-name">Full name</label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={clientName}
                      onChange={(event) => setClientName(event.target.value)}
                      placeholder="e.g., Selamawit Bekele"
                      required
                    />
                    {fieldErrors.clientName && <span className="field-error">{fieldErrors.clientName}</span>}
                  </div>

                  <div className="field-group">
                    <label htmlFor="enquiry-email">Email address</label>
                    <input
                      id="enquiry-email"
                      type="email"
                      value={contactEmail}
                      onChange={(event) => setContactEmail(event.target.value)}
                      placeholder="name@example.com"
                      required
                    />
                    {fieldErrors.contactEmail && <span className="field-error">{fieldErrors.contactEmail}</span>}
                  </div>

                  <div className="field-group">
                    <label htmlFor="enquiry-phone">Phone number (optional)</label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={contactPhone}
                      onChange={(event) => setContactPhone(event.target.value)}
                      placeholder="+251 911 000 000"
                    />
                    {fieldErrors.contactPhone && <span className="field-error">{fieldErrors.contactPhone}</span>}
                  </div>

                  <div className="field-group">
                    <label htmlFor="enquiry-practice">Practice area</label>
                    <select
                      id="enquiry-practice"
                      value={enquiryPractice}
                      onChange={(event) => setEnquiryPractice(event.target.value)}
                    >
                      {PRACTICE_AREAS.map((area) => (
                        <option key={area} value={area}>{area}</option>
                      ))}
                    </select>
                    {fieldErrors.practiceArea && <span className="field-error">{fieldErrors.practiceArea}</span>}
                  </div>

                  <div className="field-group">
                    <label htmlFor="enquiry-date">Preferred date</label>
                    <input
                      id="enquiry-date"
                      type="date"
                      value={preferredDate}
                      onChange={(event) => setPreferredDate(event.target.value)}
                      required
                    />
                    {fieldErrors.preferredDate && <span className="field-error">{fieldErrors.preferredDate}</span>}
                  </div>

                  <div className="field-group">
                    <label htmlFor="enquiry-mode">Consultation format</label>
                    <select
                      id="enquiry-mode"
                      value={consultationMode}
                      onChange={(event) => setConsultationMode(event.target.value)}
                    >
                      {CONSULTATION_MODES.map((mode) => (
                        <option key={mode} value={mode}>{mode}</option>
                      ))}
                    </select>
                    {fieldErrors.consultationMode && (
                      <span className="field-error">{fieldErrors.consultationMode}</span>
                    )}
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="enquiry-summary">Brief summary of your legal enquiry</label>
                  <textarea
                    id="enquiry-summary"
                    rows={3}
                    value={summary}
                    onChange={(event) => setSummary(event.target.value)}
                    placeholder="Describe your consultation topic briefly (minimum 15 characters; avoid sensitive confidential numbers)."
                    required
                  />
                  {fieldErrors.summary && <span className="field-error">{fieldErrors.summary}</span>}
                </div>

                {formError && (
                  <p className="form-alert form-alert-error" role="alert">
                    {formError}
                  </p>
                )}

                {receipt && (
                  <div className="form-alert form-alert-success" role="status">
                    <strong>Enquiry validated ({receipt.referenceId})</strong>
                    <p>
                      {receipt.practiceArea} · {receipt.preferredDate} · {receipt.consultationMode}. (Demonstration validation only; database storage awaits CR-003.)
                    </p>
                  </div>
                )}

                <button type="submit" className="button button-navy submit-btn" disabled={submitting}>
                  {submitting ? "Validating..." : "Submit Consultation Enquiry"} <ArrowIcon />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* 8. Professional Footer */}
      <footer className="footer" id="contact">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a className="brand footer-brand-link" href="#top">
                <ScaleMark />
                <span className="brand-text">
                  <strong>Legal Representation</strong>
                  <small>Addis Ababa, Ethiopia</small>
                </span>
              </a>
              <p>
                An organized legal technology platform foundation for discovering legal professionals and coordinating initial consultation requests in Addis Ababa.
              </p>
            </div>

            <div className="footer-col">
              <strong>Navigation</strong>
              <a href="#top">Home</a>
              <a href="#discovery">Find Lawyers</a>
              <a href="#how-it-works">How It Works</a>
              <a href="#why-choose">About</a>
              <a href="#consultation">Consultation</a>
            </div>

            <div className="footer-col">
              <strong>Practice Areas</strong>
              {PRACTICE_AREAS.slice(0, 5).map((area) => (
                <button
                  type="button"
                  key={area}
                  className="footer-filter-link"
                  onClick={() => applyPracticeFilter(area, true)}
                >
                  {area}
                </button>
              ))}
            </div>

            <div className="footer-col">
              <strong>Contact & Project</strong>
              <span>Addis Ababa, Ethiopia</span>
              <span>AASTU · Software Engineering Group 3</span>
              <a href="#enquiry-form">Online Enquiry Form</a>
              <a href="/api/health">Operational Health (`/api/health`)</a>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              Legal Representation is a platform foundation for discovering demonstration profiles and validating initial consultation enquiries. It does not provide legal advice, guarantee legal outcomes, or replace official bar licensing and certification processes.
            </p>
            <span>© 2026 Legal Representation Platform</span>
          </div>
        </div>
      </footer>

      {/* Profile Details Modal */}
      {activeProfile && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setActiveProfile(null);
            }
          }}
        >
          <div className="profile-modal" role="dialog" aria-modal="true" aria-labelledby="modal-profile-name">
            <div className="modal-header">
              <div className="modal-profile-top">
                <Image
                  src={activeProfile.image}
                  alt={`${activeProfile.fullName} portrait`}
                  width={88}
                  height={104}
                  className="modal-avatar"
                />
                <div>
                  <span className="status-badge">{activeProfile.reviewStatus}</span>
                  <h3 id="modal-profile-name">{activeProfile.fullName}</h3>
                  <p className="practice-tag">{activeProfile.practiceArea}</p>
                  <p className="location-line">
                    <PinIcon />
                    <span>{activeProfile.location}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close profile details"
                onClick={() => setActiveProfile(null)}
              >
                ×
              </button>
            </div>

            <div className="modal-body">
              <div>
                <h4>Practice Overview</h4>
                <p>{activeProfile.summary}</p>
              </div>
              <div>
                <h4>Initial Consultation Focus</h4>
                <p>{activeProfile.consultationFocus}</p>
              </div>
              <div>
                <h4>Languages</h4>
                <div className="language-row">
                  {activeProfile.languages.map((language) => (
                    <span key={language}>{language}</span>
                  ))}
                </div>
              </div>
              <p className="modal-disclosure">
                Disclosure: Profile information is displayed for platform demonstration. Review status labels remain distinct from official bar certification.
              </p>
            </div>

            <div className="modal-actions">
              <button type="button" className="button button-outline button-sm" onClick={() => setActiveProfile(null)}>
                Close
              </button>
              <button
                type="button"
                className="button button-navy button-sm"
                onClick={() => handleSelectLawyerForEnquiry(activeProfile)}
              >
                Request Consultation <ArrowIcon />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
