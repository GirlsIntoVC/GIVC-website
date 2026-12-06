import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { SiteLayout } from "@/components/site/SiteLayout";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "600", "700"],
});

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
    <html lang="en" className={`${inter.variable} ${playfair.variable} antialiased`}>
      <body>
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
