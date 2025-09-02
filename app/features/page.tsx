import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageTransition } from "@/components/page-transition"
import { FeatureCard } from "@/components/feature-card"
import { ShieldIcon, CpuIcon, HomeIcon, FingerprintIcon } from "@/components/icons"

export default function FeaturesPage() {
  return (
    <>
      <SiteHeader />
      <PageTransition>
        <section className="py-10 md:py-16">
          <header className="mb-8">
            <h2 className="text-balance text-2xl font-bold md:text-3xl">Powerful Features</h2>
            <p className="text-sm text-muted-foreground">Security-first interactions with smooth, responsive UX.</p>
          </header>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              title="Advanced Security"
              description="Neon glow feedback, micro-interactions, and strong visual affordances for trust."
              icon={<ShieldIcon className="h-5 w-5 text-cyan-300" />}
              delay={0}
            />
            <FeatureCard
              title="IoT Integration"
              description="Designed to communicate with edge devices, sensors, and smart controllers."
              icon={<CpuIcon className="h-5 w-5 text-cyan-300" />}
              delay={0.05}
            />
            <FeatureCard
              title="Biometric Attendance"
              description="Showcase attendance flows with fingerprint-first authentication UI."
              icon={<FingerprintIcon className="h-5 w-5 text-cyan-300" />}
              delay={0.1}
            />
            <FeatureCard
              title="Smart Home Access"
              description="Illustrate door locks and scenes with delightful hover and press states."
              icon={<HomeIcon className="h-5 w-5 text-cyan-300" />}
              delay={0.15}
            />
            <FeatureCard
              title="Smooth Animations"
              description="Framer Motion powered transitions with careful easing and duration choices."
              icon={<CpuIcon className="h-5 w-5 rotate-45 text-cyan-300" />}
              delay={0.2}
            />
            <FeatureCard
              title="Responsive by Design"
              description="Optimized for desktop, tablet, and mobile with clean, accessible semantics."
              icon={<ShieldIcon className="h-5 w-5 text-cyan-300" />}
              delay={0.25}
            />
          </div>
        </section>
      </PageTransition>
      <SiteFooter />
    </>
  )
}
