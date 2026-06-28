"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Loader2, CheckCircle2, XCircle } from "lucide-react"
import Link from "next/link"

type Question = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export default function QuizPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    async function fetchQuestions() {
      try {
        const res = await fetch("/api/quiz/generate", { method: "POST" });
        if (!res.ok) throw new Error("Server returned an error");
        const data = await res.json();
        setQuestions(data.questions || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchQuestions();
  }, []);

  if (loading) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[50vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
        <p className="text-slate-500 text-sm">AI Copilot is generating your customized quiz...</p>
      </div>
    );
  }

  if (!questions.length) {
    return (
      <div className="p-8">
        <Link href="/learning" className="flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Link>
        <p className="text-red-500">Failed to load quiz. Please try again.</p>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="p-8 max-w-2xl mx-auto space-y-6 mt-10">
        <Card className="text-center p-8">
          <CardHeader>
            <CardTitle className="text-3xl">Quiz Complete!</CardTitle>
            <CardDescription>You scored {score} out of {questions.length}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-6xl font-black text-primary my-6">
              {Math.round((score / questions.length) * 100)}%
            </div>
            <p className="text-slate-600">
              {score === questions.length ? "Perfect score! Master level." : "Keep practicing to improve your quantitative analysis!"}
            </p>
          </CardContent>
          <CardFooter className="justify-center mt-6">
            <Link href="/learning">
              <Button size="lg">Return to Path</Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    );
  }

  const currentQ = questions[currentQIndex];
  const isCorrect = selectedOption === currentQ.correctAnswer;

  const handleSelect = (index: number) => {
    if (showExplanation) return;
    setSelectedOption(index);
  }

  const handleCheck = () => {
    if (selectedOption === null) return;
    setShowExplanation(true);
    if (isCorrect) setScore(s => s + 1);
  };

  const handleNext = () => {
    setShowExplanation(false);
    setSelectedOption(null);
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
    } else {
      setIsFinished(true);
    }
  };

  return (
    <div className="p-8 max-w-3xl mx-auto space-y-6 h-full">
      <Link href="/learning" className="flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-2">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Learning
      </Link>
      
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Mid-point Quiz</h1>
          <p className="text-slate-500">Valuation & Financial Modeling</p>
        </div>
        <div className="text-sm font-medium text-slate-400">
          Question {currentQIndex + 1} of {questions.length}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg leading-relaxed">{currentQ.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {currentQ.options.map((opt, i) => {
            let variant: "default" | "outline" | "secondary" | "destructive" | "ghost" | "link" = "outline";
            let className = "w-full justify-start h-auto p-4 text-left font-normal whitespace-normal transition-all";
            
            if (showExplanation) {
               if (i === currentQ.correctAnswer) {
                 className += " bg-green-50 border-green-500 text-green-900 hover:bg-green-50";
               } else if (i === selectedOption) {
                 className += " bg-red-50 border-red-500 text-red-900 hover:bg-red-50";
               }
            } else if (selectedOption === i) {
               className += " border-primary ring-2 ring-primary bg-primary/5 hover:bg-primary/5";
            } else {
               className += " hover:bg-slate-50";
            }

            return (
              <Button 
                key={i}
                variant={variant}
                className={className}
                onClick={() => handleSelect(i)}
                disabled={showExplanation}
              >
                <div className="flex gap-3 w-full">
                  <span className="font-semibold text-slate-500 shrink-0 w-6">{String.fromCharCode(65 + i)}.</span>
                  <span className="flex-1 text-slate-700">{opt}</span>
                </div>
              </Button>
            )
          })}

          {showExplanation && (
            <div className={`mt-6 p-4 rounded-lg flex items-start gap-3 ${isCorrect ? "bg-green-100 text-green-900" : "bg-red-100 text-red-900"}`}>
              <div className="mt-0.5 shrink-0">
                {isCorrect ? <CheckCircle2 className="w-5 h-5 text-green-700" /> : <XCircle className="w-5 h-5 text-red-700" />}
              </div>
              <div>
                <p className="font-semibold mb-1 text-base">{isCorrect ? "Correct!" : "Incorrect."}</p>
                <p className="text-sm opacity-90 leading-relaxed md:pr-4">{currentQ.explanation}</p>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="bg-slate-50 border-t p-4 flex justify-end rounded-b-lg mt-4">
          {!showExplanation ? (
            <Button onClick={handleCheck} disabled={selectedOption === null} size="lg">
              Check Answer
            </Button>
          ) : (
            <Button onClick={handleNext} size="lg">
              {currentQIndex < questions.length - 1 ? "Next Question" : "See Results"}
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  )
}
