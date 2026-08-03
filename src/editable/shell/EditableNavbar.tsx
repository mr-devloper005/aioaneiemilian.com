'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { session, logout } = useEditableLocalAuthSession()
  const navItems = useMemo(
    () => SITE_CONFIG.tasks.filter((task) => task.enabled).map((task) => ({ label: task.label, href: task.route, key: task.key })),
    []
  )

  return (
    <header className="sticky top-0 z-50 bg-[#2b2b2b] text-white shadow-lg">
      <nav className="mx-auto flex min-h-[56px] w-full max-w-[var(--editable-container)] items-center gap-3 px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2 pr-3">
          <img
            src="/favicon.jpg"
            alt={SITE_CONFIG.name}
            className="h-10 w-10 rounded object-contain"
          />
          <span className="hidden text-lg font-bold leading-tight tracking-tight text-white sm:block">
            {SITE_CONFIG.name}
          </span>
        </Link>

        {/* Inline search form */}
        <form action="/search" className="hidden flex-1 items-stretch overflow-hidden rounded-sm border border-[#444] md:flex" style={{ maxWidth: 560 }}>
          <select
            name="category"
            className="cursor-pointer border-r border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none"
            style={{ minWidth: 170 }}
          >
            <option value="">Select a Category</option>
            {navItems.map((item) => (
              <option key={item.key} value={item.key}>{item.label}</option>
            ))}
          </select>
          <input
            name="q"
            type="text"
            placeholder="Zip Code / Search…"
            className="min-w-0 flex-1 bg-white px-3 py-2 text-sm text-gray-700 outline-none"
          />
          <button
            type="submit"
            className="shrink-0 bg-[#f0a020] px-5 py-2 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-95"
          >
            Search
          </button>
        </form>

        {/* Right-side actions */}
        <div className="ml-auto flex shrink-0 items-center gap-2">
          {session ? (
            <>
              <Link
                href="/create"
                className="hidden items-center rounded-none bg-[#4ba300] px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white transition hover:brightness-95 sm:inline-flex"
              >
                + Create
              </Link>
              <button
                type="button"
                onClick={logout}
                className="hidden px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-white/70 transition hover:text-white sm:inline-flex"
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/signup"
                className="hidden items-center bg-[#4ba300] px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white transition hover:brightness-95 sm:inline-flex"
              >
                Become a Pro
              </Link>
              <Link
                href="/signup"
                className="hidden px-2 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-white/70 transition hover:text-white sm:inline-flex"
              >
                Sign Up
              </Link>
              <Link
                href="/login"
                className="hidden px-2 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-white/70 transition hover:text-white sm:inline-flex"
              >
                Log In
              </Link>
            </>
          )}

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="border border-white/20 p-2 lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open ? (
        <div className="border-t border-white/10 bg-[#2b2b2b] px-4 py-5 lg:hidden">
          <form action="/search" className="mb-4 flex overflow-hidden border border-white/20">
            <input
              name="q"
              type="search"
              placeholder="Search…"
              className="min-w-0 flex-1 bg-[#3a3a3a] px-3 py-2 text-sm text-white outline-none placeholder:text-white/40"
            />
            <button type="submit" className="bg-[#f0a020] px-4 py-2 text-sm font-bold text-white">Search</button>
          </form>
          <div className="grid gap-1">
            {[
              { label: 'Home', href: '/' },
              ...navItems,
              { label: 'Contact', href: '/contact' },
              ...(session
                ? [{ label: 'Create', href: '/create' }]
                : [{ label: 'Login', href: '/login' }, { label: 'Sign Up', href: '/signup' }]),
            ].map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`border-l-2 px-4 py-3 text-sm font-semibold uppercase tracking-[0.14em] ${
                    active
                      ? 'border-[#f0a020] bg-white/5 text-[#f0a020]'
                      : 'border-transparent text-white/70 hover:border-[#f0a020]/50 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>
        </div>
      ) : null}
    </header>
  )
}
