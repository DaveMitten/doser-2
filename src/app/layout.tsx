import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { UserDataProvider } from "@/context/UserDataContext";
import { Analytics } from "@vercel/analytics/next";
import { ErrorBoundary } from "@/components/ErrorBoundary";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Doser — a personal log for UK medical cannabis patients",
  description:
    "A simple record-keeping app for adults with a UK medical cannabis prescription. Log sessions, keep track of your prescriptions and note how you felt.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-doser-background text-doser-text min-h-screen`}
      >
        <Analytics />
        {/* Background Pattern */}
        <div className="fixed inset-0 bg-doser-background">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.1),transparent_50%)]"></div>
        </div>
        <ErrorBoundary>
          <AuthProvider>
            <UserDataProvider>{children}</UserDataProvider>
          </AuthProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
