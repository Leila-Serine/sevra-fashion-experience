import { routes } from "@/features/data";
import { origin } from "@/features/origin";
export default function sitemap() {
  return ["", ...routes].map((path) => ({
    url: origin + "/" + path,
  }));
}
