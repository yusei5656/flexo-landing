export type EmployerRequest = { email: string; industry: string; company: string; name: string; note: string };

// Both values are meant to be public. Never put the service_role / secret key here.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// Adds one row to employer_requests. The table only lets visitors add rows, never read them.
export async function saveRequest(request: EmployerRequest): Promise<boolean> {
  if (!url || !key) {
    console.error("Supabase URL or public key is missing from the environment variables.");
    return false;
  }
  try {
    const res = await fetch(`${url.replace(/\/+$/, "")}/rest/v1/employer_requests`, {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) console.error("Saving the request failed:", res.status);
    return res.ok;
  } catch {
    return false;
  }
}
