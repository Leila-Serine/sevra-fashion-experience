import "./style.css";
import { Shell } from "@/features/shell";
const origin = process.env.SITE_URL || "http://localhost:3000";
export const metadata = {
  metadataBase: new URL(origin),
  title: { default: "SÉVRA — The Art of Form", template: "%s | SÉVRA" },
  description:
    "Discover Fluid Form, the opening collection of SÉVRA, a fictional fashion house by WELSE.",
  openGraph: { images: ["/form.webp"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
