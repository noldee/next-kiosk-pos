import { ArrowRightIcon, UserIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-dvh bg-[#f6f3ee] text-[#241d18]">
      <header className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-4 sm:px-10 lg:px-16">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label="Fresh Coffee, inicio"
        >
          <Image
            src="/logo.svg"
            alt=""
            width={38}
            height={38}
            className="h-auto w-8 shrink-0 sm:w-9"
          />
          <span className="text-[10px] font-bold tracking-[0.16em] sm:text-sm sm:tracking-[0.2em]">
            FRESH COFFEE
          </span>
        </Link>

        <nav className="flex items-center gap-4 sm:gap-8">
          <Link
            href="/order/cafe"
            className="hidden text-sm font-medium text-[#51463e] hover:text-[#241d18] min-[360px]:inline-flex"
          >
            Menú
          </Link>
          <Link
            href="/login"
            aria-label="Acceso de administrador"
            title="Acceso de administrador"
            className="flex items-center gap-2 text-sm font-medium text-[#51463e] hover:text-[#241d18]"
          >
            <UserIcon className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Ingresar</span>
          </Link>
        </nav>
      </header>

      <section className="mx-auto grid min-h-[calc(100dvh-5rem)] max-w-[1440px] items-center gap-10 px-4 pb-12 pt-4 sm:px-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:px-16">
        <div className="max-w-xl py-8 lg:py-0">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#805a3e]">
            <span className="h-px w-8 bg-[#a98262]" aria-hidden="true" />
            Café de especialidad
          </p>
          <h1 className="mt-7 text-[38px] font-semibold leading-[1.02] tracking-[-0.06em] min-[360px]:text-5xl sm:text-6xl lg:text-[76px]">
            Un momento
            <br />
            solo para ti.
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-[#6e6258] sm:text-lg sm:leading-8">
            Café preparado al momento, algo dulce para acompañar y un espacio
            para bajar el ritmo.
          </p>
          <Link
            href="/order/cafe"
            className="mt-9 inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-[#34271f] px-4 text-sm font-semibold text-white hover:bg-[#4b382b] sm:gap-3 sm:px-6"
          >
            Explorar el menú
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="relative min-h-[360px] overflow-hidden rounded-[26px] bg-[#e6dfd6] sm:min-h-[480px] lg:min-h-[590px]">
          <Image
            src="/products/cafe_01.jpg"
            alt="Una taza de café recién preparado"
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            loading="eager"
            className="object-cover"
          />
        </div>
      </section>
    </main>
  );
}
