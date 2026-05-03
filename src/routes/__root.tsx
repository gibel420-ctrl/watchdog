import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  Link,
} from '@tanstack/react-router'
import * as React from 'react'
import type { QueryClient } from '@tanstack/react-query'
import appCss from '../styles/app.css?url'

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Watchdog Security | Southern Tablelands Elite Protection',
      },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.ico' },
    ],
  }),
  component: RootComponent,
})

function RootComponent() {
  return (
    <RootDocument>
      <nav className="sticky top-0 z-50 border-b border-black/5 bg-[#FDFBF7]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center">
            <span className="text-xl font-black tracking-tighter uppercase italic">
              Watchdog<span className="text-[#D90429]">Security</span>
            </span>
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            <Link to="/services" className="text-sm font-bold uppercase tracking-widest hover:text-[#D90429] transition-colors">Services</Link>
            <a href="/#about" className="text-sm font-bold uppercase tracking-widest hover:text-[#D90429] transition-colors">About</a>
            <Link to="/contact" className="text-sm font-bold uppercase tracking-widest hover:text-[#D90429] transition-colors">Contact</Link>
            <Link to="/contact" className="rounded-full bg-[#D90429] px-6 py-2 text-sm font-black uppercase text-white hover:scale-105 transition-transform shadow-lg shadow-red-500/20">
              Get Quote
            </Link>
          </div>
        </div>
      </nav>
      <Outlet />
      <footer className="border-t border-black/5 bg-white py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-4 mb-16">
            <div className="col-span-2">
              <span className="text-xl font-black tracking-tighter uppercase italic mb-6 block">
                Watchdog<span className="text-[#D90429]">Security</span>
              </span>
              <p className="max-w-xs text-black/40 font-medium">
                Southern Tablelands' elite protection service. Providing peace of mind to the Goulburn community since 2011.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-[#D90429] mb-6">Explore</h4>
              <ul className="space-y-4 font-bold uppercase text-sm tracking-tight">
                <li><Link to="/" className="hover:text-[#D90429] transition-colors">Home</Link></li>
                <li><Link to="/services" className="hover:text-[#D90429] transition-colors">Services</Link></li>
                <li><Link to="/contact" className="hover:text-[#D90429] transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-[#D90429] mb-6">Contact</h4>
              <ul className="space-y-4 font-bold text-sm">
                <li className="text-black/60">Goulburn, NSW</li>
                <li>(02) 4816 1943</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-black/5">
            <p className="text-sm font-bold text-black/20">© 2026 Watchdog Security. NSW Master License #409054700.</p>
            <div className="flex gap-6 text-xs font-black uppercase tracking-widest text-black/20">
              <a href="#" className="hover:text-black transition-colors">Privacy</a>
              <a href="#" className="hover:text-black transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </RootDocument>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
