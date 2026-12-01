import type { Metadata } from "next";
import Auth from "@/views/Auth";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default function AuthPage() {
  return <Auth />;
}
