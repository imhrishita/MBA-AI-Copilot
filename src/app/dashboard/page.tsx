import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"

export default function DashboardPage() {
  return (
    <div className="p-8 space-y-8 h-full bg-slate-50">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
        <p className="text-slate-500">Welcome back to MBA Copilot.</p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">20.0</div>
            <p className="text-xs text-muted-foreground">+2.5 hrs from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cases Analyzed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+3 since yesterday</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Debate Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <Progress value={87} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">Top 15% of cohort</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Link href="/learning" className="block w-full">
          <Button size="lg" className="w-full text-lg h-24 whitespace-normal">Continue Learning</Button>
        </Link>
        <Link href="/cases" className="block w-full">
          <Button size="lg" variant="secondary" className="w-full text-lg h-24 whitespace-normal">Analyze New Case</Button>
        </Link>
        <Link href="/debate" className="block w-full">
          <Button size="lg" variant="outline" className="w-full text-lg h-24 whitespace-normal">Practice Debate</Button>
        </Link>
        <Link href="/interviews" className="block w-full">
          <Button size="lg" variant="ghost" className="w-full text-lg h-24 whitespace-normal border border-dashed border-2">Mock Interview</Button>
        </Link>
      </div>
    </div>
  )
}
