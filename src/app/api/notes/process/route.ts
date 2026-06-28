import { NextResponse } from "next/server";
import { openai } from "@/lib/openai";

const systemPrompt = `You are a diligent AI teaching assistant for MBA students.
Convert raw lecture transcripts or rough notes into highly structured study guides.
Return a Markdown string containing Headings, Bullet Points, and a Revision Summary bloc.`;

export async function POST(req: Request) {
  try {
    const { transcript } = await req.json();
    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: transcript }
      ],
    });

    return NextResponse.json({ markdown: response.choices[0].message.content });
  } catch (error) {
    console.error("[NOTES_PROCESS]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
