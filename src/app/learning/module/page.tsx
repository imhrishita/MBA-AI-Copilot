import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, PlayCircle } from "lucide-react"

export default function ModulePage() {
  return (
    <div className="p-8 space-y-6 h-full bg-slate-50">
      <Link href="/learning" className="flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Learning Path
      </Link>
      
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Valuation & Financial Modeling</h1>
        <p className="text-slate-500">Master the art of quantitative analysis and DCF valuation.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="overflow-hidden">
            <div className="aspect-video w-full bg-slate-900 flex items-center justify-center relative">
               <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/Om0Ohf4sz78?list=PLyqSpQzTE6M8St2IrMox_srEJv8n-N55A" 
                title="Valuation Masterclass" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen>
              </iframe>
            </div>
            <CardHeader>
              <CardTitle>Lesson 1: Introduction to Free Cash Flow</CardTitle>
              <CardDescription>Understanding how to calculate unlevered free cash flows from GAAP statements.</CardDescription>
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold mb-2">Key Takeaways</h3>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                <li>Start with EBIT (Operating Income)</li>
                <li>Subtract Taxes to get NOPAT</li>
                <li>Add back non-cash expenses (Depreciation & Amortization)</li>
                <li>Subtract capital expenditures (CapEx)</li>
                <li>Subtract changes in Net Working Capital (NWC)</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Module Content</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3 p-3 bg-primary/5 rounded-lg border border-primary/20">
                <PlayCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-primary">1. Intro to FCF (Playing)</p>
                  <p className="text-xs text-slate-500">12 mins</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors border border-transparent">
                <PlayCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-slate-700">2. Estimating WACC</p>
                  <p className="text-xs text-slate-500">18 mins</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors border border-transparent">
                <PlayCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-slate-700">3. Terminal Value Methods</p>
                  <p className="text-xs text-slate-500">15 mins</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Link href="/learning/quiz" className="block w-full">
            <Button className="w-full h-12 text-md">Take Checkpoint Quiz</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
