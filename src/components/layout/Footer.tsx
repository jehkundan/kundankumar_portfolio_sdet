import { profile } from '../../data/portfolio'

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:px-6">
        <p>© {new Date().getFullYear()} {profile.name}. Quality engineered, not just tested.</p>
        <p className="font-mono text-xs">{profile.location}</p>
      </div>
    </footer>
  )
}
