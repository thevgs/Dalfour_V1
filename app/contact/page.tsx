import type { Metadata } from "next";
import Contact from "@/views/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with St. Dalfour for product questions and support.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <Contact />;
}
