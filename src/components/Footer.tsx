import { useNavigate } from 'react-router'
import { contacts, navItems } from '@/data/site'

type FooterProps = {
  onDiscuss: () => void
}

export function Footer({ onDiscuss }: FooterProps) {
  const navigate = useNavigate()

  const navigateTo = (path: string) => {
    if (path.startsWith('/#')) {
      const hash = path.slice(1)
      if (window.location.pathname !== '/') {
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

  return (
    <footer className="border-t border-slate-300 bg-slate-100">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="text-lg font-bold">Название студии</p>
          <p className="mt-4 max-w-xs text-sm leading-7 text-slate-600">
            Интерактивный каркас корпоративного сайта: шесть страниц, рабочие переходы, серые заглушки вместо изображений.
          </p>
          <button type="button" onClick={onDiscuss} className="wire-button mt-5">
            Обсудить проект
          </button>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Разделы</h2>
          <ul className="mt-4 grid gap-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <button
                  type="button"
                  onClick={() => navigateTo(item.path)}
                  className="min-h-[40px] text-left text-sm font-semibold text-slate-700 transition hover:text-slate-950"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Контакты</h2>
          <ul className="mt-4 grid gap-2 text-sm text-slate-700">
            <li>
              <a className="flex min-h-[40px] items-center underline-offset-4 transition hover:underline" href={contacts.phoneHref}>{contacts.phone}</a>
            </li>
            <li>
              <a className="flex min-h-[40px] items-center underline-offset-4 transition hover:underline" href={`mailto:${contacts.email}`}>{contacts.email}</a>
            </li>
            <li>
              <a className="flex min-h-[40px] items-center underline-offset-4 transition hover:underline" href={contacts.telegram} target="_blank" rel="noreferrer">Telegram</a>
            </li>
            <li>
              <a className="flex min-h-[40px] items-center underline-offset-4 transition hover:underline" href={contacts.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Режим работы</h2>
          <div className="mt-4 grid gap-3 text-sm text-slate-700">
            <p>{contacts.address}</p>
            <p>{contacts.hours}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-300">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 Название студии. Каркас для согласования структуры и переходов.</p>
          <p>Тексты, цены, сроки и реквизиты — демонстрационные.</p>
        </div>
      </div>
    </footer>
  )
}
