"use client";

import { useEffect, useMemo, useState } from "react";
import { activities, type Subject } from "./curriculum";
import Lumi from "./components/Lumi";

const grades = ["Grade R","Grade 1","Grade 2","Grade 3","Grade 4","Grade 5","Grade 6","Grade 7"];
const subjects: Subject[] = ["Maths","English","Science"];

const gradeIcons = ["🌈","🚀","🦋","🐝","🦊","🐬","🦉","🌟"];
const subjectIcons = ["🔢","📚","🔬"];

export default function Home() {
  const [grade,setGrade] = useState("Grade 1");
  const [subject,setSubject] = useState<Subject>("Maths");
  const [activityIndex,setActivityIndex] = useState(2);
  const [choice,setChoice] = useState("");
  const [checked,setChecked] = useState(false);
  const [stars,setStars] = useState(0);
  const [completed,setCompleted] = useState(0);
  const [showCelebration,setShowCelebration] = useState(false);
  const [loaded,setLoaded] = useState(false);
  const activity = useMemo(()=>activities[subject][activityIndex] || activities[subject][0],[subject,activityIndex]);
  const progress = Math.min(100,Math.round((completed/24)*100));

  useEffect(()=>{
    setStars(Number(localStorage.getItem("luminalearn-stars")||0));
    setCompleted(Number(localStorage.getItem("luminalearn-completed")||0));
    setLoaded(true);
  },[]);
  useEffect(()=>{setChoice("");setChecked(false);setShowCelebration(false);},[grade,subject,activityIndex]);

  function checkAnswer(){
    if(!choice || checked)return;
    setChecked(true);
    if(choice===activity.answer){
      const nextStars=stars+1;
      const nextCompleted=completed+1;
      setStars(nextStars);setCompleted(nextCompleted);
      localStorage.setItem("luminalearn-stars",String(nextStars));
      localStorage.setItem("luminalearn-completed",String(nextCompleted));
      setShowCelebration(true);
    }
  }
  function nextAdventure(){
    const first = grades.indexOf(grade) * 2;
    setActivityIndex((current)=>current >= first + 1 ? first : current + 1);
    document.getElementById("lesson")?.scrollIntoView({behavior:"smooth",block:"center"});
  }

  return <main className="world">
    <div className="sky-glow glow-one"/><div className="sky-glow glow-two"/>
    <header className="topbar">
      <a className="brand" href="#" aria-label="LuminaLearn home"><span className="brand-mark">✦</span><span><b>LuminaLearn</b><small>WHERE LEARNING SHINES BRIGHT</small></span></a>
      <nav><a href="#learn">Learning world</a><a href="#adventures">Meet our friends</a><a href="#grownups">Parents & teachers</a></nav>
      <a className="top-cta" href="/trial">Parent trial preview <span>✦</span></a>
    </header>

    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="pulse"/> WELCOME, LITTLE EXPLORER!</div>
        <h1>Learn, play<br/>and <em>shine!</em></h1>
        <p className="hero-intro">A magical learning world full of fun challenges, friendly faces and little victories. Every time you try, your brain grows stronger!</p>
        <Lumi message="Hello, superstar! Ready to learn, play and shine?" />
        <div className="hero-actions"><a className="button-primary" href="#learn">Start my adventure <span>✦</span></a><a className="button-soft" href="#adventures">Meet my friends</a></div>
        <div className="hero-proof"><span>🌟 Earn shiny stars</span><span>🧩 Play learning games</span><span>🚀 Go at your own pace</span></div>
      </div>
      <div className="hero-art" aria-label="Lumi the star and Teddy Tumi the bear">
        <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="hero-big-star" aria-label="Lumi the floating star"><span>★</span><small>LUMI</small></div>
        <span className="spark spark-a">✦</span><span className="spark spark-b">✧</span><span className="planet planet-a">🪐</span><span className="planet planet-b">☁️</span>
        <div className="mascot-photo-card"><div className="buddy-scene" role="img" aria-label="Lumi the smiling golden star and Teddy Tumi the friendly teddy bear"><div className="buddy-sparkles">✦　✧　✦</div><div className="buddy lumi-buddy"><span className="buddy-character">⭐</span><b>Lumi</b><small>YOUR SPARKLY GUIDE</small></div><div className="buddy teddy-buddy"><span className="buddy-character"><svg viewBox="0 0 220 220" role="img" aria-label="Smiling Teddy Tumi"><circle cx="54" cy="54" r="34" fill="#A96543"/><circle cx="166" cy="54" r="34" fill="#A96543"/><ellipse cx="110" cy="137" rx="76" ry="78" fill="#B97850"/><ellipse cx="110" cy="88" rx="72" ry="67" fill="#D99B68"/><ellipse cx="110" cy="113" rx="39" ry="29" fill="#F3C49C"/><ellipse cx="83" cy="88" rx="7" ry="9" fill="#39251F"/><ellipse cx="137" cy="88" rx="7" ry="9" fill="#39251F"/><ellipse cx="110" cy="105" rx="10" ry="7" fill="#56352D"/><path d="M110 112 Q99 128 88 116 M110 112 Q121 128 132 116" fill="none" stroke="#704334" strokeWidth="4" strokeLinecap="round"/></svg></span><b>Teddy Tumi</b><small>YOUR KIND COMPANION</small></div><div className="buddy-ground">☁️　✨　☁️</div></div><span>Your new learning buddies! <b>★</b></span></div>
        <div className="floating-note">You are amazing! <b>★</b></div>
        <div className="hero-sticker">✨<b>LET’S<br/>GROW!</b></div>
      </div>
    </section>

    <section className="welcome-strip"><span className="strip-icon">☀</span><div><b>Hey superstar, you belong here!</b><small>Pick a path, have a go and remember: mistakes help us learn.</small></div><span className="strip-stars">✦ ✦ ✦</span></section>

    <section id="learn" className="learn-section">
      <div className="section-heading"><div><span className="eyebrow">🎒 YOUR LEARNING PLAYGROUND</span><h2>Choose your <em>adventure!</em></h2><p>First choose your grade, then choose what you would like to explore.</p></div><div className="star-counter"><span>⭐</span><b>{loaded?stars:0}</b><small>my stars</small></div></div>
      <div className="progress-card"><div className="progress-copy"><span>🌱</span><div><b>My learning garden</b><small>{completed} little victories so far — keep growing!</small></div></div><div className="progress-track"><span style={{width:progress+"%"}}/></div><b className="progress-number">{progress}%</b></div>
      <div className="grade-heading"><b>1. Pick your grade</b><span>Choose where your adventure begins</span></div>
      <div className="grade-grid">{grades.map((g,i)=><button key={g} onClick={()=>{window.location.assign("/learn/"+g.toLowerCase().replace(" ","-"));}} className={"grade-card grade-"+i+(grade===g?" selected":"")}><span className="grade-icon">{gradeIcons[i]}</span><b>{g}</b><small>{["My first steps","Little explorer","Growing thinker","Curious creator","Bright discoverer","Brave problem-solver","Super learner","Future leader"][i]}</small>{grade===g&&<i className="grade-check">✓</i>}</button>)}</div>
      <div className="grade-heading subject-heading"><b>2. Choose a subject</b><span>Which world shall we visit?</span></div>
      <div className="subject-row">{subjects.map((s,i)=><button key={s} onClick={()=>{setSubject(s);setActivityIndex(grades.indexOf(grade)*2);}} className={"subject-card "+s.toLowerCase()+(subject===s?" active":"")}><span>{subjectIcons[i]}</span><div><b>{s}</b><small>{["Numbers, patterns & puzzles","Stories, words & language","Nature, space & discovery"][i]}</small></div><i>{subject===s?"✓":"→"}</i></button>)}</div>
      <div className="lesson-card" id="lesson">
        <div className="lesson-top"><span className="lesson-badge">{activity.badge}</span><span className="lesson-grade">{grade} · {subject}</span></div>
        <div className="lesson-content"><div className="lesson-illustration">{subject==="Maths"?"🧮":subject==="English"?"📖":"🧪"}<span>✦</span><small>MINI MISSION</small></div><div className="lesson-question"><span className="eyebrow">🪄 YOUR NEXT LITTLE CHALLENGE</span><h3>{activity.title}</h3><p>{activity.objective}</p><div className="try-it-box"><b>🌟 Try it together</b><span>{activity.tryIt}</span></div><p>{activity.prompt}</p><div className="answer-options">{activity.options.map((option,i)=><button key={option} disabled={checked} onClick={()=>setChoice(option)} className={(choice===option?"chosen ":"")+(checked&&option===activity.answer?"right-answer":"")}>{String.fromCharCode(65+i)}. &nbsp;{option}</button>)}</div><div className="lesson-actions"><button className="button-primary" onClick={checkAnswer} disabled={!choice||checked}>Check my answer ✓</button><button className="button-soft" onClick={nextAdventure}>Next adventure →</button></div>{checked&&<div className={"answer-feedback "+(choice===activity.answer?"correct":"try-again")}><b>{choice===activity.answer?"Hooray! You did it! 🌟":"Lovely try, little explorer! 💛"}</b><span>{choice===activity.answer?activity.tip:"That’s how we learn! Have another go when you’re ready."}</span>{choice!==activity.answer&&<button onClick={()=>{setChoice("");setChecked(false);}}>Try again ↻</button>}</div>}</div></div>
      </div>
      <div className="kind-reminder">💜 <b>Remember:</b> You don’t have to be perfect. You just have to keep trying!</div>
    </section>

    <section id="adventures" className="adventure-section"><div className="section-heading centered"><span className="eyebrow">💫 FRIENDS FOR THE JOURNEY</span><h2>You’re never learning <em>alone!</em></h2><p>Meet the two friends who will cheer you on every step of the way.</p></div><div className="friend-grid"><article className="friend-card lumi-card"><div className="friend-art"><span className="big-star">✦</span><span className="tiny-stars">✧　✦　✧</span></div><div><span className="friend-tag">YOUR SPARKLY GUIDE</span><h3>Meet Lumi</h3><p>A curious little star who loves asking questions, discovering new things and cheering you on. Lumi believes every child can shine!</p></div></article><article className="friend-card teddy-card"><div className="friend-art"><span className="big-teddy"><svg viewBox="0 0 220 220" role="img" aria-label="Smiling Teddy Tumi"><circle cx="54" cy="54" r="34" fill="#A96543"/><circle cx="166" cy="54" r="34" fill="#A96543"/><ellipse cx="110" cy="137" rx="76" ry="78" fill="#B97850"/><ellipse cx="110" cy="88" rx="72" ry="67" fill="#D99B68"/><ellipse cx="110" cy="113" rx="39" ry="29" fill="#F3C49C"/><ellipse cx="83" cy="88" rx="7" ry="9" fill="#39251F"/><ellipse cx="137" cy="88" rx="7" ry="9" fill="#39251F"/><ellipse cx="110" cy="105" rx="10" ry="7" fill="#56352D"/><path d="M110 112 Q99 128 88 116 M110 112 Q121 128 132 116" fill="none" stroke="#704334" strokeWidth="4" strokeLinecap="round"/></svg></span><span className="tiny-stars">♡　✦　♡</span></div><div><span className="friend-tag">YOUR KIND COMPANION</span><h3>Meet Teddy Tumi</h3><p>A gentle friend who reminds you that mistakes help us learn and every try makes you stronger. Teddy is always on your team!</p></div></article></div></section>

    <section id="grownups" className="grownups"><div><span className="eyebrow">🌼 FOR THE GROWN-UPS</span><h2>A happy place to <em>grow and learn.</em></h2><p>LuminaLearn is being developed around CAPS-inspired learning for Grade R to Grade 7, with Maths, English and Science activities. Children can practise at their own pace and celebrate progress along the way.</p><small>Parent tools, teacher resources, secure learner access PINs and expanded progress reports are being developed in stages.</small><a className="button-primary grownup-link" href="/teachers">Explore teacher resources →</a></div><div className="grownup-bubble">🌱<b>Little steps<br/>grow big minds.</b><span>Powered by Zenithora Elevate Partners</span></div></section>
    <footer><a className="brand" href="#"><span className="brand-mark">✦</span><span><b>LuminaLearn</b><small>WHERE LEARNING SHINES BRIGHT</small></span></a><span>© {new Date().getFullYear()} LuminaLearn · Powered by Zenithora Elevate Partners</span><a href="#learn">Back to the stars ↑</a></footer>
    {showCelebration&&<div className="celebration-pop" role="status"><Lumi message="Great job! You earned another star!" celebrate compact /><span>🌟</span><b>GREAT JOB, SUPERSTAR!</b><small>One more star for your collection!</small><button onClick={()=>setShowCelebration(false)} aria-label="Close celebration">×</button></div>}
  </main>;
}
