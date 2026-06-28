import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Home, BookOpen, Presentation, FileText, MessageSquare, Users } from "lucide-react"

const items = [
  { title: "Dashboard", url: "/dashboard", icon: Home },
  { title: "Learning", url: "/learning", icon: BookOpen },
  { title: "Case Prep", url: "/cases", icon: Presentation },
  { title: "Debate", url: "/debate", icon: MessageSquare },
  { title: "Notes", url: "/notes", icon: FileText },
  { title: "Interviews", url: "/interviews", icon: Users },
]

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-lg font-bold text-primary mb-4 p-4">MBA Copilot</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton>
                    <a href={item.url} className="flex items-center gap-3 w-full h-full">
                      <item.icon className="h-5 w-5" />
                      <span className="font-medium">{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
