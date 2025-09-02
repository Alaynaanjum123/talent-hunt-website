"use client"

import { useEffect, useState } from "react"

export function Typewriter({
  text,
  speed = 30,
}: {
  text: string
  speed?: number
}) {
  const [display, setDisplay] = useState("")
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index <= text.length) {
      const id = setTimeout(() => {
        setDisplay(text.slice(0, index))
        setIndex((i) => i + 1)
      }, speed)
      return () => clearTimeout(id)
    }
  }, [index, text, speed])

  return (
    <span aria-live="polite" className="font-semibold text-pretty">
      {display}
      <span className="ml-0.5 inline-block w-px animate-pulse bg-cyan-300 align-baseline" aria-hidden>
        &nbsp;
      </span>
    </span>
  )
}
