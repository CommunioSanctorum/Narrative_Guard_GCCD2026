import test from 'node:test';
import assert from 'node:assert/strict';
import {parseMissionJudgment} from '../lib/integration-demo/llm-judgment.mjs';
const evidence = '느슨한 부품이 보인다.';
const parse = (fields, progressFacts=[]) => parseMissionJudgment(JSON.stringify({status:'narrative_only',reason:'판정',proposal:{},evidence,missionRelevance:'mission',...fields}),evidence,{triggers:[],gold:0,inventory:[],progressFacts});
test('only ambient attempts get narrative_only',()=>{
  assert.equal(parse({missionRelevance:'ambient'}).status,'narrative_only');
  assert.equal(parse({}).reasonCode,'mission_without_progress');
  assert.equal(parse({missionRelevance:null}).reasonCode,'missing_mission_relevance');
});
test('mission accepts grounded new progress but not repeated or ungrounded progress',()=>{
  const progress=['느슨한 부품을 떼어 냈다.'];
  const accepted={status:'accepted',progress};
  assert.deepEqual(parse(accepted).progress,progress);
  assert.equal(parse(accepted,progress).reasonCode,'mission_without_progress');
  assert.equal(parse({...accepted,evidence:''}).reasonCode,'evidence_mismatch');
  assert.equal(parse({status:'undetermined'}).status,'undetermined');
});
