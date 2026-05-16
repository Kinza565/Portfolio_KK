import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({ 
  subsets: ["latin"], 
  weight: ["400", "600", "700"], 
  variable: "--font-poppins" 
});

export const metadata: Metadata = {
  title: "Kinza Khan | Premium Frontend Developer Portfolio",
  description: "Explore the top-tier frontend development projects and skills of Kinza Khan, a Karachi-based developer specializing in Next.js, TypeScript, and Framer Motion.",
  keywords: ["Kinza Khan", "Frontend Developer", "Next.js Portfolio", "Karachi Developer", "Web Design", "Framer Motion"],
  authors: [{ name: "Kinza Khan" }],
  openGraph: {
    title: "Kinza Khan | Frontend Developer",
    description: "Top 1% global developer portfolio featuring premium animations and UI/UX.",
    url: "https://kinzakhan.dev", // Placeholder
    siteName: "Kinza Khan Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
