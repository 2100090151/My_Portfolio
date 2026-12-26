// Song search for the music player, using YouTube's official search.
// It switches on when YOUTUBE_API_KEY is set in the Vercel project settings.
const plain = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

export async function GET(request) {
  const q = (new URL(request.url, "http://localhost").searchParams.get("q") ?? "").trim().slice(0, 100);
  const key = process.env.YOUTUBE_API_KEY;
  if (!q) return Response.json({ error: "Type a song name." }, { status: 400 });
  if (!key) return Response.json({ error: "Song search is not switched on." }, { status: 503 });
  const params = new URLSearchParams({ part: "snippet", type: "video", videoEmbeddable: "true", videoCategoryId: "10", safeSearch: "strict", regionCode: "IN", maxResults: "6", q, key });
  try {
    const res = await fetch(`https://www.googleapis.com/youtube/v3/search?${params}`);
    if (!res.ok) throw new Error(`YouTube answered ${res.status}`);
    const { items = [] } = await res.json();
    const songs = items.filter((i) => i.id?.videoId).map((i) => ({ id: i.id.videoId, title: plain(i.snippet.title), channel: plain(i.snippet.channelTitle) }));
    // Kept for a day, because the free quota allows a limited number of searches.
    return Response.json({ songs }, { headers: { "Cache-Control": "public, s-maxage=86400" } });
  } catch (e) {
    console.error("Song search failed:", e.message);
    return Response.json({ error: "Song search is not available right now." }, { status: 502 });
  }
}
