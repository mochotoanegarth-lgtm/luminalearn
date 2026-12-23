"use client";

import { useEffect, useMemo, useState } from "react";

type Subject = "Maths" | "English" | "Science";
type Activity = { title: string; prompt: string; options: string[]; answer: string; tip: string; badge: string };
const grades = ["Grade R","Grade 1","Grade 2","Grade 3","Grade 4","Grade 5","Grade 6","Grade 7"];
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

export default function Home() {
  const [grade,setGrade] = useState("Grade 1");
  const [subject,setSubject] = useState<Subject>("Maths");
  const [question,setQuestion] = useState(0);
  const [choice,setChoice] = useState("");
  const [checked,setChecked] = useState(false);
  const [stars,setStars] = useState(0);
  const [showLesson,setShowLesson] = useState(false);
  const activity = useMemo(()=>activities[subject][grades.indexOf(grade)] || activities.Maths[1],[subject,grade]);
  useEffect(()=>{const saved=Number(localStorage.getItem("luminalearn-stars")||0);setStars(saved);},[]);
  useEffect(()=>{setQuestion(grades.indexOf(grade));setChoice("");setChecked(false);},[grade,subject]);
  function checkAnswer(){if(!choice)return;setChecked(true);if(choice===activity.answer){const next=stars+1;setStars(next);localStorage.setItem("luminalearn-stars",String(next));}}
  function nextActivity(){setGrade(grades[(grades.indexOf(grade)+1)%grades.length]);setChoice("");setChecked(false);setShowLesson(false);}
  return <main className="world">
    <div className="sky-glow glow-one"/><div className="sky-glow glow-two"/>
    <header className="topbar">
      <a className="brand" href="#" aria-label="LuminaLearn home"><span className="brand-mark">✦</span><span><b>LuminaLearn</b><small>WHERE LEARNING SHINES BRIGHT</small></span></a>
      <nav><a href="#learn">Explore learning</a><a href="#adventures">Our adventures</a><a href="#grownups">For grown-ups</a></nav>
      <a className="top-cta" href="#learn">Start learning <span>↗</span></a>
    </header>
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="pulse"/> A little wonder. A lot of learning.</div>
        <h1>Big dreams.<br/><em>Bright minds.</em></h1>
        <p className="hero-intro">Welcome to a happy place where every question is an adventure and every new skill makes you shine.</p>
        <div className="hero-actions"><a className="button-primary" href="#learn">Let’s explore <span>✦</span></a><a className="button-soft" href="#adventures">Meet Lumi &amp; Teddy</a></div>
        <div className="hero-proof"><span>🌟 Learn at your pace</span><span>📖 CAPS-inspired topics</span><span>🎉 Celebrate every step</span></div>
      </div>
      <div className="hero-art" aria-label="Lumi the star and Teddy Tumi the bear">
        <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
        <span className="spark spark-a">✦</span><span className="spark spark-b">✧</span><span className="planet planet-a">🪐</span><span className="planet planet-b">☁️</span>
        <div className="star-mascot"><span>✦</span><small>LUMI</small></div>
        <div className="teddy-mascot"><span>🧸</span><small>TEDDY TUMI</small></div>
        <div className="floating-note">You can do it! <b>★</b></div>
      </div>
    </section>
    <section className="welcome-strip"><span className="strip-icon">☀</span><div><b>Every learner is a star.</b><small>Take your time, try your best and enjoy the journey.</small></div><span className="strip-stars">✦ ✦ ✦</span></section>
    <section id="learn" className="learn-section">
      <div className="section-heading"><div><span className="eyebrow">YOUR LEARNING UNIVERSE</span><h2>Where shall we <em>go today?</em></h2><p>Choose your grade and pick a subject to begin a little learning adventure.</p></div><div className="star-counter"><span>⭐</span><b>{stars}</b><small>stars earned</small></div></div>
      <div className="grade-grid">{grades.map((g,i)=><button key={g} onClick={()=>{setGrade(g);setShowLesson(true);}} className={"grade-card grade-"+i+(grade===g?" selected":"")}><span className="grade-icon">{["🌈","🚀","🦋","🐝","🦊","🐬","🦉","🌟"][i]}</span><b>{g}</b><small>{["My first steps","Little explorer","Growing thinker","Curious creator","Bright discoverer","Brave problem-solver","Super learner","Future leader"][i]}</small></button>)}</div>
      <div className="subject-row">{(["Maths","English","Science"] as Subject[]).map((s,i)=><button key={s} onClick={()=>{setSubject(s);setShowLesson(true);}} className={"subject-card "+s.toLowerCase()+(subject===s?" active":"")}><span>{["🔢","📚","🔬"][i]}</span><div><b>{s}</b><small>{["Numbers, patterns & puzzles","Stories, words & language","Nature, space & discovery"][i]}</small></div><i>→</i></button>)}</div>
      <div className="lesson-card" id="lesson">
        <div className="lesson-top"><span className="lesson-badge">{activity.badge}</span><span className="lesson-grade">{grade} · {subject}</span></div>
        <div className="lesson-content"><div className="lesson-illustration">{subject==="Maths"?"🧮":subject==="English"?"📖":"🧪"}<span>✦</span></div><div className="lesson-question"><span className="eyebrow">TODAY’S MINI CHALLENGE</span><h3>{activity.title}</h3><p>{activity.prompt}</p><div className="answer-options">{activity.options.map(option=><button key={option} disabled={checked} onClick={()=>setChoice(option)} className={choice===option?"chosen":""}>{option}</button>)}</div><div className="lesson-actions"><button className="button-primary" onClick={checkAnswer} disabled={!choice||checked}>Check my answer ✓</button><button className="button-soft" onClick={nextActivity}>Next adventure →</button></div>{checked&&<div className={"answer-feedback "+(choice===activity.answer?"correct":"try-again")}><b>{choice===activity.answer?"Wonderful work! You earned a star! 🌟":"Good try! Let’s learn together."}</b><span>{activity.tip}</span>{choice!==activity.answer&&<button onClick={()=>{setChoice("");setChecked(false);}}>Try again</button>}</div>}</div></div>
      </div>
    </section>
    <section id="adventures" className="adventure-section"><div className="section-heading centered"><span className="eyebrow">FRIENDS FOR THE JOURNEY</span><h2>Meet your learning <em>team!</em><p>Learning is even more fun when we do it together.</p></h2></div><div className="friend-grid"><article className="friend-card lumi-card"><div className="friend-art"><span className="big-star">✦</span><span className="tiny-stars">✧　✦　✧</span></div><div><span className="friend-tag">YOUR SPARKLY GUIDE</span><h3>Meet Lumi</h3><p>A curious little star who loves asking questions, discovering new things and cheering you on.</p></div></article><article className="friend-card teddy-card"><div className="friend-art"><span className="big-teddy">🧸</span><span className="tiny-stars">♡　✦　♡</span></div><div><span className="friend-tag">YOUR KIND COMPANION</span><h3>Meet Teddy Tumi</h3><p>A gentle friend who reminds you that mistakes help us learn and every try makes you stronger.</p></div></article></div></section>
    <section id="grownups" className="grownups"><div><span className="eyebrow">A NOTE FOR PARENTS &amp; EDUCATORS</span><h2>A bright start for <em>every child.</em></h2><p>LuminaLearn is being built around CAPS-inspired learning activities for Grade R to Grade 7. Learners can explore short challenges, practise at their own pace and celebrate progress.</p><small>Parent dashboards, secure learner PINs and expanded progress reports are part of the next development stage.</small></div><div className="grownup-bubble">🌱<b>Little steps<br/>grow big minds.</b><span>Powered by Zenithora Elevate Partners</span></div></section>
    <footer><a className="brand" href="#"><span className="brand-mark">✦</span><span><b>LuminaLearn</b><small>WHERE LEARNING SHINES BRIGHT</small></span></a><span>© {new Date().getFullYear()} LuminaLearn · Powered by Zenithora Elevate Partners</span><a href="#learn">Back to the stars ↑</a></footer>
  </main>;
}
