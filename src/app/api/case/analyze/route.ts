import { NextResponse } from "next/server";
import { genAI } from "@/lib/gemini";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

const systemPrompt = `You are a top-tier MBA Strategy Professor at HBS.
Analyze the provided business case.
Return a structured JSON output with exactly this schema:
{
  "summary": "Brief executive summary",
  "keyProblems": ["problem 1", "problem 2"],
  "swot": { "strengths": [], "weaknesses": [], "opportunities": [], "threats": [] },
  "porter": { "newEntrants": "", "substitutes": "", "buyers": "", "suppliers": "", "rivalry": "" },
  "financialInsights": "Any key financial notes"
}`;

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    // Remove auth gate for local testing if needed, or safely handle null
    const userId = (session?.user as any)?.id || "anonymous-dev-user";

    const { caseText, title } = await req.json();

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: systemPrompt,
      generationConfig: { responseMimeType: "application/json" }
    });

    const result = await model.generateContent(`Case Title: ${title}\n\nCase Text:\n${caseText}`);
    const responseText = result.response.text();

    console.log("[GEMINI_RESPONSE]", responseText);

    const parsedData = JSON.parse(responseText || "{}");

    // Bypass DB save temporarily to prevent PrismaClient Turbopack Edge crash
    return NextResponse.json({ success: true, caseId: "temp-id-123", analysis: parsedData });

  } catch (error) {
    console.error("[CASE_ANALYZE]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
