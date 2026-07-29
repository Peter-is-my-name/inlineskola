"use client";

import { useActionState } from "react";
import { LogIn, AlertCircle } from "lucide-react";
import { signIn, type LoginState } from "./actions";

/*
  Prihlasovací formulár.

  useActionState drží stav servera (chybu) bez toho, aby sme museli riešiť
  vlastný fetch — formulár funguje aj bez JavaScriptu.
*/
export function LoginForm({ redirectTo }: { redirectTo: string }) {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(
    signIn,
    {},
  );

  return (
    <form action={formAction} className="mt-8 space-y-5">
      <input type="hidden" name="odkial" value={redirectTo} />

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-semibold text-foreground mb-2"
        >
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          autoFocus
          disabled={pending}
          className="w-full rounded-[10px] border-[1.5px] border-foreground/25 bg-white px-4 py-3 text-[15px] text-foreground outline-none transition-colors placeholder:text-foreground/35 focus:border-foreground disabled:opacity-60"
          placeholder="vas@email.cz"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-sm font-semibold text-foreground mb-2"
        >
          Heslo
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          disabled={pending}
          className="w-full rounded-[10px] border-[1.5px] border-foreground/25 bg-white px-4 py-3 text-[15px] text-foreground outline-none transition-colors placeholder:text-foreground/35 focus:border-foreground disabled:opacity-60"
          placeholder="••••••••"
        />
      </div>

      {state.error && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-[10px] border-[1.5px] border-cat-pink/40 bg-cat-pink/10 px-4 py-3 text-sm font-medium text-foreground"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-cat-pink" />
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-[10px] border-2 border-foreground bg-cta-green px-6 py-3 text-[15px] font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_12px_24px_-10px_rgba(0,0,0,0.45)] disabled:translate-y-0 disabled:opacity-60 disabled:shadow-none"
      >
        {pending ? (
          "Přihlašuji…"
        ) : (
          <>
            Přihlásit se
            <LogIn className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </>
        )}
      </button>
    </form>
  );
}
