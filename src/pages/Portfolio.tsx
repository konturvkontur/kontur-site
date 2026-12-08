import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { InfoModal, type ModalContent } from '@/components/InfoModal'
import { cases, portfolioFilters } from '@/data/site'
import { cn } from '@/lib/utils'

function scrollToId(href: string) {
  const target = document.querySelector(href)
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('Все')
  const [modal, setModal] = useState<ModalContent>(null)
  const openLeadForm = () => scrollToId('#lead-form')

  const filteredCases = useMemo(() => {
    if (activeFilter === 'Все') return cases
    return cases.filter((item) => item.category === activeFilter)
  }, [activeFilter])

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
              <p className="wire-kicker">Портфолио</p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Наши работы</h1>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Каркас показывает, как будут работать фильтры и карточки кейсов. Изображения заменены серыми заглушками.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Фильтры портфолио">
              {portfolioFilters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={cn('wire-chip', activeFilter === filter && 'wire-chip-active')}
                  aria-pressed={activeFilter === filter}
                >
                  {filter}
                </button>
              ))}
            </div>

            {filteredCases.length === 0 ? (
              <div className="mt-10 border border-slate-300 bg-slate-50 p-8 text-center text-sm font-semibold text-slate-600">
                По выбранному фильтру кейсов пока нет. Измените категорию.
              </div>
            ) : (
              <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {filteredCases.map((item) => (
                  <article key={item.id} className="flex h-full flex-col wire-panel">
                    <div className="relative h-40 border-b border-slate-200 bg-slate-100 p-5">
                      <div className="absolute left-5 top-5 right-20 h-8 border border-slate-300 bg-white" />
                      <div className="absolute left-8 top-16 grid w-[62%] gap-2">
                        <div className="h-4 bg-slate-500" />
                        <div className="h-4 w-4/5 bg-slate-300" />
                        <div className="mt-3 h-9 w-32 border border-slate-500 bg-white" />
                      </div>
                      <div className="absolute bottom-5 right-5 grid w-32 gap-2 border border-slate-300 bg-white p-3">
                        <div className="h-3 bg-slate-300" />
                        <div className="h-3 w-2/3 bg-slate-200" />
                        <div className="h-8 border border-slate-400 bg-slate-100" />
                      </div>
                    </div>
                    <div className="flex h-full flex-col p-5">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">{item.category}</p>
                      <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{item.title}</h2>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{item.result}</p>
                      <div className="mt-auto pt-5">
                        <div className="flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <span key={tag} className="border border-slate-300 bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{tag}</span>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => setModal({ title: item.title, subtitle: item.category, text: `${item.result} ${item.description}`, tags: item.scope })}
                          className="wire-button mt-5"
                        >
                          Смотреть кейс
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div className="max-w-2xl">
              <p className="wire-kicker">Следующий проект</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Хотите так же?</h2>
              <p className="mt-4 text-base leading-8 text-slate-600">
                Опишите задачу — предложим формат, этапы и демонстрационную смету для согласования.
              </p>
            </div>
            <button type="button" onClick={openLeadForm} className="wire-button wire-button-primary min-h-[52px] px-6">
              Обсудить задачу
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </button>
          </div>
        </section>
      </main>

      <Footer onDiscuss={openLeadForm} />
      <InfoModal content={modal} onClose={() => setModal(null)} />
    </div>
  )
}
