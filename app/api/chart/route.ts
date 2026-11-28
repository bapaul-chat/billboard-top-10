import { NextResponse } from "next/server";
import * as cheerio from "cheerio";

export const revalidate = 3600;

export async function GET() {
  try {
    const response = await fetch("https://www.billboard.com/charts/hot-100/", {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; DailyBillboardTop10/1.0; +https://www.billboard.com/charts/hot-100/)" },
      next: { revalidate: 3600 }
    });
    if (!response.ok) throw new Error(`Billboard returned HTTP ${response.status}`);
    const html = await response.text();
    const $ = cheerio.load(html);
    const tracks: {rank:number; title:string; artist:string; url:string}[] = [];
    // Billboard page markup can change; keep several selectors for resilience.
    const cards = $("li.o-chart-results-list__item");
    cards.each((_, el) => {
      const card = $(el);
      const title = card.find("h3#title-of-a-story, h3.c-title").first().text().trim();
      const artist = card.find("span.c-label").filter((_, node) => $(node).text().trim().length > 0).first().text().trim();
      const rankText = card.find("span.c-label").first().text().trim();
      const rank = Number(card.find("span.c-label").filter((_, node) => /^\\d+$/.test($(node).text().trim())).first().text().trim());
      if (title && artist && Number.isFinite(rank) && rank >= 1 && rank <= 10 && !tracks.some(t => t.rank === rank)) {
        tracks.push({ rank, title, artist, url: "https://www.billboard.com/charts/hot-100/" });
      }
    });
    tracks.sort((a,b) => a.rank-b.rank);
    const chartDate = $("time").first().attr("datetime") || "";
    if (!tracks.length) {
      return NextResponse.json({ tracks: [], chartDate, error: "Billboard's page structure may have changed or access was restricted." }, { status: 502 });
    }
    return NextResponse.json({ tracks, chartDate });
  } catch (e) {
    return NextResponse.json({ tracks: [], error: e instanceof Error ? e.message : "Unable to retrieve Billboard chart." }, { status: 502 });
  }
}