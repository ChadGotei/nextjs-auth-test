"use client";

const Button = ({ pending }: { pending: boolean }) => {
    return (
        <button type="submit" disabled={pending} className="bg-blue-500 text-white p-2 rounded">
            {pending ? "Logging in..." : "Log In"}
        </button>
    )
}

export default Button