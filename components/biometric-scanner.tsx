"use client"

import { motion } from "framer-motion"

export function BiometricScanner() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur"
      aria-label="Animated biometric scanner illustration"
    >
      <div className="absolute inset-0 rounded-3xl shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]" aria-hidden />
      <div className="relative flex h-full w-full items-center justify-center">
        <motion.div
          className="relative grid place-items-center rounded-full"
          style={{ width: "70%", height: "70%" }}
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <div className="absolute inset-0 rounded-full bg-background/80 ring-1 ring-white/10" />
          <motion.div
            className="absolute inset-0 rounded-full ring-2 ring-cyan-400/40"
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(34,211,238,0.0)",
                "0 0 48px 8px rgba(34,211,238,0.25)",
                "0 0 0 0 rgba(34,211,238,0.0)",
              ],
            }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 3.2 }}
          />
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="rounded-full ring-1 ring-cyan-400/30"
              style={{ width: `${30 + i * 18}%`, height: `${30 + i * 18}%`, position: "absolute" }}
              initial={{ opacity: 0.3, scale: 0.9 }}
              animate={{ opacity: 0.6, scale: 1 }}
              transition={{ duration: 1.2 + i * 0.2, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
              aria-hidden
            />
          ))}
          <motion.svg
            width="112"
            height="112"
            viewBox="0 0 24 24"
            fill="none"
            className="relative"
            initial={{ opacity: 0.7, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            aria-hidden
          >
            <path
              d="M12 2c4 0 7 3 7 7"
              stroke="currentColor"
              className="text-cyan-300/90"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M12 4c-3 0-5 2-5 5"
              stroke="currentColor"
              className="text-cyan-300/70"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M12 8c-1.5 0-3 1.2-3 3"
              stroke="currentColor"
              className="text-cyan-300/70"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M12 10c1 0 2 1 2 2"
              stroke="currentColor"
              className="text-cyan-300/80"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M12 12c0 3-1 6-3 8"
              stroke="currentColor"
              className="text-cyan-300/60"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M14 12c0 4-1 7-2 9"
              stroke="currentColor"
              className="text-cyan-300/60"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </motion.svg>
        </motion.div>
      </div>
    </div>
  )
}
