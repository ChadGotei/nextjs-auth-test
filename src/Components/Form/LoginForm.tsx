"use client";

import { login } from "@/actions/auth";
import { useActionState, useEffect } from "react";
import Button from "../Button";
import { FormState } from "@/schemas/login.schema";

const initialState: FormState = undefined;

export function LoginForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(
    login,
    initialState
  );

  // useEffect(() => {
  //   if (state !== undefined) console.log(state?.status);
  //   console.log(action);
  // }, [state, action])

  return (
    <form action={action} className="flex flex-col gap-4 max-w-sm mx-auto" >
      <div>
        <label htmlFor="email" className="block mb-1">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Email"
          className="border p-2 w-full"
          defaultValue={state?.values?.email ?? ""}
        />
        {state?.errors?.email && <p>{state.errors.email}</p>}
      </div>

      <div>
        <label htmlFor="password" className="block mb-1">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          className="border p-2 w-full"
        />
        {state?.errors?.password && (
          <div>
            <p>Password must:</p>
            <ul>
              {state.errors.password.map((error: string) => (
                <li key={error}>- {error}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {typeof state?.status === "number" &&
        state.status >= 500 &&
        state.status < 600 && <p>{state?.message}</p>}

      <Button pending={pending} />
    </form>
  );
}
