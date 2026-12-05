"use client";

import { KeyIcon, UserIcon } from "@heroicons/react/24/outline";
import { loginAdmin } from "@/actions/admin-auth-actions";
import { AdminLoginState } from "@/src/types";
import { useActionState } from "react";

const initialState: AdminLoginState = {};

export default function AdminLoginForm() {
  const [state, formAction, isPending] = useActionState(
    loginAdmin,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label
          htmlFor="username"
          className="mb-2 block text-sm font-medium text-[#342a23]"
        >
          Usuario
        </label>
        <div className="relative">
          <UserIcon
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#897c71]"
            aria-hidden="true"
          />
          <input
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            autoCapitalize="none"
            required
            maxLength={100}
            placeholder="Tu usuario"
            className="h-13 w-full rounded-xl border border-[#e6dfd7] bg-[#fbfaf8] pl-11 pr-4 text-sm text-[#241d18] outline-none placeholder:text-[#a79b90] focus:border-[#805a3e]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-2 block text-sm font-medium text-[#342a23]"
        >
          Contraseña
        </label>
        <div className="relative">
          <KeyIcon
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#897c71]"
            aria-hidden="true"
          />
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            maxLength={1024}
            placeholder="Tu contraseña"
            className="h-13 w-full rounded-xl border border-[#e6dfd7] bg-[#fbfaf8] pl-11 pr-4 text-sm text-[#241d18] outline-none placeholder:text-[#a79b90] focus:border-[#805a3e]"
          />
        </div>
      </div>

      {state.error && (
        <p role="alert" className="text-sm text-red-700">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="mt-2 h-12 w-full rounded-xl bg-[#34271f] px-5 text-sm font-semibold text-white hover:bg-[#4b382b] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Ingresando..." : "Iniciar sesión"}
      </button>
    </form>
  );
}
