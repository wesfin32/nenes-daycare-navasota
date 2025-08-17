import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | NeNe's Daycare Navasota",
  description: "Contact NeNe's Daycare to schedule a tour, ask questions, or learn about enrollment. Located in Navasota, Texas.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}