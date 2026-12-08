import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { Menu, X } from 'lucide-react'
import { navItems } from '@/data/site'
import { cn } from '@/lib/utils'

type HeaderProps = {
  onDiscuss: () => void
}

export function Header({ onDiscuss }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const navigateTo = (path: string) => {
    setOpen(false)
    if (path.startsWith('/#')) {
      const hash = path.slice(1)
      if (location.pathname !== '/') {
        navigate(`/${hash}`)
        window.setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 80)
        return
      }
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    navigate(path)
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }

  const isActive = (path: string) => {
    if (path.startsWith('/#')) return location.pathname === '/' && location.hash === path.slice(1)
    return location.pathname === path
  }

  const discussProject = () => {
    setOpen(false)
    if (location.pathname === '/') {
      onDiscuss()
      return
    }
    navigate('/#lead-form')
  }

  return (
    <header className={cn('site-header', scrolled && 'site-header-scrolled')}>
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <button type="button" onClick={() => navigateTo('/')} className="flex min-h-[44px] items-center gap-3 text-left" aria-label="Перейти на главную">
          <span className="flex h-10 w-10 items-center justify-center border border-slate-500 bg-slate-100 text-xs font-black text-slate-700">ЛГ</span>
          <span className="leading-tight">
            <span className="block text-[15px] font-bold tracking-tight">Название студии</span>
            <span className="block text-xs text-slate-500">веб-разработка</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Основная навигация">
          {navItems.map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => navigateTo(item.path)}
              className={cn('wire-nav-link', isActive(item.path) && 'wire-nav-link-active')}
              aria-current={isActive(item.path) ? 'page' : undefined}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={discussProject}
            className="wire-button wire-button-primary hidden sm:inline-flex"
          >
            Обсудить проект
          </button>
          <button
            type="button"
            className="wire-button min-w-[44px] px-3 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Открыть меню"
            aria-expanded={open}
          >
            <Menu className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>

      <div className={cn('mobile-menu lg:hidden', open && 'mobile-menu-open')} aria-hidden={!open}>
        <div className="mobile-menu-backdrop" onClick={() => setOpen(false)} />
        <div className="mobile-menu-panel" role="dialog" aria-modal="true" aria-label="Мобильное меню">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
            <span className="text-base font-bold">Меню</span>
            <button
              type="button"
              className="wire-button min-w-[44px] px-3"
              onClick={() => setOpen(false)}
              aria-label="Закрыть меню"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <div className="grid gap-2 px-4 py-4">
            {navItems.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => navigateTo(item.path)}
                className={cn('wire-nav-link w-full text-left', isActive(item.path) && 'wire-nav-link-active')}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={discussProject}
              className="wire-button wire-button-primary mt-2"
            >
              Обсудить проект
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
