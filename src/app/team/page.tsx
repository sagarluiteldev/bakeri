import Image from "next/image";
import { TEAM_MEMBERS } from "@/data/bakeriData";
import SectionStamp from "@/components/ui/SectionStamp";
import CtaSection from "@/components/sections/CtaSection";

export default function TeamPage() {
  return (
    <div className="pt-32">
      <section className="mx-auto max-w-[1280px] px-6 pb-16">
        <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
          <SectionStamp label="OUR TEAM" />
          <h1 className="mt-4 font-display text-[38px] leading-[1.18] text-espresso sm:text-[56px]">
            THE HANDS BEHIND EVERY BITE
          </h1>
          <p className="mt-4 max-w-[520px] font-sans text-[17px] font-medium leading-[1.6] text-espresso">
            Bakers, pastry chefs, and baristas united by cultured butter,
            freshly roasted beans, and warm hospitality.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.name}
              style={{ backgroundColor: member.cardColor }}
              className="flex flex-col overflow-hidden rounded-[26px] p-4"
            >
              <div className="relative h-[300px] w-full overflow-hidden rounded-[18px]">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 flex flex-col gap-1 px-2 pb-2">
                <h2 className="font-display text-[19px] text-espresso">
                  {member.name}
                </h2>
                <p className="font-sans text-[13px] font-bold uppercase tracking-wide text-espresso/75">
                  {member.role}
                </p>
                <p className="mt-2 font-sans text-[14px] font-medium leading-[1.55] text-espresso">
                  {member.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaSection />
    </div>
  );
}
