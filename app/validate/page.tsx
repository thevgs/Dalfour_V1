import type { Metadata } from "next";
import Validate from "@/views/Validate";

export const metadata: Metadata = {
  title: "Validate Product",
  description: "Verify the authenticity of your St. Dalfour product with a unique validation code.",
  alternates: { canonical: "/validate" },
};

export default function ValidatePage() {
  return <Validate />;
}
