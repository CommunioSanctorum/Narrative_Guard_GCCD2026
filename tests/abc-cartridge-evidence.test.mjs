import test from 'node:test';
import assert from 'node:assert/strict';
import {parseJudgment} from '../lib/integration-demo/llm-judgment.mjs';
const before = {triggers:[], gold:0, inventory:[], evidenceSources:[{id:'place',text:'용접기와 예비 퓨즈가 있다.'},{id:'progress-0',text:'누수를 차단했다.'}]};
const parse = fields => parseJudgment(JSON.stringify({status:'accepted',reason:'조작 결과',proposal:{},evidence:'',progress:['예비 퓨즈를 연결했다.'],...fields}),'',before);
test('multiple real source IDs support an intermediate result',()=>{
  assert.equal(parse({evidenceIds:['place','progress-0']}).status,'accepted');
});
test('unknown IDs and missing evidence cannot approve effects',()=>{
  assert.equal(parse({evidenceIds:['recent-npc']}).reasonCode,'invalid_evidence_ids');
  assert.equal(parse({evidenceIds:[]}).reasonCode,'evidence_mismatch');
  assert.equal(parse({evidenceIds:['place'],triggerId:'not-eligible'}).reasonCode,'invalid_trigger');
});
