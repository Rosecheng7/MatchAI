import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";
import { Influencer } from "../types";
import { MOCK_INFLUENCERS } from "../constants";

// Initialize the Gemini AI client
// We initialize it inside the function to ensure it uses the latest API key from the environment/dialog

export interface MatchResult {
  influencerId: string;
  synergyScore: number;
  reasoning: string;
  campaignIdeas: string[];
}

/**
 * Analyzes a product and matches it with influencers from the pool using Gemini AI.
 */
export const analyzeAndMatchProduct = async (
  productName: string,
  productDescription: string,
  budget?: string,
  base64Image?: string
): Promise<MatchResult[]> => {
  // Initialize the Gemini AI client inside the function to ensure it uses the latest API key
  const apiKey = process.env.GEMINI_API_KEY || (process.env as any).API_KEY;
    console.log("API Key present:", !!apiKey);
    if (apiKey) console.log("API Key prefix:", apiKey.substring(0, 4));
    if (!apiKey) {
    throw new Error("Gemini API key is not set. Please ensure you have selected an API key if in a shared environment.");
  }
  
  const ai = new GoogleGenAI({ apiKey });

  // Prepare a very compact influencer pool to minimize tokens and processing time
  // Limit to 15 influencers to reduce payload size
  const influencerPool = MOCK_INFLUENCERS.slice(0, 15).map(inf => ({
    id: inf.id,
    tags: inf.tags
  }));

  const prompt = `
    Match product with influencers.
    Product: ${productName}
    Description: ${productDescription}
    Pool: ${JSON.stringify(influencerPool)}
    Return top 3 JSON: [{influencerId, synergyScore, reasoning, campaignIdeas: []}]
  `;

  const analyzeWithTimeout = async () => {
    const parts: any[] = [{ text: prompt }];
    
    if (base64Image) {
      console.log("Sending image to AI, length:", base64Image.length);
      parts.push({
        inlineData: {
          data: base64Image.split(',')[1] || base64Image, // Handle data URL if present
          mimeType: "image/jpeg"
        }
      });
    }

    console.log("Calling Gemini API with gemini-3-flash-preview...");
    console.log("Payload size (approx):", prompt.length + (base64Image ? base64Image.length : 0));

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: { parts },
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction: "Expert marketing strategist. Match product to influencers. Return JSON array of 3 objects: {influencerId, synergyScore, reasoning, campaignIdeas: [3 ideas]}.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              influencerId: { type: Type.STRING },
              synergyScore: { type: Type.NUMBER },
              reasoning: { type: Type.STRING },
              campaignIdeas: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["influencerId", "synergyScore", "reasoning", "campaignIdeas"]
          }
        }
      }
    });

    console.log("Gemini API response received.");
    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as MatchResult[];
  };

  // Add a 300-second timeout to the AI analysis for the shared environment
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error("AI analysis timed out after 300 seconds")), 300000);
  });

  try {
    return await Promise.race([analyzeWithTimeout(), timeoutPromise]);
  } catch (error) {
    console.error("Error in AI analysis:", error);
    throw error;
  }
};
