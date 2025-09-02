import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageTransition } from "@/components/page-transition"
import { BiometricScanner } from "@/components/biometric-scanner"
import { Typewriter } from "@/components/typewriter"

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <PageTransition>
        <section className="py-12 md:py-20">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div className="space-y-5">
              <p className="text-xs uppercase tracking-widest text-lime-300/80">IoT • Biometrics • Security</p>
              <h1 className="text-balance text-3xl font-bold leading-tight md:text-5xl">
                <Typewriter text="Secure Your World with IoT‑Powered Biometric Authentication" />
              </h1>
              <p className="text-pretty text-sm text-muted-foreground md:text-base">
                A portfolio-ready, interactive showcase of next-gen access control across offices, smart homes, and
                attendance systems.
              </p>
              <div className="flex gap-3 pt-2">
                <Link
                  href="/features"
                  className="rounded-md bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-900 transition-colors hover:bg-cyan-400"
                >
                  Explore Features
                </Link>
                <Link
                  href="/project"
                  className="rounded-md border border-white/15 bg-white/5 px-4 py-2 text-sm text-foreground transition hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  View Demo
                </Link>
              </div>
            </div>
            <BiometricScanner />
          </div>
        </section>
      </PageTransition>
      <SiteFooter />
    </>
  )
}
