
import { GoogleGenAI, Type } from "@google/genai";
import { SEOResult, SEOLimits } from "../types";

const API_KEY = process.env.API_KEY || "";

export const generateYouTubeSEO = async (originalTitle: string, limits: SEOLimits): Promise<SEOResult> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const currentYear = new Date().getFullYear();
  
  const prompt = `
    Role: Professional YouTube SEO Expert & Content Optimizer.
    Target Topic: "${originalTitle}"
    Target Year: ${currentYear}
    
    STRICT CONTENT RULES (MANDATORY):
    1. NO NAMES: Absolutely NO mention of "Khan Sir", "Alakh Pandey", "Physics Wallah", "Vikas Divyakirti", "Ojha Sir", or any other specific individual/teacher.
    2. NO BRANDS: Do not include names of specific coaching institutes.
    3. RELEVANCE: Ensure 100% relevance to the topic "${originalTitle}".

    LANGUAGE: Professional Hinglish (Mix of Hindi Devanagari script and English).
    TONE: Engaging, Viral, and Informative.

    FORMATTING RULES:
    - Use EXACTLY one line break (\n) between items in a list.
    - Use EXACTLY two line breaks (\n\n) between major sections.
    - DO NOT bundle all text into one paragraph. Keep it clean and vertical.

    DESCRIPTION TEMPLATE (STRICT STRUCTURE):
    ---
    [Viral Title with Emojis] 🚀🔥

    🚀 INTRODUCTION:
    (Engaging hook line in Hindi script and English mix)

    📌 ABOUT THIS VIDEO:
    (Detailed explanation in 3-4 distinct sentences. Use Hindi script + English keywords.)

    ✅ KEY HIGHLIGHTS:
    ⚡ [Highlight 1]
    ⚡ [Highlight 2]
    ⚡ [Highlight 3]
    ⚡ [Highlight 4]
    ⚡ [Highlight 5]

    🔥 TOPICS COVERED:
    (A high-density block of technical keywords separated by clear spaces or commas.)

    📢 JOIN OUR COMMUNITY:
    🔔 Subscribe: [Link]
    👍 Like & Share!

    📈 SEO SEARCH TERMS:
    (Long-tail keywords separated by | )

    ⚠️ DISCLAIMER: [Professional educational disclaimer]

    #Hashtags (List them at the very bottom)
    ---

    OUTPUT JSON:
    - optimizedTitles: ${limits.titleCount} titles.
    - description: The full formatted string with EXPLICIT newline characters (\n) for every single line.
    - tags: Exactly ${limits.tagCount} SEO tags.
    - hashtags: Exactly ${limits.hashtagCount} professional hashtags.
    - keywords: ${limits.keywordCount} density keywords.
    - seoStrategy: 1 unique ranking tip.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview", 
    contents: prompt,
    config: {
      temperature: 0.7,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          optimizedTitles: { type: Type.ARRAY, items: { type: Type.STRING } },
          description: { type: Type.STRING },
          tags: { type: Type.ARRAY, items: { type: Type.STRING } },
          hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
          keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
          seoStrategy: { type: Type.STRING }
        },
        required: ["optimizedTitles", "description", "tags", "hashtags", "keywords", "seoStrategy"]
      }
    }
  });

  if (!response.text) {
    throw new Error("Empty AI Response");
  }

  const result = JSON.parse(response.text) as SEOResult;
  
  const blacklist = [
    "khan sir", "khansir", "alakh", "pandey", "physics wallah", "pw", 
    "unacademy", "byjus", "ojha", "divyakirti", "drishti", "khansar"
  ];
  
  const filterFn = (text: string) => !blacklist.some(term => text.toLowerCase().includes(term));
  
  result.tags = result.tags.filter(filterFn);
  result.hashtags = result.hashtags.filter(filterFn);
  result.optimizedTitles = result.optimizedTitles.filter(filterFn);
  
  return result;
};
