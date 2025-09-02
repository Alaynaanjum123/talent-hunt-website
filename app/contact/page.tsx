import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageTransition } from "@/components/page-transition"

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <PageTransition>
        <section className="py-10 md:py-16">
          <header className="mb-8">
            <h2 className="text-balance text-2xl font-bold md:text-3xl">Contact & About</h2>
            <p className="text-sm text-muted-foreground">
              Portfolio-ready UI. Get in touch or learn more about the project.
            </p>
          </header>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur">
              <form className="grid gap-4">
                <label className="grid gap-2">
                  <span className="text-xs text-muted-foreground">Name</span>
                  <input
                    className="w-full rounded-md border border-white/10 bg-transparent px-3 py-2 text-sm outline-none transition focus:border-cyan-400/40"
                    placeholder="Your name"
                    aria-label="Name"
                  />
                </label>
                <label className="grid gap-2">
                  <span className="text-xs text-muted-foreground">Email</span>
                  <input
                    type="email"
                    className="w-full rounded-md border border-white/10 bg-transparent px-3 py-2 text-sm outline-none transition focus:border-cyan-400/40"
                    placeholder="you@example.com"
                    aria-label="Email"
                  />
                </label>
                <label className="grid gap-2">
                  <span className="text-xs text-muted-foreground">Message</span>
                  <textarea
                    rows={5}
                    className="w-full rounded-md border border-white/10 bg-transparent px-3 py-2 text-sm outline-none transition focus:border-cyan-400/40"
                    placeholder="Tell me about your idea…"
                    aria-label="Message"
                  />
                </label>
                <button
                  type="button"
                  className="w-fit rounded-md bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-900 transition-colors hover:bg-cyan-400"
                >
                  Send message
                </button>
              </form>
            </div>

            <div className="grid content-start gap-4">
              <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur">
                <h3 className="mb-2 text-lg font-semibold">About the Project</h3>
                <p className="text-sm text-muted-foreground">
                  This frontend demonstrates an IoT‑based biometric authentication concept with glassmorphism, neon
                  accents, and smooth transitions. It’s fully responsive and navigation is wired for a portfolio
                  showcase.
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur">
                <h3 className="mb-2 text-lg font-semibold">Follow</h3>
                <ul className="grid gap-2 text-sm text-muted-foreground">
                  <li>
                    <a
                      className="transition-colors hover:text-cyan-300"
                      href="https://github.com"
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a
                      className="transition-colors hover:text-cyan-300"
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a className="transition-colors hover:text-cyan-300" href="mailto:hello@example.com">
                      Email
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </PageTransition>
      <SiteFooter />
    </>
  )
}
