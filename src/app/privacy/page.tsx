import Link from "next/link";
export default function PrivacyPage() {
  const contact = process.env.REVIEW_CONTACT_EMAIL;
  return <main className="mx-auto max-w-3xl space-y-5 p-8">
    <Link href="/">Home</Link><h1 className="text-3xl font-bold">Privacy policy — review prototype</h1>
    <p>This pre-launch demo uses fictional players, teams and ranks. It does not request Riot or Discord credentials, call their APIs, or store real matchmaking records. Demo inputs remain in the page state and are discarded on reload. Hosting infrastructure may process ordinary request logs (such as IP addresses) for delivery and security.</p>
    <h2 className="text-xl font-semibold">Planned production data use</h2>
    <p>After approval and implementation, players will authorize Riot account linking to verify account ownership and retrieve their current solo queue rank. Planned records include Riot account identifiers, rank, team membership, scheduling preferences, optional notes and notification contact details. Team representatives will see relevant opponent information when a match is proposed; contact information will be shared after mutual acceptance with consent. We do not plan to sell player data or publish custom game histories.</p>
    <p>Production retention, deletion, account unlinking and infrastructure disclosures will be finalized before real user data is collected. No real account linking is available in this prototype.</p>
    <h2 className="text-xl font-semibold">Contact</h2>
    {contact ? <a href={"mailto:"+contact}>{contact}</a> : <p>Operator contact pending configuration. This prototype is not ready for submission.</p>}
  </main>;
}
