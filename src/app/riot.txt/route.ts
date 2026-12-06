export const dynamic = "force-dynamic";
export function GET() {
  const token = process.env.RIOT_SITE_VERIFICATION;
  if (!token) return new Response("Not found", { status: 404 });
  return new Response(token, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}
