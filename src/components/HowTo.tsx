"use client";

import React, { useEffect, useState } from "react";
import ScrollReveal from "./ScrollReveal";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { getAllProducts } from "@/services/productService";
import { BeautyProduct } from "@/lib/types";

type ShowcaseItem = {
  title: string;
  description: string;
  image: string;
  alt: string;
  match: RegExp;
  cta: string;
};

const SHOWCASE: ShowcaseItem[] = [
  {
    title: "Face Care",
    description: "Reveal your glow with our deeply nourishing daily cream.",
    image: "https://i.pinimg.com/736x/53/d4/f3/53d4f34b3a1a953745d738a57ca9c34c.jpg",
    alt: "Face care cream",
    match: /face|night|day|cream/i,
    cta: "View Product",
  },
  {
    title: "Underarm care",
    description:
      "Stay fresh all day with gentle, effective odor control — powered by our soothing underarm cream.",
    image: "https://i.pinimg.com/736x/34/2a/6f/342a6fa84a4465297c27971f5866e163.jpg",
    alt: "Underarm care cream",
    match: /underarm|arm|odor|deo/i,
    cta: "View Product",
  },
  {
    title: "Face and Body Care",
    description: "Cleanse and hydrate with our all-in-one skin-loving soap.",
    image: "https://i.pinimg.com/736x/01/c1/56/01c156e4a175e050015f597191c1131a.jpg",
    alt: "Face and body care",
    match: /soap|body|wash|cleanse/i,
    cta: "View Products",
  },
];

function resolveProductId(products: BeautyProduct[], match: RegExp, fallbackIndex: number) {
  const found = products.find((p) => match.test(p.name));
  if (found) return found.id;
  return products[fallbackIndex]?.id;
}

const HowTo: React.FC = () => {
  const [products, setProducts] = useState<BeautyProduct[]>([]);

  useEffect(() => {
    getAllProducts().then(setProducts).catch(() => setProducts([]));
  }, []);

  return (
    <section id="products" className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <ScrollReveal>
            <span className="text-sm font-medium text-primary-foreground bg-primary/80 py-1 px-3 rounded-full">
              Our products
            </span>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
              Your Vanity&apos;s New Obsessions
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={300}>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Simplify your routine with essentials that deliver real results.
            </p>
          </ScrollReveal>
        </div>

        <div className="space-y-16 md:space-y-24">
          {SHOWCASE.map((item, index) => {
            const productId = resolveProductId(products, item.match, index);
            const href = productId ? `/product/${productId}` : "/beauty-products";
            const reverse = index % 2 === 1;

            return (
              <div
                key={item.title}
                className={`flex flex-col ${
                  reverse ? "md:flex-row-reverse" : "md:flex-row"
                } items-center gap-8 md:gap-12`}
              >
                <div className="w-full md:w-1/2">
                  <ScrollReveal delay={100}>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-skincare-lavender/20 to-skincare-rose/20 rounded-3xl blur-2xl transform scale-90 -z-10"></div>
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-72 object-cover mx-auto rounded-2xl shadow-md"
                      />
                    </div>
                  </ScrollReveal>
                </div>
                <div className="w-full md:w-1/2 space-y-4">
                  <ScrollReveal delay={300}>
                    <h3 className="text-4xl md:text-5xl font-bold">{item.title}</h3>
                  </ScrollReveal>
                  <ScrollReveal delay={400}>
                    <p className="text-muted-foreground">{item.description}</p>
                    <Link href={href}>
                      <button className="mt-10 px-4 py-2 text-sm font-medium text-primary-foreground bg-primary/90 hover:bg-primary rounded-full transition-colors">
                        {item.cta}{" "}
                        <ArrowRight className="inline-block ml-2 h-4 w-4" />
                      </button>
                    </Link>
                  </ScrollReveal>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowTo;
