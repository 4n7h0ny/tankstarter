export const SITE = {
  name: "TankStarter",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://tankstarter.com",
  amazonTag: process.env.NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG || "tankstarter-20",
  amazonHost: "www.amazon.com",
};

export const AFFILIATE_DISCLOSURE =
  "As an Amazon Associate, TankStarter earns from qualifying purchases.";

/**
 * Tagged Amazon search link. Searches are used instead of product IDs so links never go
 * dead, and no prices, ratings or availability are ever shown on the site.
 */
export function amazonSearchUrl(query: string): string {
  return `https://${SITE.amazonHost}/s?k=${encodeURIComponent(query)}&tag=${encodeURIComponent(
    SITE.amazonTag
  )}`;
}
