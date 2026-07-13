import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// Standard initialization with User-Agent telemetry headers
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

export async function POST(req: NextRequest) {
  try {
    const { platform, topic, tone } = await req.json();

    if (!topic) {
      return NextResponse.json(
        { error: "Topic or content prompt is required." },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      // Graceful fallback for preview without API keys set
      return NextResponse.json({
        caption: `✨ [Preview Mode] Here is your custom drafted caption for ${platform || 'your audience'}!\n\n"Super excited to share our latest milestone! 🚀 Launching today with a sleek new design, powerful automations, and built-in intelligence. Let's grow together!"\n\n#socialmedia #marketing #automation #growth #${platform?.toLowerCase() || 'post'}`,
        isMock: true
      });
    }

    const systemInstruction = `You are an elite, high-converting social media copywriter and growth marketer.
Your goal is to craft the ultimate social post caption based on the user's platform, topic, and tone.
Tailor formatting specifically for the platform:
- Instagram: Highly visual, short paragraphs, line breaks, emojis, and hashtags at the bottom.
- X (Twitter): Extremely punchy, maximum 280 characters, strong hook, minimal hashtags (1-2).
- LinkedIn: Professional, educational, story-driven, strong value proposition, spaced out, 3-4 professional hashtags.
- Facebook: Friendly, engaging, asks a question to drive comments, moderate emojis.
- TikTok: Hook-focused, highly energetic, lots of emojis, short viral hashtags.

Ensure the content is high-impact, engaging, and contains relevant hashtags. Do not wrap the response in markdown blocks or quotes. Just output the clean copy.`;

    const prompt = `Write a ${tone || 'professional and engaging'} post for ${platform || 'general social media'} about: "${topic}".`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.85,
      },
    });

    const caption = response.text || "Failed to generate caption. Please try again.";

    return NextResponse.json({ caption, isMock: false });
  } catch (error: any) {
    console.error("Gemini API Error in route:", error);
    return NextResponse.json(
      { error: "Something went wrong during generation. Please try again later.", details: error.message },
      { status: 500 }
    );
  }
}
