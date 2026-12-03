"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { Plus, X, ArrowRight } from "lucide-react";
import { BAKERI_ASSETS, FAQ_ITEMS } from "@/data/bakeriData";
import SectionStamp from "@/components/ui/SectionStamp";
import RotatingBadge from "@/components/ui/RotatingBadge";
import MarqueeRibbon from "@/components/ui/MarqueeRibbon";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormState({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="overflow-hidden pt-28 pb-10 lg:pt-36">
      {/* Top Hero + Postage Stamp Contact Info Card + Cake Visual */}
      <section className="mx-auto max-w-[1280px] px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="flex flex-col items-start lg:col-span-6">
            <SectionStamp label="GET IN TOUCH" />
            <h1 className="mt-4 font-display text-[40px] leading-[1.15] text-espresso sm:text-[54px] lg:text-[64px]">
              LET&apos;S START A
              <br />
              CONVERSATION
            </h1>

            {/* Lavender Postage Stamp Scalloped CONTACT INFO Card matching video_1.mov 00:00 */}
            <div className="stamp-card-lavender mt-8 w-full max-w-[430px] px-8 py-8 sm:px-10">
              <h2 className="font-display text-[22px] text-espresso">
                CONTACT INFO
              </h2>
              <div className="mt-3 flex flex-col gap-1 font-sans text-[17px] font-semibold text-espresso">
                <a
                  href="mailto:hello@bakeri.com"
                  className="hover:underline"
                >
                  hello@bakeri.com
                </a>
                <a href="tel:+1234567890" className="hover:underline">
                  +1 234 567 890
                </a>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center lg:col-span-6">
            <div className="relative flex h-[340px] w-full max-w-[420px] items-center justify-center sm:h-[420px]">
              <div className="absolute h-[260px] w-[280px] rotate-6 rounded-[64px] bg-pink/65" />
              <Image
                src="https://framerusercontent.com/images/6NjGoGI4qynUGzxlMpaPtKQaVOA.png?width=766&height=856"
                alt="Freshly plated Bakeri cake"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 420px"
                className="relative z-10 object-contain drop-shadow-[0_24px_34px_rgba(85,45,36,0.18)]"
              />
            </div>
          </div>
        </div>

        {/* Send a Message Form Card + Support Portrait with overlapping Pink 24/7 Badge */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Lavender Form Card matching video_1.mov 00:04 - 00:05.833 */}
          <div className="rounded-[32px] bg-lavender p-6 sm:p-10 lg:col-span-7">
            <h2 className="font-display text-[26px] text-espresso sm:text-[32px]">
              SEND A MESSAGE
            </h2>

            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-sans text-[14px] font-semibold text-espresso">
                    First name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.firstName}
                    onChange={(e) =>
                      setFormState({ ...formState, firstName: e.target.value })
                    }
                    placeholder="Jane"
                    className="w-full rounded-full bg-white px-5 py-3.5 font-sans text-[15px] font-semibold text-espresso placeholder:text-espresso/40 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-sans text-[14px] font-semibold text-espresso">
                    Last name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.lastName}
                    onChange={(e) =>
                      setFormState({ ...formState, lastName: e.target.value })
                    }
                    placeholder="Smith"
                    className="w-full rounded-full bg-white px-5 py-3.5 font-sans text-[15px] font-semibold text-espresso placeholder:text-espresso/40 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-sans text-[14px] font-semibold text-espresso">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    placeholder="jane@bakeri.com"
                    className="w-full rounded-full bg-white px-5 py-3.5 font-sans text-[15px] font-semibold text-espresso placeholder:text-espresso/40 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-sans text-[14px] font-semibold text-espresso">
                    Phone number
                  </label>
                  <input
                    type="tel"
                    value={formState.phone}
                    onChange={(e) =>
                      setFormState({ ...formState, phone: e.target.value })
                    }
                    placeholder="+1 234 567 890"
                    className="w-full rounded-full bg-white px-5 py-3.5 font-sans text-[15px] font-semibold text-espresso placeholder:text-espresso/40 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-sans text-[14px] font-semibold text-espresso">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={formState.subject}
                  onChange={(e) =>
                    setFormState({ ...formState, subject: e.target.value })
                  }
                  placeholder="Order Support"
                  className="w-full rounded-full bg-white px-5 py-3.5 font-sans text-[15px] font-semibold text-espresso placeholder:text-espresso/40 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-sans text-[14px] font-semibold text-espresso">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  placeholder="Hi! I'd like to know more about your fresh pastry..."
                  className="w-full resize-none rounded-[24px] bg-white px-5 py-4 font-sans text-[15px] font-semibold text-espresso placeholder:text-espresso/40 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-lime font-display text-[13px] tracking-wide text-espresso transition-transform hover:scale-[1.01] active:scale-95"
              >
                <span>SEND A MESSAGE</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              {submitted && (
                <p className="rounded-[16px] bg-white px-4 py-3 font-sans text-[14px] font-semibold text-espresso">
                  Message sent. Our Bakeri team will get back to you shortly.
                </p>
              )}
            </form>
          </div>

          {/* Portrait Card with overlapping pink 24/7 rotating badge matching video_1.mov 00:05.833 */}
          <div className="relative mt-8 flex flex-col items-center lg:col-span-5 lg:mt-0">
            <div className="relative -mb-14 z-20 lg:mt-4">
              <RotatingBadge
                ringSrc={BAKERI_ASSETS.cta.supportRing}
                centerLabel="24/7"
                bgColor="#FF95C3"
                size={122}
              />
            </div>

            <div className="relative min-h-[420px] w-full flex-1 overflow-hidden rounded-[32px]">
              <Image
                src={BAKERI_ASSETS.testimonials.emmaMain}
                alt="Freshly baked Bakeri pastry moment"
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Butter Yellow COME VISIT US Marquee matching video_1.mov 00:06.667 */}
      <div className="my-14">
        <MarqueeRibbon
          text="COME VISIT US"
          bgColor="#F9E47C"
          textColor="#552D24"
          angle={0}
          speed={22}
          size="sm"
        />
      </div>

      {/* Locations Section matching video_1.mov 00:06.667 - 00:08.333 */}
      <section className="mx-auto max-w-[1280px] px-6 py-8">
        <div className="mx-auto flex max-w-[780px] flex-col items-center text-center">
          <SectionStamp label="LOCATIONS" />
          <h2 className="mt-4 font-display text-[36px] leading-[1.18] text-espresso sm:text-[50px]">
            DISCOVER OUR BAKERY LOCATIONS
          </h2>
        </div>

        <div className="relative mt-10 flex flex-col items-center">
          <div className="h-[380px] w-full overflow-hidden rounded-[32px] border border-espresso/10 bg-[#EDE6D6] sm:h-[460px]">
            <iframe
              title="Bakeri London Flagship Location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-0.145%2C51.501%2C-0.115%2C51.518&layer=mapnik"
              className="h-full w-full grayscale-[45%] contrast-[92%]"
              loading="lazy"
            />
          </div>

          {/* Overlapping Location Preview Card matching video_1.mov 00:07.500 */}
          <div className="relative z-20 -mt-20 flex flex-col items-center">
            <div className="relative -mb-5 z-20 flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white shadow-sm">
              <Image
                src={BAKERI_ASSETS.plusIcon}
                alt=""
                width={18}
                height={18}
              />
            </div>
            <div className="flex w-[220px] flex-col items-center rounded-[22px] bg-white p-3.5 pt-6 shadow-xl">
              <div className="relative h-[150px] w-full overflow-hidden rounded-[14px]">
                <Image
                  src={BAKERI_ASSETS.testimonials.socialCards[1]}
                  alt="Bakeri London"
                  fill
                  sizes="200px"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 font-display text-[22px] text-espresso">
                LONDON
              </p>
              <p className="font-sans text-[13px] font-medium text-espresso/75">
                Daily 7:00 AM to 8:00 PM
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section with Dynamic Open (Cream) / Closed (Lime) Cards matching video_1.mov 00:08.333 - 00:13.333 */}
      <section className="mx-auto mt-16 max-w-[820px] px-6 pb-12">
        <div className="flex flex-col items-center text-center">
          <SectionStamp label="FAQ" />
          <h2 className="mt-4 font-display text-[36px] leading-[1.18] text-espresso sm:text-[50px]">
            GOT QUESTIONS?
          </h2>
        </div>

        <div className="mt-10 flex flex-col gap-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-[22px] px-6 py-5 transition-colors duration-300 ${
                  isOpen ? "bg-cream-soft shadow-sm" : "bg-lime"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="font-display text-[17px] leading-[1.35] text-espresso sm:text-[21px]">
                    {item.question}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center text-espresso">
                    {isOpen ? (
                      <X className="h-5 w-5" />
                    ) : (
                      <Plus className="h-5 w-5" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-4 font-sans text-[15px] font-medium leading-[1.65] text-espresso/85 sm:text-[16px]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
