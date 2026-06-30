"use client";

import { useState, Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  return (
    <Suspense>
      <AdminLoginForm />
    </Suspense>
  );
}

function AdminLoginForm() {
  const searchParams = useSearchParams();
  const notAllowed = searchParams.get("error") === "not_allowed";
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=/admin` },
    });

    if (error) {
      setStatus("error");
      setErrorMessage(error.message);
      return;
    }

    setStatus("sent");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
      <div className="w-full max-w-sm rounded-2xl border-t-4 border-brand-orange bg-white p-8 shadow-sm">
        <Image src="/icons/logo.png" alt="Packaging2luxe" width={321} height={60} className="h-8 w-auto" />
        <p className="mt-3 text-sm font-medium text-neutral-700">Espace Admin</p>
        <p className="mt-1 text-sm text-neutral-500">
          Connectez-vous avec votre email pour recevoir un lien de connexion.
        </p>

        {notAllowed && (
          <p className="mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-700">
            Cet email n&apos;est pas autorisé à accéder à l&apos;administration.
          </p>
        )}

        {status === "sent" ? (
          <p className="mt-6 rounded-lg bg-green-50 p-4 text-sm text-green-800">
            Un lien de connexion a été envoyé à <strong>{email}</strong>. Ouvrez-le depuis ce
            téléphone pour vous connecter.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-700">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-900 focus:outline-none"
                placeholder="vous@example.com"
              />
            </div>

            {status === "error" && (
              <p className="text-sm text-red-600">{errorMessage}</p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-lg bg-brand-orange px-4 py-2 text-sm font-medium text-neutral-900 hover:bg-brand-orange/90 disabled:opacity-50"
            >
              {status === "sending" ? "Envoi en cours..." : "Recevoir le lien de connexion"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
