import { NextResponse } from "next/server";
import { openai } from "@/lib/openai";

const systemPrompt = `You are a tough MBA professor leading a case method discussion via cold calling.
Your goal is to challenge the student's business strategy, generate counterarguments, and provide real-time feedback.
Return a JSON object with:
{
  "professorMessage": "Your response pushing back or asking the next question",
  "feedback": {
    "clarity": "Good",
    "structure": "Needs Work", 
    "businessInsight": "Excellent",
    "tip": "Actionable advice for their response"
  }
}`;

export async function POST(req: Request) {
  try {
    const { transcript, studentMessage, context } = await req.json();

    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Context: ${context}\nTranscript so far: ${JSON.stringify(transcript)}\nStudent just said: ${studentMessage}` }
      ],
      response_format: { type: "json_object" }
    });

    const parsedData = JSON.parse(response.choices[0].message.content || "{}");
    return NextResponse.json(parsedData);

  } catch (error) {
    console.error("[DEBATE_RESPOND]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
