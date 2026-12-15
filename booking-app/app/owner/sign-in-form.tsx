"use client";

import { useActionState } from "react";
import { signIn } from "@/app/actions";

export function SignInForm() {
  const [error, formAction, pending] = useActionState(signIn, "");

  return (
    <form action={formAction}>
      <label>
        Password
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          required
        />
      </label>
      {error && (
        <span className="error" role="alert">
          {error}
        </span>
      )}
      <button type="submit" className="primary" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
