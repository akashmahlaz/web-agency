"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { BarChart3, FileText, Home, MessageSquare, Settings, Users, CreditCard, Bell, PlusCircle } from "lucide-react"

import { cn } from "@/lib/utils"
import "next-auth"

declare module "next-auth" {
  interface Session {
    user?: {
      name?: string | null
      email?: string | null
      image?: string | null
      role?: string | null
    }
  }
}

export function DashboardNav() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const isAdmin = session?.user?.role === 'admin'

  const clientNavItems = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: Home,
    },
    {
      title: "Projects",
      href: "/dashboard/projects",
      icon: FileText,
    },
    {
      title: "Messages",
      href: "/dashboard/messages",
      icon: MessageSquare,
    },
    {
      title: "Payments",
      href: "/dashboard/payments",
      icon: CreditCard,
    },
    {
      title: "Notifications",
      href: "/dashboard/notifications",
      icon: Bell,
    },
    {
      title: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
    },
  ]

  const adminNavItems = [
    {
      title: "Dashboard",
      href: "/admin",
      icon: Home,
    },
    {
      title: "Clients",
      href: "/admin/clients",
      icon: Users,
    },
    {
      title: "Projects",
      href: "/admin/projects",
      icon: FileText,
    },
    {
      title: "Analytics",
      href: "/admin/analytics",
      icon: BarChart3,
    },
    {
      title: "Payments",
      href: "/admin/payments",
      icon: CreditCard,
    },
    {
      title: "Notifications",
      href: "/admin/notifications",
      icon: Bell,
    },
    {
      title: "Settings",
      href: "/admin/settings",
      icon: Settings,
    },
  ]

  const navItems = isAdmin ? adminNavItems : clientNavItems

  return (
    <div className="flex h-full flex-col gap-2 p-4">
      <div className="flex h-12 items-center px-4">
        <Link href={isAdmin ? "/admin" : "/dashboard"} className="flex items-center gap-2 font-semibold">
          <span className="text-lg font-bold">WebX</span>
        </Link>
      </div>
      <nav className="grid gap-1 px-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:text-primary",
              pathname === item.href ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground",
            )}
          >
            <item.icon className="h-4 w-4" />
            <span>{item.title}</span>
          </Link>
        ))}
      </nav>
      {!isAdmin && (
        <div className="mt-auto">
          <Link
            href="/dashboard/new-project"
            className="flex w-full items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            <PlusCircle className="h-4 w-4" />
            <span>New Project</span>
          </Link>
        </div>
      )}
    </div>
  )
}
