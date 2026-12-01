import test from 'node:test';
import assert from 'node:assert/strict';
import {pilotWeight} from './holistic-weight-spike.mjs';
const b={"count":6,"families":[{"family":"recall","count":3,"mean":80},{"family":"application","count":3,"mean":80}]},e={"count":7,"families":[{"family":"recall","count":3,"mean":80},{"family":"application","count":3,"mean":80},{"family":"exam","count":1,"mean":80}]};
const q=(questionId,percentage)=>({questionId,percentage});
test('candidate weighting and exclusion',()=>{assert.equal(pilotWeight(b,[]).score,80);assert.equal(pilotWeight(b,[q('a',0)]).score,64);assert.equal(pilotWeight(b,[q('a',100)]).score,84);assert.equal(pilotWeight(e,[q('a',0)]).score,71);assert.equal(pilotWeight(e,[q('a',0),q('b',0),q('c',0),q('d',0)]).score,67);assert.equal(pilotWeight(b,[q('a',100)]).confidenceEligible,false);});
test('insufficient genuine evidence cannot establish readiness',()=>{assert.equal(pilotWeight({count:2,families:[{family:'recall',count:1,mean:80},{family:'application',count:1,mean:80}]},[q('a',100)]).score,null);});
test('duplicate or out-of-range pilot projection rejected',()=>{assert.throws(()=>pilotWeight(b,[q('a',0),q('a',100)]));assert.throws(()=>pilotWeight(b,[q('a',101)]));});
