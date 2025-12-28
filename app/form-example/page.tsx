"use client";

import { addUser, FormState } from "./actions";
import { useActionState } from "react";

export default function FormExample() {
  const initialState: FormState = { errors: {}, message: "" };

  const [status, formAction, isPending] = useActionState(addUser, initialState);

  return (
    <form action={formAction}>
      <input name="sname" placeholder="Enter student name" />

      {status?.errors?.studentName && (
        <div className="text-red-500">{status?.errors?.studentName}</div>
      )}

      <input name="roll" placeholder="Enter roll" />
      <input name="title" placeholder="Enter title" />

      <button disabled={isPending}>
        {isPending ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}
