import type { PortfolioData } from '../types/portfolio';

/**
 * UNIVERSAL PRINCIPAL PORTFOLIO CONTENT SYSTEM
 * ---------------------------------------------------------------------------
 * Replace all bracketed placeholders (e.g., [Principal Full Name], [School Name])
 * with verified client information prior to publication.
 *
 * Guidelines preserved in this template:
 * - No fabricated personal details, degrees, awards, or employment history
 * - No assumed affiliation (CBSE, ICSE, State Board, IB, Cambridge, etc.)
 * - Institution-agnostic, executive academic voice
 */
export const portfolioContent: PortfolioData = {
  navigation: [
    { id: 'about', label: 'About' },
    { id: 'qualifications', label: 'Qualifications' },
    { id: 'journey', label: 'Journey' },
    { id: 'philosophy', label: 'Philosophy' },
    { id: 'achievements', label: 'Recognition' },
    { id: 'leadership', label: 'Leadership' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'vision', label: 'Vision' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    eyebrow: '[Current Designation / Title] · [School Name]',
    principalName: '[Principal Full Name]',
    credentialsSummary: '[Educational Qualification] · [Academic Distinction or Fellowship]',
    designation: '[Principal / Head of School]',
    schoolName: '[School Name]',
    schoolLocation: '[School Location]',
    visionSummary:
      '[Educational Vision — Replace with a concise, dignified two-sentence executive positioning statement describing your commitment to academic excellence, faculty mentorship, and student character formation.]',
    // Set to a verified studio portrait path (e.g., "/images/principal-portrait.jpg").
    // Leave as `null` during template presentation to display the refined studio frame placeholder.
    portraitSrc: null,
    portraitAlt: 'Executive portrait of [Principal Full Name], [Current Designation / Title] at [School Name]',
    portraitPlaceholderLabel: '[Principal Studio Portrait]',
    primaryCtaLabel: 'Executive Profile',
    secondaryCtaLabel: 'Correspondence',
    metrics: [
      {
        value: '[Years of Experience]',
        label: 'Educational Leadership',
      },
      {
        value: '[School Location]',
        label: 'Current Stewardship',
      },
      {
        value: '[Curriculum / Institution Scope]',
        label: 'Academic Context',
      },
    ],
  },

  about: {
    sectionIndex: '01',
    eyebrow: 'About the Principal',
    heading: 'Stewardship Grounded in Integrity, Scholarship & Purpose',
    pullQuote:
      '“Leadership in education is measured not by administrative authority, but by the intellectual curiosity, ethical courage, and lasting confidence nurtured within a school community.”',
    pullQuoteAttribution: '— [Principal Full Name], [Current Designation / Title]',
    paragraphs: [
      '[Biography Paragraph 1 — Introduce [Principal Full Name] as an educational leader with [Years of Experience] dedicated to academic quality, institutional culture, and thoughtful school administration across [Institution Context].]',
      '[Biography Paragraph 2 — Summarize core leadership strengths: curriculum coherence, mentoring educators into reflective practitioners, establishing transparent governance with school boards, and cultivating a calm, high-trust learning environment.]',
      '[Biography Paragraph 3 — Highlight ongoing commitment to whole-child formation, family partnership, and balancing time-honored academic foundations with purposeful contemporary pedagogy.]',
    ],
    focusAreasHeading: 'Core Pillars of Executive Practice',
    focusAreas: [
      {
        title: 'Academic Excellence',
        description:
          '[Focus Description — Designing rigorous, well-sequenced learning frameworks that elevate student inquiry and measurable outcomes.]',
      },
      {
        title: 'Faculty Mentorship',
        description:
          '[Focus Description — Fostering collaborative professional learning communities, instructional coaching, and scholarly autonomy.]',
      },
      {
        title: 'Character & Well-Being',
        description:
          '[Focus Description — Building safe, respectful campus cultures anchored in ethical responsibility and student voice.]',
      },
      {
        title: 'Institutional Governance',
        description:
          '[Focus Description — Partnering with trustees, parents, and leadership teams on sustainable strategic planning and accreditation readiness.]',
      },
    ],
  },

  qualifications: {
    sectionIndex: '02',
    eyebrow: 'Educational Qualifications',
    heading: 'Academic Credentials & Scholarly Foundation',
    intro:
      'A chronological record of formal academic degrees, leadership certifications, and specialized executive preparation. Replace each entry with verified institutional records.',
    qualifications: [
      {
        id: 'qual-1',
        degree: '[Educational Qualification — Doctoral / Advanced Degree]',
        fieldOfStudy: '[Field of Study — e.g., Educational Leadership & Policy]',
        institution: '[Awarding University / Institution]',
        yearOrPeriod: '[Year of Conferral]',
        distinctionOrFocus:
          '[Research Focus / Thesis Title / Academic Honours — Optional verified detail]',
      },
      {
        id: 'qual-2',
        degree: '[Educational Qualification — Master’s Degree]',
        fieldOfStudy: '[Field of Study — e.g., Education / Academic Discipline]',
        institution: '[Awarding University / Institution]',
        yearOrPeriod: '[Year of Conferral]',
        distinctionOrFocus:
          '[Academic Distinction or Specialization — Replace with verified credential detail]',
      },
      {
        id: 'qual-3',
        degree: '[Educational Qualification — Teaching / Pedagogical Credential]',
        fieldOfStudy: '[Field of Study — e.g., Pedagogy & Curriculum Studies]',
        institution: '[Awarding University / College]',
        yearOrPeriod: '[Year of Conferral]',
        distinctionOrFocus:
          '[Licensure or Professional Certification Detail — Replace with verified record]',
      },
      {
        id: 'qual-4',
        degree: '[Educational Qualification — Bachelor’s Degree]',
        fieldOfStudy: '[Undergraduate Discipline]',
        institution: '[Awarding University / College]',
        yearOrPeriod: '[Year of Conferral]',
        distinctionOrFocus:
          '[Honours or Academic Merit — Optional verified detail]',
      },
    ],
    continuingEducationHeading: 'Executive Fellowships & Leadership Certifications',
    continuingEducation: [
      {
        title: '[Executive Leadership Programme / Principal Certification]',
        issuer: '[Accrediting Institute / University]',
        year: '[Year]',
      },
      {
        title: '[Curriculum & Institutional Assessment Workshop / Fellowship]',
        issuer: '[Professional Body / Academic Council]',
        year: '[Year]',
      },
      {
        title: '[Safeguarding, Governance & School Finance Credential]',
        issuer: '[Recognized Training Institution]',
        year: '[Year]',
      },
    ],
  },

  journey: {
    sectionIndex: '03',
    eyebrow: 'Professional Journey',
    heading: 'Chronicle of Educational Leadership',
    intro:
      'A progressive trajectory across teaching, department stewardship, and senior school administration. Customize periods, institutions, and verified responsibilities below.',
    milestones: [
      {
        id: 'role-current',
        period: '[Start Year] – Present',
        role: '[Principal / Head of School]',
        institution: '[School Name]',
        location: '[School Location]',
        isCurrent: true,
        summary:
          '[Role Overview — Serving as chief academic and executive leader responsible for institutional vision, instructional standards, faculty leadership, and stakeholder engagement.]',
        highlights: [
          '[Leadership Highlight 1 — e.g., Led institution-wide strategic roadmap and academic quality assurance]',
          '[Leadership Highlight 2 — e.g., Strengthened faculty appraisal, mentorship, and professional growth structures]',
          '[Leadership Highlight 3 — e.g., Deepened parent-school communication and student pastoral care systems]',
        ],
      },
      {
        id: 'role-2',
        period: '[Start Year] – [End Year]',
        role: '[Vice Principal / Dean of Academics]',
        institution: '[Previous Institution]',
        location: '[Institution Location]',
        summary:
          '[Role Overview — Directed curriculum alignment, academic scheduling, faculty supervision, and student advancement across grade divisions.]',
        highlights: [
          '[Leadership Highlight 1 — Replace with verified scope of academic or operational oversight]',
          '[Leadership Highlight 2 — Replace with verified institutional initiative or measurable improvement]',
        ],
      },
      {
        id: 'role-3',
        period: '[Start Year] – [End Year]',
        role: '[Head of Department / Academic Coordinator]',
        institution: '[Previous Institution]',
        location: '[Institution Location]',
        summary:
          '[Role Overview — Coordinated departmental pedagogy, interdisciplinary planning, assessment moderation, and peer mentoring for teaching faculty.]',
        highlights: [
          '[Leadership Highlight 1 — Replace with verified curriculum or departmental contribution]',
          '[Leadership Highlight 2 — Replace with verified student enrichment or faculty collaboration work]',
        ],
      },
      {
        id: 'role-4',
        period: '[Start Year] – [End Year]',
        role: '[Senior Educator / Faculty Member]',
        institution: '[Previous Institution]',
        location: '[Institution Location]',
        summary:
          '[Role Overview — Taught [Subject / Grade Level Placeholder], mentored student cohorts, and contributed to co-curricular and pastoral life.]',
        highlights: [
          '[Teaching Foundation — Replace with verified classroom leadership or formative academic work]',
        ],
      },
    ],
  },

  philosophy: {
    sectionIndex: '04',
    eyebrow: 'Educational Philosophy',
    heading: 'Enduring Principles of Learning & Leadership',
    visionStatement:
      '[Educational Vision — “Replace with the Principal’s foundational philosophy statement expressing how rigorous scholarship, human dignity, and purposeful guidance shape every learner.”]',
    visionContextNote:
      '[Curriculum-Neutral Principle — Adaptable to any national or international educational framework]',
    pillars: [
      {
        number: '01',
        title: 'Intellectual Curiosity',
        description:
          '[Pillar 1 — Encouraging disciplined inquiry, deep reading, critical reasoning, and genuine joy in discovery beyond rote outcomes.]',
      },
      {
        number: '02',
        title: 'Ethical Character',
        description:
          '[Pillar 2 — Cultivating empathy, personal accountability, civic awareness, and quiet integrity in daily campus life.]',
      },
      {
        number: '03',
        title: 'Empowered Educators',
        description:
          '[Pillar 3 — Investing in teachers as respected professionals through structured mentorship, scholarly dialogue, and shared leadership.]',
      },
      {
        number: '04',
        title: 'Stewardship & Trust',
        description:
          '[Pillar 4 — Maintaining transparent communication, safe learning environments, and enduring partnerships with families and governance boards.]',
      },
    ],
  },

  achievements: {
    sectionIndex: '05',
    eyebrow: 'Achievements & Recognition',
    heading: 'Honours, Distinctions & Institutional Milestones',
    intro:
      'Selected recognitions, commendations, and verified leadership milestones. Each card can be populated with authenticated awards, citations, or board commendations.',
    items: [
      {
        id: 'ach-1',
        category: 'Leadership Honour',
        year: '[Year]',
        title: '[Professional Achievement 1]',
        awardingBody: '[Awarding Organization / Educational Council]',
        summary:
          '[Achievement Context — Concise two-line description of the citation, selection criteria, or leadership impact recognized.]',
      },
      {
        id: 'ach-2',
        category: 'Academic Excellence',
        year: '[Year]',
        title: '[Professional Achievement 2]',
        awardingBody: '[Institution / Accreditation Body]',
        summary:
          '[Achievement Context — Concise summary of school-wide academic, accreditation, or quality assurance recognition achieved under leadership.]',
      },
      {
        id: 'ach-3',
        category: 'Pedagogical Innovation',
        year: '[Year]',
        title: '[Professional Achievement 3]',
        awardingBody: '[Conference / Education Forum]',
        summary:
          '[Achievement Context — Concise description of recognized work in curriculum design, faculty development, or inclusive student support.]',
      },
      {
        id: 'ach-4',
        category: 'Community & Service',
        year: '[Year]',
        title: '[Professional Achievement 4]',
        awardingBody: '[Civic / Educational Association]',
        summary:
          '[Achievement Context — Concise record of civic, environmental, or community-partnership recognition.]',
      },
      {
        id: 'ach-5',
        category: 'Governance Commendation',
        year: '[Year]',
        title: '[Professional Achievement 5]',
        awardingBody: '[Board of Governors / Trust]',
        summary:
          '[Achievement Context — Concise note on strategic campus expansion, operational stewardship, or institutional milestone.]',
      },
      {
        id: 'ach-6',
        category: 'Scholarly Contribution',
        year: '[Year]',
        title: '[Professional Achievement 6]',
        awardingBody: '[Academic Journal / Leadership Network]',
        summary:
          '[Achievement Context — Concise citation for published research, keynote address, or educational advisory contribution.]',
      },
    ],
    commendationNote:
      'Template Note: Add citation links, official award dates, or institutional accreditation badges here once verified by the client.',
  },

  leadership: {
    sectionIndex: '06',
    eyebrow: 'Leadership & Contributions',
    heading: 'Institutional Initiatives & Broader Educational Impact',
    intro:
      'Filter across four universal pillars of school leadership to inspect strategic initiatives, faculty programs, governance frameworks, and external scholarly contributions.',
    domains: [
      'Curriculum & Pedagogy',
      'Faculty & Culture',
      'Governance & Strategy',
      'Publications & Keynotes',
    ],
    contributions: [
      {
        id: 'lead-1',
        domain: 'Curriculum & Pedagogy',
        title: '[Initiative Title — Integrated Curriculum & Assessment Review]',
        context: '[School Name / Previous Institution] · [Year / Ongoing]',
        description:
          '[Contribution Summary — Describe how curriculum alignment, interdisciplinary inquiry, or formative assessment frameworks were designed and implemented across divisions.]',
        outcomePlaceholder: '[Verified Impact Metric or Qualitative Outcome Placeholder]',
      },
      {
        id: 'lead-2',
        domain: 'Curriculum & Pedagogy',
        title: '[Initiative Title — Student Literacy, Numeracy & Critical Inquiry Framework]',
        context: '[Institution Context] · [Year / Ongoing]',
        description:
          '[Contribution Summary — Outline foundational learning benchmarks, academic support tiers, and enrichment pathways tailored to diverse learners.]',
        outcomePlaceholder: '[Verified Outcome Placeholder]',
      },
      {
        id: 'lead-3',
        domain: 'Faculty & Culture',
        title: '[Initiative Title — Faculty Mentorship & Instructional Coaching Model]',
        context: '[School Name / Previous Institution] · [Year / Ongoing]',
        description:
          '[Contribution Summary — Detail structured peer observation cycles, onboarding for new educators, and reflective leadership pathways.]',
        outcomePlaceholder: '[Faculty Retention or Growth Outcome Placeholder]',
      },
      {
        id: 'lead-4',
        domain: 'Faculty & Culture',
        title: '[Initiative Title — Pastoral Care & Student Well-Being Architecture]',
        context: '[Institution Context] · [Year / Ongoing]',
        description:
          '[Contribution Summary — Describe advisory systems, counselling collaboration, and restorative campus culture initiatives.]',
        outcomePlaceholder: '[Campus Culture Outcome Placeholder]',
      },
      {
        id: 'lead-5',
        domain: 'Governance & Strategy',
        title: '[Initiative Title — Multi-Year Institutional Strategic Plan]',
        context: '[Board / Leadership Context] · [Year Range]',
        description:
          '[Contribution Summary — Summarize collaborative strategic planning with trustees, operational sustainability, and campus master-planning.]',
        outcomePlaceholder: '[Strategic Milestone Placeholder]',
      },
      {
        id: 'lead-6',
        domain: 'Governance & Strategy',
        title: '[Initiative Title — Parent Partnership & Transparent Reporting Framework]',
        context: '[School Name] · [Year / Ongoing]',
        description:
          '[Contribution Summary — Detail structured town halls, family engagement protocols, and clear academic communication standards.]',
        outcomePlaceholder: '[Community Trust Outcome Placeholder]',
      },
      {
        id: 'lead-7',
        domain: 'Publications & Keynotes',
        title: '[Keynote / Article Title — Ethical Leadership in Contemporary Schools]',
        context: '[Conference / Publication Name] · [Year]',
        description:
          '[Contribution Summary — Abstract or summary of keynote address, panel leadership, or published essay on school leadership and pedagogy.]',
        outcomePlaceholder: '[Publication Link or Citation Placeholder]',
      },
      {
        id: 'lead-8',
        domain: 'Publications & Keynotes',
        title: '[Advisory / Panel Role — Regional Principals’ Colloquium]',
        context: '[Educational Network / Forum] · [Year]',
        description:
          '[Contribution Summary — Collaborative mentoring of fellow school leaders, accreditation peer-review service, or workshop facilitation.]',
        outcomePlaceholder: '[Forum Recognition Placeholder]',
      },
    ],
  },

  gallery: {
    sectionIndex: '07',
    eyebrow: 'Professional Gallery',
    heading: 'Moments of Stewardship, Dialogue & Academic Life',
    intro:
      'Architectural editorial placeholders below illustrate the curated photographic layout. Replace each image path in the content configuration with verified event and campus photography.',
    categories: [
      'All',
      'Academic Leadership',
      'Keynotes & Forums',
      'Campus Stewardship',
      'Community & Honors',
    ],
    items: [
      {
        id: 'gal-1',
        category: 'Academic Leadership',
        imageSrc: '/images/gallery-academic-hall.svg',
        imageAlt: 'Architectural illustration of a quiet academic reading hall and library',
        title: '[Gallery Title 1 — Academic Convocation & Scholarly Address]',
        caption:
          '[Gallery Caption — Replace with verified photograph and caption from an annual academic assembly, honours convocation, or faculty colloquium.]',
        locationOrEvent: '[Event / Venue Placeholder]',
        year: '[Year]',
      },
      {
        id: 'gal-2',
        category: 'Keynotes & Forums',
        imageSrc: '/images/gallery-leadership-forum.svg',
        imageAlt: 'Editorial illustration of an executive seminar and leadership roundtable',
        title: '[Gallery Title 2 — Educational Leadership Roundtable]',
        caption:
          '[Gallery Caption — Replace with verified photograph of a principals’ symposium, curriculum workshop, or governance retreat.]',
        locationOrEvent: '[Conference / Institution Placeholder]',
        year: '[Year]',
      },
      {
        id: 'gal-3',
        category: 'Community & Honors',
        imageSrc: '/images/gallery-keynote-stage.svg',
        imageAlt: 'Minimalist architectural illustration of an auditorium lectern in warm light',
        title: '[Gallery Title 3 — Keynote Address & Institutional Milestone]',
        caption:
          '[Gallery Caption — Replace with verified photograph from a graduation address, award reception, or parent-community dialogue.]',
        locationOrEvent: '[Auditorium / Forum Placeholder]',
        year: '[Year]',
      },
      {
        id: 'gal-4',
        category: 'Campus Stewardship',
        imageSrc: '/images/gallery-campus-colonnade.svg',
        imageAlt: 'Timeless architectural illustration of an academic campus colonnade',
        title: '[Gallery Title 4 — Campus Learning Environments]',
        caption:
          '[Gallery Caption — Replace with verified photograph showcasing campus architecture, library spaces, or student learning environments.]',
        locationOrEvent: '[School Name] · [School Location]',
        year: '[Year]',
      },
    ],
  },

  messageVision: {
    sectionIndex: '08',
    eyebrow: 'Message & Vision',
    heading: 'A Letter from the Principal’s Desk',
    salutation: 'To Students, Families, Faculty, and Members of the [School Name] Community,',
    paragraphs: [
      '[Vision Message Paragraph 1 — Open with a warm, principled reflection on the purpose of a school as a sanctuary of learning, inquiry, and character. Express gratitude for the collective commitment of educators and families.]',
      '[Vision Message Paragraph 2 — Articulate the forward-looking vision for [School Name]: cultivating intellectual depth, thoughtful innovation, empathetic citizenship, and quiet confidence in every student.]',
      '[Vision Message Paragraph 3 — Reaffirm an open-door spirit of partnership, ethical stewardship, and shared dedication to preparing young minds not merely for examinations, but for a life of meaning and contribution.]',
    ],
    closingPhrase: 'With warm regards and enduring commitment,',
    signatureName: '[Principal Full Name]',
    signatureTitle: '[Current Designation / Title]',
    signatureInstitution: '[School Name], [School Location]',
    signatureSvgCaption: '[Digital Signature Graphic — Optional Verified Asset]',
  },

  contact: {
    sectionIndex: '09',
    eyebrow: 'Contact & Correspondence',
    heading: 'Direct Executive Correspondence',
    intro:
      'For institutional governance inquiries, speaking engagements, academic advisory collaborations, or school community correspondence, please connect using the channels below.',
    details: {
      professionalEmail: '[Professional Email]',
      professionalEmailAddress: 'principal@institution-placeholder.edu',
      officePhone: '[Office Telephone — +XX XXX XXX XXXX]',
      officePhoneHref: '+00000000000',
      schoolName: '[School Name]',
      schoolLocation: '[School Location]',
      officeHours: '[Appointment Hours — e.g., Monday to Friday, 09:00 – 16:30 by prior appointment]',
      linkedInUrl: 'https://www.linkedin.com',
      linkedInLabel: '[LinkedIn Profile URL — Replace with Verified Link]',
      academicProfileUrl: 'https://orcid.org',
      academicProfileLabel: '[Academic / Institutional Bio URL — Optional]',
    },
    inquiryPurposes: [
      'School Community Correspondence',
      'Keynote & Speaking Invitation',
      'Board & Governance Consultation',
      'Academic Collaboration',
      'General Executive Inquiry',
    ],
    formNote:
      'Submitting this form composes a structured inquiry summary and allows one-click transfer to your default email client without requiring a backend server.',
  },

  footer: {
    statement:
      'Dedicated to principled academic leadership, faculty scholarship, and the holistic formation of thriving school communities.',
    templateNotice:
      'Universal Executive Portfolio Template · Replace bracketed placeholders in src/data/portfolioContent.ts with verified client records.',
    copyrightName: '[Principal Full Name]',
    copyrightYear: '2026',
  },
};
