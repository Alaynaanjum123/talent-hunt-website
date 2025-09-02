export function SiteFooter() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} BioSecure IoT. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-muted-foreground transition-colors hover:text-cyan-300"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-muted-foreground transition-colors hover:text-cyan-300"
          >
            LinkedIn
          </a>
          <a
            href="mailto:hello@example.com"
            className="text-xs text-muted-foreground transition-colors hover:text-cyan-300"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
