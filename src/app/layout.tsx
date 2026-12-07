import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { SiteLayout } from "@/components/site/SiteLayout";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
// "Scroll story" direction (Dec 2026): Fraunces headings + Inter body.
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], axes: ["opsz"] });

export const metadata: Metadata = {
  title: "Girls Into VC: Empowering young women to enter venture capital",
  description:
    "A global nonprofit closing the gender gap in venture capital through fellowships, chapters, mentorship, and community.",
  openGraph: {
    title: "Girls Into VC",
    description: "Redefining venture capital by empowering women globally.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} antialiased`}>
      <body>
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
