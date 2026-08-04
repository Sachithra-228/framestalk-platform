import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { CinematicShell } from "@/components/cinematic-shell";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins" });

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "FrameStalk | Decoding the Impact of Cinematography",
  description: "A cinematography research and knowledge platform connecting filmmakers, students, and cinema enthusiasts.",
  openGraph: {
    title: "FrameStalk | Decoding the Impact of Cinematography",
    description: "A cinematography research and knowledge platform connecting filmmakers, students, and cinema enthusiasts.",
    siteName: "FrameStalk",
    images: [{ url: "/images/cinematic-hero.png", width: 2048, height: 1024 }],
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <CinematicShell>
          <Navbar />
          {children}
        </CinematicShell>
      </body>
    </html>
  );
}


