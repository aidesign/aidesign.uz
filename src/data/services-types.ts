import type { Locale } from "../lib/i18n";
import type { PillarSlug } from "./agency";

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceComparisonRow {
  criterion: string;
  typical: string;
  aidesign: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceLocaleCopy {
  title: string;
  tagline: string;
  answerSummary: string;
  timeline: string;
  engagementModel: string;
  deliverables: ServiceDeliverable[];
  comparisonRows: ServiceComparisonRow[];
  processSteps: ServiceProcessStep[];
  faqs: FaqItem[];
  bodyParagraphs: string[];
}

export interface ServiceDefinition {
  slug: string;
  code: string;
  pillar: PillarSlug;
  sortOrder: number;
  techStack: string[];
  locales: Record<Locale, ServiceLocaleCopy>;
}
