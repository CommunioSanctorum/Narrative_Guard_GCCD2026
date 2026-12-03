export const judgmentPrompt: string;
export function gateJudgment(
  a: unknown,
  presentCharacterIds?: string[],
): string | null;

export function parseJudgment(raw: string, sceneText: string, options?: {triggers: {id:string;condition?:string;narrative?:string}[];progressFacts?:string[];evidenceSources?:{id:string;text:string}[];gold:number;inventory:{id:string;name:string}[]}): {
  status: 'accepted' | 'rejected' | 'undetermined' | 'narrative_only'; reason: string; evidence?: string; reasonCode?: string; triggerId?: string; progress?: string[]; proposal: Record<string, unknown>;
};

export function classifyGeneralOutcome(input: {valid:boolean; selectedTrigger:boolean; dialogueTurn:boolean; narrativeOnly:boolean; judgment?:ReturnType<typeof parseJudgment>}): 'SUCCESS' | 'FAIL' | 'UNCONFIRMED';

export function parseMissionJudgment(...args: Parameters<typeof parseJudgment>): ReturnType<typeof parseJudgment> & {missionRelevance?: 'mission' | 'ambient'};
