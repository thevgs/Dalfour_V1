import type { Metadata } from "next";
import BeautyProducts from "@/views/BeautyProducts";

export const metadata: Metadata = {
  title: "Beauty Products",
  description: "Browse St. Dalfour's premium skincare collection.",
  alternates: { canonical: "/beauty-products" },
};

export default function BeautyProductsPage() {
  return <BeautyProducts />;
}
