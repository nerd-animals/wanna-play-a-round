import Link from "next/link";
export default function Home() {
  return <main className="mx-auto max-w-3xl space-y-8 p-8">
    <p className="text-sm font-semibold">Wanna Play a Round · League of Legends KR</p>
    <h1 className="text-4xl font-bold">Find your next scrim automatically.</h1>
    <p className="text-lg">가능한 시작 시각과 경기 형식만 등록하세요. 서로의 희망 티어 조건을 만족하는 상대 팀을 자동으로 찾습니다.</p>
    <p>Register a five-player roster, choose BO3 or BO5, a start time and an opponent rank range. Both teams accept before a schedule is confirmed.</p>
    <Link className="inline-block rounded-lg bg-indigo-600 px-5 py-3 text-white" href="/demo">Try interactive review demo</Link>
    <p className="text-sm">Pre-launch prototype. The demo uses fictional data only. Live Riot account linking and real matchmaking are not available until approved and implemented.</p>
    <section className="space-y-2"><h2 className="text-xl font-semibold">How it works</h2><p>1. Authorize Riot account access (planned RSO).</p><p>2. Assemble five verified players and register a request.</p><p>3. Receive an automatic proposal; both representatives accept.</p><p>4. View or cancel the schedule and coordinate the actual game independently.</p></section>
    <footer className="space-y-3 border-t pt-4 text-sm"><div className="flex gap-4"><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Service</Link></div><p>Wanna Play a Round is not endorsed by Riot Games and does not reflect the views or opinions of Riot Games or anyone officially involved in producing or managing League of Legends. League of Legends and Riot Games are trademarks or registered trademarks of Riot Games, Inc.</p></footer>
  </main>;
}
