export type GradeRLanguageChoice = { id: string; label: string; picture: string };
export type GradeRLanguageQuestion = {
  id: string; type: "listen-picture" | "rhyme" | "syllable" | "initial-sound" | "letter-match" | "ending-sound" | "opposite" | "sequence" | "vocabulary";
  difficulty: "Easy" | "Medium" | "Challenge"; prompt: string; picture: string[];
  choices: GradeRLanguageChoice[]; answer: string; hint: string; audioText?: string;
};
export type GradeRLanguageLearnCard = { title: string; sentence: string; picture: string; alt: string; speakText?: string; trace?: string };
export type GradeRLanguageTopic = {
  id: string; title: string; term: number; capsFocus: string; icon: string; colour: string;
  learnCards: [GradeRLanguageLearnCard, GradeRLanguageLearnCard, GradeRLanguageLearnCard];
  questions: GradeRLanguageQuestion[];
};
type Task = {type:GradeRLanguageQuestion["type"];prompt:string;picture:string[];choices:[string,string,string][];answer:string;hint:string;audioText?:string};
const choice=(id:string,label:string,picture:string):GradeRLanguageChoice=>({id,label,picture});
const task=(type:Task["type"],prompt:string,picture:string[],items:[string,string,string][],answer:string,hint:string,audioText?:string):Task=>({type,prompt,picture,choices:items,answer,hint,audioText});
const triples=(items:[string,string,string][])=>items;
function makeQuestions(tasks:Task[],prefix:string):GradeRLanguageQuestion[]{
  return Array.from({length:20},(_,index)=>{
    const t=tasks[index%tasks.length];
    const choices=t.choices.map(([id,label,pic],i)=>choice(prefix+"-"+(index+1)+"-"+i,label,pic));
    const answerIndex=t.choices.findIndex(([id,label])=>id===t.answer||label===t.answer);
    if(answerIndex<0) throw new Error(`Grade R English answer mismatch in ${prefix}, question ${index+1}: "${t.answer}" does not match any option.`);
    const correct=choices[answerIndex];
    return {id:prefix+"-q"+(index+1),type:t.type,difficulty:index<7?"Easy":index<14?"Medium":"Challenge",prompt:t.prompt,picture:t.picture,choices,answer:correct.id,hint:t.hint,audioText:t.audioText};
  });
}
const learn=(title:string,sentence:string,picture:string,alt:string,speakText?:string,trace?:string):GradeRLanguageLearnCard=>({title,sentence,picture,alt,speakText,trace});
function listenTasks():Task[]{
 const words:[string,string][]=[["taxi","🚕"],["soccer ball","⚽"],["mielie","🌽"],["school bag","🎒"],["orange","🍊"],["dog","🐕"],["pap","🥣"],["apple","🍎"],["bus","🚌"],["book","📚"]];
 return words.map(([word,pic],i)=>{const wrong=words.filter((_,j)=>j!==i).slice(0,2);return task("listen-picture","Listen carefully. Which picture did Lumi say?",["👂","🔊"],[[word,word,pic],[wrong[0][0],wrong[0][0],wrong[0][1]],[wrong[1][0],wrong[1][0],wrong[1][1]]],word,"Listen to the word, then find the matching picture.",word);});
}
function rhymeTasks():Task[]{
 const rows=[["cat","hat","🐱","🎩","sun","☀️"],["sun","fun","☀️","🎉","pig","🐷"],["pig","wig","🐷","💇","cat","🐱"],["dog","log","🐶","🪵","hat","🎩"],["fox","box","🦊","📦","sun","☀️"],["hen","pen","🐔","🖊️","pig","🐷"],["bee","tree","🐝","🌳","dog","🐶"]];
 return rows.map(([a,b,pa,pb,d,pd])=>task("rhyme",`Which word rhymes with ${a}?`,[pa,pb,"👂"],[[b,b,pb],[d,d,pd],["car","car","🚗"]],b,"Rhyming words sound the same at the end."));
}
function syllableTasks():Task[]{
 const rows:Array<[string,string,number,string]>=[["banana","ba-na-na",3,"🍌"],["taxi","tax-i",2,"🚕"],["mielie","mie-lie",2,"🌽"],["soccer","soc-cer",2,"⚽"],["elephant","el-e-phant",3,"🐘"],["apple","ap-ple",2,"🍎"],["pap","pap",1,"🥣"],["tomato","to-ma-to",3,"🍅"],["schoolbag","school-bag",2,"🎒"],["orange","or-ange",2,"🍊"]];
 return rows.map(([word,split,n,pic])=>task("syllable",`Clap the parts in ${word}. How many claps?`,[pic,split,"👏"],[[String(n),String(n), "👏"],[String(Number(n)+1),String(Number(n)+1),"🙌"],[String(Number(n)+2),String(Number(n)+2),"👋"]],String(n),"Say the word slowly and clap each beat."));
}
function soundText(letter:string,word:string){const sounds:Record<string,string>={s:"sss",a:"ah",t:"tuh",p:"puh",i:"ih",n:"nnn",m:"mmm",d:"duh",g:"guh",o:"oh",c:"kuh",k:"kuh",e:"eh",u:"uh",r:"rrr",h:"hhh",b:"buh",f:"fff",l:"lll",j:"juh",v:"vvv",w:"wuh",x:"ks",y:"yuh",z:"zzz",qu:"kw"};return `${sounds[letter]||letter+" sound"}, ${word}`;}
function soundTasks(letters:string[],words:string[]):Task[]{
 const emoji:Record<string,string>={snake:"🐍",apple:"🍎",taxi:"🚕",pig:"🐷",insect:"🐜",nest:"🪺",moon:"🌙",dog:"🐕",goat:"🐐",orange:"🍊",cat:"🐈",kite:"🪁",egg:"🥚",umbrella:"☂️",rabbit:"🐇",hat:"🎩",ball:"⚽",fish:"🐟",lion:"🦁",jam:"🍓",van:"🚐",water:"🌊","x-ray":"🩻",yoyo:"🪀",zebra:"🦓",queen:"👑"};
 return letters.map((letter,i)=>{const wrong=words.filter((_,j)=>j!==i).slice(0,2);return task("initial-sound",`Which picture starts with the ${letter} sound?`,["🔊",letter.toUpperCase()],[[words[i],words[i],emoji[words[i]]||"🖼️"],[wrong[0],wrong[0],emoji[wrong[0]]||"🖼️"],[wrong[1],wrong[1],emoji[wrong[1]]||"🖼️"]],words[i],"Listen for the first sound in the word.",soundText(letter,words[i]));});
}
function letterTasks():Task[]{
 const letters="abcdefghijklmnopqrstuvwxyz".split("");
 const pairs=Array.from({length:13},(_,i)=>{const a=letters[i*2],b=letters[i*2+1];const good=a+" "+b;const wrong1=a+" "+letters[(i*2+2)%26];const wrong2=letters[(i*2+1)%26]+" "+letters[(i*2+3)%26];return task("letter-match",`Match uppercase ${a.toUpperCase()} and ${b.toUpperCase()} to their lowercase letters.`,[a.toUpperCase(),b.toUpperCase(),"🔤"],[[good,good,"🔡"],[wrong1,wrong1,"🔠"],[wrong2,wrong2,"🅰️"]],good,"Look carefully: each big letter has a matching small letter.");});
 const extra=[0,4,8,12,16,20,24].map(i=>{const letter=letters[i];const wrong1=letters[(i+1)%26],wrong2=letters[(i+2)%26];return task("letter-match",`Find the small letter that matches ${letter.toUpperCase()}.`,[letter.toUpperCase(),"🔤"],[[letter,letter,"🔡"],[wrong1,wrong1,"🔠"],[wrong2,wrong2,"🅰️"]],letter,"Big and small letters can look different but make the same letter.");});
 return [...pairs,...extra];
}
function endingTasks():Task[]{
 const rows=[["cat","t","🐱"],["dog","g","🐶"],["fish","sh","🐟"],["bus","s","🚌"],["sun","n","☀️"],["map","p","🗺️"],["hen","n","🐔"],["cup","p","🥤"],["fox","x","🦊"],["jam","m","🍓"]];
 return rows.map(([word,end,pic])=>{const wrong=(end==="s"?["t","m"]:end==="m"?["s","t"]:["s","m"]);return task("ending-sound",`What sound do you hear at the end of ${word}?`,[pic,"👂"],[[end,end,"🔊"],[wrong[0],wrong[0],"🐍"],[wrong[1],wrong[1],"🌙"]],end,"Say the word slowly and listen to its last sound.",word);});
}
function oppositeTasks():Task[]{
 const rows=[["big","small","🐘","🐜"],["hot","cold","☀️","🧊"],["up","down","⬆️","⬇️"],["happy","sad","😊","😢"],["long","short","📏","✏️"],["open","closed","🚪","🔒"],["full","empty","🥛","🫗"],["fast","slow","🚗","🐢"]];
 return rows.map(([a,b,pa,pb])=>task("opposite",`What is the opposite of ${a}?`,[pa,pb],[[b,b,pb],[a,a,pa],["same","The same","🤝"]],b,"Opposite words tell us about things that are different."));
}
function sequenceTasks():Task[]{
 const rows=[["Wake up","Brush teeth","Go to school","🛏️","🪥","🎒"],["Plant seed","Water plant","Flower grows","🌱","💧","🌼"],["Wash hands","Eat pap","Wash plate","🧼","🥣","🍽️"],["Put on shoes","Walk to taxi","Arrive at school","👟","🚶","🏫"],["Crack egg","Mix batter","Cook pancake","🥚","🥣","🥞"]];
 return rows.flatMap(([first,next,last,p1,p2,p3])=>[task("sequence", "What happens FIRST in this story?",["1️⃣","➡️","?"],[[first,first,p1],[next,next,p2],[last,last,p3]],first,"Look for the beginning of the story."),task("sequence",`What happens NEXT after: ${first}?`,[p1,"➡️","?"],[[next,next,p2],[last,last,p3],[first,first,p1]],next,"Think about what comes after the first picture."),task("sequence","What happens LAST in this story?",["➡️","3️⃣","?"],[[last,last,p3],[first,first,p1],[next,next,p2]],last,"Find the ending of the picture story.")]);
}
function vocabTasks():Task[]{
 const rows=[["red","colour","🔴"],["nose","body part","👃"],["lion","animal","🦁"],["mielie","food","🌽"],["pencil","school thing","✏️"],["blue","colour","🔵"],["hand","body part","✋"],["goat","animal","🐐"],["pap","food","🥣"],["school bag","school thing","🎒"]];
 return rows.map(([word,kind,pic])=>task("vocabulary",`Which picture shows a ${kind}?`,["🌈","🧍","🏫"],[[word,word,pic],["taxi","taxi","🚕"],["soccer ball","soccer ball","⚽"]],word,"Look at the picture and say its name."));
}
const letterGroups=[
 {id:"sounds-satpin",title:"Initial Sounds: s, a, t, p, i, n",letters:["s","a","t","p","i","n"],words:["snake","apple","taxi","pig","insect","nest"],pics:["🐍","🍎","🚕","🐷","🐜","🪺"],term:1,colour:"mint"},
 {id:"sounds-mdgock",title:"Initial Sounds: m, d, g, o, c, k",letters:["m","d","g","o","c","k"],words:["moon","dog","goat","orange","cat","kite"],pics:["🌙","🐕","🐐","🍊","🐈","🪁"],term:2,colour:"sky"},
 {id:"sounds-eurhbfl",title:"Initial Sounds: e, u, r, h, b, f, l",letters:["e","u","r","h","b","f","l"],words:["egg","umbrella","rabbit","hat","ball","fish","lion"],pics:["🥚","☂️","🐇","🎩","⚽","🐟","🦁"],term:2,colour:"lavender"},
 {id:"sounds-jvwxyzqu",title:"Initial Sounds: j, v, w, x, y, z, qu",letters:["j","v","w","x","y","z","qu"],words:["jam","van","water","x-ray","yoyo","zebra","queen"],pics:["🍓","🚐","🌊","🩻","🪀","🦓","👑"],term:3,colour:"peach"}
];
const topics:GradeRLanguageTopic[]=[
 {id:"listening-name",title:"My Name and Listening Skills",term:1,capsFocus:"Listen attentively, respond to oral instructions and identify familiar sounds and words.",icon:"👂",colour:"peach",learnCards:[learn("Listening ears","I look, listen and wait for my turn to speak.","👂✨","Listening ears"),learn("Words have meaning","I listen to a word and find the picture that matches it.","🚕⚽🎒","Familiar South African objects"),learn("My name is special","I can say my name and listen when a friend says theirs.","😊💬","Children greeting")],questions:makeQuestions(listenTasks(),"listening")},
 {id:"rhyming-words",title:"Rhyming Words",term:1,capsFocus:"Recognise and enjoy words that rhyme through songs, games and oral language.",icon:"🎵",colour:"sunshine",learnCards:[learn("Words can rhyme","Rhyming words have the same ending sound.","🐱🎩","Cat and hat"),learn("Listen to the end","Cat and hat rhyme because they end with the same sound.","☀️🎉","Sun and fun"),learn("Play the rhyme game","I can hear rhymes in songs and stories.","🐷💇","Pig and wig")],questions:makeQuestions(rhymeTasks(),"rhyme")},
 {id:"clapping-syllables",title:"Clapping Syllables",term:1,capsFocus:"Clap and count syllables in familiar names and everyday words.",icon:"👏",colour:"gold",learnCards:[learn("Words have beats","A word can have one, two or more beats.","👏","Clapping hands"),learn("Clap each part","Ba-na-na has three parts, so we clap three times.","🍌👏👏👏","Banana syllables"),learn("Try familiar words","We can clap the beats in taxi, mielie and soccer.","🚕🌽⚽","Everyday words")],questions:makeQuestions(syllableTasks(),"syllable")},
 ...letterGroups.map((g):GradeRLanguageTopic=>({id:g.id,title:g.title,term:g.term,capsFocus:`Hear, identify and say the initial sounds ${g.letters.join(", ")} in familiar words.`,icon:"🔤",colour:g.colour,learnCards:[learn("Listen to the sound",`The letter ${g.letters[0]} says its sound, like ${g.words[0]}.`,g.pics[0]+"🔊",`The ${g.letters[0]} sound`,soundText(g.letters[0],g.words[0]),g.letters[0]),learn("Find the first sound",`Listen for ${g.letters[1]} in ${g.words[1]}.`,g.pics[1]+"👂",`The ${g.letters[1]} sound`,soundText(g.letters[1],g.words[1]),g.letters[1]),learn("Say it and spot it",`We will listen for ${g.letters.slice(2).join(", ")} in words like ${g.words.slice(2).join(", ")}.`,g.pics.slice(2).join(" ")+"✨",`More sounds: ${g.letters.slice(2).join(", ")}`,g.letters.slice(2).map((letter,i)=>soundText(letter,g.words[i+2])).join(". "),g.letters[2]) ] as GradeRLanguageTopic["learnCards"],questions:makeQuestions(soundTasks(g.letters,g.words),"sound-"+g.id)})),
 {id:"letter-recognition",title:"Letter Recognition a–z",term:3,capsFocus:"Recognise and match uppercase and lowercase letters in the alphabet.",icon:"🔠",colour:"lilac",learnCards:[learn("Big letters","We can name all the big letters from A to Z.","A B C … Z","Uppercase alphabet","A, B, C, all the way to Z","A"),learn("Small letters","We can find all the small letters from a to z.","a b c … z","Lowercase alphabet","a, b, c, all the way to z","a"),learn("Match the letters","Every big letter has a small-letter partner, from Aa to Zz.","Aa Bb Cc … Zz","Uppercase and lowercase pairs","A matches a, B matches b, all the way to Z and z","a")],questions:makeQuestions(letterTasks(),"letter")},
 {id:"ending-sounds",title:"Ending Sounds",term:3,capsFocus:"Listen for and identify the final sounds in simple familiar words.",icon:"🔚",colour:"aqua",learnCards:[learn("Listen to the last sound","Words have a sound at the beginning and at the end.","🐱👂","Cat"),learn("Stretch the word","Say ca-t slowly and hear the t at the end.","🐈➡️","Cat ending sound","cat, c-a-t"),learn("Try another word","Dog ends with the g sound.","🐕🔊","Dog ending sound","dog, d-o-g")],questions:makeQuestions(endingTasks(),"ending")},
 {id:"opposites",title:"Opposites",term:3,capsFocus:"Understand and use everyday words that describe opposite meanings.",icon:"↔️",colour:"blue",learnCards:[learn("Words can be opposites","Opposite words have very different meanings.","🐘🐜","Big and small"),learn("Look for the difference","Hot and cold tell us about different temperatures.","☀️🧊","Hot and cold"),learn("Show the opposite","Up and down are opposite directions.","⬆️⬇️","Up and down")],questions:makeQuestions(oppositeTasks(),"opposite")},
 {id:"picture-stories",title:"Picture Stories: First, Next, Last",term:4,capsFocus:"Sequence three pictures and retell a familiar event using first, next and last.",icon:"📖",colour:"coral",learnCards:[learn("Stories have an order","A story tells us what happens first, next and last.","1️⃣2️⃣3️⃣","Three story steps"),learn("Look at the clues","Pictures help us work out what happens next.","🌱💧🌼","A plant growing"),learn("Tell the story","I can use first, next and last to tell what happened.","🛏️🪥🎒","Daily routine story")],questions:makeQuestions(sequenceTasks(),"sequence")},
 {id:"vocabulary",title:"Vocabulary: Words Around Me",term:4,capsFocus:"Name and describe familiar colours, body parts, animals, food and school objects.",icon:"🧠",colour:"orange",learnCards:[learn("Colours","I can name colours I see around me.","🔴🟡🔵","Red yellow and blue"),learn("My world","I can name body parts and animals.","👃🦁🐐","Body parts and animals"),learn("Everyday words","I can name food and things I use at school.","🌽🥣🎒","Food and school things")],questions:makeQuestions(vocabTasks(),"vocabulary")}
];
for(const topic of topics){if(topic.questions.length!==20)throw new Error(`Topic ${topic.id} must have exactly 20 questions`);for(const question of topic.questions){if(question.choices.length!==3)throw new Error(`Question ${question.id} must have exactly three choices`);}}
export const gradeRLanguageTopics=topics;
export const gradeRLanguageQuestionCounts=topics.map(topic=>({id:topic.id,title:topic.title,count:topic.questions.length}));
