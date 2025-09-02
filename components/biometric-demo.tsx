"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FingerprintIcon } from "./icons"

type State = "idle" | "scanning" | "verified" | "failed"

export function BiometricDemo() {
  const [state, setState] = useState<State>("idle")

  useEffect(() => {
    let t: ReturnType<typeof setTimeout> | undefined
    if (state === "scanning") {
      t = setTimeout(() => {
        setState(Math.random() > 0.2 ? "verified" : "failed")
      }, 1600)
    }
    return () => {
      if (t) clearTimeout(t)
    }
  }, [state])

  return (
    <div className="mx-auto max-w-md">
      <div className="relative overflow-hidden rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur">
        <header className="mb-4">
          <h3 className="text-lg font-semibold">Biometric Login</h3>
          <p className="text-xs text-muted-foreground">UI mockup – no backend required.</p>
        </header>

        <div className="grid gap-4">
          <label className="grid gap-2">
            <span className="text-xs text-muted-foreground">User</span>
            <input
              className="w-full rounded-md border border-white/10 bg-transparent px-3 py-2 text-sm outline-none transition focus:border-cyan-400/40"
              placeholder="jane.doe@example.com"
              type="email"
              aria-label="Email"
            />
          </label>

          <div className="grid gap-2">
            <span className="text-xs text-muted-foreground">Biometric</span>
            <button
              onClick={() => setState("scanning")}
              disabled={state === "scanning"}
              className="group flex items-center justify-center gap-2 rounded-md border border-white/10 bg-background/60 px-4 py-3 text-sm transition hover:border-cyan-400/40 hover:text-cyan-300 disabled:opacity-60"
              aria-live="polite"
            >
              <FingerprintIcon className="h-4 w-4 text-cyan-300" />
              {state === "idle" && "Place finger to scan"}
              {state === "scanning" && "Scanning..."}
              {state === "verified" && "Authenticated"}
              {state === "failed" && "Try again"}
            </button>
          </div>

          <div className="relative h-16">
            <AnimatePresence mode="wait">
              {state === "idle" && (
                <motion.p
                  key="idle"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="text-xs text-muted-foreground"
                >
                  Ready for biometric verification.
                </motion.p>
              )}
              {state === "scanning" && (
                <motion.div
                  key="scan"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="flex items-center gap-3 text-xs text-cyan-300"
                >
                  <span className="inline-block size-2 animate-ping rounded-full bg-cyan-300" />
                  Matching...
                </motion.div>
              )}
              {state === "verified" && (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="text-xs text-lime-300"
                >
                  Access granted. Welcome back!
                </motion.div>
              )}
              {state === "failed" && (
                <motion.div
                  key="fail"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="text-xs text-muted-foreground"
                >
                  No match found. Please try again.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
