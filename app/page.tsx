"use client";

import { useEffect, useMemo, useState } from "react";

type Subject = "Maths" | "English" | "Science";
type Activity = { title: string; prompt: string; options: string[]; answer: string; tip: string; badge: string };
const grades = ["Grade R","Grade 1","Grade 2","Grade 3","Grade 4","Grade 5","Grade 6","Grade 7"];
const subjects: Subject[] = ["Maths","English","Science"];
const activities: Record<Subject, Activity[]> = {
  Maths: [
    {title:"Count the stars",prompt:"Lumi has 3 stars. Teddy gives Lumi 2 more. How many stars are there now?",options:["4 stars","5 stars","6 stars"],answer:"5 stars",tip:"Start at 3 and count two more: 4, then 5. Great counting!",badge:"⭐ Number adventure"},
    {title:"Add and shine",prompt:"Teddy has 4 apples and finds 3 more. How many apples does Teddy have?",options:["6 apples","7 apples","8 apples"],answer:"7 apples",tip:"4 + 3 = 7. You worked that out!",badge:"🍎 Addition"},
    {title:"Take some away",prompt:"There are 9 balloons. 4 float away. How many are left?",options:["4 balloons","5 balloons","6 balloons"],answer:"5 balloons",tip:"9 − 4 = 5. Imagine popping four balloons.",badge:"🎈 Subtraction"},
    {title:"Multiplication garden",prompt:"There are 3 flower pots with 4 flowers in each. How many flowers altogether?",options:["7 flowers","12 flowers","14 flowers"],answer:"12 flowers",tip:"3 groups of 4 means 4 + 4 + 4 = 12.",badge:"🌼 Multiplication"},
    {title:"Fractions picnic",prompt:"Teddy cuts a sandwich into 4 equal pieces and eats 1. What fraction did Teddy eat?",options:["One half","One quarter","Three quarters"],answer:"One quarter",tip:"One out of four equal pieces is one quarter: ¼.",badge:"🥪 Fractions"},
    {title:"Fraction explorer",prompt:"Which fraction is the same as one half?",options:["2/4","1/3","3/4"],answer:"2/4",tip:"Two quarters make the same amount as one half.",badge:"🧩 Equivalent fractions"},
    {title:"Percent power",prompt:"What is 50% of 20?",options:["5","10","15"],answer:"10",tip:"50% means one half. Half of 20 is 10.",badge:"💯 Percentages"},
    {title:"Algebra launch",prompt:"If x + 4 = 10, what is x?",options:["4","5","6"],answer:"6",tip:"Take 4 away from 10. x = 6.",badge:"🚀 Algebra"}
  ],
  English: [
    {title:"Word detective",prompt:"Which word names an animal?",options:["Run","Rabbit","Quickly"],answer:"Rabbit",tip:"A rabbit is a naming word (noun).",badge:"📚 Nouns"},
    {title:"Build a sentence",prompt:"Choose the sentence that starts correctly.",options:["the sun is bright.","The sun is bright.","the Sun is bright"],answer:"The sun is bright.",tip:"A sentence begins with a capital letter and ends with punctuation.",badge:"✏️ Sentences"},
    {title:"Action words",prompt:"Which word is an action word?",options:["Jump","Blue","Table"],answer:"Jump",tip:"A verb tells us what someone or something does.",badge:"🏃 Verbs"},
    {title:"Describing words",prompt:"Which word best describes a soft teddy bear?",options:["Fluffy","Quickly","Under"],answer:"Fluffy",tip:"An adjective describes a person, place, animal or thing.",badge:"🧸 Adjectives"},
    {title:"Punctuation station",prompt:"Which mark belongs at the end of a question?",options:["?","!","."],answer:"?",tip:"A question mark tells the reader that a question is being asked.",badge:"❔ Punctuation"},
    {title:"Synonym search",prompt:"Which word means almost the same as happy?",options:["Joyful","Angry","Sleepy"],answer:"Joyful",tip:"A synonym is a word with a similar meaning.",badge:"🌈 Vocabulary"},
    {title:"Reading clues",prompt:"If the story says 'Mia shivered in the snow', what is the weather probably like?",options:["Hot","Cold","Windless"],answer:"Cold",tip:"Use clues in the sentence to understand what is happening.",badge:"🔎 Comprehension"},
    {title:"Grammar galaxy",prompt:"Choose the correct word: 'The children ___ playing.'",options:["is","are","am"],answer:"are",tip:"Children is plural, so we use 'are'.",badge:"🪐 Grammar"}
  ],
  Science: [
    {title:"Living or non-living?",prompt:"Which one is a living thing?",options:["Rock","Tree","Chair"],answer:"Tree",tip:"A tree grows, needs water and can reproduce. It is living.",badge:"🌱 Living things"},
    {title:"Our senses",prompt:"Which sense do we use to hear music?",options:["Sight","Hearing","Smell"],answer:"Hearing",tip:"Our ears help us hear sounds.",badge:"👂 Human body"},
    {title:"Weather watcher",prompt:"What do we call water falling from clouds?",options:["Rain","Smoke","Dust"],answer:"Rain",tip:"Rain is part of the water cycle.",badge:"🌧️ Weather"},
    {title:"Plant power",prompt:"What do most plants need to grow?",options:["Sunlight and water","Plastic and paint","Only darkness"],answer:"Sunlight and water",tip:"Plants use sunlight, water and air to make food.",badge:"🌻 Plants"},
    {title:"Materials lab",prompt:"Which material is usually transparent?",options:["Clear glass","Wood","Cardboard"],answer:"Clear glass",tip:"Transparent materials let light pass through so we can see through them.",badge:"🔬 Materials"},
    {title:"Earth care",prompt:"Which action helps reduce waste?",options:["Reuse a bottle","Throw everything away","Leave taps running"],answer:"Reuse a bottle",tip:"Reusing items helps reduce the amount of waste we make.",badge:"♻️ Recycling"},
    {title:"Energy explorers",prompt:"Which is a renewable energy source?",options:["Sunlight","Coal","Petrol"],answer:"Sunlight",tip:"Sunlight is naturally replaced and is a renewable energy source.",badge:"☀️ Energy"},
    {title:"Space science",prompt:"Which planet do we live on?",options:["Mars","Earth","Jupiter"],answer:"Earth",tip:"Earth is our home planet, the third planet from the Sun.",badge:"🌍 Planet Earth"}
  ]
};
const gradeIcons = ["🌈","🚀","🦋","🐝","🦊","🐬","🦉","🌟"];
const subjectIcons = ["🔢","📚","🔬"];

export default function Home() {
  const [grade,setGrade] = useState("Grade 1");
  const [subject,setSubject] = useState<Subject>("Maths");
  const [activityIndex,setActivityIndex] = useState(1);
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
    setActivityIndex((current)=>(current+1)%activities[subject].length);
    document.getElementById("lesson")?.scrollIntoView({behavior:"smooth",block:"center"});
  }

  return <main className="world">
    <div className="sky-glow glow-one"/><div className="sky-glow glow-two"/>
    <header className="topbar">
      <a className="brand" href="#" aria-label="LuminaLearn home"><span className="brand-mark">✦</span><span><b>LuminaLearn</b><small>WHERE LEARNING SHINES BRIGHT</small></span></a>
      <nav><a href="#learn">Learning world</a><a href="#adventures">Meet our friends</a><a href="#grownups">Parents & teachers</a></nav>
      <a className="top-cta" href="#learn">Let’s play & learn <span>✦</span></a>
    </header>

    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="pulse"/> WELCOME, LITTLE EXPLORER!</div>
        <h1>Learn, play<br/>and <em>shine!</em></h1>
        <p className="hero-intro">A magical learning world full of fun challenges, friendly faces and little victories. Every time you try, your brain grows stronger!</p>
        <div className="hero-actions"><a className="button-primary" href="#learn">Start my adventure <span>✦</span></a><a className="button-soft" href="#adventures">Meet my friends</a></div>
        <div className="hero-proof"><span>🌟 Earn shiny stars</span><span>🧩 Play learning games</span><span>🚀 Go at your own pace</span></div>
      </div>
      <div className="hero-art" aria-label="Lumi the star and Teddy Tumi the bear">
        <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
        <span className="spark spark-a">✦</span><span className="spark spark-b">✧</span><span className="planet planet-a">🪐</span><span className="planet planet-b">☁️</span>
        <div className="mascot-photo-card"><img src="/mascots/lumi-teddy.jpg" alt="Lumi the star and Teddy Tumi mascot" /><span>Your new learning buddies! <b>★</b></span></div>
        <div className="floating-note">You are amazing! <b>★</b></div>
        <div className="hero-sticker">✨<b>LET’S<br/>GROW!</b></div>
      </div>
    </section>

    <section className="welcome-strip"><span className="strip-icon">☀</span><div><b>Hey superstar, you belong here!</b><small>Pick a path, have a go and remember: mistakes help us learn.</small></div><span className="strip-stars">✦ ✦ ✦</span></section>

    <section id="learn" className="learn-section">
      <div className="section-heading"><div><span className="eyebrow">🎒 YOUR LEARNING PLAYGROUND</span><h2>Choose your <em>adventure!</em></h2><p>First choose your grade, then choose what you would like to explore.</p></div><div className="star-counter"><span>⭐</span><b>{loaded?stars:0}</b><small>my stars</small></div></div>
      <div className="progress-card"><div className="progress-copy"><span>🌱</span><div><b>My learning garden</b><small>{completed} little victories so far — keep growing!</small></div></div><div className="progress-track"><span style={{width:progress+"%"}}/></div><b className="progress-number">{progress}%</b></div>
      <div className="grade-heading"><b>1. Pick your grade</b><span>Choose where your adventure begins</span></div>
      <div className="grade-grid">{grades.map((g,i)=><button key={g} onClick={()=>{setGrade(g);setActivityIndex(i);}} className={"grade-card grade-"+i+(grade===g?" selected":"")}><span className="grade-icon">{gradeIcons[i]}</span><b>{g}</b><small>{["My first steps","Little explorer","Growing thinker","Curious creator","Bright discoverer","Brave problem-solver","Super learner","Future leader"][i]}</small>{grade===g&&<i className="grade-check">✓</i>}</button>)}</div>
      <div className="grade-heading subject-heading"><b>2. Choose a subject</b><span>Which world shall we visit?</span></div>
      <div className="subject-row">{subjects.map((s,i)=><button key={s} onClick={()=>{setSubject(s);setActivityIndex(grades.indexOf(grade));}} className={"subject-card "+s.toLowerCase()+(subject===s?" active":"")}><span>{subjectIcons[i]}</span><div><b>{s}</b><small>{["Numbers, patterns & puzzles","Stories, words & language","Nature, space & discovery"][i]}</small></div><i>{subject===s?"✓":"→"}</i></button>)}</div>
      <div className="lesson-card" id="lesson">
        <div className="lesson-top"><span className="lesson-badge">{activity.badge}</span><span className="lesson-grade">{grade} · {subject}</span></div>
        <div className="lesson-content"><div className="lesson-illustration">{subject==="Maths"?"🧮":subject==="English"?"📖":"🧪"}<span>✦</span><small>MINI MISSION</small></div><div className="lesson-question"><span className="eyebrow">🪄 YOUR NEXT LITTLE CHALLENGE</span><h3>{activity.title}</h3><p>{activity.prompt}</p><div className="answer-options">{activity.options.map((option,i)=><button key={option} disabled={checked} onClick={()=>setChoice(option)} className={(choice===option?"chosen ":"")+(checked&&option===activity.answer?"right-answer":"")}>{String.fromCharCode(65+i)}. &nbsp;{option}</button>)}</div><div className="lesson-actions"><button className="button-primary" onClick={checkAnswer} disabled={!choice||checked}>Check my answer ✓</button><button className="button-soft" onClick={nextAdventure}>Next adventure →</button></div>{checked&&<div className={"answer-feedback "+(choice===activity.answer?"correct":"try-again")}><b>{choice===activity.answer?"Hooray! You did it! 🌟":"Lovely try, little explorer! 💛"}</b><span>{choice===activity.answer?activity.tip:"That’s how we learn! Have another go when you’re ready."}</span>{choice!==activity.answer&&<button onClick={()=>{setChoice("");setChecked(false);}}>Try again ↻</button>}</div>}</div></div>
      </div>
      <div className="kind-reminder">💜 <b>Remember:</b> You don’t have to be perfect. You just have to keep trying!</div>
    </section>

    <section id="adventures" className="adventure-section"><div className="section-heading centered"><span className="eyebrow">💫 FRIENDS FOR THE JOURNEY</span><h2>You’re never learning <em>alone!</em></h2><p>Meet the two friends who will cheer you on every step of the way.</p></div><div className="friend-grid"><article className="friend-card lumi-card"><div className="friend-art"><span className="big-star">✦</span><span className="tiny-stars">✧　✦　✧</span></div><div><span className="friend-tag">YOUR SPARKLY GUIDE</span><h3>Meet Lumi</h3><p>A curious little star who loves asking questions, discovering new things and cheering you on. Lumi believes every child can shine!</p></div></article><article className="friend-card teddy-card"><div className="friend-art"><span className="big-teddy">🧸</span><span className="tiny-stars">♡　✦　♡</span></div><div><span className="friend-tag">YOUR KIND COMPANION</span><h3>Meet Teddy Tumi</h3><p>A gentle friend who reminds you that mistakes help us learn and every try makes you stronger. Teddy is always on your team!</p></div></article></div></section>

    <section id="grownups" className="grownups"><div><span className="eyebrow">🌼 FOR THE GROWN-UPS</span><h2>A happy place to <em>grow and learn.</em></h2><p>LuminaLearn is being developed around CAPS-inspired learning for Grade R to Grade 7, with Maths, English and Science activities. Children can practise at their own pace and celebrate progress along the way.</p><small>Parent tools, teacher resources, secure learner access PINs and expanded progress reports are being developed in stages.</small><a className="button-primary grownup-link" href="/teachers">Explore teacher resources →</a></div><div className="grownup-bubble">🌱<b>Little steps<br/>grow big minds.</b><span>Powered by Zenithora Elevate Partners</span></div></section>
    <footer><a className="brand" href="#"><span className="brand-mark">✦</span><span><b>LuminaLearn</b><small>WHERE LEARNING SHINES BRIGHT</small></span></a><span>© {new Date().getFullYear()} LuminaLearn · Powered by Zenithora Elevate Partners</span><a href="#learn">Back to the stars ↑</a></footer>
    {showCelebration&&<div className="celebration-pop" role="status"><span>🌟</span><b>YOU’RE A SUPERSTAR!</b><small>One more star for your collection!</small><button onClick={()=>setShowCelebration(false)} aria-label="Close celebration">×</button></div>}
  </main>;
}
