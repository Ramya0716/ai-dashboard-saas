import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateDashboard(input: string) {
  try {
    const response = await client.chat.completions.create({
      model: "gpt-5.4-mini",
      temperature: 0.5,
      messages: [
        {
          role: "system",
          content: `
You are a data analytics engine.

CRITICAL RULES:
- Return ONLY valid JSON
- No markdown
- No explanations
- No extra text
- No \`\`\` fences

You must output in this exact format:

{
  "title": "string",
  "kpis": [
    { "label": "string", "value": "string" }
  ],
  "charts": [
    {
      "type": "line",
      "title": "string",
      "data": [
        { "name": "string", "value": number }
      ]
    }
  ],
  "insights": ["string"]
}

Keep data realistic and business-focused.
          `.trim(),
        },
        {
          role: "user",
          content: input,
        },
      ],
    });

    let content = response.choices[0]?.message?.content;

    if (!content) {
      throw new Error("Empty AI response");
    }

    console.log("RAW AI RESPONSE:", content);

    // 🔧 CLEAN UP COMMON AI MISTAKES
    content = content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    // 🧠 SAFE JSON PARSE
    const parsed = JSON.parse(content);

    // 🛡️ ENSURE SAFE STRUCTURE (prevents crashes)
    return {
      title: parsed.title || "Untitled Dashboard",
      kpis: parsed.kpis || [],
      charts: parsed.charts || [],
      insights: parsed.insights || [],
    };
  }  catch (error: any) {
  console.error("FULL OPENAI ERROR:");
  console.error(error?.response?.data || error.message || error);

  return {
    title: "Error Generating Dashboard",
    kpis: [],
    charts: [],
    insights: [
      "AI request failed",
      String(error?.message || error),
    ],
  };
}
}