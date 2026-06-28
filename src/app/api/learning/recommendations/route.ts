import { NextResponse } from "next/server";
import { openai } from "@/lib/openai";

const systemPrompt = `You are an MBA Academic Copilot.
Given the user's weaknesses and goals, suggest 3 targeted learning modules.
Return as JSON: { "modules": [{ "title": "...", "description": "...", "focusArea": "..." }] }`;

export async function POST(req: Request) {
  try {
    const { weaknesses, goals } = await req.json();

    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Weaknesses: ${weaknesses.join(", ")}\nGoals: ${goals.join(", ")}` }
      ],
      response_format: { type: "json_object" }
    });

    const parsedData = JSON.parse(response.choices[0].message.content || '{"modules": []}');
    return NextResponse.json(parsedData.modules || parsedData);
  } catch (error) {
    console.error("[LEARNING_RECS]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
