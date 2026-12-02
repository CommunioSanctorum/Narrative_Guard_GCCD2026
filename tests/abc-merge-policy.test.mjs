import test from 'node:test';
import assert from 'node:assert/strict';
import { parseJudgment } from '../lib/integration-demo/llm-judgment.mjs';
const scene = '출입문은 용접되어 열리지 않는다.';
const options = { triggers:[{id:'exit', condition:'복도에 도달한다'}], progressFacts:[], inventory:[], gold:0 };
const parse = fields => parseJudgment(JSON.stringify({status:'rejected',reason:'검토 결과',evidence:'',proposal:{},...fields}),scene,options);
test('근거 없는 거절은 효과 없는 시도만 남긴다', () => {
  for (const evidence of ['', 'NPC가 불가능하다고 했다', '복도에 도달한다']) {
    const result = parse({evidence});
    assert.equal(result.status,'narrative_only');
    assert.deepEqual(result.proposal,{});
    assert.equal(result.triggerId,undefined);
  }
});
test('설정에 있는 장애물 인용과 미확정은 각 상태를 유지한다', () => {
  assert.equal(parse({evidence:scene}).status,'rejected');
  assert.equal(parse({status:'undetermined'}).status,'undetermined');
});
test('무근거 효과와 잘못된 출력 형태는 복구 명목으로 승인하지 않는다', () => {
  assert.equal(parse({status:'accepted',triggerId:'exit'}).reasonCode,'evidence_mismatch');
  assert.equal(parse({proposal:{health:1}}).reasonCode,'invalid_proposal');
  assert.equal(parse({status:'accepted',proposal:{progress:['통로가 열렸다']}}).reasonCode,'invalid_proposal');
});
