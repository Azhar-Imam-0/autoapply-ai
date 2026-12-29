import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "GovExam Tracker | India & Jharkhand", description: "Official government exam notification tracker for India and Jharkhand." };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
