import { clampStones } from './game/pip';
export type LessonProgress = { stonesEarned: number; tasksComplete: boolean; bossDefeated: boolean; stars: number; stonesLeft: number };
export type Progress = Record<string, LessonProgress>;
const KEY='pip-python-lesson-progress-v1';
// Local single-player progress; no account or remote service is implied.
export function readProgress(): Progress {
 try { const raw=localStorage.getItem(KEY);if(!raw)return {};const parsed: unknown=JSON.parse(raw);if(typeof parsed!=='object'||parsed===null)return {};return parsed as Progress; } catch {return {};}
}
export function lessonProgress(lesson: number): LessonProgress | undefined {return readProgress()[String(lesson)];}
export function saveVictory(lesson:number,earned:number,left:number,stars:number) {
 const progress=readProgress();progress[String(lesson)]={stonesEarned:clampStones(earned),tasksComplete:true,bossDefeated:true,stars,stonesLeft:clampStones(left)};
 localStorage.setItem(KEY,JSON.stringify(progress));
}
export function isUnlocked(lesson:number,progress:Progress){return lesson===1||progress[String(lesson-1)]?.bossDefeated===true;}
export function canEnter(lesson:number,practice:boolean,progress:Progress){return practice||progress[String(lesson)]?.tasksComplete===true;}
