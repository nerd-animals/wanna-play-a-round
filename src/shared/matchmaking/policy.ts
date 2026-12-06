// Pure V1 policy: no database, external API or notification dependencies.
export const RANKS = [
  ...["IRON", "BRONZE", "SILVER", "GOLD", "PLATINUM", "EMERALD", "DIAMOND"]
    .flatMap(tier => ["IV", "III", "II", "I"].map(division => tier + "_" + division)),
  "MASTER", "GRANDMASTER", "CHALLENGER",
] as readonly string[];

export type Format = "BO3" | "BO5";
export const POLICY_VERSION = "v1";
export const WARNING_MINUTES_PER_GAME = 60;

export function averageRank(ranks: readonly (string | null)[]): string | null {
  const ranked = ranks.filter((rank): rank is string => rank !== null);
  const values = ranked.map(rank => {
    const index = RANKS.indexOf(rank);
    if (index < 0) throw new Error("INVALID_RANK");
    return index;
  });
  return values.length ? RANKS[Math.round(values.reduce((a,b)=>a+b,0)/values.length)] : null;
}

export interface RequestSnapshot {
  id: string;
  teamId: string;
  playerIds: readonly string[];
  averageRank: string | null;
  minRank: string;
  maxRank: string;
  format: Format;
  startTimes: readonly string[];
  priorityAt: string;
}

function inRange(rank: string | null, min: string, max: string): boolean {
  const low = RANKS.indexOf(min), high = RANKS.indexOf(max);
  if (low < 0 || high < low) return false;
  if (rank === null) return low === 0 && high === RANKS.length - 1;
  const index = RANKS.indexOf(rank);
  return index >= low && index <= high;
}

export function pairKey(a: string, b: string): string {
  return JSON.stringify([a,b].sort());
}

export function commonStart(a: RequestSnapshot, b: RequestSnapshot, now: number): string | null {
  const right = new Set(b.startTimes.map(Date.parse));
  const common = a.startTimes.map(Date.parse).filter(t => Number.isFinite(t) && t > now && right.has(t));
  return common.length ? new Date(Math.min(...common)).toISOString() : null;
}

export function eligible(a: RequestSnapshot, b: RequestSnapshot): boolean {
  return a.id !== b.id && a.teamId !== b.teamId && a.format === b.format &&
    !a.playerIds.some(id => b.playerIds.includes(id)) &&
    inRange(a.averageRank,b.minRank,b.maxRank) && inRange(b.averageRank,a.minRank,a.maxRank);
}

export interface MatchChoice { leftId: string; rightId: string; startTime: string; format: Format; policyVersion: string }
export function selectMatches(requests: readonly RequestSnapshot[], excludedPairs: ReadonlySet<string>, now: number): MatchChoice[] {
  const queue = [...requests].sort((a,b)=>Date.parse(a.priorityAt)-Date.parse(b.priorityAt) || a.id.localeCompare(b.id));
  const used = new Set<string>();
  const matches: MatchChoice[] = [];
  for (const a of queue) {
    if (used.has(a.id)) continue;
    for (const b of queue) {
      if (used.has(b.id) || excludedPairs.has(pairKey(a.id,b.id)) || !eligible(a,b)) continue;
      const startTime = commonStart(a,b,now);
      if (!startTime) continue;
      matches.push({leftId:a.id,rightId:b.id,startTime,format:a.format,policyVersion:POLICY_VERSION});
      used.add(a.id); used.add(b.id);
      break;
    }
  }
  return matches;
}

// Only for registration warnings. Never called by selectMatches.
export function possibleOverlap(a: {startTime:string;format:Format}, b: {startTime:string;format:Format}): boolean {
  const x = Date.parse(a.startTime), y = Date.parse(b.startTime);
  const duration = (format:Format) => (format === "BO3" ? 3 : 5) * WARNING_MINUTES_PER_GAME * 60_000;
  return x < y + duration(b.format) && y < x + duration(a.format);
}

export function responseDeadline(createdAt: string, startTime: string): string {
  return new Date(Math.min(Date.parse(createdAt)+24*60*60_000,Date.parse(startTime))).toISOString();
}

export function nextPriority(previous: string, response: "ACCEPTED"|"REJECTED"|"WITHDRAWN"|"TIMEOUT"|"PENDING", now: string): string {
  return response === "REJECTED" || response === "WITHDRAWN" || response === "TIMEOUT" ? now : previous;
}
