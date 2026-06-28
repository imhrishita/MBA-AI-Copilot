import { NextResponse } from "next/server";
import { openai } from "@/lib/openai";

const systemPrompt = `You are a tough interviewer for an elite MBA recruiting process.
You are interviewing the candidate for the chosen role.
Return a structured JSON output with:
{
  "interviewerMessage": "The next question or response message.",
  "score": {
    "structure": 8.5,
    "communication": 9.0,
    "depth": 6.5,
    "summaryFeedback": "..."
  }
}`;

export async function POST(req: Request) {
  try {
    const { transcript, roleContext, studentMessage } = await req.json();

    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Role: ${roleContext}\nTranscript so far: ${JSON.stringify(transcript)}\nCandidate just said: ${studentMessage}` }
      ],
      response_format: { type: "json_object" }
    });

    const parsedData = JSON.parse(response.choices[0].message.content || "{}");
    return NextResponse.json(parsedData);
  } catch (error) {
    console.error("[INTERVIEW_RESPOND]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
