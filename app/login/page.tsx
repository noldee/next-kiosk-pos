import AdminLoginForm from "@/components/admin/AdminLoginForm";
import Image from "next/image";
import Link from "next/link";

const coverImage = "/products/cafe_01.jpg";

export default function LoginPage() {
  return (
    <main className="min-h-dvh bg-[#f2eee8] p-3 sm:p-6">
      <section className="mx-auto grid min-h-[calc(100dvh-1.5rem)] w-full max-w-[1240px] overflow-hidden rounded-[26px] border border-[#e5ded5] bg-white sm:min-h-[calc(100dvh-3rem)] md:grid-cols-2">
        <div className="relative min-h-[250px] overflow-hidden bg-[#38271e] md:min-h-full">
          <Image
            src={coverImage}
            alt="Café servido en el quiosco"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            loading="eager"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute left-7 top-7 flex items-center gap-3 text-white sm:left-10 sm:top-10">
            <Image
              src="/logo.svg"
              alt=""
              width={42}
              height={42}
              className="rounded-full bg-white/95 p-1"
            />
            <span className="text-sm font-semibold tracking-[0.18em]">
              FRESH COFFEE
            </span>
          </div>
          <div className="absolute bottom-8 left-7 right-7 text-white sm:bottom-12 sm:left-10 sm:right-10">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">
              Bienvenido a Fresh Coffee
            </p>
            <h2 className="max-w-md text-3xl font-semibold leading-[1.08] tracking-[-0.04em] sm:text-4xl">
              El buen café empieza aquí.
            </h2>
          </div>
        </div>

        <div className="flex flex-col justify-center px-4 py-12 min-[360px]:px-7 sm:px-12 lg:px-[72px]">
          <div className="mb-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#805a3e]">
              Panel del quiosco
            </p>
            <h1 className="mt-4 text-[30px] font-semibold tracking-[-0.05em] text-[#241d18] min-[360px]:text-4xl">
              Bienvenido.
            </h1>
            <p className="mt-3 text-sm leading-6 text-[#71655c]">
              Inicia sesión para gestionar productos y pedidos.
            </p>
          </div>

          <AdminLoginForm />

          <Link
            href="/"
            className="mt-9 text-center text-sm text-[#766a60] hover:text-[#241d18]"
          >
            Volver al quiosco
          </Link>
        </div>
      </section>
    </main>
  );
}
