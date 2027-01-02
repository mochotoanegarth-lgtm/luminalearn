import type { Activity, Subject } from "./curriculum";

export type StageName = "Easy" | "Medium";
export type StageQuestion = Pick<Activity,"prompt"|"options"|"answer"|"tip">;
export type TopicStages = { Easy: StageQuestion[]; Medium: StageQuestion[] };

const stems = [
 (title:string,prompt:string)=>`Lumi's first question about ${title}: ${prompt}`,
 (title:string,prompt:string)=>`Let's think carefully about ${title}. ${prompt}`,
 (title:string,prompt:string)=>`Teddy Tumi asks: ${prompt}`,
 (title:string,prompt:string)=>`Show what you know about ${title}: ${prompt}`,
 (title:string,prompt:string)=>`Read the clue and choose: ${prompt}`,
 (title:string,prompt:string)=>`Your learning challenge is: ${prompt}`,
 (title:string,prompt:string)=>`Which answer best fits this ${title.toLowerCase()} question? ${prompt}`,
 (title:string,prompt:string)=>`Take your time, little explorer. ${prompt}`,
 (title:string,prompt:string)=>`Let's practise what you learned. ${prompt}`,
 (title:string,prompt:string)=>`Can you solve this ${title.toLowerCase()} challenge? ${prompt}`
];

/**
 * Build a complete 20-item practice sequence from each existing topic record.
 * Each item retains the topic's authored prompt, answer and teaching clue while
 * varying the learner-facing framing and option order. This is a safe bridge
 * until fully bespoke question banks are authored for each CAPS topic.
 */
export function getTopicStages(activity: Activity, _subject: Subject | string): TopicStages {
 const questions = Array.from({length:20},(_,i)=>{
  const stem=stems[i%stems.length];
  const options=[...activity.options];
  const shift=i%options.length;
  const rotated=[...options.slice(shift),...options.slice(0,shift)];
  return {
   prompt:stem(activity.title,activity.prompt),
   options:rotated,
   answer:activity.answer,
   tip:activity.tip
  };
 });
 return {Easy:questions.slice(0,10),Medium:questions.slice(10,20)};
}
