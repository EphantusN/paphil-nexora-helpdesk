import type { Metadata } from "next";
import "./globals.css"; 
import Footer from "../components/footer"; // 👈 IMPORT ADDED

export const metadata: Metadata = {
  title: "Paphil Nexora IT Helpdesk",
  description: "Manage your IT assets and tickets",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* 👇 Added flex, flex-col, and min-h-screen to push footer to bottom */}
      <body className="flex flex-col min-h-screen">
        {children}
        <Footer /> {/* 👈 FOOTER ADDED HERE (Shows on every page automatically!) */}
      </body>
    </html>
  );
}