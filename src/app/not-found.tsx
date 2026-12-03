import PillButton from "@/components/ui/PillButton";
import SectionStamp from "@/components/ui/SectionStamp";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[75vh] max-w-[820px] flex-col items-center justify-center px-6 pt-32 pb-20 text-center">
      <SectionStamp label="404 ERROR" />
      <h1 className="mt-5 font-display text-[56px] leading-[1.12] text-espresso sm:text-[84px]">
        CRUMBS!
      </h1>
      <p className="mt-4 max-w-[460px] font-sans text-[17px] font-medium leading-[1.6] text-espresso">
        The page you are looking for is not in the oven right now. Head back
        home to explore fresh pastries and drinks at Bakeri.
      </p>
      <div className="mt-8">
        <PillButton label="BACK TO HOME" href="/" variant="lime" />
      </div>
    </section>
  );
}
