import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ThemeRegistry from "@/theme/ThemeRegistry";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anambra Best Digital Student Challenge (ABDSC)",
  description:
    "A statewide digital talent discovery and development programme for secondary school students in Anambra State. Learn. Build. Compete. Get Certified. Be Empowered.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={inter.className}
      style={{ scrollBehavior: "smooth" }}
    >
      <body className={inter.className}>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
