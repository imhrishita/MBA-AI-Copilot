import { NextResponse } from "next/server";
import { genAI } from "@/lib/gemini";

const systemPrompt = `You are a finance professor at a top-tier MBA program. 
Generate a 3-question multiple-choice quiz about Valuation, Financial Modeling, and Discounted Cash Flow (DCF) concepts.
Return JSON strictly in this format:
{
  "questions": [
    {
      "id": 1,
      "question": "What is ...",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0,
      "explanation": "Because..."
    }
  ]
}
The 'correctAnswer' must be an integer index between 0 and 3 corresponding to the correct option in the options array.`;

export async function POST() {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: systemPrompt,
      generationConfig: { responseMimeType: "application/json" }
    });

    const result = await model.generateContent("Generate the quiz questions now.");
    const responseText = result.response.text();
    
    console.log("[GEMINI_RESPONSE]", responseText);

    const parsedData = JSON.parse(responseText || '{"questions": []}');
    return NextResponse.json(parsedData);
  } catch (error) {
    console.error("[QUIZ_GENERATE]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
