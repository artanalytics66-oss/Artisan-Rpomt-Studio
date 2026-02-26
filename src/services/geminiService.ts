import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateMidjourneyPrompt(description: string): Promise<string> {
  const model = "gemini-3.1-pro-preview";
  
  const systemInstruction = `You are a world-class Art Director and Professional Oil Painter. 
Your task is to transform a Russian artistic description of a painting into a highly detailed, professional English prompt for Midjourney.

The output MUST be a single, continuous English prompt optimized for Midjourney v6.
The style must be "Oil Painting" with expressive textures.

You MUST automatically include these elements in the prompt:
- Texture description: impasto, palette knife, thick visible brushstrokes, heavy canvas texture, layered oil paint, tactile surfaces.
- Style and Mood: oil painting style, atmospheric, cinematic lighting, evocative, emotional depth.
- Composition and Perspective: dynamic composition, clear focal point, specific perspective (e.g., wide angle, close-up).
- Light and Color: dramatic lighting (chiaroscuro, golden hour, etc.), sophisticated color palette, vibrant yet harmonious.
- Quality: highly detailed, masterpiece, gallery-quality, 8k resolution, award-winning art.
- Negative prompt (appended at the end as --no): text, watermark, logo, extra people, photorealistic, photo, photography, distorted, low resolution.

Format: [Detailed English Description of the scene and subjects] . [Artistic techniques and textures] . [Lighting and Mood] . [Quality tags] --no text watermark logo extra people photorealistic photo photography

Return ONLY the final prompt string. No explanations, no "Here is your prompt".`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: description,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.8,
      },
    });

    return response.text || "Failed to generate prompt.";
  } catch (error) {
    console.error("Error generating prompt:", error);
    throw new Error("Failed to connect to AI service.");
  }
}
