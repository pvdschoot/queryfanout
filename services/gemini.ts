import { GoogleGenAI, Type } from "@google/genai";
import { FanOutResponse, Reference } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateFanOutKeywords = async (
  terms: string[],
  language: string = "English",
  market: string = "US"
): Promise<FanOutResponse> => {
  if (!terms.length) return { data: [], references: [] };

  const prompt = `
    Act as a senior Google Ads specialist. I will provide a list of "Converting Search Terms" from a Google Ads account.
    
    Your goal is to perform a "Keyword Fan-Out" strategy. For each converting term, generate 5-10 strategic variations that broaden the reach while maintaining relevance.
    
    Use Google Search to validate these terms and find real-time, high-performing variations, trending questions, and actual user search behavior in the target market.
    
    Focus on:
    1. Long-tail variations (more specific).
    2. Questions users might ask (informational/research phase).
    3. Semantic variations (synonyms used by high-intent users).
    
    Target Market: ${market}
    Language: ${language}
    
    Input Terms:
    ${terms.map(t => `- ${t}`).join('\n')}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              originalTerm: { type: Type.STRING, description: "The original converting term provided in the input" },
              suggestions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    keyword: { type: Type.STRING, description: "The suggested new keyword" },
                    intent: { 
                      type: Type.STRING, 
                      enum: ["Informational", "Commercial", "Transactional", "Navigational"],
                      description: "The search intent" 
                    },
                    category: { 
                      type: Type.STRING, 
                      enum: ["Long Tail", "Question", "Competitor", "Related", "Negative"],
                      description: "The type of expansion" 
                    },
                    estimatedCpc: { 
                      type: Type.STRING, 
                      enum: ["Low", "Medium", "High"],
                      description: "Relative estimated cost per click" 
                    }
                  },
                  required: ["keyword", "intent", "category", "estimatedCpc"]
                }
              }
            },
            required: ["originalTerm", "suggestions"]
          }
        }
      }
    });

    const references: Reference[] = [];
    if (response.candidates?.[0]?.groundingMetadata?.groundingChunks) {
      response.candidates[0].groundingMetadata.groundingChunks.forEach(chunk => {
        if (chunk.web?.uri && chunk.web?.title) {
          references.push({
            title: chunk.web.title,
            uri: chunk.web.uri
          });
        }
      });
    }

    if (response.text) {
      return {
        data: JSON.parse(response.text),
        references
      };
    }
    return { data: [], references: [] };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate keywords. Please check your API key and try again.");
  }
};