"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/applications", label: "Applications" },
  { href: "/project", label: "Project Demo" },
  { href: "/contact", label: "Contact" },
]

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <motion.div
            className="size-8 rounded-md bg-cyan-500/15 ring-1 ring-cyan-400/30"
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(34,211,238,0.0)",
                "0 0 32px 0 rgba(34,211,238,0.35)",
                "0 0 0 0 rgba(34,211,238,0.0)",
              ],
            }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 3 }}
            aria-hidden
          />
          <span className="text-sm font-semibold tracking-wide">BioSecure IoT</span>
          <span className="sr-only">Home</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = pathname === l.href
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm transition-colors",
                  "hover:text-cyan-300",
                  active ? "text-cyan-300" : "text-muted-foreground",
                )}
              >
                {l.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
