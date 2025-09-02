"use client"

import type React from "react"
import { motion } from "framer-motion"

export function FeatureCard({
  title,
  description,
  icon,
  delay = 0,
}: {
  title: string
  description: string
  icon: React.ReactNode
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20%" }}
      transition={{ duration: 0.5, delay }}
      className="group relative overflow-hidden rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur"
    >
      <div
        className="absolute inset-0 rounded-2xl transition-shadow group-hover:shadow-[0_0_48px_-8px_rgba(34,211,238,0.35)]"
        aria-hidden
      />
      <div className="mb-4 flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-lg bg-cyan-500/15 ring-1 ring-cyan-400/30 text-cyan-300">
          {icon}
        </div>
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
      <p className="text-sm text-muted-foreground">{description}</p>
    </motion.div>
  )
}
