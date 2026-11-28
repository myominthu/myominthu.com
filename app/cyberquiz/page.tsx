import type { Metadata } from "next";
import { headers } from "next/headers";
import "@fontsource/oswald/500.css";
import "@fontsource/oswald/700.css";
import "@fontsource/rubik/400.css";
import "@fontsource/rubik/500.css";
import "@fontsource/rubik/700.css";
import "../varcamp2026/deck.css";
import SlideDeck from "@/components/SlideDeck";
import { cyberquizSlides } from "@/lib/cyberquiz-slides";

const title = "Cyber Security Quiz: True, False or Choose - Myo Min Thu @ DJ";
const description =
  "20 quick questions to test how safe you are online: passwords, 2-step verification, phishing, scams, botnets, ransomware, public Wi-Fi and more.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cyberquiz" },
  openGraph: {
    title,
    description,
    url: "https://myominthu.com/cyberquiz",
    siteName: "Myo Min Thu @ DJ",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630 }],
    type: "article",
  },
  twitter: { card: "summary_large_image" },
};

export default async function CyberQuiz() {
  // Render per request so Next.js scripts carry the CSP nonce.
  await headers();

  return (
    <main id="main" className="vc-page">
      <h1 className="vc-sr">Cyber Security Quiz: True, False or Choose, by Myo Min Thu</h1>
      <SlideDeck slides={cyberquizSlides} label="Cyber Security Quiz" />
    </main>
  );
}
