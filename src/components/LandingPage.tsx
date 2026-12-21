"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { CONSULTATION_MODES } from "../lib/enquiries";
import {
  ADDIS_LOCATIONS,
  PRACTICE_AREAS,
  filterLawyers,
  type LawyerDirectoryEntry,
} from "../lib/lawyers";

const practiceAreas = PRACTICE_AREAS;

interface SubmittedEnquiryReceipt {
  referenceId: string;
  practiceArea: string;
  preferredDate: string;
  consultationMode: string;
}

function ArrowIcon({ direction = "right" }: { direction?: "right" | "down" }) {
  return (
    <svg
      aria-hidden="true"
      className={direction === "down" ? "icon icon-down" : "icon"}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M4 10h11M10.5 5.5 15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span>LR</span>
    </span>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="section-label"><span />{children}</p>;
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPractice, setSelectedPractice] = useState<string>("All");
  const [selectedLocation, setSelectedLocation] = useState<string>("All Addis Ababa");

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

  const filteredLawyers = filterLawyers({
    query: searchQuery,
    practiceArea: selectedPractice,
    location: selectedLocation,
  });

  const handleSelectLawyerForEnquiry = (lawyer: LawyerDirectoryEntry) => {
    setSelectedLawyer(lawyer);
    setEnquiryPractice(lawyer.practiceArea);
    setReceipt(null);
    const target = document.getElementById("enquiry-form");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const resetDirectoryFilters = () => {
    setSearchQuery("");
    setSelectedPractice("All");
    setSelectedLocation("All Addis Ababa");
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

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="nav-shell">
        <nav className="nav container" aria-label="Primary navigation">
          <a className="brand" href="#top" onClick={closeMenu}>
            <BrandMark />
            <span>Legal Representation</span>
          </a>

          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </button>

          <div className={`nav-links ${menuOpen ? "open" : ""}`} id="primary-menu">
            <div className="nav-center">
              <a href="#top" onClick={closeMenu}>Home</a>
              <a href="#discovery" onClick={closeMenu}>Find Lawyers</a>
              <a href="#how-it-works" onClick={closeMenu}>How It Works</a>
              <a href="#professionals" onClick={closeMenu}>For Lawyers</a>
              <a href="#about" onClick={closeMenu}>About</a>
            </div>
            <div className="nav-actions">
              <a className="login-link" href="#account-status" onClick={closeMenu}>Log in</a>
              <a className="button button-small" href="#final-cta" onClick={closeMenu}>Get Started</a>
            </div>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero section" id="top">
          <div className="hero-glow" />
          <div className="container hero-grid">
            <Reveal className="hero-copy">
              <SectionLabel>Addis Ababa · Legal technology</SectionLabel>
              <h1>Find the right lawyer.<br /><em>Move forward with confidence.</em></h1>
              <p className="hero-lede">
                Discover legal professionals, explore their areas of practice, and manage initial consultation requests in one convenient place.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#discovery">Find a Lawyer <ArrowIcon /></a>
                <a className="text-link" href="#professionals">Join as a Lawyer <ArrowIcon /></a>
              </div>
            </Reveal>

            <Reveal className="hero-visual">
              <div className="mockup-stage" aria-label="Legal professional discovery interface preview">
                <div className="stage-grid" />
                <div className="browser-frame discovery-browser">
                  <div className="browser-bar">
                    <div className="window-dots"><i /><i /><i /></div>
                    <span>Find legal professionals</span>
                    <span className="secure-dot">Protected</span>
                  </div>
                  <div className="search-area">
                    <div className="search-row">
                      <div className="search-field"><span className="search-icon">⌕</span><span>Practice area</span></div>
                      <div className="search-location"><span>⌖</span><span>Addis Ababa</span></div>
                    </div>
                    <div className="filter-row">
                      {practiceAreas.slice(0, 4).map((area) => <span key={area}>{area}</span>)}
                    </div>
                  </div>
                  <div className="profile-list">
                    <div className="profile-preview featured">
                      <div className="avatar avatar-gold">AM</div>
                      <div className="profile-main">
                        <div className="profile-name"><strong>Demo Profile</strong><span>Submitted information</span></div>
                        <p>Business & Commercial Law · Addis Ababa</p>
                        <div className="profile-tags"><span>Amharic</span><span>English</span></div>
                      </div>
                      <button type="button" aria-label="View demonstration profile" tabIndex={-1}>View <ArrowIcon /></button>
                    </div>
                    <div className="profile-preview muted-preview">
                      <div className="avatar avatar-gray">DL</div>
                      <div className="profile-main">
                        <div className="profile-name"><strong>Demonstration Profile</strong><span>Review status</span></div>
                        <p>Property Law · Addis Ababa</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="floating-card consultation-card">
                  <span className="floating-kicker">Initial enquiry</span>
                  <strong>Request consultation</strong>
                  <div className="mini-form"><span>Choose an area</span><span>Preferred date</span></div>
                  <div className="mini-button">Continue</div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="trust-strip" id="about">
          <div className="container trust-grid">
            <Reveal>
              <SectionLabel>Platform introduction</SectionLabel>
              <h2>Legal support should be easier to find.</h2>
            </Reveal>
            <Reveal>
              <p>Finding legal representation often involves scattered information, personal referrals, and time-consuming enquiries. Our platform brings lawyer discovery and initial consultation coordination into one organized experience.</p>
            </Reveal>
          </div>
        </section>

        <section className="section discovery" id="discovery">
          <div className="container split-layout">
            <Reveal className="discovery-copy">
              <SectionLabel>Lawyer discovery</SectionLabel>
              <h2>Discover legal professionals that match your needs.</h2>
              <p>Filter demonstration profiles by practice area, sub-city, or keyword before sending an initial consultation enquiry.</p>
              <div className="area-list" role="group" aria-label="Filter by practice area">
                <button
                  type="button"
                  className={`area-row area-button ${selectedPractice === "All" ? "active" : ""}`}
                  onClick={() => setSelectedPractice("All")}
                >
                  <span>00</span>
                  <strong>All practice areas</strong>
                  <ArrowIcon />
                </button>
                {practiceAreas.map((area, index) => (
                  <button
                    type="button"
                    className={`area-row area-button ${selectedPractice === area ? "active" : ""}`}
                    key={area}
                    onClick={() => setSelectedPractice(area)}
                  >
                    <span>0{index + 1}</span>
                    <strong>{area}</strong>
                    <ArrowIcon />
                  </button>
                ))}
              </div>
            </Reveal>

            <Reveal className="discovery-visual">
              <div className="discovery-panel">
                <div className="panel-heading">
                  <div>
                    <span>Lawyer directory ({filteredLawyers.length} showing)</span>
                    <strong>Find a professional</strong>
                  </div>
                  <div className="panel-avatar">LR</div>
                </div>
                <div className="panel-search-controls">
                  <label className="sr-only" htmlFor="directory-search">Search lawyers by practice area, language, or name</label>
                  <input
                    id="directory-search"
                    className="directory-input"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search practice area, language, or keyword..."
                  />
                  <label className="sr-only" htmlFor="directory-location">Filter by Addis Ababa location</label>
                  <select
                    id="directory-location"
                    className="directory-select"
                    value={selectedLocation}
                    onChange={(event) => setSelectedLocation(event.target.value)}
                  >
                    {ADDIS_LOCATIONS.map((location) => (
                      <option key={location} value={location}>{location}</option>
                    ))}
                  </select>
                </div>

                {filteredLawyers.length === 0 ? (
                  <div className="directory-empty">
                    <p>No demonstration profiles match the current filters.</p>
                    <button type="button" className="button button-small" onClick={resetDirectoryFilters}>
                      Reset filters
                    </button>
                  </div>
                ) : (
                  <div className="directory-results" aria-live="polite">
                    {filteredLawyers.map((lawyer) => (
                      <article className="directory-card" key={lawyer.id}>
                        <div className="directory-card-head">
                          <div className="avatar avatar-gold directory-avatar">{lawyer.initials}</div>
                          <div>
                            <span className="demo-label">{lawyer.reviewStatus}</span>
                            <h3>{lawyer.fullName}</h3>
                            <p className="directory-meta">{lawyer.practiceArea} · {lawyer.location}</p>
                          </div>
                        </div>
                        <p className="directory-summary">{lawyer.summary}</p>
                        <div className="directory-card-foot">
                          <div className="profile-tags">
                            {lawyer.languages.map((language) => (
                              <span key={language}>{language}</span>
                            ))}
                          </div>
                          <button
                            type="button"
                            className="directory-action"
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
            </Reveal>
          </div>
        </section>

        <section className="section how-section" id="how-it-works">
          <div className="container">
            <Reveal className="section-heading">
              <SectionLabel>How it works</SectionLabel>
              <h2>A simpler way to get started.</h2>
            </Reveal>
            <div className="steps-grid">
              {[
                ["01", "Discover", "Search and explore lawyer profiles using available professional information."],
                ["02", "Connect", "Choose a suitable professional and submit an initial consultation or representation request."],
                ["03", "Manage", "Track your request and coordinate appointment proposals, confirmations, or changes."],
              ].map(([number, title, description]) => (
                <Reveal className="step" key={number}>
                  <div className="step-number"><span>{number}</span><i /></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section profile-section">
          <div className="container split-layout reverse-on-mobile">
            <Reveal className="profile-showcase">
              <div className="profile-document">
                <div className="document-top"><BrandMark /><span>Professional profile</span><span className="status-pill">Submitted information</span></div>
                <div className="document-body">
                  <div className="document-avatar"><div className="document-silhouette" /></div>
                  <div className="document-info">
                    <span>Demonstration profile</span>
                    <h3>Legal professional</h3>
                    <p>Practice-area and professional information, presented for prospective clients.</p>
                    <div className="document-line"><span>Practice areas</span><strong>Family · Property · Contract</strong></div>
                    <div className="document-line"><span>Profile status</span><strong>Awaiting administrative review</strong></div>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal className="profile-copy">
              <SectionLabel>Professional profiles</SectionLabel>
              <h2>Professional information, clearly presented.</h2>
              <p>A structured profile brings the details that matter into view while keeping review status unambiguous.</p>
              <ul className="feature-list">
                <li><span>01</span>Professional background</li>
                <li><span>02</span>Practice areas and service location</li>
                <li><span>03</span>Languages and consultation preferences</li>
                <li><span>04</span>Platform review status</li>
              </ul>
              <p className="honesty-note">Submitted information is distinct from administrative review. This does not constitute government licensing or official certification.</p>
            </Reveal>
          </div>
        </section>

        <section className="section professional-section" id="professionals">
          <div className="container split-layout">
            <Reveal className="professional-copy">
              <SectionLabel>For legal professionals</SectionLabel>
              <h2>Make your professional presence easier to discover.</h2>
              <p>Create a structured professional profile, present your areas of practice, and manage enquiries from potential clients through one platform.</p>
              <div className="professional-features">
                {[
                  ["01", "Maintain your profile", "Create and update structured professional information."],
                  ["02", "Present your services", "Highlight practice areas and service locations."],
                  ["03", "Coordinate enquiries", "Receive requests and manage appointment proposals."],
                ].map(([number, title, description]) => (
                  <div className="professional-feature" key={number}><span>{number}</span><div><strong>{title}</strong><p>{description}</p></div></div>
                ))}
              </div>
              <a className="button button-primary" href="#account-status">Join as a Lawyer <ArrowIcon /></a>
            </Reveal>

            <Reveal className="professional-visual">
              <div className="office-mockup">
                <div className="office-window">
                  <span className="city-line" /><span className="city-line city-line-two" /><span className="city-line city-line-three" />
                  <div className="office-person"><span /></div>
                </div>
                <div className="profile-card-overlay">
                  <span>Current status</span>
                  <strong>Profile under review</strong>
                  <div className="progress-track"><i /></div>
                  <div className="progress-meta"><span>Submitted</span><span>In review</span></div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section workflow-section" id="enquiries">
          <div className="container">
            <Reveal className="workflow-heading">
              <div><SectionLabel>Request management</SectionLabel><h2>Keep every enquiry organized.</h2></div>
              <p>Move from initial discovery to consultation coordination through a structured request-management experience.</p>
            </Reveal>

            <Reveal className="workflow-mockup">
              <aside className="workflow-sidebar">
                <BrandMark />
                <nav aria-label="Demonstration request navigation">
                  <span className="active">Requests</span><span>Appointments</span><span>Profile</span>
                </nav>
              </aside>
              <div className="workflow-content">
                <div className="workflow-header"><div><span>Client enquiries</span><strong>Request overview</strong></div><button type="button" tabIndex={-1}>New filter</button></div>
                <div className="request-row">
                  <div><span className="request-number">LR-024</span><strong>Initial consultation</strong><p>Family Law · Demonstration</p></div>
                  <span className="status status-gold">Pending</span>
                  <span className="request-date">Today</span>
                </div>
                <div className="request-row">
                  <div><span className="request-number">LR-019</span><strong>Representation enquiry</strong><p>Contract Law · Demonstration</p></div>
                  <span className="status status-blue">Appointment proposed</span>
                  <span className="request-date">Tomorrow</span>
                </div>
                <div className="request-row">
                  <div><span className="request-number">LR-011</span><strong>Consultation request</strong><p>Property Law · Demonstration</p></div>
                  <span className="status status-green">Confirmed</span>
                  <span className="request-date">Dec 18</span>
                </div>
              </div>
              <div className="workflow-statuses" aria-label="Available workflow statuses">
                {["Accepted", "Declined", "Rescheduled", "Cancelled"].map((status) => <span key={status}>{status}</span>)}
              </div>
            </Reveal>
            <p className="relationship-note">Submitting an enquiry begins a coordination process; it does not, by itself, establish an attorney-client relationship.</p>

            <div className="enquiry-form-shell" id="enquiry-form">
              <div className="enquiry-form-intro">
                <SectionLabel>Submit initial enquiry</SectionLabel>
                <h3>Request an initial consultation</h3>
                <p>
                  Complete this validated form to generate a consultation reference. Database persistence and account login are scheduled under CR-003; submissions currently run in demonstration validation mode.
                </p>
                {selectedLawyer && (
                  <div className="selected-lawyer-chip">
                    <span>Selected profile: <strong>{selectedLawyer.fullName}</strong> ({selectedLawyer.location})</span>
                    <button type="button" onClick={() => setSelectedLawyer(null)}>Clear</button>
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
                    {fieldErrors.consultationMode && <span className="field-error">{fieldErrors.consultationMode}</span>}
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

                {formError && <p className="form-alert form-alert-error" role="alert">{formError}</p>}

                {receipt && (
                  <div className="form-alert form-alert-success" role="status">
                    <strong>Enquiry validated ({receipt.referenceId})</strong>
                    <p>
                      {receipt.practiceArea} · {receipt.preferredDate} · {receipt.consultationMode}. (Demonstration validation only; database storage awaits CR-003.)
                    </p>
                  </div>
                )}

                <div className="enquiry-actions">
                  <button type="submit" className="button button-primary" disabled={submitting}>
                    {submitting ? "Validating..." : "Submit Consultation Enquiry"} <ArrowIcon />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        <section className="section privacy-section">
          <div className="container split-layout">
            <Reveal className="privacy-copy">
              <SectionLabel>Privacy and responsibility</SectionLabel>
              <h2>Designed with privacy and responsibility in mind.</h2>
              <p>The platform direction prioritizes controlled access, transparent profile information, and responsible handling of personal information.</p>
            </Reveal>
            <Reveal className="principles-grid">
              {[
                ["Role-based access", "Distinct experiences for clients, legal professionals, and administrators."],
                ["Controlled information", "Private details should be visible only where access is appropriate."],
                ["Clear review status", "Submitted profiles remain distinguishable from administrative review."],
                ["Data minimization", "Collect and present only information needed for the platform experience."],
              ].map(([title, description]) => (
                <article key={title}><div className="principle-icon"><span /></div><h3>{title}</h3><p>{description}</p></article>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="section admin-section">
          <div className="container admin-layout">
            <Reveal className="admin-copy">
              <SectionLabel>For administrators</SectionLabel>
              <h2>Clear oversight. Better organization.</h2>
              <ul><li>Manage platform accounts</li><li>Review lawyer-submitted profile information</li><li>Manage reported content</li><li>Maintain platform operations</li></ul>
            </Reveal>
            <Reveal className="admin-preview">
              <div className="admin-bar"><span>Administration</span><span>3 items need review</span></div>
              <div className="admin-table">
                <div className="admin-row admin-head"><span>Account</span><span>Submission</span><span>Status</span></div>
                <div className="admin-row"><strong>Professional profile</strong><span>Practice information</span><span className="status status-gold">In review</span></div>
                <div className="admin-row"><strong>Account update</strong><span>Service location</span><span className="status status-blue">Pending</span></div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="final-cta section" id="final-cta">
          <div className="final-grid" aria-hidden="true" />
          <Reveal className="container final-content">
            <SectionLabel>Take the next step</SectionLabel>
            <h2>Your next step starts with finding the right legal professional.</h2>
            <p>Explore legal professionals and take the first step toward arranging the assistance you need.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#discovery">Find a Lawyer <ArrowIcon /></a>
              <a className="text-link" href="#professionals">Join as a Lawyer <ArrowIcon /></a>
            </div>
          </Reveal>
        </section>

        <section className="account-status" id="account-status">
          <div className="container"><span>Platform status</span><p>Authentication and role-based account workflows are planned for a future release. Account actions are not available in this current foundation.</p></div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand"><a className="brand" href="#top"><BrandMark /><span>Legal Representation</span></a><p>Addis Ababa, Ethiopia</p></div>
            <div className="footer-column"><strong>Platform</strong><a href="#top">Home</a><a href="#discovery">Find Lawyers</a><a href="#how-it-works">How It Works</a></div>
            <div className="footer-column"><strong>For Professionals</strong><a href="#professionals">Join as a Lawyer</a><a href="#about">Professional Profiles</a></div>
            <div className="footer-column"><strong>Account</strong><a href="#account-status">Log In</a><a href="#account-status">Register</a></div>
            <div className="footer-column"><strong>Information</strong><a href="#about">About</a><span>Privacy Policy</span><span>Terms and Conditions</span><span>Contact</span></div>
          </div>
          <div className="footer-bottom"><p>Legal Representation is a platform for discovering legal professionals and coordinating initial enquiries. It does not provide automated legal advice, guarantee professional competence or legal outcomes, or replace official licensing and regulatory processes.</p><span>© 2026</span></div>
        </div>
      </footer>
    </>
  );
}
