import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ShoppingBagIcon,
  Squares2X2Icon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/prisma/data/categories";

const covers: Record<string, string> = {
  cafe: "cafe_14",
  hamburguesa: "hamburguesas_04",
  pizza: "pizzas_01",
  dona: "donas_11",
  pastel: "pastel_06",
  galletas: "galletas_02",
};

export default function Home() {
  return (
    <div className="min-h-dvh bg-[#fcf9f3] text-[#302018]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[5%]">
        <header className="flex h-20 items-center justify-between gap-2 lg:h-24">
          <Link href="/" className="flex items-center gap-2">
            <svg
              aria-hidden="true"
              viewBox="0 0 36 36"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-8 text-[#995126] sm:size-10"
            >
              <path d="M5 14h21v5a10.5 10.5 0 0 1-21 0zM26 15h2a4.5 4.5 0 0 1 0 9h-3M4 32h24M10 10c-3-3 3-4 0-7m6 7c-3-3 3-4 0-7m6 7c-3-3 3-4 0-7" />
            </svg>
            <span className="font-serif text-lg font-bold tracking-tight sm:text-3xl">
              Fresh Coffee
            </span>
          </Link>
          <nav aria-label="Principal" className="hidden gap-9 text-sm font-semibold md:flex">
            <Link href="/" aria-current="page" className="underline decoration-[#c27a3b] decoration-2 underline-offset-8">
              Inicio
            </Link>
            <Link href="/order/cafe" className="hover:text-[#975221]">Menú</Link>
            <a href="#categorias" className="hover:text-[#975221]">Categorías</a>
          </nav>
          <Link
            href="/admin/orders"
            prefetch={false}
            className="flex min-h-11 items-center gap-2 rounded-full border border-[#b9a999] px-3 text-xs font-semibold transition-colors hover:bg-[#efe6da] sm:px-5 sm:text-sm"
          >
            <Squares2X2Icon className="size-5" aria-hidden="true" />
            Administrador
          </Link>
        </header>

        <main>
          <section className="relative isolate overflow-hidden rounded-3xl bg-[#20140f] text-[#fffbf4]">
            {/* https://images.unsplash.com/photo-1495474472287-4d71bcdd2085 */}
            <Image
              src="/pausa-cafe.jpg"
              alt=""
              fill
              preload
              sizes="(min-width: 1440px) 1050px, 90vw"
              className="-z-20 object-cover object-[60%_center] md:!left-auto md:!w-[80%]"
            />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#20140f_0%,#20140feb_40%,#20140f99_62%,transparent_100%)] md:bg-[linear-gradient(90deg,#20140f_20%,#20140fde_35%,#20140f88_55%,transparent_76%)] lg:bg-[linear-gradient(90deg,#20140f_20%,#20140fde_32%,transparent_70%)]" />
            <div className="px-6 pt-44 pb-9 sm:px-12 md:py-14 lg:px-[6%] lg:py-16">
              <p className="flex items-center gap-3 text-xs font-bold tracking-[0.19em] text-[#ffce8f] uppercase">
                <span className="h-px w-9 bg-current" />
                Café de especialidad
              </p>
              <h1 className="mt-5 font-serif text-[clamp(2.5rem,12vw,4rem)] leading-[0.98] tracking-[-0.045em] md:text-[clamp(3.6rem,6.5vw,6rem)]">
                Tu pausa,<br />
                <em className="text-[#ffce8f]">a tu manera.</em>
              </h1>
              <p className="mt-5 max-w-sm md:max-w-xs lg:max-w-sm text-base leading-relaxed text-[#f5eee6]">
                Elige tu café favorito, acompáñalo con algo dulce o salado y haz tu pedido aquí.
              </p>
              <Link
                href="/order/cafe"
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#ffca82] px-6 py-4 text-sm font-bold text-[#302018] transition-colors hover:bg-[#ffdaa6]"
              >
                <ShoppingBagIcon className="size-5" aria-hidden="true" />
                Hacer un pedido
                <ArrowRightIcon className="ml-2 size-5" aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section id="categorias" className="py-10 lg:py-12">
            <div className="mb-6 flex items-center justify-between gap-3">
              <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
                ¿Qué se te antoja?
              </h2>
              <Link href="/order/cafe" className="flex shrink-0 items-center gap-2 text-sm font-semibold text-[#89471f] hover:underline">
                Ver menú <ArrowRightIcon className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
              {categories.map(({ slug, name }) => (
                <li key={slug}>
                  <Link href={`/order/${slug}`} className="group block">
                    <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-[#efe6da]">
                      <Image
                        src={`/products/${covers[slug]}.jpg`}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 15vw, (min-width: 640px) 30vw, 46vw"
                        className="object-cover motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-105"
                      />
                    </div>
                    <span className="mt-3 flex items-center justify-between text-sm font-semibold group-hover:text-[#89471f] xl:text-base">
                      {name}
                      <ArrowUpRightIcon className="size-4" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}
