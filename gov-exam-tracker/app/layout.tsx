import "./globals.css";

export const metadata = {
  title: {
    default: "GovExam Tracker | Government Recruitment 2027",
    template: "%s | GovExam Tracker",
  },
  description:
    "Track government exam notifications, official application dates, recruitment updates and profile-based eligibility across India.",
  applicationName: "GovExam Tracker",
  keywords: [
    "government exams 2027",
    "India recruitment notifications",
    "exam eligibility",
    "UPSC",
    "SSC",
    "banking exams",
    "Jharkhand government exams",
  ],
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
