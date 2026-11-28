 "use client";
import { useEffect, useState } from "react";

type Track = { rank:number; title:string; artist:string; image?:string; bio?:string; url?:string };
export default function Home() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [chartDate, setChartDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  async function load() {
    setLoading(true); setError("");
    try {
      const r = await fetch("/api/chart", { cache: "no-store" });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Could not load the chart.");
      setTracks(data.tracks || []); setChartDate(data.chartDate || "");
      if (!data.tracks?.length) throw new Error("Billboard did not return chart entries. Please use the Billboard link below.");
    } catch(e) { setError(e instanceof Error ? e.message : "Something went wrong."); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);
  useEffect(() => {
    tracks.forEach(async (t, i) => {
      try {
        const r = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(t.artist.replaceAll(" ", "_")));
        const d = await r.json();
        if (d.thumbnail?.source || d.extract) setTracks(old => old.map(x => x.rank === t.rank ? {...x, image:d.thumbnail?.source, bio:d.extract} : x));
      } catch {}
    });
  }, [tracks.length]);
  return <main>
    <header className="hero">
      <div className="eyebrow">YOUR DAILY MUSIC BRIEFING</div>
      <h1>Billboard <span>Top 10</span></h1>
      <p>The latest songs making waves on the Billboard Hot 100.</p>
      <div className="meta">{chartDate ? `LATEST CHART · ${chartDate}` : "LATEST AVAILABLE BILLBOARD CHART"} · Chart rankings update weekly</div>
      <button onClick={load} className="refresh">↻ Refresh chart</button>
    </header>
    <section className="content">
      {loading && <p className="status">Loading the latest chart…</p>}
      {error && <div className="notice"><b>Chart unavailable right now</b><p>{error}</p><a href="https://www.billboard.com/charts/hot-100/" target="_blank" rel="noreferrer">Open the official Billboard Hot 100 ↗</a></div>}
      {!loading && tracks.map(t => <article className="track" key={t.rank}>
        <div className="rank">{String(t.rank).padStart(2,"0")}</div>
        <div className="art">{t.image ? <img src={t.image} alt={`${t.artist} artist image`} /> : <div className="placeholder">♪</div>}</div>
        <div className="details">
          <h2>{t.title}</h2><div className="artist">{t.artist}</div>
          {t.bio && <p className="bio">{t.bio.slice(0,260)}{t.bio.length>260?"…":""}</p>}
          <div className="links">
            <a href={`https://open.spotify.com/search/${encodeURIComponent(t.title+" "+t.artist)}`} target="_blank" rel="noreferrer">Spotify ↗</a>
            <a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(t.title+" "+t.artist+" official music video")}`} target="_blank" rel="noreferrer">Music video ↗</a>
            <a href={`https://www.google.com/search?q=${encodeURIComponent(t.artist+" official website")}`} target="_blank" rel="noreferrer">Artist info ↗</a>
          </div>
        </div>
      </article>)}
    </section>
    <footer>
      <p>Billboard® and the Billboard Hot 100 are trademarks of Billboard. This independent fan information page is not affiliated with or endorsed by Billboard, Spotify, YouTube, or the artists.</p>
      <p>Chart data is attributed to and linked to <a href="https://www.billboard.com/charts/hot-100/" target="_blank" rel="noreferrer">Billboard</a>. Song and artist names belong to their respective owners. Spotify and YouTube links open search results; availability varies by region.</p>
    </footer>
  </main>;
}