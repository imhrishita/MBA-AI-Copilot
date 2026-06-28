import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

export default function OnboardingPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 p-4 absolute inset-0 z-50">
      <Card className="w-full max-w-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Welcome to MBA AI Copilot</CardTitle>
          <CardDescription>Let's personalize your learning experience</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 mt-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Business School</label>
            <Input placeholder="e.g. HBS, Wharton, IIM" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Primary Focus Area</label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select your major/focus..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
                <SelectItem value="strategy">Strategy</SelectItem>
                <SelectItem value="operations">Operations</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Areas for Improvement</label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select weakness..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="quant">Quantitative Analysis</SelectItem>
                <SelectItem value="frameworks">Structuring Frameworks</SelectItem>
                <SelectItem value="communication">Executive Communication</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Target Post-MBA Goal</label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select goal..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mbb">MBB Consulting</SelectItem>
                <SelectItem value="pe_vc">PE / VC</SelectItem>
                <SelectItem value="pm">Product Management</SelectItem>
                <SelectItem value="startup">Entrepreneurship</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="bg-primary/5 p-4 rounded-lg mt-6">
            <h4 className="font-semibold text-sm mb-2">What You'll Get:</h4>
            <ul className="text-sm text-slate-600 space-y-1 list-disc pl-4">
              <li>Personalized learning paths based on your weaknesses</li>
              <li>Instant case summaries and frameworks</li>
              <li>AI debate practice for cold calls</li>
              <li>Mock interviews with real-time feedback</li>
            </ul>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between mt-2">
          <Link href="/dashboard">
            <Button variant="ghost">Skip</Button>
          </Link>
          <Link href="/dashboard">
            <Button>Get Started</Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  )
}
