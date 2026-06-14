"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useState } from "react";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "register" | "recover">("login");

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="mb-8 text-center font-display text-3xl uppercase">
        {mode === "login" ? "Se connecter" : mode === "register" ? "Creer un compte" : "Mot de passe oublie"}
      </h1>
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (mode === "login") signIn("credentials", { redirect: false });
        }}
      >
        {mode === "register" ? <input placeholder="Nom complet" className="border px-4 py-3" /> : null}
        <input placeholder="Email" type="email" className="border px-4 py-3" />
        {mode !== "recover" ? <input placeholder="Numero de telephone" className="border px-4 py-3" /> : null}
        {mode !== "recover" ? <input placeholder="Mot de passe" type="password" className="border px-4 py-3" /> : null}
        {mode === "login" ? (
          <button type="button" onClick={() => setMode("recover")} className="justify-self-end text-sm underline">
            mot de passe oublie?
          </button>
        ) : null}
        <button className="h-12 bg-ink text-sm font-semibold uppercase text-white" type="submit">
          {mode === "login" ? "Me connecter" : mode === "register" ? "Creer mon compte" : "Recevoir le lien"}
        </button>
        <button
          type="button"
          onClick={() => setMode(mode === "register" ? "login" : "register")}
          className="h-12 border border-ink text-sm font-semibold uppercase"
        >
          {mode === "register" ? "J'ai deja un compte" : "Creer un compte"}
        </button>
      </form>
      <div className="mt-8 text-center text-sm">
        <Link href="/account" className="underline">Voir mon espace client demo</Link>
      </div>
    </div>
  );
}
