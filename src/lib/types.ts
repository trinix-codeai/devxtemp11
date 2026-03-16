export type ListingStatus =
  | "Draft"
  | "Pending Approval"
  | "Active"
  | "Featured"
  | "Under Contract"
  | "Sold"
  | "Leased"
  | "Expired";

export type TransactionStage =
  | "Offer"
  | "Negotiation"
  | "Acceptance"
  | "Inspection"
  | "Financing"
  | "Closing";

export type Property = {
  id: string;
  slug: string;
  title: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  neighborhood: string;
  price: number;
  rentEstimate?: number;
  status: ListingStatus;
  intent: "Buy" | "Rent" | "Lease";
  propertyType:
    | "Single Family"
    | "Condo"
    | "Townhome"
    | "Penthouse"
    | "Commercial";
  beds: number;
  baths: number;
  sqft: number;
  lotSize: string;
  yearBuilt: number;
  garage: number;
  image: string;
  gallery: string[];
  description: string;
  highlights: string[];
  features: string[];
  coordinates: { x: number; y: number };
  agentId: string;
  officeId: string;
  priceHistory: { date: string; event: string; price: number }[];
  taxes: { year: string; amount: number }[];
  schools: { name: string; rating: string; distance: string }[];
  stats: { views: number; saves: number; inquiries: number; daysOnMarket: number };
  openHouse?: string;
  virtualTour?: string;
};

export type Agent = {
  id: string;
  name: string;
  title: string;
  officeId: string;
  license: string;
  specialties: string[];
  phone: string;
  email: string;
  avatar: string;
  bio: string;
  languages: string[];
  activeListings: number;
  closedDeals: number;
  volume: number;
  commissionYtd: number;
  satisfaction: number;
  responseTime: string;
  conversionRate: string;
  recentSale: string;
};

export type Office = {
  id: string;
  name: string;
  city: string;
  state: string;
  address: string;
  phone: string;
  email: string;
  manager: string;
  image: string;
  agents: number;
  monthlyBudget: number;
  quarterlyRevenue: number;
  pipeline: number;
};

export type Client = {
  id: string;
  name: string;
  segment: "Buyer" | "Seller" | "Renter" | "Investor";
  status: "New" | "Active" | "Qualified" | "Nurture" | "Closed";
  location: string;
  budget: string;
  assignedAgent: string;
  source: string;
  nextStep: string;
  lastTouch: string;
};

export type Transaction = {
  id: string;
  client: string;
  property: string;
  stage: TransactionStage;
  value: number;
  closeDate: string;
  checklistProgress: number;
  commission: number;
  owner: string;
};

export type MetricCard = {
  label: string;
  value: string;
  delta: string;
  detail: string;
};

export type ChartPoint = {
  label: string;
  value: number;
};

export type FunnelStep = {
  label: string;
  value: number;
  conversion: string;
};

export type Report = {
  name: string;
  cadence: string;
  audience: string;
  format: string;
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
};
