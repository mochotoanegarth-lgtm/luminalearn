import type { VideoLessonConfig } from "./components/VideoLesson";

/**
 * Add one entry per lesson. Use the exact lesson title shown in LuminaLearn.
 * Paste a normal YouTube watch, youtu.be, shorts or embed URL.
 * Chapter times are seconds from the start of the video.
 */
export const videoLessons: Record<string, VideoLessonConfig> = {
  // Example — replace the URL with your own video:
  // "Addition": {
  //   youtubeUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID",
  //   chapters: [
  //     { title: "Let's begin", time: 0 },
  //     { title: "Learn together", time: 45 },
  //     { title: "One more example", time: 110 },
  //   ],
  // },
};
