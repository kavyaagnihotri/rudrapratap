
import { GoogleGenAI } from "@google/genai";
import { GeneratorParams } from "../types";

export const generateAIPrompt = async (params: GeneratorParams): Promise<string> => {
  // Always use a direct process.env.API_KEY for initialization as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemPrompt = `You are a World-Class Prompt Engineer with expertise in ${params.aiTool}. 
  Your goal is to create the most optimized, effective, and structured prompt for the user's specific need.`;

  const userPrompt = `
    Generate a highly detailed, professional prompt for ${params.aiTool} based on these requirements:
    - User Goal/Task: ${params.goal}
    - Tone: ${params.tone}
    - Output Type: ${params.outputType}
    - Target User Skill Level: ${params.skillLevel}

    The generated prompt MUST include:
    1. A Persona (Act as...)
    2. Specific Task Context
    3. Formatting Constraints
    4. Step-by-step instructions
    5. Success criteria

    Return ONLY the prompt content without any surrounding chat or explanations. 
    Make it ready for direct copy-paste.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
      },
    });

    // Directly access .text property from GenerateContentResponse
    return response.text || "Failed to generate prompt. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("API call failed. Please check your network or try later.");
  }
};
