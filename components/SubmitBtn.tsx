import React from "react";
import { useFormStatus } from "react-dom";

export default function SubmitBtn() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className="btn-pill btn-pill--light disabled:cursor-not-allowed disabled:opacity-70"
      disabled={pending}
    >
      <span className="btn-dot">
        {pending ? (
          <span className="h-3 w-3 animate-spin rounded-full border-b-2 border-current" />
        ) : (
          "→"
        )}
      </span>
      {pending ? "Sending…" : "Send message"}
    </button>
  );
}
