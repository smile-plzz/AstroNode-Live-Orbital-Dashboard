
import { GoogleGenAI } from "@google/genai";

async function callGeminiWithRetry(fn: (ai: any) => Promise<any>, retries = 2, delay = 1000): Promise<any> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    return await fn(ai);
  } catch (error: any) {
    const isRateLimit = error?.message?.includes('429') || error?.message?.includes('RESOURCE_EXHAUSTED');
    if (isRateLimit && retries > 0) {
      await new Promise(resolve => setTimeout(resolve, delay));
      return callGeminiWithRetry(fn, retries - 1, delay * 2);
    }
    throw error;
  }
}

export async function getCelestialAlmanac() {
  try {
    return await callGeminiWithRetry(async (ai) => {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "Generate a technical astronomical almanac for May 2026. Include: Moon phase (Wan. Crescent), 1 meteor shower (Eta Aquariids), 1 planetary conjunction, and best constellation for LEO observation. Format as JSON-like key-values.",
        config: {
          temperature: 0.5,
        }
      });
      return response.text || "ALMANAC_UPLINK_OFFLINE";
    });
  } catch (error) {
    return "Celestial data unavailable due to orbital interference.";
  }
}

export async function getSolarTelemetry() {
  try {
    return await callGeminiWithRetry(async (ai) => {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "Generate mock real-time solar weather data for May 2026: KP-Index (0-9), Solar Wind speed (km/s), and Proton Flux level. Be technical.",
        config: {
          temperature: 0.7,
        }
      });
      return response.text || "SOLAR_SENSOR_ERROR";
    });
  } catch (error) {
    return "KP: 2 | Wind: 412 km/s | Flux: Nominal (Cached Data)";
  }
}
