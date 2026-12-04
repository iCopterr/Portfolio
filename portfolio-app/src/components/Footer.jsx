import { ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-bg-border">
      <div className="site-width flex flex-wrap items-center justify-between gap-x-6 py-4">
        <p className="text-text-muted text-sm">© {new Date().getFullYear()} Sorayut Udomkitkoson</p>
        <a className="text-action" href="#hero">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  )
}
