import type { CourseVideoEmbed } from "../types/course";

export type { CourseVideoEmbed };

export async function fetchCourseVideos(
  topicQuery: string,
  apiKey: string,
  maxResults = 4,
): Promise<CourseVideoEmbed[]> {
  const params = new URLSearchParams({
    part: "snippet",
    type: "video",
    maxResults: String(maxResults),
    videoEmbeddable: "true",
    videoSyndicated: "true",
    safeSearch: "strict",
    q: topicQuery,
    key: apiKey,
  });

  const res = await fetch(`https://www.googleapis.com/youtube/v3/search?${params}`);
  if (!res.ok) {
    throw new Error(`YouTube search failed: ${res.status}`);
  }

  const data = (await res.json()) as {
    items?: Array<{
      id?: { videoId?: string };
      snippet?: { title?: string; channelTitle?: string };
    }>;
  };

  return (data.items ?? [])
    .map((item) => {
      const videoId = item.id?.videoId;
      if (!videoId) return null;
      return {
        provider: "youtube" as const,
        videoId,
        title: item.snippet?.title ?? "Untitled Lesson Video",
        channelTitle: item.snippet?.channelTitle ?? "Course Resource",
        watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
        embedUrl: `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`,
        guidingQuestions: [],
      };
    })
    .filter((v): v is CourseVideoEmbed => v !== null);
}
