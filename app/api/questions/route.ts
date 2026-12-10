import { connection } from "next/server";
import { fetchLiveQuestions } from "@/lib/openTrivia";

export async function GET() {
  // Fetch fresh questions on every request instead of once at build time.
  await connection();
  const result = await fetchLiveQuestions();

  if (result.status === "rate-limited") {
    return Response.json(result, { status: 429, headers: { "Retry-After": "5" } });
  }
  if (result.status === "error") {
    console.warn("Could not load questions:", result.message);
    return Response.json({ status: "error" }, { status: 502 });
  }
  return Response.json(result);
}
