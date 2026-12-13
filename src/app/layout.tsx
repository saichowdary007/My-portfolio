import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sai Kumar Pakalapati — AI Engineer",
  description: "Projects and experience in generative AI, document retrieval, voice agents and Python development.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
