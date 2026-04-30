export type ReviewClient = {
  slug: string;
  businessName: string;
  shortName: string;
  serviceLabel: string;
  city: string;
  googleReviewUrl: string;
  feedbackEmail: string;
  logoUrl?: string;
};

export const clients: ReviewClient[] = [
  {
    slug: "demo-business",
    businessName: "Demo Business",
    shortName: "Demo",
    serviceLabel: "local business",
    city: "your area",
    googleReviewUrl: "https://g.page/r/YOUR_GOOGLE_REVIEW_ID/review",
    feedbackEmail: "client@example.com",
  },
  {
    slug: "northline-barbers",
    businessName: "Northline Barbers",
    shortName: "Northline",
    serviceLabel: "barber shop",
    city: "Manchester",
    googleReviewUrl: "https://www.google.com/search?q=google+reviews",
    feedbackEmail: "northline@example.com",
  },
  {
    slug: "oakwood-dental",
    businessName: "Oakwood Dental",
    shortName: "Oakwood",
    serviceLabel: "dental practice",
    city: "your area",
    googleReviewUrl: "https://g.page/r/OAKWOOD_GOOGLE_REVIEW_ID/review",
    feedbackEmail: "hello@oakwooddental.com",
  },
];

export function getClientBySlug(slug: string) {
  return clients.find((client) => client.slug === slug);
}
