"use client";
import { useState } from "react";
import { RANKS, averageRank, selectMatches, possibleOverlap, pairKey, nextPriority, type Format, type RequestSnapshot } from "@/shared/matchmaking/policy";

const sampleStart = () => { const date = new Date(); date.setUTCDate(date.getUTCDate()+2); date.setUTCHours(11,0,0,0); return date.toISOString(); };
const roster = ["GOLD_I","PLATINUM_IV","PLATINUM_III","PLATINUM_IV",null];
const rank = averageRank(roster);
type Stage = "identity" | "team" | "register" | "queued" | "proposal" | "waiting" | "confirmed" | "cancelled";
export default function Demo() {
  const [stage,setStage] = useState<Stage>("identity");
  const [start,setStart] = useState(sampleStart);
  const [format,setFormat] = useState<Format>("BO3");
  const [min,setMin] = useState("GOLD_I");
  const [max,setMax] = useState("PLATINUM_III");
  const [message,setMessage] = useState("");
  const [ack,setAck] = useState(false);
  const [excluded,setExcluded] = useState<string[]>([]);
  const [priority,setPriority] = useState("2020-01-01T00:00:00Z");
  const [opponent,setOpponent] = useState("");
  const [notice,setNotice] = useState("");
  const [registered,setRegistered] = useState(false);
  const warning = possibleOverlap({startTime:start,format},{startTime:new Date(Date.parse(sampleStart())-3600000).toISOString(),format:"BO3"});
  const valid = Date.parse(start)>Date.now() && RANKS.indexOf(min)<=RANKS.indexOf(max) && (!warning||ack);
  function search() {
    const request:RequestSnapshot={id:"demo",teamId:"demo",playerIds:roster.map((_,i)=>"demo"+i),averageRank:rank,minRank:min,maxRank:max,format,startTimes:[start],priorityAt:priority};
    const candidates:RequestSnapshot[]=["Nexus","Horizon"].map((id,i)=>({id,teamId:id,playerIds:["shared-sample-player",... [1,2,3,4].map(n=>id+n)],averageRank:"PLATINUM_IV",minRank:"GOLD_IV",maxRank:"DIAMOND_I",format,startTimes:[start],priorityAt:new Date(i).toISOString()}));
    const match=selectMatches([request,...candidates],new Set(excluded),Date.now()).find(m=>m.leftId==="demo"||m.rightId==="demo");
    if (!match) {setNotice("No compatible sample opponent remains. Reset the demo to try again.");return;}
    setOpponent(match.leftId==="demo"?match.rightId:match.leftId);setStage("proposal");setNotice("Simulated notification: a match proposal is ready.");
  }
  function reject() {setExcluded(old=>[...old,pairKey("demo",opponent)]);setPriority(old=>nextPriority(old,"REJECTED",new Date().toISOString()));setStage("queued");setNotice("Proposal declined. Your request returns to the end of the queue.");}
  const button="rounded-lg bg-indigo-600 px-4 py-2 text-white disabled:opacity-40";
  return <main className="mx-auto max-w-2xl space-y-6 p-6">
    <a href="/" className="underline">Wanna Play a Round</a>
    <h1 className="text-3xl font-bold">Interactive review demo</h1>
    <p className="rounded-lg border p-3">SIMULATION ONLY — All accounts, teams, ranks and notifications are fictional. No Riot authentication, API calls, or real match requests occur. Production sign-in will require approved RSO.</p>
    <p className="text-sm">Identity → Team → Registration → Queue → Proposal → Schedule</p>
    {notice&&<p role="status" className="rounded border p-3">{notice}</p>}
    {stage==="identity"&&<section className="space-y-4"><h2 className="text-xl font-semibold">Riot account consent</h2><p>In production, players authorize account identity and rank access on Riot’s website. We never request Riot passwords. This demo simulates consent only.</p><button className={button} onClick={()=>setStage("team")}>Simulate Riot authorization</button></section>}
    {stage==="team"&&<section className="space-y-4"><h2 className="text-xl font-semibold">Sample five-player roster</h2>{roster.map((r,i)=><p key={i}>Sample player {i+1} — {r??"UNRANKED"} · simulated verification</p>)}<p>Average rank: {rank}</p><button className={button} onClick={()=>setStage("register")}>Register scrim request</button></section>}
    {stage==="register"&&<section className="grid gap-3"><h2 className="text-xl font-semibold">Match request</h2><label>Start time (UTC)<input className="block w-full rounded border p-2" value={start.slice(0,16)} type="datetime-local" onChange={e=>{setStart(e.target.value?e.target.value+":00Z":"");setAck(false)}}/></label><label>Format<select className="block rounded border p-2" value={format} onChange={e=>{setFormat(e.target.value as Format);setAck(false)}}><option>BO3</option><option>BO5</option></select></label><label>Minimum opponent rank<select className="block rounded border p-2" value={min} onChange={e=>setMin(e.target.value)}>{RANKS.map(r=><option key={r}>{r}</option>)}</select></label><label>Maximum opponent rank<select className="block rounded border p-2" value={max} onChange={e=>setMax(e.target.value)}>{RANKS.map(r=><option key={r}>{r}</option>)}</select></label><label>Optional note (not a matching condition)<textarea className="block w-full rounded border p-2" maxLength={500} value={message} onChange={e=>setMessage(e.target.value)}/></label>{warning&&<label className="rounded border p-3"><input type="checkbox" checked={ack} onChange={e=>setAck(e.target.checked)}/> A sample player has a possibly overlapping schedule (one hour per game estimate). I have checked availability.</label>}<button className={button} disabled={!valid} onClick={()=>{setRegistered(true);setStage("queued");setNotice("Request registered. The production queue will run server-side.")}}>Join queue</button></section>}
    {stage==="queued"&&<section className="space-y-3"><h2 className="text-xl font-semibold">Searching</h2><p>{registered?"Registered request":""} · {format} · {start}</p><button className={button} onClick={search}>Simulate automatic matching event</button></section>}
    {(stage==="proposal"||stage==="waiting")&&<section className="space-y-3"><h2 className="text-xl font-semibold">Match proposal: {opponent}</h2><p>{format} · {start} · PLATINUM_IV</p><p>Your note: {message||"None"}</p><p>Opponent note: Practice scrim; friendly feedback welcome.</p><p>Response window: up to 24 hours, before start.</p>{stage==="proposal"?<button className={button} onClick={()=>setStage("waiting")}>Accept</button>:<button className={button} onClick={()=>{setStage("confirmed");setNotice("Simulated notification: both teams accepted. Schedule confirmed.")}}>Simulate opponent acceptance</button>}{" "}<button className="rounded border px-4 py-2" onClick={reject}>{stage==="waiting"?"Withdraw acceptance":"Decline"}</button></section>}
    {stage==="confirmed"&&<section className="space-y-3"><h2 className="text-xl font-semibold">Confirmed schedule</h2><p>{opponent} · {format} · {start}</p><p>Removed from queue. Sample contact: {opponent} (fictional). Teams coordinate directly. A reminder is planned before the start.</p><button className={button} onClick={()=>setNotice("Simulated reminder: your scrim starts soon.")}>Preview reminder</button>{" "}<button className="rounded border px-4 py-2" onClick={()=>{setStage("cancelled");setNotice("Simulated cancellation notice. No automatic requeue.")}}>Cancel schedule</button></section>}
    {stage==="cancelled"&&<p>Schedule cancelled. No reminder will be sent.</p>}
    <button className="underline" onClick={()=>{setStage("identity");setExcluded([]);setPriority("2020-01-01T00:00:00Z");setNotice("");setAck(false);setRegistered(false);setStart(sampleStart());setFormat("BO3");setMin("GOLD_I");setMax("PLATINUM_III");setMessage("");setOpponent("")}}>Reset demo</button>
    <footer className="flex gap-4 text-sm"><a href="/privacy">Privacy</a><a href="/terms">Terms</a></footer>
  </main>;
}
