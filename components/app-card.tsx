"use client"

import type React from "react"
import { motion } from "framer-motion"

export function AppCard({
  label,
  children,
  delay = 0,
}: {
  label: string
  children: React.ReactNode
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20%" }}
      transition={{ duration: 0.55, delay }}
      className="group relative overflow-hidden rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur"
    >
      <div className="mb-3 text-sm font-medium text-cyan-300">{label}</div>
      <div className="text-sm text-muted-foreground">{children}</div>
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl transition-[box-shadow,transform] group-hover:scale-[1.01] group-hover:shadow-[0_0_64px_-8px_rgba(163,230,53,0.25)]"
        aria-hidden
      />
    </motion.div>
  )
}
