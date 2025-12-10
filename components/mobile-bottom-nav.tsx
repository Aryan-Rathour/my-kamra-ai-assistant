"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Heart, Home, PlusCircle, Search, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function MobileBottomNav() {
  const pathname = usePathname()
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      // Hide when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  const navItems = [
    {
      name: "Home",
      href: "/",
      icon: Home,
      active: pathname === "/",
    },
    {
      name: "Search",
      href: "/search",
      icon: Search,
      active: pathname === "/search",
    },
    {
      name: "List Item",
      href: "/list-item",
      icon: PlusCircle,
      primary: true,
      active: pathname === "/list-item",
    },
    {
      name: "Saved",
      href: "/saved",
      icon: Heart,
      active: pathname === "/saved",
      badge: 5,
    },
    {
      name: "Account",
      href: "/dashboard",
      icon: User,
      active: pathname.startsWith("/dashboard") || pathname === "/bookings",
    },
  ]

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 bg-background border-t py-2 px-4 md:hidden transition-transform duration-300",
        isVisible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="flex items-center justify-between">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center gap-1 text-xs",
              item.active ? "text-primary" : "text-muted-foreground hover:text-foreground transition-colors",
            )}
          >
            {item.primary ? (
              <div className="relative -mt-8 mb-1">
                <Button size="lg" className="h-14 w-14 rounded-full">
                  <item.icon className="h-6 w-6" />
                </Button>
              </div>
            ) : (
              <div className="relative">
                <item.icon className="h-6 w-6" />
                {item.badge && (
                  <Badge
                    className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[10px]"
                    variant="destructive"
                  >
                    {item.badge}
                  </Badge>
                )}
              </div>
            )}
            <span>{item.name}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
