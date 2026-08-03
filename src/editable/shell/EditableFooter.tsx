'use client'

import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableFooter() {
  const taskLinks = SITE_CONFIG.tasks.filter((task) => task.enabled)
  const year = new Date().getFullYear()
  const { session, logout } = useEditableLocalAuthSession()

  return (
    <footer style={{ background: '#2b2b2b', color: '#cccccc' }}>
      {/* Main columns */}
      <div className="mx-auto grid max-w-[var(--editable-container)] gap-8 px-4 py-12 sm:px-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">

        {/* Column 1 — Brand */}
        <div>
          <Link href="/" className="mb-4 inline-flex items-center gap-2.5">
            <img src="/favicon.jpg" alt={SITE_CONFIG.name} className="h-10 w-10 rounded object-contain" />
            <span className="text-xl font-bold tracking-tight text-white">{SITE_CONFIG.name}</span>
          </Link>
          <p className="text-sm leading-7" style={{ color: '#aaaaaa' }}>
            {globalContent.footer?.description || SITE_CONFIG.description}
          </p>
        </div>

        {/* Column 2 — Explore */}
        <div>
          <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: '#f0a020' }}>Explore</h3>
          <div className="grid gap-2">
            {taskLinks.map((task) => (
              <Link
                key={task.key}
                href={task.route}
                className="text-sm transition hover:text-white"
                style={{ color: '#aaaaaa' }}
              >
                {task.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Column 3 — Company */}
        <div>
          <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: '#f0a020' }}>Company</h3>
          <div className="grid gap-2">
            {(
              [
                ['Home', '/'],
                ['About', '/about'],
                ['Contact', '/contact'],
                ...(session
                  ? [['Create', '/create']]
                  : [['Login', '/login'], ['Sign Up', '/signup']]),
              ] as [string, string][]
            ).map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="text-sm transition hover:text-white"
                style={{ color: '#aaaaaa' }}
              >
                {label}
              </Link>
            ))}
            {session ? (
              <button
                type="button"
                onClick={logout}
                className="text-left text-sm transition hover:text-white"
                style={{ color: '#aaaaaa' }}
              >
                Log Out
              </button>
            ) : null}
          </div>
        </div>

        {/* Column 4 — Featured Categories */}
        <div>
          <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: '#f0a020' }}>Featured Categories</h3>
          <div className="flex flex-wrap gap-x-3 gap-y-2">
            {taskLinks.map((task) => (
              <Link
                key={task.key}
                href={task.route}
                className="text-sm transition hover:text-white"
                style={{ color: '#aaaaaa' }}
              >
                {task.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="px-4 py-5 text-center text-xs"
        style={{ borderTop: '1px solid rgba(255,255,255,0.08)', color: '#888888' }}
      >
        © {year} {SITE_CONFIG.name} · All Rights Reserved.
      </div>
    </footer>
  )
}
