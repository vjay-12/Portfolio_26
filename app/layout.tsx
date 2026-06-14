import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Fira_Code } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const mono = Fira_Code({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Vijay B. | AI & ML Specialist & Full-stack Developer",
  description: "Portfolio of Vijay B., an AI & ML Specialist, Data Scientist, and Full-stack Developer bridging neural architectures and high-performance software engineering.",
  keywords: ["AI", "Machine Learning", "Data Science", "Full-stack Developer", "Portfolio", "PyTorch", "Next.js"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body
        className={`${sans.variable} ${mono.variable} font-sans bg-[#050508] text-gray-100 antialiased selection:bg-violet-500/30 selection:text-violet-200`}
      >
        {children}
      </body>
    </html>
  );
}
