import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dental Training & Clinical Workshops | DDS Dental Clinic Pune",
  description:
    "Clinical workshops, digital dentistry mentorship, and hands-on dental training programs at DDS Dental Clinic, Model Colony, Shivajinagar, Pune.",
};

export default function TrainingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
