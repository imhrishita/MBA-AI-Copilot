"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { FileDown, FileText, UploadCloud } from "lucide-react"
import { toast } from "sonner"

export default function NotesPage() {
  return (
    <div className="p-8 space-y-6 h-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Auto Note Synthesis</h1>
          <p className="text-slate-500">Convert raw lecture transcripts into structured study guides.</p>
        </div>
        <Button variant="outline" className="gap-2" onClick={() => toast("Export coming soon!")}>
          <FileDown className="h-4 w-4" />
          Export All (PDF)
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 h-[calc(100vh-12rem)]">
        <Card className="flex flex-col h-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UploadCloud className="h-5 w-5" />
              Raw Input
            </CardTitle>
            <CardDescription>Paste rough lecture notes or audio transcripts</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col gap-4 min-h-0">
            <Textarea 
              placeholder="Start typing or paste transcript here..." 
              className="flex-1 resize-none"
            />
            <Button className="w-full" onClick={() => toast("Note synthesis coming soon!")}>Synthesize Notes</Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col h-full bg-slate-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <FileText className="h-5 w-5" />
              Structured Output
            </CardTitle>
            <CardDescription>AI-generated Markdown structure</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto">
            <div className="prose prose-sm w-full max-w-none text-slate-700">
              <h2 className="text-lg font-bold text-slate-900">Example: Corporate Finance 101</h2>
              <h3 className="text-base font-semibold mt-4">Key Headings</h3>
              <ul className="list-disc pl-5">
                <li>Net Present Value (NPV) Basics</li>
                <li>Discount Rates and Cost of Capital (WACC)</li>
              </ul>
              <h3 className="text-base font-semibold mt-4">Bullet Points</h3>
              <ul className="list-disc pl-5">
                <li>Always use cash flows, not accounting profit.</li>
                <li>Sunk costs must be ignored in NPV calculations.</li>
              </ul>
              <div className="mt-6 p-4 bg-white border rounded-lg shadow-sm">
                <p className="font-medium text-sm text-primary">Revision Summary</p>
                <p className="text-sm mt-1">Focus on calculating free cash flows relative to the WACC barrier to determine project feasibility.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
