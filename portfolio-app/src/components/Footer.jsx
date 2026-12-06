import { ArrowUp } from 'lucide-react'
import GithubIcon from './GithubIcon'

export default function Footer() {
  return <footer className="site-footer shell"><p>© {new Date().getFullYear()} Sorayut Udomkitkoson</p><div><span>Built with React + Tailwind</span><span aria-hidden="true">/</span><a href="https://github.com/iCopterr" target="_blank" rel="noreferrer"><GithubIcon size={14} /> iCopterr</a></div><a href="#hero" className="back-top">Back to top <ArrowUp size={15} aria-hidden="true" /></a></footer>
}
