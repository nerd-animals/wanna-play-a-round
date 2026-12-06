import Link from "next/link";
export default function TermsPage() {
  const contact = process.env.REVIEW_CONTACT_EMAIL;
  return <main className="mx-auto max-w-3xl space-y-5 p-8">
    <Link href="/">Home</Link><h1 className="text-3xl font-bold">Terms of use — review prototype</h1>
    <p>Wanna Play a Round is an independent, free pre-launch prototype for League of Legends scrim matchmaking. All demo accounts, notifications and schedules are simulated. No actual game or appointment is arranged.</p>
    <p>Do not enter passwords, personal information or other sensitive data into the demo. Do not impersonate players or misuse the service. Follow applicable Riot Games policies and law.</p>
    <p>The planned production service helps teams find opponents and confirm a start time. Teams remain responsible for communication, lobby creation, match conduct and any arrangements after confirmation. The service is not an official ranking system or tournament organizer.</p>
    <p>Production terms will be reviewed before public launch.</p>
    {contact ? <a href={"mailto:"+contact}>{contact}</a> : <p>Operator contact pending configuration.</p>}
  </main>;
}
