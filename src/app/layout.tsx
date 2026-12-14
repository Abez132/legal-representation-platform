import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Legal Representation | Find a Lawyer in Addis Ababa",
  description:
    "Discover legal professionals in Addis Ababa and coordinate initial consultation enquiries through an organized legal technology platform.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
