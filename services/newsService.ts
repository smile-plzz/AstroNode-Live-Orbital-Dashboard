
import { GoogleGenAI, Type } from "@google/genai";

async function callGeminiWithRetry(fn: (ai: any) => Promise<any>, retries = 2, delay = 1500): Promise<any> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    return await fn(ai);
  } catch (error: any) {
    const isRateLimit = error?.message?.includes('429') || error?.message?.includes('RESOURCE_EXHAUSTED');
    if (isRateLimit && retries > 0) {
      console.warn(`Gemini News Feed Rate Limit hit. Retrying in ${delay}ms...`);
      await new Promise(resolve => setTimeout(resolve, delay));
      return callGeminiWithRetry(fn, retries - 1, delay * 2);
    }
    throw error;
  }
}

export interface NewsItem {
  headline: string;
  category: 'ALERT' | 'MISSION' | 'COMMERCIAL' | 'SCIENCE';
  timestamp: string;
  sourceUrl?: string;
}

export async function getOrbitalNewsFeed(): Promise<NewsItem[]> {
  try {
    return await callGeminiWithRetry(async (ai) => {
      const response = await ai.models.generateContent({
        model: "gemini-3-pro-preview",
        contents: "Search for the latest real-world news regarding SpaceX Starship, Blue Origin, NASA Artemis, and orbital debris. Synthesize this into 5 high-fidelity headlines as if we are in May 2026. Return strictly JSON.",
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                headline: { type: Type.STRING },
                category: { type: Type.STRING },
                timestamp: { type: Type.STRING },
                sourceUrl: { type: Type.STRING }
              },
              required: ["headline", "category", "timestamp"]
            }
          }
        }
      });
      
      const text = response.text;
      if (!text) return [];
      
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const news = JSON.parse(text);
      
      return news.map((item: NewsItem, idx: number) => ({
        ...item,
        sourceUrl: chunks[idx]?.web?.uri || item.sourceUrl
      }));
    });
  } catch (error: any) {
    console.error("News Feed Error:", error);
    return [
      { headline: "UPLINK_STABLE: Monitoring LEO telemetry...", category: "MISSION", timestamp: "0m ago" },
      { headline: "NOTICE: Global news relay experiencing high latency.", category: "ALERT", timestamp: "1m ago" },
      { headline: "Solar particle flux remains within nominal parameters.", category: "SCIENCE", timestamp: "5m ago" }
    ];
  }
}
