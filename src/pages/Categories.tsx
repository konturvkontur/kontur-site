import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { InfoModal, type ModalContent } from '@/components/InfoModal'
import { categories, contacts } from '@/data/site'

function scrollToId(href: string) {
  const target = document.querySelector(href)
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Categories() {
  const [modal, setModal] = useState<ModalContent>(null)
  const openLeadForm = () => scrollToId('#lead-form')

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
              <p className="wire-kicker">Категории сайтов</p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Какие сайты мы делаем</h1>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Демонстрационные сроки и цены помогают быстро сравнить форматы между собой. Кнопка «Подробнее» открывает пояснение по категории.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <article key={category.title} className="flex h-full flex-col wire-panel p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="h-20 w-full border border-slate-300 bg-slate-100" />
                    <span className="shrink-0 border border-slate-300 bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">демо</span>
                  </div>
                  <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">{category.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{category.text}</p>
                  <p className="mt-4 text-sm font-semibold text-slate-700">{category.audience}</p>
                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap gap-2 text-xs font-bold text-slate-600">
                      <span className="border border-slate-300 bg-slate-100 px-3 py-1.5">{category.term}</span>
                      <span className="border border-slate-300 bg-slate-100 px-3 py-1.5">{category.price}</span>
                    </div>
                    <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => setModal({ title: category.title, subtitle: category.audience, text: category.details, tags: [category.term, category.price, 'Демонстрационные данные'] })}
                        className="wire-button"
                      >
                        Подробнее
                      </button>
                      <button type="button" onClick={openLeadForm} className="wire-button">
                        Обсудить задачу
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
            <div>
              <p className="wire-kicker">Индивидуальная задача</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Не нашли свою категорию?</h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
                Опишите задачу — предложим формат, состав этапов и ориентировочную смету. Для срочных вопросов можно написать в Telegram или позвонить.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <button type="button" onClick={openLeadForm} className="wire-button wire-button-primary min-h-[52px] px-6">
                Обсудить задачу
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </button>
              <a href={contacts.telegram} target="_blank" rel="noreferrer" className="wire-button min-h-[52px] px-6">
                Написать в Telegram
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer onDiscuss={openLeadForm} />
      <InfoModal content={modal} onClose={() => setModal(null)} />
    </div>
  )
}
