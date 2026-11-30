import type { Metadata } from "next";
import "./globals.css";
import { PortalProvider } from "@/context/PortalContext";

export const metadata: Metadata = {
  title: "Oakridge Academy · School Attendance Portal (Interactive Demo)",
  description:
    "Interactive school attendance management portal demo for school leadership review.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f4f6fa] text-slate-900">
        <PortalProvider>{children}</PortalProvider>
      </body>
    </html>
  );
}
