export type GradeRQuestionType = "tap-picture" | "count" | "sort" | "pattern" | "find-shape" | "story";
export type GradeRChoice = { id: string; label: string; picture: string };
export type GradeRQuestion = { id: string; type: GradeRQuestionType; positionLayout?: { axis: "horizontal" | "vertical" | "relation"; target: "left" | "right" | "up" | "down" | "on" | "under" | "in" | "out" | "front" | "behind"; targetX: number; targetY: number; otherX: number; otherY: number; object: string; landmark: string }; difficulty: "Easy" | "Medium" | "Challenge"; prompt: string; picture: string[]; choices: GradeRChoice[]; answer: string; hint: string };
export type GradeRLearnCard = { title: string; sentence: string; picture: string; alt: string };
export type GradeRMathsTopic = { id: string; title: string; term: number; capsFocus: string; icon: string; colour: string; learnCards: [GradeRLearnCard, GradeRLearnCard, GradeRLearnCard]; questions: GradeRQuestion[] };

const c = (id: string, label: string, picture: string): GradeRChoice => ({ id, label, picture });
const q = (id: string, type: GradeRQuestionType, prompt: string, picture: string[], choices: GradeRChoice[], answer: string, hint: string): GradeRQuestion => ({
  id, type, difficulty: Number(id.slice(1)) <= 7 ? "Easy" : Number(id.slice(1)) <= 14 ? "Medium" : "Challenge", prompt, picture, choices, answer, hint
});
const choices = (...items: [string,string,string][]) => items.map(([id,label,picture]) => c(id,label,picture));
const make = (id: string, type: GradeRQuestionType, prompt: string, picture: string[], opts: [string,string,string][], answer: string, hint: string) => q(id,type,prompt,picture,choices(...opts),answer,hint);

function countingQuestions(max: number, object: string, icon: string): GradeRQuestion[] {
  const out: GradeRQuestion[] = [];
  for (let i=1;i<=20;i++) {
    const n = i<=7 ? ((i-1)%Math.min(max,5))+1 : i<=14 ? ((i-8)%max)+1 : ((i-15)%max)+1;
    const distractors = [Math.max(1,n-1), Math.min(max,n+1), n===1?Math.min(max,3):Math.max(1,n-2)];
    const unique = [...new Set([n,...distractors])];
    while(unique.length<3) unique.push(Math.min(max,unique[unique.length-1]+1));
    const opts = unique.slice(0,3).map((v,j)=>[String(v),String(v),["🔵","🟡","🟣"][j]] as [string,string,string]);
    const visual = Array.from({length:n},()=>icon);
    const kind: GradeRQuestionType = i%4===0?"tap-picture":"count";
    out.push(make("q"+i,kind, i%3===0 ? "Tap each picture with Lumi. How many "+object+" are there?" : "Count the "+object+". Which number shows how many?",visual,opts,String(n),"Touch each picture once and say the numbers aloud."));
  }
  return out;
}

function buildQuestions(id: string): GradeRQuestion[] {
  if (id==="count-1-5") return countingQuestions(5,"apples","🍎");
  if (id==="count-1-10") return countingQuestions(10,"soccer balls","⚽");
  const rows: Array<[GradeRQuestionType,string,string[],[string,string,string][],string,string]> = [];
  const positionLayouts: Array<GradeRQuestion["positionLayout"]> = [];
  const add=(type:GradeRQuestionType,prompt:string,pic:string[],opts:[string,string,string][],answer:string,hint:string)=>rows.push([type,prompt,pic,opts,answer,hint]);
  if(id==="number-names"){
    const nums=[["1","one","🍊"],["2","two","🍎"],["3","three","⚽"],["4","four","🎒"],["5","five","⭐"],["6","six","🍌"],["7","seven","🧸"],["8","eight","🟣"],["9","nine","🚕"],["10","ten","🌼"]];
    for(let i=0;i<20;i++){const [n,name,em]=nums[i%10]; const reverse=i>=10; add("tap-picture",reverse?`Which number is called ${name}?`:`Find the number ${n} (${name}).`,[em],[[`a${i}`,reverse?n:name, "🟢"],[`b${i}`,reverse?nums[(i+2)%10][1]:nums[(i+2)%10][0],"🟡"],[`c${i}`,reverse?nums[(i+4)%10][1]:nums[(i+4)%10][0],"🟣"]],reverse?n:name,"Say the number and its name together.");}
  } else if(id==="more-less-same"){
    const sets=[[2,4],[5,3],[3,3],[1,4],[4,2],[5,5],[2,1],[3,5],[4,4],[1,3]];
    for(let i=0;i<20;i++){const [a,b]=sets[i%10];const relation=a>b?"more":a<b?"less":"the same";add(i%2?"sort":"tap-picture",`Which group has ${relation} objects?`,[`🍎 × ${a}`,`🍊 × ${b}`],[[`left${i}`,`Left group (${a})`,"🍎"],[`right${i}`,`Right group (${b})`,"🍊"],[`same${i}`,"They are the same","🤝"]],a===b?`same${i}`:a>b?`left${i}`:`right${i}`,"Look carefully and count both groups.");}
  } else if(id==="sorting"){
    const tasks:Array<[string,string,[string,string,string],string]>=[["Put the red things together.","🍎 🍓 🚕",["Red","Blue","Big"],"Red"],["Which group has the big objects?","🚌 🐜 ⚽",["Small","Big","Round"],"Big"],["Sort the circles.","⚽ 🍊 🧊",["Round","Pointy","Square"],"Round"],["Find the yellow things.","🌞 🍌 🥦",["Green","Yellow","Red"],"Yellow"],["Which is small?","🐘 🐜 🚌",["Big","Small","Long"],"Small"]];
    for(let i=0;i<20;i++){const [p,pic,opts,ans]=tasks[i%5];add("sort",p,[pic],[["x"+i,opts[0],"🔴"],["y"+i,opts[1],"🟡"],["z"+i,opts[2],"🔵"]],ans,"Look at the colour, size or shape before you sort.");}
  } else if(id==="patterns"){
    const pats:Array<[string,string,string,string,string]>=[["🔴 🔵 🔴 🔵 ?","🔴","🔵","🟡","🔴"],["🍎 🍊 🍎 🍊 ?","🍎","🍊","🍌","🍎"],["⭐ ⭐ 🌙 ⭐ ⭐ ?","⭐","🌙","☀️","🌙"],["🔺 🔺 🟦 🔺 🔺 ?","🔺","🟦","⚪","🟦"],["🔴 🔵 🟡 🔴 🔵 ?","🔴","🔵","🟡","🟡"],["🍎 🍎 🍊 🍎 🍎 ?","🍎","🍊","🍌","🍊"]];
    for(let i=0;i<20;i++){const [p,a,b,d,ans]=pats[i%6];add("pattern","What comes next in this pattern?",[p],[["pa"+i,a,"🟢"],["pb"+i,b,"🔵"],["pc"+i,d,"🟣"]],ans,"Say the pattern aloud. What repeats next?");}
  } else if(id==="shapes"){
    const shapes:Array<[string,string,string]>=[["circle","⚽","🟠"],["square","🟦","🟪"],["triangle","🔺","🔻"],["rectangle","🚪","📏"]];
    for(let i=0;i<20;i++){const [name,pic]=shapes[i%4];const others=shapes.filter(s=>s[0]!==name);add("find-shape",`Find the ${name} in the picture.`,[pic,"🏠","🪟"],[[`s1${i}`,name,pic],[`s2${i}`,others[0][0],others[0][1]],[`s3${i}`,others[1][0],others[1][1]]],name,"Look at the sides and corners. Is it round or does it have straight sides?");}
  } else if(id==="position"){
    const tasks:Array<[string,string,[string,string,string],string]>=[
      ["Tap the teddy ON the box.","🧸 📦",["On the box","Under the box","Inside the box"],"On the box"],
      ["Tap the ball UNDER the box.","⚽ 📦",["On the box","Under the box","Inside the box"],"Under the box"],
      ["Tap the apple IN the basket.","🍎 🧺",["In the basket","Out of the basket","Behind the basket"],"In the basket"],
      ["Tap the orange OUT of the basket.","🍊 🧺",["In the basket","Out of the basket","Under the basket"],"Out of the basket"],
      ["Tap the child IN FRONT of the tree.","🧒 🌳",["In front of the tree","Behind the tree","Beside the tree"],"In front of the tree"],
      ["Tap the child BEHIND the tree.","🧒 🌳",["In front of the tree","Behind the tree","Beside the tree"],"Behind the tree"],
      ["Tap the ball on the LEFT.","⚽ ⚽",["Left","Right","Middle"],"Left"],
      ["Tap the ball on the RIGHT.","⚽ ⚽",["Left","Right","Middle"],"Right"],
      ["Tap the toy on the LEFT.","🧸 🧸",["Left","Right","Middle"],"Left"],
      ["Tap the toy on the RIGHT.","🧸 🧸",["Left","Right","Middle"],"Right"],
      ["Tap the star at the TOP.","⭐ ⭐",["Up","Down","Middle"],"Up"],
      ["Tap the star at the BOTTOM.","⭐ ⭐",["Up","Down","Middle"],"Down"],
      ["Tap the ball at the TOP.","⚽ ⚽",["Up","Down","Middle"],"Up"],
      ["Tap the ball at the BOTTOM.","⚽ ⚽",["Up","Down","Middle"],"Down"],
      ["Tap the teddy ON the chair.","🧸 🪑",["On the chair","Under the chair","Beside the chair"],"On the chair"],
      ["Tap the ball UNDER the chair.","⚽ 🪑",["On the chair","Under the chair","Beside the chair"],"Under the chair"],
      ["Tap the apple IN the box.","🍎 📦",["In the box","Out of the box","Behind the box"],"In the box"],
      ["Tap the ball OUT of the box.","⚽ 📦",["In the box","Out of the box","Under the box"],"Out of the box"],
      ["Tap the child IN FRONT of the bus.","🧒 🚌",["In front of the bus","Behind the bus","Inside the bus"],"In front of the bus"],
      ["Tap the child BEHIND the bus.","🧒 🚌",["In front of the bus","Behind the bus","Inside the bus"],"Behind the bus"]
    ];
    for(let i=0;i<20;i++){
      const [p,pic,opts,ans]=tasks[i];
      add("tap-picture",p,[pic],[["p1"+i,opts[0],"🟢"],["p2"+i,opts[1],"🟡"],["p3"+i,opts[2],"🟣"]],ans,"Look at the whole picture. Left and right are from your point of view.");
      if(i===0)positionLayouts[i]={axis:"relation",target:"on",targetX:50,targetY:27,otherX:50,otherY:68,object:"🧸",landmark:"📦"};
      if(i===1)positionLayouts[i]={axis:"relation",target:"under",targetX:50,targetY:78,otherX:50,otherY:34,object:"⚽",landmark:"📦"};
      if(i===2)positionLayouts[i]={axis:"relation",target:"in",targetX:50,targetY:57,otherX:50,otherY:57,object:"🍎",landmark:"🧺"};
      if(i===3)positionLayouts[i]={axis:"relation",target:"out",targetX:82,targetY:52,otherX:35,otherY:52,object:"🍊",landmark:"🧺"};
      if(i===4)positionLayouts[i]={axis:"relation",target:"front",targetX:35,targetY:74,otherX:63,otherY:43,object:"🧒",landmark:"🌳"};
      if(i===5)positionLayouts[i]={axis:"relation",target:"behind",targetX:57,targetY:49,otherX:50,otherY:50,object:"🧒",landmark:"🌳"};
      if(i>=6&&i<=9){const target=ans.toLowerCase() as "left"|"right";positionLayouts[i]={axis:"horizontal",target,targetX:target==="left"?18:82,targetY:50,otherX:target==="left"?82:18,otherY:50,object:i>=8?"🧸":"⚽",landmark:""};}
      if(i>=10&&i<=13){const target=ans.toLowerCase() as "up"|"down";positionLayouts[i]={axis:"vertical",target,targetX:50,targetY:target==="up"?18:82,otherX:50,otherY:target==="up"?82:18,object:i<12?"⭐":"⚽",landmark:""};}
      if(i===14)positionLayouts[i]={axis:"relation",target:"on",targetX:50,targetY:25,otherX:50,otherY:68,object:"🧸",landmark:"🪑"};
      if(i===15)positionLayouts[i]={axis:"relation",target:"under",targetX:50,targetY:79,otherX:50,otherY:34,object:"⚽",landmark:"🪑"};
      if(i===16)positionLayouts[i]={axis:"relation",target:"in",targetX:50,targetY:57,otherX:50,otherY:57,object:"🍎",landmark:"📦"};
      if(i===17)positionLayouts[i]={axis:"relation",target:"out",targetX:82,targetY:52,otherX:35,otherY:52,object:"⚽",landmark:"📦"};
      if(i===18)positionLayouts[i]={axis:"relation",target:"front",targetX:35,targetY:74,otherX:63,otherY:43,object:"🧒",landmark:"🚌"};
      if(i===19)positionLayouts[i]={axis:"relation",target:"behind",targetX:57,targetY:49,otherX:50,otherY:50,object:"🧒",landmark:"🚌"};
    }
  } else if(id==="measurement"){
    const tasks:Array<[string,string,[string,string,string],string]>=[["Which is bigger?","🐘 🐜",["Elephant","Ant","Same size"],"Elephant"],["Which is longer?","🚌 ✏️",["Bus","Pencil","Same length"],"Bus"],["Which is taller?","🌳 🌱",["Tree","Seedling","Same height"],"Tree"],["Which is heavier?","🪨 🪶",["Stone","Feather","Same weight"],"Stone"],["Which is full?","🥛 🥛",["Full glass","Empty glass","Both empty"],"Full glass"],["Which is shorter?","🦒 🐕",["Giraffe","Dog","Same height"],"Dog"],["Which is empty?","🪣 💧",["Empty bucket","Full bucket","Both full"],"Empty bucket"]];
    for(let i=0;i<20;i++){const [p,pic,opts,ans]=tasks[i%7];add("tap-picture",p,[pic],[["m1"+i,opts[0],"🟢"],["m2"+i,opts[1],"🟡"],["m3"+i,opts[2],"🟣"]],ans,"Compare the two objects carefully.");}
  } else if(id==="days-routine"){
    const tasks:Array<[string,string,[string,string,string],string]>=[["What day comes after Monday?","MON → ?",["Tuesday","Sunday","Friday"],"Tuesday"],["What day comes before Friday?","? → FRI",["Thursday","Saturday","Monday"],"Thursday"],["What do we do first in the morning?","🌅",["Wake up","Go to bed","Eat supper"],"Wake up"],["What comes after breakfast?","🥣",["Get dressed","Sleep at night","Brush teeth tomorrow"],"Get dressed"],["What day comes after Saturday?","SAT → ?",["Sunday","Tuesday","Wednesday"],"Sunday"]];
    for(let i=0;i<20;i++){const [p,pic,opts,ans]=tasks[i%5];add("pattern",p,[pic],[["d1"+i,opts[0],"🟢"],["d2"+i,opts[1],"🟡"],["d3"+i,opts[2],"🟣"]],ans,"Think about the order of the days or daily routine.");}
  } else if(id==="ordinal"){
    const tasks:Array<[string,string,[string,string,string],string]>=[["Who is first in the taxi queue?","🚕 🚌 🚗 🚙",["Taxi","Bus","Car"],"Taxi"],["Which runner is third?","🥇 🥈 🥉 🏅",["First","Second","Third"],"Third"],["What comes after second?","1st 2nd ?",["Third","Fourth","First"],"Third"],["Which is fifth?","1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣",["Third","Fourth","Fifth"],"Fifth"],["Who is fourth?","🐻 🐼 🦁 🐸 🐵",["Bear","Frog","Monkey"],"Frog"]];
    for(let i=0;i<20;i++){const [p,pic,opts,ans]=tasks[i%5];add("tap-picture",p,[pic],[["o1"+i,opts[0],"🟢"],["o2"+i,opts[1],"🟡"],["o3"+i,opts[2],"🟣"]],ans,"Start at the first object and count its place in the line.");}
  } else if(id==="colours-around-me"){
    const tasks:Array<[string,string,string,[string,string,string],string]>=[
      ["Find the red object.","🍎","apple",["Apple","Banana","Grass"],"Apple"],
      ["What colour is the banana?","🍌","banana",["Yellow","Blue","Purple"],"Yellow"],
      ["What colour is the taxi?","🚕","taxi",["Yellow","Green","Pink"],"Yellow"],
      ["What colour is the grass?","🌿","grass",["Green","Red","Blue"],"Green"],
      ["Which objects are red?","🍎 🍓","red objects",["Red","Blue","Yellow"],"Red"],
      ["Find the yellow object.","🍌","banana",["Banana","Soccer ball","Blue book"],"Banana"],
      ["Which group has only green things?","🌿 🥦","green things",["Grass and broccoli","Apple and strawberry","Banana and taxi"],"Grass and broccoli"],
      ["What colour is the sky on a clear day?","☀️ 🌤️","sky",["Blue","Orange","Purple"],"Blue"],
      ["Find the blue object.","🚌","blue bus",["Blue bus","Red apple","Yellow banana"],"Blue bus"],
      ["Sort the red things.","🍓 🍎","red things",["Strawberry and apple","Banana and lemon","Grass and leaf"],"Strawberry and apple"],
      ["What colour is a ripe tomato?","🍅","tomato",["Red","Blue","Black"],"Red"],
      ["What colour is a lemon?","🍋","lemon",["Yellow","Purple","Green"],"Yellow"],
      ["Which colour comes next: red, yellow, red, yellow?","🔴 🟡 🔴 🟡 ?","pattern",["Red","Blue","Green"],"Red"],
      ["Which colour comes next: blue, green, blue, green?","🔵 🟢 🔵 🟢 ?","pattern",["Blue","Yellow","Red"],"Blue"],
      ["Which colour comes next: red, red, blue, red, red, blue?","🔴 🔴 🔵 🔴 🔴 🔵 ?","pattern",["Red","Green","Yellow"],"Red"],
      ["Find the green object.","🥦","broccoli",["Broccoli","Orange","Strawberry"],"Broccoli"],
      ["What colour is an orange fruit?","🍊","orange fruit",["Orange","Blue","Pink"],"Orange"],
      ["Which group has yellow things?","🍌 🌽","yellow things",["Banana and mielie","Grass and broccoli","Blue bus and sky"],"Banana and mielie"],
      ["Put the same colours together. Which pair matches?","🔴 🔴","red pair",["Two red apples","Blue ball and yellow taxi","Green leaf and red apple"],"Two red apples"],
      ["What colour is a strawberry?","🍓","strawberry",["Red","Purple","Blue"],"Red"]
    ];
    const optionPicture=(value:string)=>({Apple:"🍎",Banana:"🍌",Yellow:"🟡",Red:"🔴",Green:"🟢",Blue:"🔵",Orange:"🟠",Broccoli:"🥦","Blue bus":"🚌","Grass and broccoli":"🌿 🥦","Strawberry and apple":"🍓 🍎","Banana and mielie":"🍌 🌽","Two red apples":"🍎 🍎","Red things":"🍎 🍓","Yellow things":"🍌 🌽"} as Record<string,string>)[value]||"🟣";
    for(let i=0;i<20;i++){const [prompt,pic,label,opts,answer]=tasks[i];add("sort",prompt,[pic],[[`colour-a${i}`,opts[0],optionPicture(opts[0])],[`colour-b${i}`,opts[1],optionPicture(opts[1])],[`colour-c${i}`,opts[2],optionPicture(opts[2])]],answer,"Look at the object. Think about its real colour.");}
  } else if(id==="stories"){
    const tasks:Array<[string,string,[string,string,string],string]>=[["There are 2 apples. Mum gives you 1 more. How many now?","🍎 🍎 ➜ 🍎",["2 apples","3 apples","4 apples"],"3 apples"],["You have 5 oranges and eat 1. How many are left?","🍊 🍊 🍊 🍊 🍊",["3 oranges","4 oranges","5 oranges"],"4 oranges"],["Two children have a ball each. One more child joins. How many balls?","⚽ ⚽ ➜ ⚽",["2 balls","3 balls","4 balls"],"3 balls"],["There are 4 taxis. One drives away. How many stay?","🚕 🚕 🚕 🚕",["2 taxis","3 taxis","4 taxis"],"3 taxis"],["You have 3 sweets and get 2 more. How many sweets?","🍬 🍬 🍬 ➜ 🍬 🍬",["4 sweets","5 sweets","3 sweets"],"5 sweets"]];
    for(let i=0;i<20;i++){const [p,pic,opts,ans]=tasks[i%5];add("story",p,[pic],[["a1"+i,opts[0],"🟢"],["a2"+i,opts[1],"🟡"],["a3"+i,opts[2],"🟣"]],ans,"Act out the story with your fingers or real objects.");}
  }
  return rows.map((r,i)=>({...make("q"+(i+1),r[0],r[1],r[2],r[3],r[4],r[5]),...(positionLayouts[i]?{positionLayout:positionLayouts[i]}:{})}));
}

const topic = (id:string,title:string,term:number,capsFocus:string,icon:string,colour:string,learnCards:GradeRMathsTopic["learnCards"]):GradeRMathsTopic => ({id,title,term,capsFocus,icon,colour,learnCards,questions:buildQuestions(id)});

export const gradeRMathsTopics: GradeRMathsTopic[] = [
 topic("count-1-5","Counting Objects 1–5",1,"Count concrete objects reliably from 1 to 5; match each object to one number word.", "🍎","peach",[
  {title:"Touch and count",sentence:"Touch each apple once and count: one, two, three!",picture:"🍎 🍎 🍎",alt:"Three red apples"},
  {title:"One number for each",sentence:"Every object gets one number as we count it.",picture:"⚽  ⚽  ⚽  ⚽",alt:"Four soccer balls"},
  {title:"Show me five",sentence:"Five is a whole hand of fingers.",picture:"🖐️",alt:"A hand showing five fingers"}]),
 topic("count-1-10","Counting Objects 1–10",1,"Count a collection of up to ten objects using one-to-one correspondence.", "⚽","mint",[
  {title:"Count slowly",sentence:"Point to each soccer ball once as you count.",picture:"⚽ ⚽ ⚽ ⚽ ⚽",alt:"Five soccer balls"},
  {title:"Keep going",sentence:"After five, we count six, seven, eight, nine, ten.",picture:"🍊 🍊 🍊 🍊 🍊 🍊",alt:"Six oranges"},
  {title:"Ten together",sentence:"Ten objects make a group of ten.",picture:"⭐ ⭐ ⭐ ⭐ ⭐ ⭐ ⭐ ⭐ ⭐ ⭐",alt:"Ten stars"}]),
 topic("number-names","Number Recognition 1–10",1,"Recognise number symbols 1–10 and connect each symbol with its spoken name.", "🔢","lavender",[
  {title:"See the symbol",sentence:"This is the number 3. We say three.",picture:"3",alt:"Large number three"},
  {title:"Match the name",sentence:"The word seven and the symbol 7 mean the same number.",picture:"7  seven",alt:"Number seven and its name"},
  {title:"Numbers everywhere",sentence:"We see numbers on houses, taxis and calendars.",picture:"1 2 3 4 5 6 7 8 9 10",alt:"Numbers one to ten"}]),
 topic("more-less-same","More, Less and Same",2,"Compare two collections and describe them using more, fewer/less and the same.", "⚖️","sunshine",[
  {title:"More means a bigger group",sentence:"This side has more apples because it has extra apples.",picture:"🍎 🍎 🍎  |  🍎",alt:"Three apples compared with one"},
  {title:"Less means fewer",sentence:"This group has fewer soccer balls.",picture:"⚽ ⚽  |  ⚽ ⚽ ⚽",alt:"Two soccer balls compared with three"},
  {title:"Same means equal",sentence:"Both groups have the same number of oranges.",picture:"🍊 🍊 🍊  |  🍊 🍊 🍊",alt:"Two equal groups of oranges"}]),
 topic("sorting","Sorting by Colour, Size and Shape",2,"Sort and classify familiar objects by one attribute: colour, size or shape.", "🧺","sky",[
  {title:"Sort by colour",sentence:"Put objects with the same colour together.",picture:"🔴 🔴 🔵 🔵",alt:"Red and blue groups"},
  {title:"Sort by size",sentence:"Big things go together and small things go together.",picture:"🐘 🐘 🐜 🐜",alt:"Big elephants and small ants"},
  {title:"Sort by shape",sentence:"Look at the shape to find things that match.",picture:"⚪ 🔺 🟦 ⚪",alt:"Circle, triangle and square shapes"}]),
 topic("patterns","Patterns (ABAB, AABB, ABC)",2,"Copy, extend and create repeating patterns with two or three elements.", "🧩","lilac",[
  {title:"ABAB pattern",sentence:"Red, blue, red, blue. The two colours take turns.",picture:"🔴 🔵 🔴 🔵",alt:"ABAB red and blue pattern"},
  {title:"AABB pattern",sentence:"Two stars, two moons. Then the pattern starts again.",picture:"⭐ ⭐ 🌙 🌙",alt:"AABB star and moon pattern"},
  {title:"ABC pattern",sentence:"Circle, triangle, square. Three shapes repeat in order.",picture:"⚪ 🔺 🟦",alt:"ABC shape pattern"}]),
 topic("shapes","Shapes: Circle, Square, Triangle, Rectangle",2,"Recognise, name and describe common two-dimensional shapes in the environment.", "🔺","coral",[
  {title:"A circle",sentence:"A circle is round and has no corners.",picture:"🟠",alt:"Orange circle"},
  {title:"A triangle",sentence:"A triangle has three straight sides and three corners.",picture:"🔺",alt:"Red triangle"},
  {title:"A square and rectangle",sentence:"A square has four equal sides; a rectangle has two long and two short sides.",picture:"🟪 ▭",alt:"Square and rectangle"}]),
 topic("position","Position: On/Under, In/Out, Front/Behind, Left/Right, Up/Down",3,"Use position and direction words to describe where objects are in relation to each other.", "📦","aqua",[
  {title:"On, under, in and out",sentence:"On is above. Under is below. In is inside. Out is outside.",picture:"🧸 📦 ⚽ 🧺 🍎 🍊",alt:"Teddy on a box, ball under a box, apple in a basket and orange outside"},
  {title:"Front and behind",sentence:"Front is the side nearest you. Behind is the side farther away.",picture:"🧒 🌳",alt:"Child in front of a tree and child behind a tree"},
  {title:"Left, right, up and down",sentence:"Left is on your left. Right is on your right. Up is at the top. Down is at the bottom.",picture:"POSITION_DIRECTIONS",alt:"Large left, right, up and down arrows with L and R hand labels"}]),
 topic("measurement","Size and Measurement",3,"Compare familiar objects by size, length, height, mass and capacity using everyday language.", "📏","blue",[
  {title:"Big and small",sentence:"An elephant is big and an ant is small.",picture:"🐘 🐜",alt:"Big elephant and small ant"},
  {title:"Long and tall",sentence:"A bus is long and a tree can be tall.",picture:"🚌 🌳",alt:"Long bus and tall tree"},
  {title:"Heavy, light, full and empty",sentence:"A stone is heavy, a feather is light, and a cup can be full or empty.",picture:"🪨 🪶 🥛",alt:"Stone, feather and glass"}]),
 topic("days-routine","Days of the Week and Daily Routine Order",3,"Name days of the week and sequence familiar daily events using before and after.", "📅","purple",[
  {title:"Seven days",sentence:"Monday, Tuesday, Wednesday, Thursday, Friday, Saturday and Sunday.",picture:"📅",alt:"Calendar"},
  {title:"Before and after",sentence:"Tuesday comes after Monday and before Wednesday.",picture:"MON → TUE → WED",alt:"Three days in order"},
  {title:"My day",sentence:"We wake up, get ready, go to school, play and sleep.",picture:"🌅 🎒 🏫 ⚽ 🌙",alt:"Daily routine from morning to night"}]),
 topic("ordinal","Ordinal Numbers: First to Fifth",3,"Use ordinal language first, second, third, fourth and fifth to describe position in a sequence.", "🏁","orange",[
  {title:"First",sentence:"First means number one in a line or race.",picture:"🥇",alt:"Gold first-place medal"},
  {title:"Next places",sentence:"After first comes second, then third.",picture:"🥇 🥈 🥉",alt:"First second and third medals"},
  {title:"All five places",sentence:"We can name places from first all the way to fifth.",picture:"1st 2nd 3rd 4th 5th",alt:"Ordinal numbers first to fifth"}]),
 topic("colours-around-me","Colours Around Me",1,"Identify, name, compare and sort familiar objects by colour; recognise simple repeating colour patterns.","🎨","sky",[
  {title:"Meet the colours",sentence:"Red, yellow and blue are colours we see every day.",picture:"🍎 🍌 🚌",alt:"Red apple, yellow banana and blue bus"},
  {title:"Look around you",sentence:"A taxi can be yellow, grass is green and an orange is orange.",picture:"🚕 🌿 🍊",alt:"Yellow taxi, green grass and orange fruit"},
  {title:"Make a colour pattern",sentence:"Red, yellow, red, yellow. What colour comes next?",picture:"🔴 🟡 🔴 🟡",alt:"Red and yellow repeating pattern"}
]),
 topic("stories","Simple Addition and Subtraction with Pictures up to 5",4,"Solve everyday joining and taking-away stories with concrete objects and pictures up to five; no formal number sentences.", "🍊","gold",[
  {title:"Join the groups",sentence:"Two apples and one more apple make a group of three.",picture:"🍎 🍎 ➜ 🍎",alt:"Two apples joined by one more"},
  {title:"Take some away",sentence:"Five oranges and one taken away leaves four oranges.",picture:"🍊 🍊 🍊 🍊 🍊",alt:"Five oranges"},
  {title:"Tell the story",sentence:"Use the pictures and your fingers to act out what happens.",picture:"🧒 🍬 🍬 🍬",alt:"Child with sweets"}])
];

for (const lesson of gradeRMathsTopics) {
  if (lesson.questions.length !== 20) throw new Error(`Grade R Maths topic ${lesson.id} must contain exactly 20 questions.`);
  if (lesson.questions.some(question => question.choices.length !== 3)) throw new Error(`Every question in ${lesson.id} must have exactly three choices.`);
  // Position coordinate contract: LEFT x<33%, RIGHT x>66%, UP y<33%, DOWN y>66%; opposing objects must sit beyond the opposite 66%/33% boundary.
  if (lesson.id === "position") for (const question of lesson.questions) { const p=question.positionLayout; if (!p) throw new Error(`Missing position scene: ${question.id}`); if (p.axis === "horizontal" && ((p.target === "left" && !(p.targetX < 33 && p.otherX > 66)) || (p.target === "right" && !(p.targetX > 66 && p.otherX < 33)))) throw new Error(`Position coordinate mismatch: ${question.id}`); if (p.axis === "vertical" && ((p.target === "up" && !(p.targetY < 33 && p.otherY > 66)) || (p.target === "down" && !(p.targetY > 66 && p.otherY < 33)))) throw new Error(`Position coordinate mismatch: ${question.id}`); }
}

export const gradeRMathsQuestionCounts = gradeRMathsTopics.map(t => ({id:t.id,title:t.title,count:t.questions.length}));
