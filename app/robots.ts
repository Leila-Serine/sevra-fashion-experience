import { origin } from "@/features/origin";
export default function robots() {
  return {
    rules: { userAgent: "*", disallow: ["/checkout", "/cart", "/wishlist"] },
    sitemap: origin + "/sitemap.xml",
  };
}
