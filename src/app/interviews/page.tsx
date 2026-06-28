"use client";

import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function InterviewsPage() {
  return (
    <div className="p-8 h-[calc(100vh-2rem)] flex flex-col">
      <div className="mb-6 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Mock Interview Simulator</h1>
          <p className="text-slate-500">Practice role-specific interviews with an AI Hiring Manager.</p>
        </div>
        <div className="w-[200px]">
          <Select defaultValue="consulting">
            <SelectTrigger>
              <SelectValue placeholder="Select Role..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="consulting">Consulting (MBB)</SelectItem>
              <SelectItem value="pm">Product Management</SelectItem>
              <SelectItem value="finance">Investment Banking</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex-1 grid md:grid-cols-3 gap-6 min-h-0">
        <div className="md:col-span-2 flex flex-col h-full">
          <Card className="flex-1 flex flex-col min-h-0">
            <CardHeader className="border-b shrink-0">
              <CardTitle className="text-lg">Interviewer (Jane - McKinsey Partner)</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="flex items-start gap-4">
                <Avatar>
                  <AvatarFallback className="bg-primary text-primary-foreground">IN</AvatarFallback>
                </Avatar>
                <div className="bg-slate-100 p-3 rounded-lg text-sm max-w-[80%]">
                  Hi there. Please introduce yourself and tell me about a time you had to persuade a difficult stakeholder using data.
                </div>
              </div>
              <div className="flex items-start gap-4 flex-row-reverse">
                <Avatar>
                  <AvatarFallback>ME</AvatarFallback>
                </Avatar>
                <div className="bg-primary text-primary-foreground p-3 rounded-lg text-sm max-w-[80%]">
                  Sure. I recently led a project at my pre-MBA startup where the sales director wanted to discount our product by 30%. I built a cohort analysis model showing this would destroy our LTV/CAC ratio within 6 months. I presented this using a simple digital dashboard, and he agreed to a 10% test instead.
                </div>
              </div>
            </CardContent>
            <CardFooter className="p-4 border-t gap-2 shrink-0">
              <Textarea placeholder="Type your response..." className="min-h-[60px] resize-none" />
              <Button className="h-[60px]" onClick={() => toast("Mock AI interviews coming soon!")}>Answer</Button>
            </CardFooter>
          </Card>
        </div>

        <div className="space-y-4 overflow-y-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Live Scorecard</CardTitle>
              <CardDescription>Evaluation matrix</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium">Structure</span>
                  <span className="font-bold text-green-600">8.5/10</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-green-500 h-full w-[85%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium">Communication</span>
                  <span className="font-bold text-blue-600">9.0/10</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full w-[90%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium">Depth/Insight</span>
                  <span className="font-bold text-amber-600">6.5/10</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[65%]"></div>
                </div>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg mt-4 border text-sm">
                <p className="font-semibold mb-1">Feedback Summary:</p>
                <p className="text-slate-600">Great STAR format. However, you need to dive deeper into the specific metric calculations to prove your analytical rigor.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
