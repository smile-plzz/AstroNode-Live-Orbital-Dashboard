
import { GoogleGenAI } from "@google/genai";

/**
 * Robust caller for Gemini API that implements exponential backoff for 429 errors.
 * Also initializes the AI client on each call to ensure the latest API_KEY is used.
 */
async function callGeminiWithRetry(fn: (ai: any) => Promise<any>, retries = 3, delay = 1000): Promise<any> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    return await fn(ai);
  } catch (error: any) {
    const isRateLimit = error?.message?.includes('429') || error?.message?.includes('RESOURCE_EXHAUSTED');
    if (isRateLimit && retries > 0) {
      console.warn(`Gemini Rate Limit hit. Retrying in ${delay}ms... (${retries} retries left)`);
      await new Promise(resolve => setTimeout(resolve, delay));
      return callGeminiWithRetry(fn, retries - 1, delay * 2);
    }
    throw error;
  }
}

export async function getMissionBriefing(stationName: string, crewCount: number, status: string) {
  try {
    return await callGeminiWithRetry(async (ai) => {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are a Flight Director. Provide a highly technical, concise mission briefing for the ${stationName}. 
        Current Expedition Parameters: Crew Count: ${crewCount}, Status: ${status}. 
        Use aerospace terminology like 'apogee', 'perigee', 'telemetry', and 'nominal'. 
        Keep it under 60 words for HUD display compatibility.`,
        config: {
          temperature: 0.8,
          topP: 0.95,
        }
      });
      return response.text || "COMM_LINK_ERROR: Maintaining last known state.";
    });
  } catch (error: any) {
    console.error("Gemini Briefing Error:", error);
    if (error?.message?.includes('429')) {
      return "CRITICAL: UPLINK SATURATED. High traffic on mission control frequencies. Using cached protocols.";
    }
    return "WARNING: UPLINK DEGRADED. Re-routing through secondary relay...";
  }
}

export async function getSolarWeatherUpdate() {
  try {
    return await callGeminiWithRetry(async (ai) => {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "Generate a mock solar weather update for the year 2026. Focus on solar winds, radiation levels at 400km LEO, and GPS accuracy impacts. Be brief and technical.",
        config: {
          temperature: 0.9,
        }
      });
      return response.text || "Solar data stream offline.";
    });
  } catch (error) {
    return "RAD_SENSORS: High-energy particle flux detected. Signal interference likely.";
  }
}
