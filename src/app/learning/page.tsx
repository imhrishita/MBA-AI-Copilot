"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { toast } from "sonner"

export default function LearningPage() {
  return (
    <div className="p-8 space-y-6 h-full">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Learning Path</h1>
        <p className="text-slate-500">Your personalized curriculum based on your goals and weaknesses.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-xl font-semibold">Recommended Modules</h2>
          
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">Module 4: Valuation & Financial Modeling</CardTitle>
                  <CardDescription>Target weakness: Quantitative Analysis</CardDescription>
                </div>
                <Badge>In Progress</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={45} className="mb-2" />
              <p className="text-sm text-slate-500 mb-6">45% Complete - Est. 2 hours remaining</p>
              <div className="flex gap-4">
                <Link href="/learning/module">
                  <Button>Continue Module</Button>
                </Link>
                <Link href="/learning/quiz">
                  <Button variant="outline">Take Mid-point Quiz</Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">Module 5: Executive Presence & Communication</CardTitle>
                  <CardDescription>Target weakness: Communication</CardDescription>
                </div>
                <Badge variant="secondary">Up Next</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-500 mb-4">Learn to structure arguments persuasively for C-suite audiences using the Pyramid Principle.</p>
              <Button variant="outline" onClick={() => toast("Module preview coming soon!")}>Preview Module</Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Current Weaknesses</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Quantitative Analysis</span>
                  <span className="font-bold text-slate-600">Improving</span>
                </div>
                <Progress value={60} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Structuring Frameworks</span>
                  <span className="font-bold text-slate-600">Strong</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Executive Communication</span>
                  <span className="font-bold text-slate-600">Focus Area</span>
                </div>
                <Progress value={30} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
