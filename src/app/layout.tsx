import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Exam Preparation | RBI, SEBI & NABARD",
  description: "Syllabus-wise preparation for RBI Grade A, RBI Grade B, SEBI Grade A and NABARD Grade A, with lessons, practice questions and video resources."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
