import test from 'node:test';
import assert from 'node:assert/strict';
import {classifyGeneralOutcome as classify, parseJudgment} from '../lib/integration-demo/llm-judgment.mjs';
const base = {valid:true,selectedTrigger:false,dialogueTurn:false,narrativeOnly:false};
const wall = '문이 용접되어 열리지 않는다.';
const options = {triggers:[],gold:0,inventory:[]};
const reject = evidence => parseJudgment(JSON.stringify({status:'rejected',reason:'문을 열 수 없다.',evidence,proposal:{},triggerId:null,trade:null,progress:[]}),wall,options);
test('grounded rejection is FAIL, unmatched evidence is only a narrative attempt', () => {
  assert.equal(classify({...base,judgment:reject(wall)}),'FAIL');
  const judgment = reject('문이 없다.');
  assert.equal(judgment.status,'narrative_only');
  assert.equal(classify({...base,judgment,narrativeOnly:true}),'SUCCESS');
});
test('invalid output, undetermined and rejected state validation are not in-world failures', () => {
  assert.equal(classify({...base,judgment:parseJudgment('invalid',wall,options)}),'UNCONFIRMED');
  assert.equal(classify({...base,judgment:{status:'undetermined'}}),'UNCONFIRMED');
  assert.equal(classify({...base,valid:false,selectedTrigger:true,judgment:reject(wall)}),'UNCONFIRMED');
});
test('validated trigger, conversation and accepted judgment retain success', () => {
  for (const input of [{selectedTrigger:true},{dialogueTurn:true},{judgment:{status:'accepted'}}]) assert.equal(classify({...base,...input}),'SUCCESS');
});
