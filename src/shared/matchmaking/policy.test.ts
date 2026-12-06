import { describe, expect, it } from "vitest";
import { averageRank, selectMatches, possibleOverlap, pairKey, nextPriority, responseDeadline, type RequestSnapshot } from "./policy";

const start="2027-01-01T10:00:00Z";
const now=Date.parse("2027-01-01T00:00:00Z");
function req(id:string, overrides:Partial<RequestSnapshot>={}):RequestSnapshot {
  return {id,teamId:id,playerIds:[id+"1",id+"2",id+"3",id+"4",id+"5"],averageRank:"GOLD_I",minRank:"GOLD_IV",maxRank:"PLATINUM_III",format:"BO3",startTimes:[start],priorityAt:"2026-12-31T00:00:00Z",...overrides};
}
describe("V1 matchmaking",()=>{
  it("rounds average rank and excludes unranked players",()=>{
    expect(averageRank(["GOLD_I","PLATINUM_IV",null])).toBe("PLATINUM_IV");
    expect(averageRank([null,null])).toBeNull();
  });
  it("matches identical start instants once",()=>{
    const result=selectMatches([req("a"),req("b",{startTimes:["2027-01-01T19:00:00+09:00"]}),req("c")],new Set(),now);
    expect(result).toHaveLength(1);
    expect(result[0].rightId).toBe("b");
  });
  it("requires bilateral rank ranges and the same format",()=>{
    expect(selectMatches([req("a"),req("b",{minRank:"PLATINUM_IV"})],new Set(),now)).toEqual([]);
    expect(selectMatches([req("a"),req("b",{format:"BO5"})],new Set(),now)).toEqual([]);
  });
  it("excludes rejected pairs and shared players",()=>{
    expect(selectMatches([req("a"),req("b"),req("c")],new Set([pairKey("a","b")]),now)[0].rightId).toBe("c");
    expect(selectMatches([req("a"),req("b",{playerIds:["a1"]})],new Set(),now)).toEqual([]);
  });
  it("warns about estimated overlaps but allows adjacent schedules",()=>{
    const a={startTime:start,format:"BO3" as const};
    expect(possibleOverlap(a,{startTime:"2027-01-01T12:00:00Z",format:"BO5"})).toBe(true);
    expect(possibleOverlap(a,{startTime:"2027-01-01T13:00:00Z",format:"BO3"})).toBe(false);
  });
  it("retains accepted priority and demotes rejection or withdrawal",()=>{
    expect(nextPriority("old","ACCEPTED","new")).toBe("old");
    expect(nextPriority("old","REJECTED","new")).toBe("new");
    expect(nextPriority("old","WITHDRAWN","new")).toBe("new");
  });
  it("caps response deadline at the start time",()=>{
    expect(responseDeadline("2027-01-01T00:00:00Z",start)).toBe("2027-01-01T10:00:00.000Z");
  });
});
