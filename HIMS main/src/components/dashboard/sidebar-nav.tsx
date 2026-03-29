"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  Building2,
  FileText,
  CreditCard,
  Settings,
  ClipboardList,
  LogOut,
  Hospital,
  Search,
  ChevronDown
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const navItems = [
  {
    label: "Main",
    items: [
      { title: "Dashboard", icon: LayoutDashboard, href: "/" },
      { title: "OPD Queue", icon: ClipboardList, href: "/queue" },
    ]
  },
  {
    label: "Patients & Clinical",
    items: [
      { title: "Patients", icon: Users, href: "/patients" },
      { title: "Doctor's OPD", icon: Stethoscope, href: "/opd" },
      { title: "Medical Records", icon: FileText, href: "/records" },
    ]
  },
  {
    label: "Administration",
    items: [
      { title: "Departments", icon: Building2, href: "/departments" },
      { title: "Billing & Finance", icon: CreditCard, href: "/billing" },
      { title: "Staff Directory", icon: Users, href: "/staff" },
    ]
  },
  {
    label: "Analytics",
    items: [
      { title: "Reports", icon: Search, href: "/reports" },
      { title: "Settings", icon: Settings, href: "/settings" },
    ]
  }
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3 px-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Hospital className="h-5 w-5" />
          </div>
          <div className="flex flex-col overflow-hidden transition-all group-data-[collapsible=icon]:w-0">
            <span className="text-sm font-bold leading-tight">DatagenixAI HIMS</span>
            <span className="text-[10px] text-sidebar-foreground/60 leading-tight italic">Smart Healthcare AI</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {navItems.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/40 transition-all group-data-[collapsible=icon]:hidden">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.href}
                      tooltip={item.title}
                      className={cn(
                        "h-10 px-4",
                        pathname === item.href ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/50"
                      )}
                    >
                      <Link href={item.href}>
                        <item.icon className="h-5 w-5" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="h-12 w-full justify-start gap-3 px-2">
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage src="https://picsum.photos/seed/user1/40" />
                <AvatarFallback className="rounded-lg">DA</AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start overflow-hidden transition-all group-data-[collapsible=icon]:w-0">
                <span className="text-sm font-medium">Admin User</span>
                <span className="text-[10px] text-sidebar-foreground/60">Super Admin</span>
              </div>
              <ChevronDown className="ml-auto h-4 w-4 group-data-[collapsible=icon]:hidden" />
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton className="h-10 px-4 text-destructive hover:text-destructive hover:bg-destructive/10">
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
