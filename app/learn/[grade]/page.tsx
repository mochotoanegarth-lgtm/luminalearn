"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { activities, divisionByGrade, type Subject, type Activity } from "../../curriculum";

const grades=["Grade R","Grade 1","Grade 2","Grade 3","Grade 4","Grade 5","Grade 6","Grade 7"];
const subjects:{name:Subject;icon:string;desc:string;colour:string}[]=[
 {name:"Maths",icon:"🔢",desc:"Numbers, patterns and problem-solving",colour:"maths"},
 {name:"English",icon:"📚",desc:"Sounds, reading, writing and language",colour:"english"},
 {name:"Science",icon:"🔬",desc:"Nature, people, materials and discovery",colour:"science"}
];
const icons:Record<Subject,string>={Maths:"🧮",English:"📖",Science:"🧪"};

function FocusLesson({activity,subject,onBack,onComplete}:{activity:Activity;subject:Subject;onBack:()=>void;onComplete:()=>void}){
 const [choice,setChoice]=useState("");const [attempts,setAttempts]=useState(0);
 const [result,setResult]=useState<"correct"|"wrong"|null>(null);const [showSteps,setShowSteps]=useState(false);
 const correct=choice===activity.answer;
 function check(){if(!choice||result==="correct")return;if(correct){setResult("correct");onComplete();return;}const next=attempts+1;setAttempts(next);setResult("wrong");if(next>=3)setShowSteps(true);}
 function retry(){setChoice("");setResult(null);}
 function readAloud(){if(typeof window==="undefined"||!("speechSynthesis" in window))return;window.speechSynthesis.cancel();const words=new SpeechSynthesisUtterance(`${activity.title}. ${activity.objective}. ${activity.tip}. ${activity.prompt}`);words.lang="en-ZA";words.rate=0.88;window.speechSynthesis.speak(words);}
 return <main className="topic-focus-world">
  <header className="focus-topbar"><button className="focus-back" onClick={onBack}>← All topics</button><Link className="grade-brand" href="/"><span>✦</span><b>LuminaLearn</b></Link><span className="focus-subject">{icons[subject]} {subject}</span></header>
  <section className="focus-stage">
   <div className="focus-heading"><span className="eyebrow">🌟 YOUR LEARNING MOMENT</span><h1>{activity.title}</h1><p>{activity.objective}</p><span className="focus-badge">{activity.badge}</span><button className="read-aloud-button" onClick={readAloud}>🔊 Read this lesson aloud</button></div>
   <div className="focus-lesson-panel">
    <div className="focus-lesson-illustration">{icons[subject]}<span>✦</span><small>LET'S LEARN TOGETHER</small></div>
    <div className="focus-content">
     <section className="focus-explain"><span>💡 FIRST, LET'S LEARN</span><p>{activity.tip}</p>{activity.curriculum&&<div className="curriculum-reference"><b>📘 SCHOOL CURRICULUM LINK</b><span>{activity.curriculum}</span><small>{activity.term}</small></div>}</section>{activity.workedExample&&<section className="worked-example"><span>🧮 WATCH THE METHOD</span><h3>Let’s work it out together</h3><ol>{activity.workedExample.map((step,i)=><li key={i}>{step}</li>)}</ol></section>}
     <section className="focus-practice"><span>✋ TRY IT IN REAL LIFE</span><p>{activity.tryIt}</p></section>
     <section className="focus-question"><span>🎯 YOUR TURN!</span><h2>{activity.prompt}</h2>
      <div className="focus-options">{activity.options.map((option,i)=><button key={option} onClick={()=>{setChoice(option);if(result==="wrong")setResult(null);}} disabled={result==="correct"} className={choice===option?"picked":""}><b>{String.fromCharCode(65+i)}</b>{option}</button>)}</div>
      <div className="focus-actions"><button className="button-primary" onClick={check} disabled={!choice||result==="correct"}>Check my answer ✓</button>{result==="wrong"&&<button className="button-soft" onClick={retry}>Try again ↻</button>}</div>
      {result==="correct"&&<div className="focus-feedback success"><b>🌟 AMAZING! YOU DID IT!</b><p>{activity.tip}</p><button className="button-primary" onClick={onBack}>Choose another topic →</button></div>}
      {result==="wrong"&&<div className="focus-feedback gentle"><b>💛 Good try, little explorer!</b><p>{attempts<3?"That is not quite right yet. Try again — you have "+(3-attempts)+" "+(3-attempts===1?"try":"tries")+" before Lumi and Teddy show you the steps.":"Let's work through it together."}</p></div>}
      {showSteps&&<div className="step-by-step focus-steps"><h3>🪄 Let's solve it step by step</h3><ol><li><b>Read the question again.</b><span>Look for the important words, numbers or clues.</span></li><li><b>Try the activity.</b><span>{activity.tryIt}</span></li><li><b>Remember the learning clue.</b><span>{activity.tip}</span></li><li><b>Compare your choices.</b><span>Choose the answer that matches what you worked out. You can do it!</span></li></ol><button className="button-soft" onClick={retry}>I understand — try again</button></div>}
     </section>
    </div>
   </div>
   <div className="focus-encouragement">💜 Take your time. You are learning something wonderful!</div>
  </section>
 </main>;
}

export default function GradeLearningPage(){
 const [completedKeys,setCompletedKeys]=useState<string[]>([]);
 const [trialMode,setTrialMode]=useState<boolean|null>(null);
 useEffect(()=>{try{setCompletedKeys(JSON.parse(localStorage.getItem("luminalearn-completed-topics")||"[]"));}catch{setCompletedKeys([]);}setTrialMode(new URLSearchParams(window.location.search).get("trial")==="1");},[]);
 const params=useParams<{grade:string}>();
 const gradeIndex=grades.findIndex(g=>g.toLowerCase().replace(" ","-")===params.grade);
 const grade=grades[gradeIndex]||"Grade 1";
 const [subject,setSubject]=useState<Subject>("Maths");
 const [selected,setSelected]=useState<{subject:Subject;activity:Activity}|null>(null);
 const topics=useMemo(()=>subjects.map(s=>({...s,lessons:[...activities[s.name].slice((gradeIndex<0?1:gradeIndex)*4,((gradeIndex<0?1:gradeIndex)*4)+4),...(s.name==="Maths"&&gradeIndex>=4&&divisionByGrade[gradeIndex]?[divisionByGrade[gradeIndex]]:[])]})),[gradeIndex]);
 function topicKey(s:Subject,a:Activity){return `${grade}|${s}|${a.title}`;}
 function markCompleted(){if(!selected)return;const key=topicKey(selected.subject,selected.activity);setCompletedKeys(old=>{if(old.includes(key))return old;const next=[...old,key];localStorage.setItem("luminalearn-completed-topics",JSON.stringify(next));return next;});}
 if(trialMode===null)return <main className="trial-loading">Preparing your learning adventure…</main>;
 if(selected)return <FocusLesson activity={selected.activity} subject={selected.subject} onBack={()=>setSelected(null)} onComplete={markCompleted}/>;
 const active=topics.find(s=>s.name===subject)!;
 const visibleLessons=trialMode?active.lessons.slice(0,2):active.lessons;
 const lockedCount=trialMode?Math.max(0,active.lessons.length-visibleLessons.length):0;
 return <main className="grade-world topic-picker-world">
  <header className="grade-topbar"><Link className="grade-brand" href="/"><span>✦</span><b>LuminaLearn</b></Link><Link href="/#learn" className="grade-back">← All grades</Link></header>
  {trialMode&&<div className="trial-mode-banner"><span>🌼</span><div><b>Parent preview mode</b>You can try two sample topics in each subject. The other topics are shown as examples of the wider learning library.</div></div>}
  <section className="topic-picker-hero"><div><span className="eyebrow">🌈 YOUR LEARNING WORLD</span><h1>{grade} <em>topic explorer!</em></h1><p>Choose a subject, then pick one topic. Each topic opens on its own big screen so you can focus and learn step by step.</p></div><div className="topic-picker-star">★<small>LUMI</small></div></section>
  <div className="topic-subject-tabs" aria-label="Choose a subject">{subjects.map(s=><button key={s.name} onClick={()=>setSubject(s.name)} className={subject===s.name?"active "+s.colour:s.colour}><span>{s.icon}</span><b>{s.name}</b><small>{s.desc}</small><i>{subject===s.name?"✓":"→"}</i></button>)}</div>
  <section className="topic-selection-section"><div className="topic-section-heading"><div><span className="eyebrow">📚 {grade.toUpperCase()} · {subject.toUpperCase()}</span><h2>Choose your {subject} topic</h2><p>Pick one learning adventure to begin.</p><div className="topic-progress-line"><span style={{width:`${active.lessons.length?Math.round(active.lessons.filter(a=>completedKeys.includes(topicKey(subject,a))).length/active.lessons.length*100):0}%`}}/></div><small className="topic-progress-label">{visibleLessons.filter(a=>completedKeys.includes(topicKey(subject,a))).length} of {visibleLessons.length} preview topics completed</small></div><span className="topic-count">{trialMode?visibleLessons.length+" FREE TOPICS":active.lessons.length+" TOPICS"}</span></div>
   <div className="topic-cards">{active.lessons.map((activity,i)=>{const locked=trialMode&&i>=2;return <button className={"topic-card "+active.colour+(completedKeys.includes(topicKey(subject,activity))?" topic-completed":"")+(locked?" topic-locked":"")} key={activity.title} disabled={!!locked} onClick={()=>!locked&&setSelected({subject,activity})}><span className="topic-card-icon">{locked?"🔒":completedKeys.includes(topicKey(subject,activity))?"✓":icons[subject]}</span><span className="topic-card-copy"><small>{locked?"FULL ACCESS": "TOPIC "+(i+1)+(completedKeys.includes(topicKey(subject,activity))?" · COMPLETED":"")}</small><b>{locked?"More learning adventures":activity.title}</b><em>{locked?"Unlock the full topic library to explore more lessons and practice activities.":activity.objective}</em>{!locked&&activity.curriculum&&<strong className="atp-chip">DBE ATP ALIGNED</strong>}</span><span className="topic-card-arrow">{locked?"Full access required":completedKeys.includes(topicKey(subject,activity))?"Practise again ↻":"Start learning →"}</span></button>})}</div>
  </section>
  <section className="topic-picker-footer"><span>🧸</span><div><b>Lumi and Teddy Tumi are cheering you on!</b><p>Remember, you can take your time and try as many times as you need.</p></div><Link href="/#learn" className="button-soft">Choose another grade</Link></section>
  <footer className="grade-footer">© {new Date().getFullYear()} LuminaLearn · Powered by Zenithora Elevate Partners</footer>
 </main>;
}
