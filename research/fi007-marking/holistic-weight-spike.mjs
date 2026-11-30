// Research sensitivity model only. Inputs are aggregate genuine family summaries and already-filtered latest distinct independent pilot scores; no learner I/O, no production schema/engine integration. This must not be used as a parallel planner.
export function pilotWeight(base,pilot){
 // Research-only arithmetic on summaries, never persisted or used to schedule.
 const keys=['recall','application','exam','simulation'];
 if(!base||!Number.isInteger(base.count)||base.count<0||!Array.isArray(base.families)||!Array.isArray(pilot))throw Error("bad input");
 const fam=base.families;
 if(new Set(fam.map(f=>f.family)).size!==fam.length||fam.some(f=>!keys.includes(f.family)||!Number.isInteger(f.count)||f.count<1||!Number.isFinite(f.mean)||f.mean<0||f.mean>100)||fam.reduce((n,f)=>n+f.count,0)!==base.count)throw Error("bad family summaries");
 const qualifies=base.count>=6&&fam.length>=2&&fam.some(f=>f.family!=="recall");
 const baseline=qualifies?Math.round(fam.reduce((n,f)=>n+f.mean,0)/fam.length):null;
 if(!qualifies)return {score:null,baseline,confidenceEligible:false};
 const seen=new Set();
 for(const p of pilot){if(!p||typeof p.questionId!=="string"||!p.questionId||seen.has(p.questionId)||!Number.isFinite(p.percentage)||p.percentage<0||p.percentage>100)throw Error("invalid or duplicated projected pilot");seen.add(p.questionId);}
 if(!pilot.length)return {score:baseline,baseline,confidenceEligible:false};
 const exam=fam.find(f=>f.family==="exam"),mean=pilot.reduce((n,p)=>n+p.percentage,0)/pilot.length;
 const w=exam?Math.min(pilot.length/2,exam.count):0.5;
 const total=fam.reduce((n,f)=>n+f.mean,0);
 const score=exam?Math.round((total-exam.mean+(exam.mean*exam.count+mean*w)/(exam.count+w))/fam.length):Math.round((total+w*mean)/(fam.length+w));
 return {score,baseline,confidenceEligible:false};
}
