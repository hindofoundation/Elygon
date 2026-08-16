export type Language = "en" | "fr";

export interface Project {
  id: string;
  title: string;
  titleFr: string;
  category: 
    | "Architecture"
    | "Engineering"
    | "Urban Planning"
    | "Surveying"
    | "Renovation"
    | "Landscaping"
    | "Interior Design"
    | "Procurement"
    | "Metal Fabrication"
    | "Aluminum"
    | "Interior Fittings";
  categoryFr: string;
  location: string;
  completionDate: string;
  client?: string;
  description: string;
  descriptionFr: string;
  servicesProvided: string[];
  servicesProvidedFr: string[];
  heroImage: string;
  beforeImage?: string;
  afterImage?: string;
  gallery: string[];
  challenges: string;
  challengesFr: string;
  solution: string;
  solutionFr: string;
  outcome: string;
  outcomeFr: string;
  featured?: boolean;
}

export interface ServiceCategory {
  id: string;
  code: string;
  title: string;
  titleFr: string;
  shortDesc: string;
  shortDescFr: string;
  fullDesc: string;
  fullDescFr: string;
  iconName: string;
  image: string;
  items: { name: string; nameFr: string; desc: string; descFr: string }[];
}

export interface TechnicalService {
  id: string;
  title: string;
  titleFr: string;
  subtitle: string;
  subtitleFr: string;
  description: string;
  descriptionFr: string;
  capabilities: string[];
  capabilitiesFr: string[];
  icon: string;
  image: string;
}

export interface MaterialItem {
  id: string;
  name: string;
  nameFr: string;
  category: "Steel & Metals" | "Cement & Aggregates" | "Aluminum & Glass" | "Finishing & Interiors" | "Specialized Technical";
  unit: string;
  unitFr: string;
  estimatedPriceRange: string;
  sourcingType: "Local" | "Imported" | "Both";
  description: string;
  descriptionFr: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  titleFr: string;
  summary: string;
  summaryFr: string;
  details: string[];
  detailsFr: string[];
  icon: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  titleFr: string;
  category: string;
  categoryFr: string;
  date: string;
  author: string;
  featuredImage: string;
  excerpt: string;
  excerptFr: string;
  content: string;
  contentFr: string;
  relatedProjectId?: string;
}

export interface ValueProp {
  id: string;
  title: string;
  titleFr: string;
  desc: string;
  descFr: string;
  icon: string;
}

export interface CoreValue {
  name: string;
  nameFr: string;
  desc: string;
  descFr: string;
}

export interface StatItem {
  label: string;
  labelFr: string;
  value: string;
  subtext: string;
  subtextFr: string;
}

export interface FaqItem {
  id: string;
  category: "services" | "procurement" | "timelines" | "pricing";
  categoryLabel: string;
  categoryLabelFr: string;
  question: string;
  questionFr: string;
  answer: string;
  answerFr: string;
}

export interface QuoteFormData {
  fullName: string;
  company: string;
  phone: string;
  email: string;
  whatsApp: string;
  projectType: string;
  requiredServices: string[];
  location: string;
  budgetRange: string;
  timeline: string;
  preferredStartDate: string;
  description: string;
  hearAboutUs: string;
  attachmentName?: string;
}

export interface ProcurementFormData {
  fullName: string;
  company: string;
  phone: string;
  email: string;
  location: string;
  itemsRequested: { name: string; qty: string; estimatedCost: string }[];
  additionalNotes: string;
}

export interface QuoteInquiryRecord extends QuoteFormData {
  id: string;
  status: "Pending" | "Under Review" | "Quoted" | "Approved";
  createdAt: string;
}

export interface ProcurementInquiryRecord extends ProcurementFormData {
  id: string;
  status: "Pending" | "Under Review" | "Quoted" | "Approved";
  createdAt: string;
}
