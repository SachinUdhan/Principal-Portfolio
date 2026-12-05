/**
 * Type definitions for the Universal Executive School Principal Portfolio.
 * Every visual section reads strictly from this structured data contract so
 * client information can be updated in one place without touching UI components.
 */

export interface ThemePalette {
  /** Primary executive dark color (Default: #14243A) */
  deepNavy: string;
  /** Deeper navy surface used in footer and dark section accents (Default: #0E1A2B) */
  deepNavyDark: string;
  /** Warm archival editorial background (Default: #F8F7F3) */
  ivory: string;
  /** Crisp pure card & alternating section surface (Default: #FFFFFF) */
  white: string;
  /** Muted gold accent for rules, borders, and dark-bg highlights (Default: #B69A63) */
  mutedGold: string;
  /** WCAG AA accessible gold tone for small text/labels on Ivory & White (Default: #7D6333) */
  accessibleGold: string;
  /** Primary body copy color (Default: #343A40) */
  charcoal: string;
  /** Secondary metadata & caption slate (Default: #555C63) */
  slate: string;
  /** Subtle warm architectural hairline border (Default: #E4DFD3) */
  borderLight: string;
}

export interface ThemeTypography {
  /** Serif font stack for major headings and pull quotes */
  headingFont: string;
  /** Sans-serif font stack for body content, metadata, and controls */
  bodyFont: string;
}

export interface InstitutionalBranding {
  /** Optional path or URL to a verified school crest/logo image (e.g., "/images/school-logo.png") */
  schoolLogoSrc: string | null;
  schoolLogoAlt: string;
  /** Fallback monogram displayed when no school crest image is configured */
  monogram: string;
  /** Optional subtle curriculum/affiliation tag if applicable — leave placeholder if undecided */
  institutionContextLabel: string;
}

export interface ThemeConfig {
  palette: ThemePalette;
  typography: ThemeTypography;
  branding: InstitutionalBranding;
}

export interface KeyMetric {
  value: string;
  label: string;
}

export interface HeroContent {
  eyebrow: string;
  principalName: string;
  credentialsSummary: string;
  designation: string;
  schoolName: string;
  schoolLocation: string;
  visionSummary: string;
  portraitSrc: string | null;
  portraitAlt: string;
  portraitPlaceholderLabel: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  metrics: KeyMetric[];
}

export interface FocusPillar {
  title: string;
  description: string;
}

export interface AboutContent {
  sectionIndex: string;
  eyebrow: string;
  heading: string;
  pullQuote: string;
  pullQuoteAttribution: string;
  paragraphs: string[];
  focusAreasHeading: string;
  focusAreas: FocusPillar[];
}

export interface QualificationItem {
  id: string;
  degree: string;
  fieldOfStudy: string;
  institution: string;
  yearOrPeriod: string;
  distinctionOrFocus: string;
}

export interface ContinuingCredential {
  title: string;
  issuer: string;
  year: string;
}

export interface QualificationsContent {
  sectionIndex: string;
  eyebrow: string;
  heading: string;
  intro: string;
  qualifications: QualificationItem[];
  continuingEducationHeading: string;
  continuingEducation: ContinuingCredential[];
}

export interface CareerMilestone {
  id: string;
  period: string;
  role: string;
  institution: string;
  location: string;
  isCurrent?: boolean;
  summary: string;
  highlights: string[];
}

export interface JourneyContent {
  sectionIndex: string;
  eyebrow: string;
  heading: string;
  intro: string;
  milestones: CareerMilestone[];
}

export interface PhilosophyPillar {
  number: string;
  title: string;
  description: string;
}

export interface PhilosophyContent {
  sectionIndex: string;
  eyebrow: string;
  heading: string;
  visionStatement: string;
  visionContextNote: string;
  pillars: PhilosophyPillar[];
}

export interface AchievementItem {
  id: string;
  category: string;
  year: string;
  title: string;
  awardingBody: string;
  summary: string;
}

export interface AchievementsContent {
  sectionIndex: string;
  eyebrow: string;
  heading: string;
  intro: string;
  items: AchievementItem[];
  commendationNote: string;
}

export type ContributionDomain =
  | 'Curriculum & Pedagogy'
  | 'Faculty & Culture'
  | 'Governance & Strategy'
  | 'Publications & Keynotes';

export interface LeadershipContribution {
  id: string;
  domain: ContributionDomain;
  title: string;
  context: string;
  description: string;
  outcomePlaceholder: string;
}

export interface LeadershipContent {
  sectionIndex: string;
  eyebrow: string;
  heading: string;
  intro: string;
  domains: ContributionDomain[];
  contributions: LeadershipContribution[];
}

export type GalleryCategory =
  | 'All'
  | 'Academic Leadership'
  | 'Keynotes & Forums'
  | 'Campus Stewardship'
  | 'Community & Honors';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'All'>;
  imageSrc: string;
  imageAlt: string;
  title: string;
  caption: string;
  locationOrEvent: string;
  year: string;
}

export interface GalleryContent {
  sectionIndex: string;
  eyebrow: string;
  heading: string;
  intro: string;
  categories: GalleryCategory[];
  items: GalleryItem[];
}

export interface MessageVisionContent {
  sectionIndex: string;
  eyebrow: string;
  heading: string;
  salutation: string;
  paragraphs: string[];
  closingPhrase: string;
  signatureName: string;
  signatureTitle: string;
  signatureInstitution: string;
  signatureSvgCaption: string;
}

export interface ContactDetails {
  /** Displayed email label (e.g., "[Professional Email]" or verified address) */
  professionalEmail: string;
  /** Valid email address used for mailto: links */
  professionalEmailAddress: string;
  /** Displayed phone label (e.g., "[Office Phone Number]" or verified number) */
  officePhone: string;
  /** Valid telephone string used for tel: links */
  officePhoneHref: string;
  schoolName: string;
  schoolLocation: string;
  officeHours: string;
  linkedInUrl: string;
  linkedInLabel: string;
  academicProfileUrl?: string;
  academicProfileLabel?: string;
}

export interface ContactContent {
  sectionIndex: string;
  eyebrow: string;
  heading: string;
  intro: string;
  details: ContactDetails;
  inquiryPurposes: string[];
  formNote: string;
}

export interface FooterContent {
  statement: string;
  templateNotice: string;
  copyrightName: string;
  copyrightYear: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface PortfolioData {
  navigation: NavItem[];
  hero: HeroContent;
  about: AboutContent;
  qualifications: QualificationsContent;
  journey: JourneyContent;
  philosophy: PhilosophyContent;
  achievements: AchievementsContent;
  leadership: LeadershipContent;
  gallery: GalleryContent;
  messageVision: MessageVisionContent;
  contact: ContactContent;
  footer: FooterContent;
}
