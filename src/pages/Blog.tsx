import { useMemo, useState } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { InfoModal, type ModalContent } from '@/components/InfoModal'
import { articles, blogCategories } from '@/data/site'
import { cn } from '@/lib/utils'

const PAGE_SIZE = 4

function scrollToId(href: string) {
  const target = document.querySelector(href)
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('Все')
  const [page, setPage] = useState(1)
  const [modal, setModal] = useState<ModalContent>(null)
  const openLeadForm = () => scrollToId('#lead-form')

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'Все') return articles
    return articles.filter((article) => article.category === activeCategory)
  }, [activeCategory])

  const pageCount = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE))
  const safePage = Math.min(page, pageCount)
  const pageArticles = filteredArticles.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const popularArticles = articles.slice(0, 3)

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Header onDiscuss={openLeadForm} />

      <main>
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <button type="button" onClick={() => window.history.back()} className="wire-button">
              <ArrowLeft className="mr-2 h-4 w-4" aria-hidden />
              Назад
            </button>
            <div className="mt-8 max-w-3xl">
              <p className="wire-kicker">Блог</p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Блог о сайтах и разработке</h1>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Каркас блога с рубриками, популярными статьями и пагинацией. Обложки заменены серыми заглушками.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8">
            <div>
              <div className="flex flex-wrap gap-2 lg:hidden" role="radiogroup" aria-label="Рубрики блога">
                {blogCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setActiveCategory(category)
                      setPage(1)
                    }}
                    className={cn('wire-chip', activeCategory === category && 'wire-chip-active')}
                    aria-pressed={activeCategory === category}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="mt-6 grid gap-4 lg:mt-0">
                {pageArticles.map((article) => (
                  <article key={article.id} className="wire-panel">
                    <div className="relative h-40 border-b border-slate-200 bg-slate-100 p-5">
                      <div className="absolute bottom-5 left-5 h-12 w-2/3 border border-slate-300 bg-white" />
                      <div className="absolute left-8 top-7 grid gap-2">
                        <div className="h-3 w-28 bg-slate-500" />
                        <div className="h-3 w-20 bg-slate-300" />
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
                        <span className="border border-slate-300 bg-slate-100 px-3 py-1">{article.category}</span>
                        <span>{article.date}</span>
                      </div>
                      <h2 className="mt-4 text-2xl font-bold leading-7 tracking-tight text-slate-900">{article.title}</h2>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{article.description}</p>
                      <button
                        type="button"
                        onClick={() => setModal({ title: article.title, subtitle: article.category, text: article.text })}
                        className="mt-5 text-sm font-bold text-slate-700 underline-offset-4 hover:underline"
                      >
                        Читать статью
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-2" aria-label="Пагинация">
                <button
                  type="button"
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  disabled={safePage === 1}
                  className="wire-button min-w-[44px] px-3"
                  aria-label="Предыдущая страница"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden />
                </button>
                {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setPage(pageNumber)}
                    className={cn('wire-button min-w-[44px] px-3', safePage === pageNumber && 'wire-button-primary')}
                    aria-current={safePage === pageNumber ? 'page' : undefined}
                  >
                    {pageNumber}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
                  disabled={safePage === pageCount}
                  className="wire-button min-w-[44px] px-3"
                  aria-label="Следующая страница"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </div>

            <aside className="hidden lg:block">
              <div className="wire-panel p-5">
                <h2 className="text-lg font-bold text-slate-900">Рубрики</h2>
                <div className="mt-4 grid gap-2" role="radiogroup" aria-label="Рубрики блога">
                  {blogCategories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setActiveCategory(category)
                        setPage(1)
                      }}
                      className={cn('wire-nav-link w-full text-left', activeCategory === category && 'wire-nav-link-active')}
                      aria-pressed={activeCategory === category}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="wire-panel mt-6 p-5">
                <h2 className="text-lg font-bold text-slate-900">Популярные статьи</h2>
                <div className="mt-4 grid gap-3">
                  {popularArticles.map((article) => (
                    <button
                      key={article.id}
                      type="button"
                      onClick={() => setModal({ title: article.title, subtitle: article.category, text: article.text })}
                      className="border border-slate-300 bg-slate-50 p-4 text-left transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
                    >
                      <span className="text-sm font-bold text-slate-900">{article.title}</span>
                      <span className="mt-2 block text-xs font-semibold text-slate-500">{article.date}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="wire-panel mt-6 p-5">
                <h2 className="text-lg font-bold text-slate-900">Подписка на блог</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">Демонстрационный блок подписки. В рабочей версии здесь будет форма с email.</p>
                <a href="mailto:blog@example.ru?subject=Подписка%20на%20блог" className="wire-button mt-4 w-full">
                  Подписаться на блог
                </a>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer onDiscuss={openLeadForm} />
      <InfoModal content={modal} onClose={() => setModal(null)} />
    </div>
  )
}
