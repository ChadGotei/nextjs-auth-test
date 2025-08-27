"use server";

import { redirect } from "next/navigation";
import { LoginFormSchema, type FormState } from "@/schemas/login.schema";
import { cookies } from "next/headers";

// temp.
const API_BASE = "http://localhost:3000"

export async function login(
    _state: FormState,
    formData: FormData
): Promise<FormState> {
    const rawEmail = formData.get("email");
    const rawPassword = formData.get("password");

    const validated = LoginFormSchema.safeParse({
        email: rawEmail,
        password: rawPassword,
    });

    if (!validated.success) {
        return {
            errors: validated.error.flatten().fieldErrors,
            values: { email: typeof rawEmail === "string" ? rawEmail : "" },
        };
    }

    const { email, password } = validated.data;

    const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
        return {
            status: res.status,
            message: "Login failed. Please check your credentials.",
            values: { email },
        };
    }

    const data = await res.json();

    const cookieStore = await cookies();
    if (data?.refreshToken) {
        cookieStore.set('session', data?.accessToken, {
            httpOnly: true,
            secure: true,
            expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            // expires: new Date(Date.now() +  2 * 60 * 1000),
            sameSite: 'lax',
            path: '/',
        })
    }

    redirect("/profile");
}
