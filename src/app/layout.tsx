import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Marcellus } from "next/font/google";
import { SmoothScroll } from "@/components/sk/smooth-scroll";
import { SkNav } from "@/components/sk/nav";
import { SkFooter } from "@/components/sk/footer";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});
const body = Jost({ variable: "--font-jost", subsets: ["latin"] });
const word = Marcellus({ variable: "--font-marcellus", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"), // TODO(client): real domain
  title: { default: "Skald — Social media, strategy, story, growth", template: "%s — Skald" },
  description:
    "Skald is a social media studio. One crew to shoot, edit, post and run Meta ads for your brand, planned around a story people remember.",
  openGraph: { type: "website", siteName: "Skald" },
};

export const viewport: Viewport = { themeColor: "#242321" };

// Runs before first paint. The intro loader plays once per tab session, only on the
// home page, and never when motion is reduced.
const bootScript = `(function(){var d=document.documentElement;try{var home=location.pathname==="/";var seen=sessionStorage.getItem("sk-intro");var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;if(!home||seen||rm){d.dataset.skLoader="skip";d.dataset.skIntro="go"}}catch(e){d.dataset.skLoader="skip";d.dataset.skIntro="go"}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${word.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a href="#main" className="sk-skip">
          Skip to content
        </a>
        <SmoothScroll />
        <SkNav />
        <main id="main">{children}</main>
        <SkFooter />
        {/* touch screens: in-flow end-of-page snap stop (desktop ignores it; the footer stays free there) */}
        <div data-snap-end="" aria-hidden className="-mt-px h-px" />
      </body>
    </html>
  );
}
