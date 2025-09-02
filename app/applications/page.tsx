import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageTransition } from "@/components/page-transition"
import { AppCard } from "@/components/app-card"
import { CpuIcon, HomeIcon, FingerprintIcon } from "@/components/icons"

export default function ApplicationsPage() {
  return (
    <>
      <SiteHeader />
      <PageTransition>
        <section className="py-10 md:py-16">
          <header className="mb-8">
            <h2 className="text-balance text-2xl font-bold md:text-3xl">Real‑World Applications</h2>
            <p className="text-sm text-muted-foreground">
              Illustrative scenarios to showcase how this system fits everyday contexts.
            </p>
          </header>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <AppCard label="Office Access">
              <div className="flex items-center gap-3">
                <CpuIcon className="h-5 w-5 text-lime-300" />
                <p>Badge-free doors with biometric verification and instant visual feedback.</p>
              </div>
            </AppCard>
            <AppCard label="Smart Home">
              <div className="flex items-center gap-3">
                <HomeIcon className="h-5 w-5 text-lime-300" />
                <p>Unlock doors, arm security, and trigger scenes using secure biometrics.</p>
              </div>
            </AppCard>
            <AppCard label="Attendance Systems">
              <div className="flex items-center gap-3">
                <FingerprintIcon className="h-5 w-5 text-lime-300" />
                <p>Fast, reliable clock‑in with transparent states: ready, scanning, verified.</p>
              </div>
            </AppCard>
          </div>
        </section>
      </PageTransition>
      <SiteFooter />
    </>
  )
}
