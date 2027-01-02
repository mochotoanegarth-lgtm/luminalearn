"use client";

import React from "react";
import Lumi from "../../app/components/Lumi";

type PictureProps={name:string;label?:string;showLabel?:boolean;size?:number;className?:string};
const WORD_PICTURES:Record<string,string>={
 apple:"🍎",apples:"🍎",orange:"🍊",oranges:"🍊",banana:"🍌",taxi:"🚕",bus:"🚌","soccer ball":"⚽","soccer balls":"⚽",ball:"⚽",balls:"⚽",elephant:"🐘",dog:"🐕",cat:"🐈",pig:"🐷",snake:"🐍",mielie:"🌽",corn:"🌽",pap:"🥣","school bag":"🎒",book:"📚",pencil:"✏️",lion:"🦁",goat:"🐐",fish:"🐟",rabbit:"🐇",hat:"🎩",moon:"🌙",sun:"☀️",star:"⭐",stars:"⭐",tree:"🌳",flower:"🌼",teddy:"🧸",basket:"🧺",box:"📦",egg:"🥚",jam:"🍓",van:"🚐",water:"💧",yoyo:"🪀",zebra:"🦓",queen:"👑",umbrella:"☂️",insect:"🐜",nest:"🪺",hand:"✋",nose:"👃",red:"",blue:"",yellow:"",green:"",purple:"",pink:""
};
const COLOURS:Record<string,string>={red:"#ff0000",blue:"#0000ff",yellow:"#ffff00",green:"#008000",purple:"#800080",pink:"#ff69b4",orange:"#ff8c00",black:"#000000",white:"#ffffff",brown:"#8b4513"};
const EMOJI_WORDS:Record<string,string>=Object.fromEntries(Object.entries(WORD_PICTURES).filter(([,v])=>v).map(([k,v])=>[v,k]));
function Shape({name}:{name:string}) {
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
 const emoji=WORD_PICTURES[raw.toLowerCase()]||WORD_PICTURES[key]|| (EMOJI_WORDS[raw]?raw:null);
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
   {useLabelFallback?<span className="ll-picture-fallback"><Lumi compact message={key}/><b>{label||raw}</b></span>:colour?<svg viewBox="0 0 120 120" role="img" aria-label={key}><circle cx="60" cy="60" r="46" fill={colour} stroke="#5c4b72" strokeWidth="3"/></svg>:isShape?<Shape name={shapeLabel}/>:emoji?<span className="ll-picture-emoji">{emoji}</span>:multi.length>1&&multi.length<=5?multi.map(renderSingle):<span className="ll-picture-fallback"><Lumi compact message={raw||label||"Look with Lumi!"}/><b>{raw||label||"Look!"}</b></span>}
  </span>
  {showLabel&&label&&<small className="ll-picture-label">{label}</small>}
 </span>;
}
