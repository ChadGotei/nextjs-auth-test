import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function page() {
  const jar = await cookies();
  const session = jar.get("session")?.value;

  if (!session) redirect("/");

  return (
    <div>
      <p>Session cookie present: {session ? "yes" : "no"}</p>
      {/* <p>Session (raw): {session}</p> */}
      {/* <p>Session (decoded): {decoded ? JSON.stringify(decoded) : "Could not decode"}</p> */}
    </div>
  );
}
