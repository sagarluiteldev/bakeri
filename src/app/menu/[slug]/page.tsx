import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ALL_PRODUCTS } from "@/data/bakeriData";
import SectionStamp from "@/components/ui/SectionStamp";
import PillButton from "@/components/ui/PillButton";
import ProductCard from "@/components/ui/ProductCard";

export function generateStaticParams() {
  return ALL_PRODUCTS.map((item) => ({ slug: item.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = ALL_PRODUCTS.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const related = ALL_PRODUCTS.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <section className="mx-auto max-w-[1280px] px-6 pt-32 pb-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div
          style={{ backgroundColor: product.bgColor }}
          className="relative flex h-[440px] items-center justify-center rounded-[32px] p-8 sm:h-[540px] lg:col-span-6"
        >
          <div className="relative h-full w-full">
            <Image
              src={product.image}
              alt={product.title}
              fill
              priority
              sizes="(max-width: 1024px) 95vw, 560px"
              className="object-contain"
            />
          </div>
        </div>

        <div className="flex flex-col items-start lg:col-span-6">
          <SectionStamp label={product.category.toUpperCase()} />
          <h1 className="mt-4 font-display text-[38px] leading-[1.18] text-espresso sm:text-[52px]">
            {product.title}
          </h1>
          <p className="mt-3 font-sans text-[22px] font-bold text-orange">
            {product.price}
          </p>
          <p className="mt-5 font-sans text-[17px] font-medium leading-[1.6] text-espresso/90">
            {product.description}
          </p>

          <div className="mt-7 w-full">
            <h2 className="font-display text-[13px] text-espresso">
              KEY INGREDIENTS
            </h2>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {product.ingredients.map((ing) => (
                <span
                  key={ing}
                  className="rounded-full bg-white px-4 py-2 font-sans text-[14px] font-semibold text-espresso"
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <PillButton label="ORDER AT CONTACT" href="/contact" variant="lime" />
            <Link
              href="/menu"
              className="font-display text-[12px] text-espresso underline underline-offset-4"
            >
              BACK TO MENU
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-24">
        <h2 className="text-center font-display text-[32px] text-espresso sm:text-[42px]">
          MORE SWEET FAVORITES
        </h2>
        <div className="mt-10 grid grid-cols-1 justify-items-center gap-8 md:grid-cols-3">
          {related.map((item) => (
            <ProductCard key={item.id} item={item} className="w-full max-w-[360px]" />
          ))}
        </div>
      </div>
    </section>
  );
}
