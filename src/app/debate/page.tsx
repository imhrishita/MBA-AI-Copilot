"use client";

import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function DebatePage() {
  return (
    <div className="p-8 h-[calc(100vh-2rem)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">AI Debate Partner</h1>
        <p className="text-slate-500">Practice defending your business strategies against an AI Professor.</p>
      </div>

      <div className="flex-1 grid md:grid-cols-3 gap-6 min-h-0">
        <div className="md:col-span-2 flex flex-col h-full">
          <Card className="flex-1 flex flex-col min-h-0">
            <CardHeader className="border-b shrink-0">
              <CardTitle className="text-lg">Professor Simulation</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="flex items-start gap-4">
                <Avatar>
                  <AvatarFallback className="bg-primary text-primary-foreground">PR</AvatarFallback>
                </Avatar>
                <div className="bg-slate-100 p-3 rounded-lg text-sm max-w-[80%]">
                  Good morning. Let's discuss your recommendation for Netflix. You suggest aggressive expansion into India, but what about the low ARPU (Average Revenue Per User) there compared to the high content acquisition costs?
                </div>
              </div>
              
              <div className="flex items-start gap-4 flex-row-reverse">
                <Avatar>
                  <AvatarFallback>ME</AvatarFallback>
                </Avatar>
                <div className="bg-primary text-primary-foreground p-3 rounded-lg text-sm max-w-[80%]">
                  While ARPU is currently low, India represents a massive volume opportunity. By creating mobile-only tiers, we can capture market share rapidly before raising prices as the economy scales.
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Avatar>
                  <AvatarFallback className="bg-primary text-primary-foreground">PR</AvatarFallback>
                </Avatar>
                <div className="bg-slate-100 p-3 rounded-lg text-sm max-w-[80%]">
                  <p className="text-xs text-slate-500 mb-1">AI is thinking...</p>
                  <span className="animate-pulse">...</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="p-4 border-t gap-2 shrink-0">
              <Textarea placeholder="Type your response..." className="min-h-[60px] resize-none" />
              <Button className="h-[60px]" onClick={() => toast("AI Debates coming soon!")}>Send</Button>
            </CardFooter>
          </Card>
        </div>

        <div className="space-y-4 overflow-y-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Active Case Context</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm font-medium">Netflix International Expansion</p>
              <p className="text-xs text-slate-500 mt-1">Focus: Market Entry Strategy</p>
              <Button variant="outline" size="sm" className="w-full mt-4" onClick={() => toast("Changing cases coming soon!")}>Change Case</Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Real-time Feedback</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>Clarity</span>
                  <span className="font-bold text-green-600">Good</span>
                </div>
                <div className="flex justify-between text-xs mb-1">
                  <span>Structure (MECE)</span>
                  <span className="font-bold text-amber-600">Needs Work</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>Business Insight</span>
                  <span className="font-bold text-green-600">Excellent</span>
                </div>
              </div>
              <div className="text-xs bg-amber-50 text-amber-800 p-2 rounded border border-amber-200">
                Tip: Try to structure your answers using a "Rule of 3" to sound more executive.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
