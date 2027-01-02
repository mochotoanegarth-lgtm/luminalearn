"use client";

import React from "react";
import Lumi from "../../app/components/Lumi";

type PictureProps={name:string;label?:string;showLabel?:boolean;size?:number;className?:string};
const WORD_PICTURES:Record<string,string>={
 apple:"🍎",apples:"🍎",orange:"🍊",oranges:"🍊",banana:"🍌",taxi:"🚕",bus:"🚌","soccer ball":"⚽","soccer balls":"⚽",ball:"⚽",balls:"⚽",elephant:"🐘",dog:"🐕",cat:"🐈",pig:"🐷",snake:"🐍",mielie:"🌽",corn:"🌽",pap:"🥣","school bag":"🎒",book:"📚",pencil:"✏️",lion:"🦁",goat:"🐐",fish:"🐟",rabbit:"🐇",hat:"🎩",moon:"🌙",sun:"☀️",star:"⭐",stars:"⭐",tree:"🌳",flower:"🌼",teddy:"🧸",basket:"🧺",box:"📦",egg:"🥚",jam:"🍓",van:"🚐",water:"💧",yoyo:"🪀",zebra:"🦓",queen:"👑",umbrella:"☂️",insect:"🐜",nest:"🪺",hand:"✋",nose:"👃",red:"",blue:"",yellow:"",green:"",purple:"",pink:""
};
const COLOURS:Record<string,string>={red:"#ff0000",blue:"#0000ff",yellow:"#ffff00",green:"#008000",purple:"#800080",pink:"#ff69b4",orange:"#ff8c00",black:"#000000",white:"#ffffff",brown:"#8b4513"};
const EMOJI_WORDS:Record<string,string>=Object.fromEntries(Object.entries(WORD_PICTURES).filter(([,v])=>v).map(([k,v])=>[v,k]));
function ObjectSvg({word}:{word:string}) {\n const w=word.toLowerCase();\n if(w==="apple"||w==="apples"||w==="strawberry")return <svg viewBox="0 0 120 120" role="img" aria-label={word}><path d="M60 28 Q48 6 66 7" fill="none" stroke="#76503a" strokeWidth="5" strokeLinecap="round"/><path d="M62 18 Q82 2 94 18 Q80 34 62 27" fill="#269447"/><path d="M60 30 C24 8 9 42 22 80 C31 111 50 113 60 104 C73 115 94 104 101 78 C112 40 88 10 60 30Z" fill="#ef3340" stroke="#b71c2c" strokeWidth="3"/><ellipse cx="42" cy="48" rx="7" ry="15" fill="#fff" opacity=".35"/></svg>;\n if(w==="banana")return <svg viewBox="0 0 120 120" role="img" aria-label="banana"><path d="M15 37 Q42 106 102 54 Q96 91 56 99 Q22 88 15 37Z" fill="#ffd629" stroke="#d99b00" strokeWidth="5" strokeLinejoin="round"/><path d="M14 34l8-7 7 8M100 53l9-7 3 8" stroke="#76503a" strokeWidth="6" strokeLinecap="round"/></svg>;\n if(w==="taxi")return <svg viewBox="0 0 120 120" role="img" aria-label="yellow taxi"><path d="M15 62h90l-7 28H20Z" fill="#ffd21f" stroke="#795b20" strokeWidth="4"/><path d="M34 61l12-22h30l15 22Z" fill="#ffe45c" stroke="#795b20" strokeWidth="4"/><rect x="48" y="44" width="14" height="15" fill="#8bd6f3"/><rect x="66" y="44" width="17" height="15" fill="#8bd6f3"/><circle cx="34" cy="91" r="10" fill="#292929"/><circle cx="88" cy="91" r="10" fill="#292929"/><rect x="52" y="29" width="18" height="9" rx="3" fill="#ffef85" stroke="#795b20" strokeWidth="2"/></svg>;\n if(w==="grass")return <svg viewBox="0 0 120 120" role="img" aria-label="green grass"><path d="M8 105L25 52l13 53 14-70 12 70 20-58 5 58 18-37 5 37Z" fill="#168b42" stroke="#08612d" strokeWidth="3" strokeLinejoin="round"/></svg>;\n if(w==="orange")return <svg viewBox="0 0 120 120" role="img" aria-label="orange fruit"><circle cx="60" cy="65" r="42" fill="#ff8c00" stroke="#c96a00" strokeWidth="4"/><path d="M60 23q-3-13 7-17M65 17q19-10 28 3q-14 12-28 5" fill="#269447"/></svg>;\n if(w==="bus")return <svg viewBox="0 0 120 120" role="img" aria-label="blue bus"><rect x="12" y="27" width="96" height="64" rx="13" fill="#1687d9" stroke="#14528b" strokeWidth="4"/><rect x="22" y="38" width="20" height="22" fill="#bdeeff"/><rect x="48" y="38" width="20" height="22" fill="#bdeeff"/><rect x="74" y="38" width="23" height="22" fill="#bdeeff"/><circle cx="34" cy="93" r="10" fill="#292929"/><circle cx="88" cy="93" r="10" fill="#292929"/></svg>;\n return null;\n}\nfunction Shape({name}:{name:string}) {
 const key=name.toLowerCase();
 const shape=key.includes("circle")||name==="⚪"||name==="🟠"||name==="🔴"?"circle":key.includes("triangle")||name==="🔺"||name==="🔻"?"triangle":key.includes("rectangle")||name==="▭"?"rectangle":key.includes("square")||name==="🟦"||name==="🟪"?"square":null;
 if(!shape)return null;
 return <svg viewBox="0 0 120 120" width="100%" height="100%" role="img" aria-label={key||shape}>
  {shape==="circle"?<circle cx="60" cy="60" r="43" fill={key==="circle"?"#ffb52e":name==="🔴"?"#ff0000":name==="⚪"?"#fff":"#ff9d24"} stroke="#5c4b72" strokeWidth="3"/>:shape==="triangle"?<path d="M60 12 L108 102 H12 Z" fill="#ff0000" stroke="#5c4b72" strokeWidth="3" strokeLinejoin="round"/>:shape==="square"?<rect x="16" y="16" width="88" height="88" rx="2" fill="#0000ff" stroke="#5c4b72" strokeWidth="3"/>:<rect x="8" y="30" width="104" height="60" rx="2" fill="#008000" stroke="#5c4b72" strokeWidth="3"/>}
 </svg>;
}
export default function Picture({name,label,showLabel=true,size=96,className=""}:PictureProps){
 const raw=(name||"").trim();const key=(label||raw).toLowerCase().trim();
 const colour=COLOURS[key];
 const emoji=WORD_PICTURES[raw.toLowerCase()]||WORD_PICTURES[key]|| (EMOJI_WORDS[raw]?raw:null);\n const objectWord=EMOJI_WORDS[raw]||raw.toLowerCase();\n const objectSvg=ObjectSvg({word:objectWord});
 const isShape=!!(key.match(/circle|triangle|square|rectangle/)||["⚪","🟠","🔴","🔺","🔻","🟦","🟪","▭"].includes(raw));
 const shapeLabel=key.match(/circle|triangle|square|rectangle/)?.[0]||raw;
 const genericMarkers=["🟢","🟡","🟣","🔵","🟤","🔴","🟠"];\n const useLabelFallback=genericMarkers.includes(raw)&&!colour&&!isShape;\n const missing=useLabelFallback||(!colour&&!emoji&&!isShape);
 if(missing && typeof window!=="undefined") console.warn("[LuminaLearn] Picture dictionary missing:",raw||label);
 const multi=raw.split(/\s+/).filter(Boolean);
 const renderSingle=(value:string,index:number)=> {
  const item=WORD_PICTURES[value.toLowerCase()]||EMOJI_WORDS[value]|| (value.length<=3?null:null);
  return item?<span key={index} className="ll-picture-emoji">{item}</span>:<span key={index} className="ll-picture-emoji">{value}</span>;
 };
 return <span className={"ll-picture "+className} style={{"--picture-size":size+"px"} as React.CSSProperties}>
  <span className="ll-picture-art">
   {objectSvg?<span className="ll-picture-svg-object">{objectSvg}</span>:useLabelFallback?<span className="ll-picture-fallback"><Lumi compact message={key}/><b>{label||raw}</b></span>:colour?<svg viewBox="0 0 120 120" role="img" aria-label={key}><circle cx="60" cy="60" r="46" fill={colour} stroke="#5c4b72" strokeWidth="3"/></svg>:isShape?<Shape name={shapeLabel}/>:emoji?<span className="ll-picture-emoji">{emoji}</span>:multi.length>1&&multi.length<=5?multi.map(renderSingle):<span className="ll-picture-fallback"><Lumi compact message={raw||label||"Look with Lumi!"}/><b>{raw||label||"Look!"}</b></span>}
  </span>
  {showLabel&&label&&<small className="ll-picture-label">{label}</small>}
 </span>;
}
