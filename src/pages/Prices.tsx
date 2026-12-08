import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { InfoModal, type ModalContent } from '@/components/InfoModal'
import { LeadForm } from '@/components/LeadForm'
import { extraServices, paymentFaq, priceFactors, prices } from '@/data/site'

function scrollToId(href: string) {
  const target = document.querySelector(href)
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Prices() {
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
              <p className="wire-kicker">Цены</p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Цены на разработку</h1>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Тарифы показаны как демонстрационные заготовки. Точную смету считаем после брифа и фиксируем в договоре.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 lg:grid-cols-3">
              {prices.map((price) => (
                <article key={price.name} className="flex h-full flex-col wire-panel p-5">
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900">{price.name}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{price.description}</p>
                  <div className="mt-6 flex items-end gap-2">
                    <span className="text-3xl font-black tracking-tight text-slate-900">{price.price}</span>
                    <span className="pb-1 text-xs font-bold uppercase tracking-[0.14em] text-slate-400">демо</span>
                  </div>
                  <ul className="mt-6 grid gap-3">
                    {price.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
                        <span className="mt-2 h-2 w-2 shrink-0 bg-slate-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-7">
                    <div className="mb-4 inline-flex items-center gap-2 border border-slate-300 bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600">
                      {price.term}
                    </div>
                    <button type="button" onClick={openLeadForm} className="wire-button wire-button-primary w-full">
                      Получить точную смету
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="wire-kicker">Смета</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Что влияет на цену</h2>
              <div className="mt-8 grid gap-3">
                {priceFactors.map((factor) => (
                  <div key={factor} className="border border-slate-300 bg-white p-4 text-sm font-semibold text-slate-700">
                    {factor}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="wire-kicker">Дополнительные услуги</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Что можно добавить после запуска</h2>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {extraServices.map((service) => (
                  <article key={service.title} className="border border-slate-300 bg-white p-4">
                    <h3 className="text-lg font-bold text-slate-900">{service.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{service.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="wire-kicker">FAQ</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Частые вопросы по оплате</h2>
            </div>
            <div className="mt-8 grid gap-3">
              {paymentFaq.map((item) => (
                <button
                  key={item.question}
                  type="button"
                  onClick={() => setModal({ title: item.question, subtitle: 'FAQ по оплате', text: item.answer })}
                  className="wire-button justify-between text-left"
                >
                  <span>{item.question}</span>
                  <span className="text-slate-400">Открыть</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="lead-form" className="scroll-mt-24 border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:px-8">
            <div className="max-w-xl">
              <p className="wire-kicker">Заявка</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Получить точную смету</h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Опишите задачу и сроки. В ответ подготовим вопросы по проекту и пришлём ориентировочный расчёт.
              </p>
            </div>
            <LeadForm compact />
          </div>
        </section>
      </main>

      <Footer onDiscuss={openLeadForm} />
      <InfoModal content={modal} onClose={() => setModal(null)} />
    </div>
  )
}
