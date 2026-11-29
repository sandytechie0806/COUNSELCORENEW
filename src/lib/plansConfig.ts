/**
 * CounselCore Enterprise Subscription Plans & Credits Configuration
 * Central source of truth for pricing tiers, billing cycles, and credit allocations.
 */

// Configurable GST rate (confirm with accountant)
export const GST_RATE = 0.18;

export interface PlanConfig {
  id: "starter" | "professional" | "business" | "enterprise";
  name: string;
  monthlyPrice: number;
  annualPrice: number; // Placeholder: 10x monthly (TODO: replace with HR pricing)
  highlighted?: boolean;
  features: string[];
  credits: {
    expertInterviews: number;
    documentDownloads: number;
  };
}

export const PLANS: Record<string, PlanConfig> = {
  starter: {
    id: "starter",
    name: "Free",
    monthlyPrice: 0,
    annualPrice: 0, // 10 x 0 (TODO: replace with HR pricing)
    features: [
      "5 Search Queries / day",
      "Browse Verified Profiles",
      "Basic Email Support",
    ],
    credits: {
      expertInterviews: 0,
      documentDownloads: 50,
    },
  },
  professional: {
    id: "professional",
    name: "Professional",
    monthlyPrice: 14999,
    annualPrice: 149990, // 10 x monthly placeholder (TODO: replace with HR pricing)
    highlighted: true,
    features: [
      "Unlimited Search Queries",
      "20 Expert Interviews / mo",
      "Priority Concierge Support",
      "Full Analytics Export",
    ],
    credits: {
      expertInterviews: 20,
      documentDownloads: 1000,
    },
  },
  business: {
    id: "business",
    name: "Business",
    monthlyPrice: 39999,
    annualPrice: 399990, // 10 x monthly placeholder (TODO: replace with HR pricing)
    features: [
      "Everything in Professional",
      "50 Expert Interviews / mo",
      "Dedicated Account Manager",
      "Custom API Integration",
    ],
    credits: {
      expertInterviews: 50,
      documentDownloads: 2500,
    },
  },
  enterprise: {
    id: "enterprise",
    name: "Enterprise",
    monthlyPrice: 0,
    annualPrice: 0,
    features: [
      "Unlimited Everything",
      "White-glove Legal Concierge",
      "Multi-department SSO & SLA",
    ],
    credits: {
      expertInterviews: 999,
      documentDownloads: 9999,
    },
  },
};
