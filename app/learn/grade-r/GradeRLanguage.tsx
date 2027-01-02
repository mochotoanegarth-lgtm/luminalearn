"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Lumi from "../../components/Lumi";
import { gradeRLanguageTopics, type GradeRLanguageChoice, type GradeRLanguageQuestion, type GradeRLanguageTopic } from "../../../src/data/gradeR/language";

type SavedTopic={completed:boolean;score:number;stars:number;updatedAt:string};
type SavedProgress=Record<string,SavedTopic>;
const STORAGE_KEY="luminalearn-grade-r-language-progress";
function shuffle<T,>(items:T[]):T[]{const copy=[...items];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;}
function speak(text:string,onStart?:()=>void,onEnd?:()=>void){
 if(typeof window==="undefined"||!("speechSynthesis" in window))return;
 window.speechSynthesis.cancel();
 const utterance=new SpeechSynthesisUtterance(text);utterance.lang="en-ZA";utterance.rate=.78;utterance.pitch=1.08;
 utterance.onstart=()=>onStart?.();utterance.onend=()=>onEnd?.();utterance.onerror=()=>onEnd?.();
 window.speechSynthesis.speak(utterance);
}
function LumiNote({text}:{text:string}){return <Lumi message={text} compact/>;}
function SoundButton({text,label="Listen to Lumi"}:{text:string;label?:string}){
 const [active,setActive]=useState(false);
 return <button type="button" className={"gr-speaker-button gr-language-speaker"+(active?" is-speaking":"")} aria-label={label} onClick={()=>speak(text,()=>setActive(true),()=>setActive(false))}>
  <span aria-hidden="true" className="gr-sound-wave"><i/><i/><i/><i/><i/></span> 🔊 {label}
 </button>;
}
function LetterDots({letter}:{letter:string}){
 const [step,setStep]=useState(0);
 const dots=[{x:22,y:18},{x:70,y:18},{x:46,y:50},{x:22,y:82},{x:70,y:82}];
 const reduce=useReducedMotion();
 return <div className="gr-trace-card"><div className="gr-trace-letter" aria-hidden="true">{letter}</div><div className="gr-trace-dots" aria-label={`Tap the five dots in order to trace ${letter}`}>{dots.map((dot,i)=><motion.button key={i} type="button" style={{left:dot.x+"%",top:dot.y+"%"}} className={i<step?"done":""} whileTap={{scale:.85}} animate={i===step?{scale:reduce?1:[1,1.18,1],y:reduce?0:[0,-4,0]}:{scale:1}} transition={{repeat:i===step&&!reduce?Infinity:0,duration:.8}} onClick={()=>{if(i===step)setStep(v=>v+1);else if(i===0)setStep(1);}}>{i<step?"✓":i+1}</motion.button>)}</div><small>{step===5?"🌟 Lovely tracing!":`Tap dot ${Math.min(step+1,5)} next · ${step}/5 complete`}</small><button type="button" className="gr-trace-reset" onClick={()=>setStep(0)}>Try again ↻</button></div>;
}
function ChoiceButton({choice,index,selected,disabled,onClick}:{choice:GradeRLanguageChoice;index:number;selected:boolean;disabled:boolean;onClick:()=>void}){
 return <motion.button type="button" whileTap={{scale:.95}} whileHover={{y:-3}} disabled={disabled} onClick={onClick} className={"gr-choice"+(selected?" selected":"")}><span className="gr-choice-picture">{choice.picture}</span><b>{choice.label}</b><small>{String.fromCharCode(65+index)}</small></motion.button>;
}
export default function GradeRLanguage(){
 const [saved,setSaved]=useState<SavedProgress>({});
 const [topic,setTopic]=useState<GradeRLanguageTopic|null>(null);
 const [cardIndex,setCardIndex]=useState(0);
 const [questionIndex,setQuestionIndex]=useState(0);
 const [questionOrder,setQuestionOrder]=useState<GradeRLanguageQuestion[]>([]);
 const [choiceOrder,setChoiceOrder]=useState<GradeRLanguageChoice[]>([]);
 const [choice,setChoice]=useState<string|null>(null);
 const [answered,setAnswered]=useState(false);
 const [correct,setCorrect]=useState(false);
 const [score,setScore]=useState(0);
 const [stars,setStars]=useState(0);
 const [finished,setFinished]=useState(false);
 const [showLearn,setShowLearn]=useState(true);
 const [wrongPulse,setWrongPulse]=useState(false);
 const reduce=useReducedMotion();
 useEffect(()=>{try{setSaved(JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}"));}catch{setSaved({});}},[]);
 const progressCount=Object.values(saved).filter(v=>v.completed).length;
 const currentQuestion=questionOrder[questionIndex];
 const card=topic?.learnCards[cardIndex];
 const progressPercent=topic?Math.round(((questionIndex+(answered?1:0))/20)*100):0;
 function persist(next:SavedProgress){setSaved(next);localStorage.setItem(STORAGE_KEY,JSON.stringify(next));}
 function openTopic(next:GradeRLanguageTopic){window.speechSynthesis?.cancel();setTopic(next);setCardIndex(0);setQuestionIndex(0);setQuestionOrder(next.questions);setChoiceOrder([]);setChoice(null);setAnswered(false);setCorrect(false);setScore(0);setStars(0);setFinished(false);setShowLearn(true);}
 useEffect(()=>{if(currentQuestion)setChoiceOrder(shuffle(currentQuestion.choices));},[currentQuestion]);
 function beginQuestions(){setShowLearn(false);setQuestionIndex(0);setChoice(null);setAnswered(false);}
 function checkAnswer(){if(!currentQuestion||!choice||answered)return;const isCorrect=choice===currentQuestion.answer;setCorrect(isCorrect);setAnswered(true);if(isCorrect){setScore(v=>v+1);setStars(v=>v+1);}else{setWrongPulse(true);window.setTimeout(()=>setWrongPulse(false),450);}}
 function nextQuestion(){if(!topic||!answered||!correct)return;if(questionIndex===19){const finalScore=score;const next={...saved,[topic.id]:{completed:true,score:finalScore,stars,updatedAt:new Date().toISOString()}};persist(next);setFinished(true);return;}setQuestionIndex(v=>v+1);setChoice(null);setAnswered(false);setCorrect(false);}
 function backToTopics(){window.speechSynthesis?.cancel();setTopic(null);setFinished(false);}
 const skillText=useMemo(()=>topic?.capsFocus||"",[topic]);
 if(!topic)return <main className="gr-maths-world gr-language-world">
  <header className="gr-maths-header"><a href="/" className="gr-maths-brand">✦ LuminaLearn <small>GRADE R ENGLISH</small></a><span>🔤 Listen, speak and play!</span><nav className="gr-subject-links"><a href="/learn/grade-r">Maths</a><a href="/learn/grade-r?subject=Science">Science</a></nav></header>
  <section className="gr-maths-hero gr-language-hero"><div><span className="gr-eyebrow">🌟 LITTLE EXPLORERS · AGE 5–6</span><h1>Words are a <em>wonderful adventure!</em></h1><p>Listen with Lumi, play with sounds, clap the beats and discover letters. Every little sound helps us get ready to read.</p><LumiNote text="Put on your listening ears. We are going to have fun with words!" /></div><div className="gr-hero-art" aria-hidden="true"><motion.span animate={{y:[0,-10,0],rotate:[-5,5,-5]}} transition={{duration:3,repeat:Infinity}}>🔤</motion.span><span>🐍</span><span>🍎</span><span>📚</span></div></section>
  <section className="gr-topic-area"><div className="gr-topic-heading"><div><span className="gr-eyebrow">YOUR PHONICS LEARNING PATH</span><h2>Choose an English lesson</h2><p>12 topics · 20 questions in every topic</p></div><div className="gr-progress-pill">⭐ {progressCount} / 12 mastered</div></div>
   <div className="gr-topic-grid">{gradeRLanguageTopics.map((item,i)=>{const result=saved[item.id];return <motion.button type="button" key={item.id} className={`gr-topic-card gr-${item.colour}`} onClick={()=>openTopic(item)} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:Math.min(i*.035,.4)}} whileHover={{y:-4}} whileTap={{scale:.98}}><span className="gr-topic-icon">{item.icon}</span><span className="gr-topic-term">TERM {item.term}</span><h3>{item.title}</h3><p>{item.capsFocus}</p><span className="gr-topic-bottom">{result?.completed?`⭐ ${result.stars} stars · ${result.score}/20`:"20 questions · 3 learn cards"} <b>Start →</b></span></motion.button>;})}</div>
  </section><footer className="gr-maths-footer">LuminaLearn · Where Learning Shines Bright · Powered by Zenithora Elevate Partners</footer>
 </main>;
 if(finished)return <main className="gr-maths-world"><section className="gr-finish-card"><motion.div className="gr-finish-star" initial={{scale:0,rotate:-30}} animate={{scale:1,rotate:0}} transition={{type:"spring"}}>🏅</motion.div><LumiNote text="You did it! I am so proud of your listening and learning!" /><span className="gr-eyebrow">TOPIC COMPLETE</span><h1>Wonderful work!</h1><h2>{topic.title}</h2><div className="gr-result-stats"><div><b>{score}/20</b><span>Score</span></div><div><b>⭐ {stars}</b><span>Stars earned</span></div><div><b>{Math.round(score/20*100)}%</b><span>Correct</span></div></div><section className="gr-parent-summary"><b>🌱 Skill update for parents</b><p>{score>=16?`Your child can ${skillText.charAt(0).toLowerCase()+skillText.slice(1)}`:`Your child practised this skill: ${skillText} Revisit this topic to build confidence.`}</p><small>CAPS learning focus · Suggested Term {topic.term} · Grade R English Home Language</small></section><button className="gr-primary-button" onClick={backToTopics}>Back to English topics →</button></section></main>;
 return <main className="gr-maths-world gr-lesson-world gr-language-world">
  <header className="gr-maths-header"><button onClick={backToTopics} className="gr-back-button">← All English topics</button><span className="gr-maths-brand">✦ Grade R English</span><span className="gr-stars-top">⭐ {stars}</span></header>
  <section className="gr-active-topic"><div className="gr-active-heading"><span className="gr-eyebrow">TERM {topic.term} · GRADE R HOME LANGUAGE</span><h1>{topic.icon} {topic.title}</h1><p>{topic.capsFocus}</p></div>
   {showLearn&&card?<section className="gr-learn-card"><div className="gr-learn-count">LEARN TOGETHER · {cardIndex+1} OF 3</div><LumiNote text="Listen, look and learn with me!" /><motion.div key={cardIndex} className="gr-learn-picture gr-language-learn-picture" initial={{opacity:0,scale:.7,rotate:-5}} animate={{opacity:1,scale:1,rotate:0}} transition={{type:"spring",duration:.6}}>{card.picture}</motion.div><h2>{card.title}</h2><p>{card.sentence}</p><SoundButton text={card.speakText||card.sentence} label={card.speakText?"Hear the sound":"Listen to Lumi"}/>{card.trace&&<LetterDots letter={card.trace}/>}<div className="gr-learn-dots">{topic.learnCards.map((_,i)=><span key={i} className={i===cardIndex?"active":""}/>)}</div><button className="gr-primary-button" onClick={()=>cardIndex<2?setCardIndex(v=>v+1):beginQuestions()}>{cardIndex<2?"Next learning card →":"Now let’s play! 🎉"}</button></section>:<section className="gr-question-area">
    <div className="gr-question-progress"><div><b>Question {questionIndex+1} of 20</b><span>{currentQuestion?.difficulty}</span></div><div className="gr-progress-track"><motion.i initial={false} animate={{width:`${progressPercent}%`}}/></div></div>
    <AnimatePresence mode="wait"><motion.div key={currentQuestion?.id} className="gr-question-card" initial={{opacity:0,y:14}} animate={{opacity:1,x:wrongPulse?[0,-8,8,-5,5,0]:0,y:0}} exit={{opacity:0,y:-10}} transition={{duration:reduce?.01:.25}}>
     <LumiNote text={currentQuestion?.hint||"Let’s listen and think together!"}/><h2>{currentQuestion?.prompt}</h2>{currentQuestion?.audioText&&<SoundButton text={currentQuestion.audioText} label="Listen to the word"/>}
     {answered&&correct&&<div className="gr-correct-burst" aria-hidden="true">{Array.from({length:12},(_,i)=><motion.span key={i} initial={{opacity:0,scale:0,y:0,x:0}} animate={{opacity:[0,1,0],scale:[.3,1.2,.5],y:-(25+(i%4)*18),x:Math.cos(i*Math.PI/6)*(40+(i%3)*14),rotate:i%2?90:-90}} transition={{duration:reduce?.01:.8,delay:i*.015}}>⭐</motion.span>)}</div>}
     <div className="gr-question-picture gr-language-question-picture">{currentQuestion?.picture.map((p,i)=><motion.span key={i} initial={{opacity:0,scale:.3,y:12}} animate={{opacity:1,scale:1,y:0}} transition={{delay:i*.1,type:"spring"}}>{p}</motion.span>)}</div>{answered&&correct&&currentQuestion?.type==="rhyme"&&<div className="gr-rhyme-pair" aria-label="Rhyming pictures come together"><motion.span initial={{x:-65,opacity:0}} animate={{x:0,opacity:1}} transition={{type:"spring"}}>🐱</motion.span><motion.span initial={{x:65,opacity:0}} animate={{x:0,opacity:1}} transition={{type:"spring"}}>🎩</motion.span><b>They rhyme! 🎵</b></div>}
     <div className="gr-choice-grid">{choiceOrder.map((option,i)=><ChoiceButton key={option.id} choice={option} index={i} selected={choice===option.id} disabled={answered&&correct} onClick={()=>{setChoice(option.id);if(answered&&!correct){setAnswered(false);setCorrect(false);}}}/>)}</div>
     {answered&&correct?<div className="gr-answer-feedback good"><b>🌟 Brilliant! You are shining bright!</b><p>You heard it and found the answer. Let’s keep going!</p><button className="gr-primary-button" onClick={nextQuestion}>{questionIndex===19?"See my results →":"Next question →"}</button></div>:<><button className="gr-primary-button" disabled={!choice} onClick={checkAnswer}>Check my answer ✓</button>{answered&&!correct&&<div className="gr-answer-feedback gentle"><b>💛 Try again, you can do it!</b><p>Listen carefully and have another go.</p><button className="gr-primary-button" onClick={()=>{setChoice(null);setAnswered(false);setCorrect(false);}}>Try again ↻</button></div>}</>}
    </motion.div></AnimatePresence><div className="gr-mini-stars" aria-label={`${stars} stars earned`}>{"⭐".repeat(Math.min(stars,20))}</div>
   </section>}
  </section>
 </main>;
}
