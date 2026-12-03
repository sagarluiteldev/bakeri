"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BAKERI_ASSETS } from "@/data/bakeriData";
import BrandLogo from "@/components/ui/BrandLogo";

const MAIN_PAGES = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Shop", href: "/menu" },
];

const MORE_PAGES = [
  { label: "Product details", href: "/menu/berry-bliss" },
  { label: "Contact", href: "/contact" },
  { label: "Team", href: "/team" },
  { label: "404", href: "/404" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="w-full px-4 pb-6 pt-1 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px] rounded-[24px] bg-lavender px-7 py-11 sm:px-12 lg:px-16 lg:py-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left column: Brand + Tagline + Newsletter */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-6">
            <div className="flex flex-col gap-4">
              <Link href="/" className="w-fit">
                <BrandLogo size="lg" />
              </Link>
              <p className="max-w-[390px] font-sans text-[16px] font-medium leading-[1.55] text-espresso">
                A little bakery serving big flavors, sweet treats, and delicious
                drinks made with care every day
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <p className="font-sans text-[15px] font-semibold text-espresso">
                Newsletter
              </p>
              <form
                onSubmit={handleSubmit}
                className="relative flex max-w-[340px] items-center rounded-full bg-white py-1.5 pl-5 pr-1.5"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-transparent pr-3 font-sans text-[14px] font-semibold text-espresso placeholder:text-espresso/45 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-espresso transition-transform hover:scale-105 active:scale-95"
                >
                  <Image
                    src={BAKERI_ASSETS.footer.newsletterArrow}
                    alt=""
                    width={13}
                    height={13}
                    className="h-3.5 w-3.5"
                  />
                </button>
              </form>
              {subscribed && (
                <p className="font-sans text-[13px] font-semibold text-espresso">
                  Welcome to the Bakeri newsletter.
                </p>
              )}
            </div>
          </div>

          {/* Right column: Main pages + More pages + Social circles */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-6">
            <div className="grid grid-cols-2 gap-8">
              <div className="flex flex-col gap-5">
                <h3 className="font-sans text-[15px] font-semibold text-espresso/80">
                  Main pages
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {MAIN_PAGES.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group relative inline-block font-sans text-[16px] font-semibold text-espresso"
                      >
                        <span>{item.label}</span>
                        <span className="block h-[1.5px] w-0 bg-espresso transition-all duration-300 group-hover:w-full" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-5">
                <h3 className="font-sans text-[15px] font-semibold text-espresso/80">
                  More pages
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {MORE_PAGES.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group relative inline-block font-sans text-[16px] font-semibold text-espresso"
                      >
                        <span>{item.label}</span>
                        <span className="block h-[1.5px] w-0 bg-espresso transition-all duration-300 group-hover:w-full" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {BAKERI_ASSETS.footer.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white transition-transform duration-300 hover:-translate-y-1"
                >
                  <Image
                    src={social.icon}
                    alt={social.name}
                    width={14}
                    height={14}
                    className="h-[14px] w-[14px] object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-espresso/15 pt-5 text-[13px] font-medium text-espresso/75 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Bakeri Bakery &amp; Cafe. All rights reserved.</p>
          <p>Freshly baked every morning.</p>
        </div>
      </div>
    </footer>
  );
}
