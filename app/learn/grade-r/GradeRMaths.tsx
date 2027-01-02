"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gradeRMathsTopics, type GradeRChoice, type GradeRMathsTopic, type GradeRQuestion } from "../../../src/data/gradeR/maths";
import Lumi from "../../components/Lumi";
import Picture from "../../../src/components/Picture";

type SavedTopic = { completed: boolean; score: number; stars: number; updatedAt: string };
type SavedProgress = Record<string, SavedTopic>;
const STORAGE_KEY = "luminalearn-grade-r-maths-progress";

function shuffle<T,>(items:T[]):T[] {
  const copy=[...items];
  for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}
  return copy;
}
function speak(text:string) {
  if(typeof window==="undefined"||!("speechSynthesis" in window))return;
  window.speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(text);
  utterance.lang="en-ZA";utterance.rate=.82;utterance.pitch=1.05;
  window.speechSynthesis.speak(utterance);
}
function LumiNote({text}:{text:string}) {
  return <Lumi message={text} compact />;
}
function ChoiceButton({choice,index,selected,disabled,showLabel=true,onClick}:{choice:GradeRChoice;index:number;selected:boolean;disabled:boolean;showLabel?:boolean;onClick:()=>void}) {
  return <motion.button type="button" whileTap={{scale:.96,rotate:/🔺|🟦|🟪|⚪|🟠/.test(choice.picture)?12:0}} whileHover={{y:-3}} disabled={disabled} onClick={onClick} className={"gr-choice"+(selected?" selected":"")}>
    <span className="gr-choice-picture"><Picture name={choice.picture} label={choice.label} showLabel={showLabel} size={92}/></span>{showLabel&&<b>{choice.label}</b>}<small>{String.fromCharCode(65+index)}</small>
  </motion.button>;
}
function PositionLearnVisual(){return <div className="gr-position-learn-visual" role="img" aria-label="Left arrow on the left, right arrow on the right, up arrow at the top and down arrow at the bottom"><div className="gr-position-arrow-grid">{[["LEFT","M18 30H4m0 0 12-12M4 30l12 12"],["RIGHT","M4 30h14m0 0L6 18m12 12L6 42"],["UP","M30 46V4m0 0L18 16M30 4l12 12"],["DOWN","M30 4v42m0 0L18 34m12 12 12-12"]].map(([label,path])=><div className="gr-position-arrow" key={label}><svg viewBox="0 0 60 60" aria-hidden="true"><path d={path} fill="none" stroke="#5d4cc5" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/></svg><b>{label}</b></div>)}</div><div className="gr-position-hands"><div className="gr-position-hand">🤚 <span>L</span> LEFT HAND</div><div className="gr-position-hand">🤚 <span>R</span> RIGHT HAND</div></div></div>;}
function PositionQuestionScene({layout}:{layout:NonNullable<GradeRQuestion["positionLayout"]>}){const tx=layout.targetX,ty=layout.targetY,ox=layout.otherX,oy=layout.otherY;return <div className="gr-position-question-scene" role="img" aria-label={layout.axis==="relation"?layout.object+" "+layout.target+" "+layout.landmark:"Matching "+layout.object+" pictures: target at "+layout.target}><svg viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="50" y1="8" x2="50" y2="92" stroke="#dbe3f2" strokeDasharray="2 3"/><line x1="5" y1="50" x2="95" y2="50" stroke="#dbe3f2" strokeDasharray="2 3"/>{layout.axis==="relation"?(layout.target==="behind"?<><text x={tx} y={ty+6} textAnchor="middle" fontSize="18">{layout.object}</text><text x={ox} y={oy+6} textAnchor="middle" fontSize="22">{layout.landmark}</text></>:<><text x={ox} y={oy+6} textAnchor="middle" fontSize="22">{layout.landmark}</text><text x={tx} y={ty+6} textAnchor="middle" fontSize="18">{layout.object}</text></>):<><text x={tx} y={ty+7} textAnchor="middle" fontSize="18">{layout.object}</text><text x={ox} y={oy+7} textAnchor="middle" fontSize="18">{layout.object}</text></>}</svg></div>;}
function CountingPicture({question,onCount,counted}:{question:GradeRQuestion;onCount:(index:number)=>void;counted:number[]}) {
  const reduce=useReducedMotion();
  return <div className="gr-counting-objects" aria-label="Tap each object to count it">
    {question.picture.map((pic,i)=><motion.button key={i} type="button" aria-label={`Count object ${i+1}`} onClick={()=>onCount(i)} initial={{opacity:0,scale:.35,y:18}} animate={{opacity:1,scale:counted.includes(i)?[1,1.22,1]:1,y:0}} transition={{delay:reduce?0:i*.16,duration:reduce?.01:.35,type:"spring"}} className={counted.includes(i)?"counted":""}><span className="gr-count-number-above">{counted.includes(i)?counted.indexOf(i)+1:""}</span><Picture name={pic} showLabel={false} size={88}/></motion.button>)}
    <span className="gr-count-number" aria-live="polite">{counted.length>0?counted.length:"Tap each one!"}</span>
  </div>;
}

export default function GradeRMaths() {
  const [saved,setSaved]=useState<SavedProgress>({});
  const [topic,setTopic]=useState<GradeRMathsTopic|null>(null);
  const [cardIndex,setCardIndex]=useState(0);
  const [questionIndex,setQuestionIndex]=useState(0);
  const [questionOrder,setQuestionOrder]=useState<GradeRQuestion[]>([]);
  const [choiceOrder,setChoiceOrder]=useState<GradeRChoice[]>([]);
  const [choice,setChoice]=useState<string|null>(null);
  const [answered,setAnswered]=useState(false);
  const [correct,setCorrect]=useState(false);
  const [score,setScore]=useState(0);
  const [stars,setStars]=useState(0);
  const [counted,setCounted]=useState<number[]>([]);
  const [finished,setFinished]=useState(false);
  const [showLearn,setShowLearn]=useState(true);
  const [wrongPulse,setWrongPulse]=useState(false);
  const reduce=useReducedMotion();

  useEffect(()=>{try{setSaved(JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}"));}catch{setSaved({});}},[]);
  const progressCount=Object.values(saved).filter(v=>v.completed).length;
  const currentQuestion=questionOrder[questionIndex];
  const card=topic?.learnCards[cardIndex];
  const progressPercent=topic?Math.round((questionIndex/20)*100):0;

  function persist(next:SavedProgress){setSaved(next);localStorage.setItem(STORAGE_KEY,JSON.stringify(next));}
  function openTopic(next:GradeRMathsTopic){
    setTopic(next);setCardIndex(0);setQuestionIndex(0);setQuestionOrder(shuffle(next.questions));setChoiceOrder([]);setChoice(null);setAnswered(false);setCorrect(false);setScore(0);setStars(0);setCounted([]);setFinished(false);setShowLearn(true);
  }
  useEffect(()=>{if(currentQuestion)setChoiceOrder(shuffle(currentQuestion.choices));},[currentQuestion]);
  function beginQuestions(){setShowLearn(false);setQuestionIndex(0);setChoice(null);setAnswered(false);setCounted([]);}
  function checkAnswer(){
    if(!currentQuestion||!choice||answered)return;
    const isCorrect=currentQuestion.choices.some(c=>(c.id===currentQuestion.answer||c.label===currentQuestion.answer)&&c.id===choice);
    setCorrect(isCorrect);setAnswered(true);
    if(isCorrect){setScore(v=>v+1);setStars(v=>v+1);}
    else {setWrongPulse(true);window.setTimeout(()=>setWrongPulse(false),450);}
  }
  function nextQuestion(){
    if(!topic||!answered)return;
    if(questionIndex===19){
      const finalScore=score;
      const next={...saved,[topic.id]:{completed:true,score:finalScore,stars,updatedAt:new Date().toISOString()}};
      persist(next);setFinished(true);return;
    }
    setQuestionIndex(v=>v+1);setChoice(null);setAnswered(false);setCorrect(false);setCounted([]);
  }
  function backToTopics(){setTopic(null);setFinished(false);if(typeof window!=="undefined")window.speechSynthesis?.cancel();}
  const skillText=useMemo(()=>topic?topic.capsFocus:"", [topic]);

  if(!topic)return <main className="gr-maths-world">
    <header className="gr-maths-header"><a href="/" className="gr-maths-brand">✦ LuminaLearn <small>GRADE R MATHS</small></a><span>🌈 Play, count and shine!</span><nav className="gr-subject-links"><a href="/learn/grade-r?subject=English">English</a><a href="/learn/grade-r?subject=Science">Science</a></nav></header>
    <section className="gr-maths-hero"><div><span className="gr-eyebrow">🌟 LITTLE EXPLORERS · AGE 5–6</span><h1>Maths is an <em>adventure!</em></h1><p>Let’s learn with Lumi. Choose a topic, explore the pictures and have fun with numbers.</p><LumiNote text="We can learn one little step at a time. Ready?" /></div><div className="gr-hero-art" aria-hidden="true"><motion.span animate={{y:[0,-10,0],rotate:[-5,5,-5]}} transition={{duration:3,repeat:Infinity}}>⭐</motion.span><span>🍎</span><span>⚽</span><span>🔺</span></div></section>
    <section className="gr-topic-area"><div className="gr-topic-heading"><div><span className="gr-eyebrow">YOUR LEARNING PATH</span><h2>Choose a maths lesson</h2><p>{gradeRMathsTopics.length} topics · 20 questions in every topic</p></div><div className="gr-progress-pill">⭐ {progressCount} / {gradeRMathsTopics.length} mastered</div></div>
      <div className="gr-topic-grid">{gradeRMathsTopics.map((item,i)=>{const result=saved[item.id];return <motion.button type="button" key={item.id} className={`gr-topic-card gr-${item.colour}`} onClick={()=>openTopic(item)} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:Math.min(i*.035,.4)}} whileHover={{y:-4}} whileTap={{scale:.98}}>
        <span className="gr-topic-icon">{item.icon}</span><span className="gr-topic-term">TERM {item.term}</span><h3>{item.title}</h3><p>{item.capsFocus}</p><span className="gr-topic-bottom">{result?.completed?`⭐ ${result.stars} stars · ${result.score}/20`:"20 questions · 3 learn cards"} <b>Start →</b></span>
      </motion.button>;})}</div>
    </section>
    <footer className="gr-maths-footer">LuminaLearn · Where Learning Shines Bright · Powered by Zenithora Elevate Partners</footer>
  </main>;

  if(finished)return <main className="gr-maths-world"><section className="gr-finish-card"><motion.div className="gr-finish-star" initial={{scale:0,rotate:-30}} animate={{scale:1,rotate:0}} transition={{type:"spring"}}>🏅</motion.div><LumiNote text="You did it! I am so proud of your hard work!" /><span className="gr-eyebrow">TOPIC COMPLETE</span><h1>Wonderful work!</h1><h2>{topic.title}</h2><div className="gr-result-stats"><div><b>{score}/20</b><span>Score</span></div><div><b>⭐ {stars}</b><span>Stars earned</span></div><div><b>{Math.round(score/20*100)}%</b><span>Correct</span></div></div><section className="gr-parent-summary"><b>🌱 Skill update for parents</b><p>{score>=16?`Your child can ${skillText.charAt(0).toLowerCase()+skillText.slice(1)}`:`Your child practised this skill: ${skillText} Try this topic again to build confidence.`}</p><small>CAPS learning focus · Suggested Term {topic.term} · Grade R Mathematics</small></section><button className="gr-primary-button" onClick={backToTopics}>Back to maths topics →</button></section></main>;

  return <main className="gr-maths-world gr-lesson-world">
    <header className="gr-maths-header"><button onClick={backToTopics} className="gr-back-button">← All topics</button><span className="gr-maths-brand">✦ Grade R Maths</span><span className="gr-stars-top">⭐ {stars}</span></header>
    <section className="gr-active-topic"><div className="gr-active-heading"><span className="gr-eyebrow">TERM {topic.term} · GRADE R</span><h1>{topic.icon} {topic.title}</h1><p>{topic.capsFocus}</p></div>
      {showLearn&&card?<section className="gr-learn-card"><div className="gr-learn-count">LEARN TOGETHER · {cardIndex+1} OF 3</div><LumiNote text="Watch, listen and learn with me!" /><motion.div key={cardIndex} className="gr-learn-picture" initial={{opacity:0,scale:.7,rotate:-5}} animate={{opacity:1,scale:1,rotate:0}} transition={{type:"spring",duration:.6}}>{topic.id==="position"&&card.picture==="POSITION_DIRECTIONS"?<PositionLearnVisual/>:<Picture name={card.picture} label={card.alt} size={150}/>}</motion.div><h2>{card.title}</h2><p>{card.sentence}</p><button className="gr-speaker-button" onClick={()=>speak(topic.id==="position"&&cardIndex===2?"Left. Right. Up. Down.":card.sentence)}>🔊 Listen to Lumi</button><div className="gr-learn-dots">{topic.learnCards.map((_,i)=><span key={i} className={i===cardIndex?"active":""}/>)}</div><button className="gr-primary-button" onClick={()=>cardIndex<2?setCardIndex(v=>v+1):beginQuestions()}>{cardIndex<2?"Next learning card →":"Now let’s play! 🎉"}</button></section>:<section className="gr-question-area">
        <div className="gr-question-progress"><div><b>Question {questionIndex+1} of 20</b><span>{currentQuestion?.difficulty}</span></div><div className="gr-progress-track"><motion.i initial={false} animate={{width:`${(questionIndex+(answered?1:0))/20*100}%`}}/></div></div>
        <AnimatePresence mode="wait"><motion.div key={currentQuestion?.id} className="gr-question-card" initial={{opacity:0,y:14}} animate={{opacity:1,x:wrongPulse?[0,-8,8,-5,5,0]:0,y:0}} exit={{opacity:0,y:-10}} transition={{duration:reduce?.01:.25}}>
          <LumiNote text={currentQuestion?.hint||"Let’s think together!"} /><h2>{currentQuestion?.prompt}</h2>{answered&&correct&&<div className="gr-correct-burst" aria-hidden="true">{Array.from({length:12},(_,i)=><motion.span key={i} initial={{opacity:0,scale:0,y:0,x:0}} animate={{opacity:[0,1,0],scale:[.3,1.2,.5],y:-(25+(i%4)*18),x:Math.cos(i*Math.PI/6)*(40+(i%3)*14),rotate:i%2?90:-90}} transition={{duration:reduce?.01:.8,delay:i*.015}}>⭐</motion.span>)}</div>}
          {currentQuestion?.type==="count"?<CountingPicture question={currentQuestion} counted={counted} onCount={i=>setCounted(old=>old.includes(i)?old:[...old,i])}/>:currentQuestion?.positionLayout?<PositionQuestionScene layout={currentQuestion.positionLayout}/>:<div className="gr-question-picture">{currentQuestion?.picture.map((p,i)=><motion.span key={i} initial={{opacity:0,scale:.3}} animate={{opacity:1,scale:1,rotate:currentQuestion?.type==="find-shape"?[0,8,-8,0]:0}} transition={{delay:i*.12,type:"spring"}}><Picture name={p} showLabel={false} size={88}/></motion.span>)}</div>}
          <div className="gr-choice-grid">{choiceOrder.map((option,i)=><ChoiceButton key={option.id} choice={option} index={i} selected={choice===option.id} disabled={answered} showLabel={topic.id!=="colours-around-me"&&currentQuestion?.type!=="find-shape"} onClick={()=>setChoice(option.id)}/>)}</div>
          {answered?<div className={correct?"gr-answer-feedback good":"gr-answer-feedback gentle"}><b>{correct?"🌟 Brilliant! You are shining bright!":"💛 Try again, you can do it!"}</b><p>{correct?"You found the answer. Let’s keep going!":"Look at the pictures and clue. You can learn from every try."}</p>{correct?<button className="gr-primary-button" onClick={nextQuestion}>{questionIndex===19?"See my results →":"Next question →"}</button>:<button className="gr-primary-button" onClick={()=>{setChoice(null);setAnswered(false);setCorrect(false);}}>Try again ↻</button>}</div>:<button className="gr-primary-button" disabled={!choice} onClick={checkAnswer}>Check my answer ✓</button>}
        </motion.div></AnimatePresence>
        <div className="gr-mini-stars" aria-label={`${stars} stars earned`}>{"⭐".repeat(Math.min(stars,20))}</div>
      </section>}
    </section>
  </main>;
}
