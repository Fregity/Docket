
"use client";

import { useState, useTransition } from "react";
import { deleteAccount } from "@/lib/actions/account";

export function DeleteAccountButton() {
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function handleDelete() {
    setError("");

    startTransition(async () => {
      try {
        const result = await deleteAccount();

        if (result?.success) {
          window.location.assign("/");
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again."
        );
      }
    });
  }

  return (
    <section className="panel">
      <h2 className="mb-4 text-base text-ink">
        Delete account
      </h2>

      <p className="text-sm text-muted">
        Permanently delete your DueBird account, profile, class memberships,
        and personal completion records. Shared classes and assignments
        remain available to other members. This action cannot be undone.
      </p>

      <div className="mt-5 border-t border-hairline pt-4">
        <label className="label" htmlFor="delete-confirmation">
          Type DELETE to confirm
        </label>

        <input
          id="delete-confirmation"
          className="input"
          value={confirmation}
          onChange={(e) => setConfirmation(e.target.value)}
          placeholder="DELETE"
          autoComplete="off"
        />

        {error && (
          <p className="mt-2 text-sm text-muted" role="alert">
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={handleDelete}
          disabled={confirmation !== "DELETE" || pending}
          className="btn-secondary mt-3 self-start disabled:opacity-40"
        >
          {pending ? "Deleting account..." : "Permanently delete account"}
        </button>
      </div>
    </section>
  );
}
