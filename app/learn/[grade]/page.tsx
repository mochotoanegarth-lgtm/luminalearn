"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { activities, divisionByGrade, type Subject, type Activity } from "../../curriculum";
import { getTopicStages, type TopicStages, type StageName } from "../../staged-questions";
import Lumi from "../../components/Lumi";
import VideoLesson from "../../components/VideoLesson";
import { videoLessons } from "../../video-lessons";
import GradeRMaths from "../grade-r/GradeRMaths";
import GradeRLanguage from "../grade-r/GradeRLanguage";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const grades=["Grade R","Grade 1","Grade 2","Grade 3","Grade 4","Grade 5","Grade 6","Grade 7"];
const subjects:{name:Subject;icon:string;desc:string;colour:string}[]=[
 {name:"Maths",icon:"🔢",desc:"Numbers, patterns and problem-solving",colour:"maths"},
 {name:"English",icon:"📚",desc:"Sounds, reading, writing and language",colour:"english"},
 {name:"Science",icon:"🔬",desc:"Nature, people, materials and discovery",colour:"science"}
];
const icons:Record<Subject,string>={Maths:"🧮",English:"📖",Science:"🧪"};



const praiseMessages=["Brilliant thinking!","You are shining bright!","Super work, superstar!","You did it! Keep growing!","Fantastic effort!","Your brain is getting stronger!"];
function StarBurst({active}:{active:boolean}){
 const reduce=useReducedMotion();
 if(!active)return null;
 return <div className="lesson-star-burst" aria-hidden="true">{Array.from({length:14},(_,i)=><motion.span key={i} initial={{opacity:0,scale:0,y:0,x:0,rotate:0}} animate={{opacity:[0,1,0],scale:[.3,1.2,.6],y:-(48+(i%4)*17),x:Math.cos(i*Math.PI/7)*(55+(i%3)*15),rotate:(i%2?1:-1)*130}} transition={{duration:reduce?.01:.9,delay:i*.012,ease:"easeOut"}}>{i%3===0?"✨":"⭐"}</motion.span>)}</div>;
}
function LessonPath({progress,stars}:{progress:number;stars:number}){
 return <div className="lesson-path" aria-label={`Lesson progress ${progress} percent, ${stars} stars earned`}><div className="lesson-path-track"><motion.div className="lesson-path-fill" initial={false} animate={{width:`${progress}%`}} transition={{duration:.45}}/><span className="lesson-path-star start">⭐</span><span className="lesson-path-star middle">⭐</span><span className="lesson-path-star end">⭐</span></div><small>{stars} {stars===1?"star":"stars"} earned</small></div>;
}

function TeddyTumi(){return <svg className="teddy-tumi-art" viewBox="0 0 220 220" role="img" aria-label="Smiling Teddy Tumi"><circle cx="54" cy="54" r="34" fill="#A96543"/><circle cx="166" cy="54" r="34" fill="#A96543"/><ellipse cx="110" cy="137" rx="76" ry="78" fill="#B97850"/><ellipse cx="110" cy="88" rx="72" ry="67" fill="#D99B68"/><ellipse cx="110" cy="113" rx="39" ry="29" fill="#F3C49C"/><ellipse cx="83" cy="88" rx="7" ry="9" fill="#39251F"/><ellipse cx="137" cy="88" rx="7" ry="9" fill="#39251F"/><ellipse cx="110" cy="105" rx="10" ry="7" fill="#56352D"/><path d="M110 112 Q99 128 88 116 M110 112 Q121 128 132 116" fill="none" stroke="#704334" strokeWidth="4" strokeLinecap="round"/></svg>}
function AppleCountingScene(){return <div className="apple-counting-scene" role="img" aria-label="Three illustrated apples"><svg viewBox="0 0 360 130"><defs><linearGradient id="appleRed" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FF927D"/><stop offset="1" stopColor="#E43F55"/></linearGradient></defs>{[55,180,305].map((x,i)=><g key={x}><path d={"M"+x+" 37 Q"+(x-8)+" 18 "+(x+1)+" 8"} fill="none" stroke="#75503A" strokeWidth="5" strokeLinecap="round"/><path d={"M"+(x+1)+" 18 Q"+(x+18)+" 1 "+(x+31)+" 13 Q"+(x+18)+" 31 "+(x+1)+" 25"} fill="#70B77B"/><path d={"M"+x+" 32 C"+(x-30)+" 12 "+(x-49)+" 39 "+(x-43)+" 73 C"+(x-38)+" 106 "+(x-18)+" 116 "+x+" 107 C"+(x+18)+" 116 "+(x+39)+" 106 "+(x+43)+" 73 C"+(x+49)+" 39 "+(x+30)+" 12 "+x+" 32Z"} fill="url(#appleRed)"/><ellipse cx={x-16} cy="55" rx="7" ry="15" fill="white" opacity=".3"/><text x={x} y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7B7180">{i+1}</text></g>)}</svg></div>}
function ShapeCountingScene(){return <div className="shape-counting-scene" role="img" aria-label="Circle, triangle, square and rectangle"><svg viewBox="0 0 360 140"><circle cx="48" cy="62" r="34" fill="#FFB84D" stroke="#E99A28" strokeWidth="4"/><path d="M137 23 L178 99 L96 99Z" fill="#79C8B4" stroke="#4DAA93" strokeWidth="4" strokeLinejoin="round"/><rect x="204" y="28" width="68" height="68" rx="9" fill="#A78BFA" stroke="#8066D7" strokeWidth="4"/><rect x="294" y="40" width="58" height="58" rx="9" fill="#F48DB5" stroke="#D96B98" strokeWidth="4"/><g fill="#625B78" fontSize="10" fontWeight="700" textAnchor="middle"><text x="48" y="128">CIRCLE</text><text x="137" y="128">TRIANGLE</text><text x="238" y="115">SQUARE</text><text x="323" y="115">RECTANGLE</text></g></svg></div>}

function StagedFocusLesson({activity,subject,stages,gradeIndex,onBack,onComplete}:{activity:Activity;subject:Subject;stages:TopicStages;gradeIndex:number;onBack:()=>void;onComplete:()=>void}){
 const names:StageName[]=["Easy","Medium","Hard"];
 const [stage,setStage]=useState<StageName|null>(null);
 const [index,setIndex]=useState(0);
 const [choice,setChoice]=useState("");
 const [done,setDone]=useState<StageName[]>([]);
 const [wrong,setWrong]=useState(false);
 const [answered,setAnswered]=useState(false);
 const [stars,setStars]=useState(0);const [praise,setPraise]=useState(0);const [burst,setBurst]=useState(false);const [celebrating,setCelebrating]=useState(false);
 const questions=stage?stages[stage]:[];
 const question=questions[index];
 function chooseStage(name:StageName){if(names.indexOf(name)>done.length)return;setStage(name);setIndex(0);setChoice("");setWrong(false);setAnswered(false);}
 function check(){if(!question||!choice||answered)return;if(choice!==question.answer){setWrong(true);return;}setWrong(false);setAnswered(true);setStars(v=>v+1);setPraise(v=>v+1);setBurst(true);window.setTimeout(()=>setBurst(false),950);}
 function nextQuestion(){if(!answered||!stage)return;if(index<questions.length-1){setIndex(v=>v+1);setChoice("");setWrong(false);setAnswered(false);return;}const next=[...done,stage];setDone(next);setStage(null);setIndex(0);setChoice("");setWrong(false);setAnswered(false);if(next.length===3){onComplete();setCelebrating(true);}}
 function readQuestion(){if(typeof window==="undefined"||!("speechSynthesis" in window))return;window.speechSynthesis.cancel();const words=new SpeechSynthesisUtterance(question?.prompt||"");words.lang="en-ZA";words.rate=.88;window.speechSynthesis.speak(words);}
 return <main className="topic-focus-world">
  <header className="focus-topbar"><button className="focus-back" onClick={onBack}>← All topics</button><Link className="grade-brand" href="/"><span>✦</span><b>LuminaLearn</b></Link><span className="focus-subject">{icons[subject]} {subject}</span></header>
  <section className="focus-stage">
   <div className="focus-heading"><span className="eyebrow">🌟 YOUR LEARNING JOURNEY</span><h1>{activity.title}</h1><p>{activity.objective}</p><span className="focus-badge">30 QUESTIONS · 3 STAGES</span></div>
   <Lumi message="You have got this! Let’s take one question at a time." />
   {celebrating?<section className="lesson-finish-screen"><StarBurst active/><Lumi message="You did it! You are a learning superstar!" celebrate/><div className="lesson-finish-badge">🏅</div><span className="eyebrow">ALL THREE STAGES COMPLETE</span><h1>AMAZING WORK!</h1><p>You finished {activity.title}.</p><strong className="lesson-stars-earned">⭐ {stars} STARS EARNED ⭐</strong><button className="button-primary lesson-next-button" onClick={onBack}>Next Lesson →</button></section>:!stage?<><div className="stage-path-cards">{names.map((name,i)=>{const locked=i>done.length;return <button key={name} disabled={locked} onClick={()=>chooseStage(name)} className={"stage-path-card stage-"+name.toLowerCase()+(done.includes(name)?" stage-done":"")}><span>{done.includes(name)?"✓":i+1}</span><b>{name}</b><small>{i===0?"Build your confidence":i===1?"Use what you have learned":"Show what you have mastered"}</small><em>{done.includes(name)?"Completed":locked?"Complete the previous stage first":"10 questions"}</em></button>})}</div><div className="focus-teddy-cheer"><TeddyTumi/><span><b>Teddy Tumi says:</b> Take it one step at a time. You can do it!</span></div></>:<div className="stage-question-panel">
    <LessonPath progress={Math.round((done.reduce((n,name)=>n+stages[name].length,0)+index+(answered?1:0))/30*100)} stars={stars}/>
    <VideoLesson config={videoLessons[activity.title]} onTryIt={()=>document.getElementById("lesson-quiz")?.scrollIntoView({behavior:"smooth",block:"center"})}/>
    <div className="stage-question-top"><button className="focus-back" onClick={()=>setStage(null)}>← Stages</button><b>{stage} stage</b><span>Question {index+1} of 10</span></div>
    <section className="focus-explain"><span>💡 LEARNING CLUE</span><p>{question.tip}</p></section>
    <motion.section id="lesson-quiz" className="focus-question" animate={wrong?{x:[0,-8,8,-6,6,0]}:{x:0}} transition={{duration:.38}}><span>🎯 YOUR TURN!</span><h2>{question.prompt}</h2>{gradeIndex<=3&&<button className="question-speaker" onClick={readQuestion}>🔊 Listen to the question</button>}<StarBurst active={burst}/><AnimatePresence>{answered&&<motion.div className="star-earned-float" initial={{opacity:0,y:12,scale:.7}} animate={{opacity:1,y:-30,scale:1.1}} exit={{opacity:0,y:-55}} transition={{duration:.8}}>+1 Star ⭐</motion.div>}</AnimatePresence><div className="focus-options">{question.options.map((option,i)=><button key={option} onClick={()=>{if(!answered){setChoice(option);setWrong(false);}}} disabled={answered} className={choice===option?"picked":""}><b>{String.fromCharCode(65+i)}</b>{option}</button>)}</div><div className="focus-actions">{!answered?<button className="button-primary" onClick={check} disabled={!choice}>Check my answer ✓</button>:<button className="button-primary" onClick={nextQuestion}>{index===questions.length-1?"Complete stage ✓":"Next question →"}</button>}</div>{wrong&&<div className="focus-feedback gentle"><b>💛 Good try!</b><p>Think about the learning clue and try another answer.</p></div>}{answered&&<div className="focus-feedback success"><Lumi message={praiseMessages[(praise-1)%praiseMessages.length]} celebrate compact/><b>🌟 {praiseMessages[(praise-1)%praiseMessages.length].toUpperCase()}</b><p>You got it right. Click {index===questions.length-1?"Complete stage":"Next question"} when you are ready.</p></div>}{wrong&&<Lumi message="Almost! Try again 💛" compact/>}</motion.section>
   </div>}
   <div className="focus-encouragement">💜 {done.length} of 3 stages completed. Keep going, little explorer!</div>
  </section>
 </main>;
}

function FocusLesson({activity,subject,gradeIndex,onBack,onComplete}:{activity:Activity;subject:Subject;gradeIndex:number;onBack:()=>void;onComplete:()=>void}){
 const staged=getTopicStages(activity,subject);
 const [choice,setChoice]=useState("");const [attempts,setAttempts]=useState(0);
 const [result,setResult]=useState<"correct"|"wrong"|null>(null);const [showSteps,setShowSteps]=useState(false);
 const [stars,setStars]=useState(0);const [praise,setPraise]=useState(0);const [burst,setBurst]=useState(false);
 const correct=choice===activity.answer;
 function check(){if(!choice||result==="correct")return;if(correct){setResult("correct");setStars(v=>v+1);setPraise(v=>v+1);setBurst(true);window.setTimeout(()=>setBurst(false),950);onComplete();return;}const next=attempts+1;setAttempts(next);setResult("wrong");if(next>=3)setShowSteps(true);}
 function retry(){setChoice("");setResult(null);}
 function readAloud(){if(typeof window==="undefined"||!("speechSynthesis" in window))return;window.speechSynthesis.cancel();const words=new SpeechSynthesisUtterance(activity.prompt);words.lang="en-ZA";words.rate=0.88;window.speechSynthesis.speak(words);}
 if(staged)return <StagedFocusLesson activity={activity} subject={subject} stages={staged} gradeIndex={gradeIndex} onBack={onBack} onComplete={onComplete}/>;
 return <main className="topic-focus-world">
  <header className="focus-topbar"><button className="focus-back" onClick={onBack}>← All topics</button><Link className="grade-brand" href="/"><span>✦</span><b>LuminaLearn</b></Link><span className="focus-subject">{icons[subject]} {subject}</span></header>
  <section className="focus-stage">
   <div className="focus-heading"><span className="eyebrow">🌟 YOUR LEARNING MOMENT</span><h1>{activity.title}</h1><p>{activity.objective}</p><span className="focus-badge">{activity.badge}</span><button className="read-aloud-button" onClick={readAloud}>🔊 Read this lesson aloud</button></div>
   <Lumi message="Let’s learn together! Take your time and have a go." />
   <LessonPath progress={result==="correct"?100:0} stars={stars}/>
   <VideoLesson config={videoLessons[activity.title]} onTryIt={()=>document.getElementById("lesson-quiz")?.scrollIntoView({behavior:"smooth",block:"center"})}/>
   <motion.div className="focus-lesson-panel" animate={result==="wrong"?{x:[0,-8,8,-6,6,0]}:{x:0}} transition={{duration:.38}}>
    <StarBurst active={burst}/><AnimatePresence>{result==="correct"&&<motion.div className="star-earned-float" initial={{opacity:0,y:12,scale:.7}} animate={{opacity:1,y:-30,scale:1.1}} exit={{opacity:0,y:-55}}>+1 Star ⭐</motion.div>}</AnimatePresence>
    <div className="focus-lesson-illustration">{activity.title.toLowerCase().includes("count")||activity.title.toLowerCase().includes("number matching")?<AppleCountingScene/>:activity.title.toLowerCase().includes("shape")?<ShapeCountingScene/>:<><span className="focus-subject-icon">{icons[subject]}</span><TeddyTumi/><small>LET'S LEARN TOGETHER</small></>}</div>
    <div className="focus-content">
     <div className="focus-teddy-cheer"><TeddyTumi/><span><b>Teddy Tumi says:</b> You can do it! Let's learn together.</span></div><section className="focus-explain"><span>💡 FIRST, LET'S LEARN</span><p>{activity.tip}</p>{activity.curriculum&&<div className="curriculum-reference"><b>📘 SCHOOL CURRICULUM LINK</b><span>{activity.curriculum}</span><small>{activity.term}</small></div>}</section>{activity.workedExample&&<section className="worked-example"><span>🧮 WATCH THE METHOD</span><h3>Let’s work it out together</h3><ol>{activity.workedExample.map((step,i)=><li key={i}>{step}</li>)}</ol></section>}
     <section className="focus-practice"><span>✋ TRY IT IN REAL LIFE</span><p>{activity.tryIt}</p></section>
     <section id="lesson-quiz" className="focus-question"><span>🎯 YOUR TURN!</span><h2>{activity.prompt}</h2>{gradeIndex<=3&&<button className="question-speaker" onClick={readAloud}>🔊 Listen to the question</button>}
      <div className="focus-options">{activity.options.map((option,i)=><button key={option} onClick={()=>{setChoice(option);if(result==="wrong")setResult(null);}} disabled={result==="correct"} className={choice===option?"picked":""}><b>{String.fromCharCode(65+i)}</b>{option}</button>)}</div>
      <div className="focus-actions"><button className="button-primary" onClick={check} disabled={!choice||result==="correct"}>Check my answer ✓</button>{result==="wrong"&&<button className="button-soft" onClick={retry}>Try again ↻</button>}</div>
      {result==="correct"&&<div className="focus-finish-card"><StarBurst active={burst}/><Lumi message={praiseMessages[(praise-1)%praiseMessages.length]} celebrate compact/><div className="lesson-finish-badge">🏅</div><b>🌟 {praiseMessages[(praise-1)%praiseMessages.length].toUpperCase()}</b><p>{activity.tip}</p><strong className="lesson-stars-earned">⭐ {stars} STAR EARNED ⭐</strong><button className="button-primary lesson-next-button" onClick={onBack}>Next Lesson →</button></div>}
      {result==="wrong"&&<div className="focus-feedback gentle"><Lumi message="Almost! Try again 💛" compact/><b>💛 Good try, little explorer!</b><p>{attempts<3?"That is not quite right yet. Try again — you have "+(3-attempts)+" "+(3-attempts===1?"try":"tries")+" before Lumi and Teddy show you the steps.":"Let's work through it together."}</p></div>}
      {showSteps&&<div className="step-by-step focus-steps"><h3>🪄 Let's solve it step by step</h3><ol><li><b>Read the question again.</b><span>Look for the important words, numbers or clues.</span></li><li><b>Try the activity.</b><span>{activity.tryIt}</span></li><li><b>Remember the learning clue.</b><span>{activity.tip}</span></li><li><b>Compare your choices.</b><span>Choose the answer that matches what you worked out. You can do it!</span></li></ol><button className="button-soft" onClick={retry}>I understand — try again</button></div>}
     </section>
    </div>
   </motion.div>
   <div className="focus-encouragement">💜 Take your time. You are learning something wonderful!</div>
  </section>
 </main>;
}

export default function GradeLearningPage(){
 const [completedKeys,setCompletedKeys]=useState<string[]>([]);
 const [trialMode,setTrialMode]=useState<boolean|null>(null);
 useEffect(()=>{try{setCompletedKeys(JSON.parse(localStorage.getItem("luminalearn-completed-topics")||"[]"));}catch{setCompletedKeys([]);}setTrialMode(new URLSearchParams(window.location.search).get("trial")==="1");const requestedSubject=new URLSearchParams(window.location.search).get("subject");if(window.location.pathname==="/learn/grade-r"&&(requestedSubject==="English"||requestedSubject==="Science"))setSubject(requestedSubject);},[]);
 const params=useParams<{grade:string}>();
 const gradeIndex=grades.findIndex(g=>g.toLowerCase().replace(" ","-")===params.grade);
 const grade=grades[gradeIndex]||"Grade 1";
 const [subject,setSubject]=useState<Subject>("Maths");
 const [selected,setSelected]=useState<{subject:Subject;activity:Activity}|null>(null);
 const topics=useMemo(()=>subjects.map(s=>({...s,lessons:[...activities[s.name].slice((gradeIndex<0?1:gradeIndex)*4,((gradeIndex<0?1:gradeIndex)*4)+4),...(s.name==="Maths"&&gradeIndex>=4&&divisionByGrade[gradeIndex]?[divisionByGrade[gradeIndex]]:[])]})),[gradeIndex]);
 function topicKey(s:Subject,a:Activity){return `${grade}|${s}|${a.title}`;}
 function markCompleted(){if(!selected)return;const key=topicKey(selected.subject,selected.activity);setCompletedKeys(old=>{if(old.includes(key))return old;const next=[...old,key];localStorage.setItem("luminalearn-completed-topics",JSON.stringify(next));return next;});}
 if(trialMode===null)return <main className="trial-loading">Preparing your learning adventure…</main>;
 if(gradeIndex===0&&subject==="Maths"&&!trialMode)return <GradeRMaths/>;
 if(gradeIndex===0&&subject==="English"&&!trialMode)return <GradeRLanguage/>;
 if(selected)return <FocusLesson activity={selected.activity} subject={selected.subject} gradeIndex={gradeIndex} onBack={()=>setSelected(null)} onComplete={markCompleted}/>;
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
