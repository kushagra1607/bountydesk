"use client";

import { useFormStatus } from "react-dom";

export default function DeleteProgramButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="min-h-[32px] px-1.5 text-xs text-muted hover:text-red-400 disabled:opacity-50"
      title="Delete program"
    >
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}
