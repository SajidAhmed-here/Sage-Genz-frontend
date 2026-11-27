import type { Metadata } from "next";
import { IBM_Plex_Mono, Lora, Poppins } from "next/font/google";
import "./globals.css";
import { ScrollReveal } from "@/components/ScrollReveal";

/* Brand Book 05: Poppins for headings and body, Lora italic for the
   occasional pull line. Never Montserrat. */
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

/* Spec-sheet labels only (section numbers, captions, figure marks), as on
   the brand book's reference pages. Never for body copy. */
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["italic"],
  display: "swap",
});


export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the live domain so canonical URLs resolve.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://sage.example.co.uk"),
  title: "Sage Education Consultancy | Your next step, explained plainly",
  description:
    "Free, independent guidance on your next step in education. College leavers, career changers, people new to the UK, and the parents and carers supporting them. London, Manchester, Birmingham, Leeds and more.",
  keywords: [
    "education consultancy",
    "mature students",
    "career change",
    "HND",
    "top-up degree",
    "foundation year",
    "student finance",
    "college leavers",
  ],
  openGraph: {
    title: "Sage Education Consultancy",
    description: "Your next step, explained plainly. A free 15-minute call.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${lora.variable} ${plexMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <ScrollReveal />
      </body>
    </html>
  );
}
