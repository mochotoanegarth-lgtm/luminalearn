"use client";

import { useMemo, useState } from "react";
import Lumi from "./Lumi";

export type VideoChapter = { title: string; time: number };
export type VideoLessonConfig = { youtubeUrl: string; chapters: [VideoChapter, VideoChapter, VideoChapter] };

function youtubeId(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) return parsed.pathname.split("/").filter(Boolean)[0] || null;
    if (parsed.hostname.endsWith("youtube.com")) {
      if (parsed.pathname === "/watch") return parsed.searchParams.get("v");
      const parts = parsed.pathname.split("/").filter(Boolean);
      if (["embed", "shorts", "live"].includes(parts[0])) return parts[1] || null;
    }
  } catch { return null; }
  return null;
}

export default function VideoLesson({ config, onTryIt }: { config?: VideoLessonConfig; onTryIt: () => void }) {
  const [start, setStart] = useState(0);
  const id = useMemo(() => config ? youtubeId(config.youtubeUrl) : null, [config]);
  if (!config?.youtubeUrl?.trim() || !id || !Array.isArray(config.chapters) || config.chapters.length !== 3) return null;
  return (
    <section className="video-lesson-card" aria-label="Video lesson">
      <div className="video-lesson-heading"><div><span className="eyebrow">🎬 WATCH AND LEARN</span><h2>Video time!</h2></div><Lumi message="Watch with me!" compact /></div>
      <div className="video-lesson-frame"><iframe key={start} src={`https://www.youtube-nocookie.com/embed/${id}?start=${start}&rel=0`} title="LuminaLearn video lesson" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen loading="lazy" /></div>
      <div className="video-chapters"><b>Jump to a part</b><div>{config.chapters.map((chapter,index)=><button type="button" key={chapter.title} className={start===chapter.time?"active":""} onClick={()=>setStart(Math.max(0,Math.floor(chapter.time)))}>{["⭐","🌈","🚀"][index]} {chapter.title}</button>)}</div></div>
      <button type="button" className="button-primary video-try-button" onClick={onTryIt}>Now Try It →</button>
    </section>
  );
}
