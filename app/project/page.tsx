import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageTransition } from "@/components/page-transition"
import { BiometricDemo } from "@/components/biometric-demo"

export default function ProjectPage() {
  return (
    <>
      <SiteHeader />
      <PageTransition>
        <section className="py-10 md:py-16">
          <header className="mb-8">
            <h2 className="text-balance text-2xl font-bold md:text-3xl">Project Demo</h2>
            <p className="text-sm text-muted-foreground">
              Try the mock biometric login – smooth states, clear feedback.
            </p>
          </header>
          <BiometricDemo />
        </section>
      </PageTransition>
      <SiteFooter />
    </>
  )
}
