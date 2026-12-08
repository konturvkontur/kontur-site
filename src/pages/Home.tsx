import { useCallback, useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { InfoModal, type ModalContent } from '@/components/InfoModal'
import { LeadForm } from '@/components/LeadForm'
import {
  advantages,
  articles,
  cases,
  categories,
  contacts,
  prices,
  services,
  steps,
} from '@/data/site'

function scrollToId(href: string) {
  const target = document.querySelector(href)
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Home() {
  const [modal, setModal] = useState<ModalContent>(null)

  const openLeadForm = useCallback(() => scrollToId('#lead-form'), [])

  const handleNavigate = useCallback((href: string) => {
    if (href.startsWith('/#')) {
      const hash = href.slice(1)
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [])

  return (
    <div id="top" className="min-h-screen bg-white text-slate-950">
      <Header onDiscuss={openLeadForm} />

      <main>
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:py-24">
            <div>
              <p className="wire-kicker">Каркас главной страницы</p>
              <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Разрабатываем сайты, которые приводят клиентов
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                От прототипа до запуска. Фиксированная смета, поддержка после сдачи.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={openLeadForm} className="wire-button wire-button-primary min-h-[52px] px-6">
                  Рассчитать проект
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate('/portfolio')}
                  className="wire-button min-h-[52px] px-6"
                >
                  Смотреть портфолио
                </button>
              </div>
              <div className="mt-8 grid gap-3 text-sm font-semibold text-slate-600 sm:grid-cols-3">
                <p>Смета в договоре</p>
                <p>Админка и обучение</p>
                <p>3 месяца поддержки</p>
              </div>
            </div>

            <div className="wire-panel p-4 sm:p-6">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
                <span className="h-3 w-3 border border-slate-400 bg-slate-200" />
                <span className="h-3 w-3 border border-slate-400 bg-slate-200" />
                <span className="h-3 w-3 border border-slate-400 bg-slate-200" />
                <div className="ml-3 h-8 flex-1 border border-slate-300 bg-slate-100 px-4 text-xs leading-8 text-slate-500">example.ru</div>
              </div>
              <div className="grid gap-4 pt-5">
                <div className="border border-slate-300 bg-slate-100 p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Первый экран</p>
                  <div className="mt-4 h-4 w-4/5 bg-slate-400" />
                  <div className="mt-3 h-4 w-3/5 bg-slate-300" />
                  <div className="mt-6 flex gap-2">
                    <span className="h-10 w-32 border border-slate-500 bg-white" />
                    <span className="h-10 w-32 border border-slate-400 bg-slate-200" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[0, 1, 2].map((item) => (
                    <div key={item} className="border border-slate-300 bg-slate-50 p-4">
                      <div className="h-10 w-10 bg-slate-200" />
                      <div className="mt-4 h-3 bg-slate-300" />
                      <div className="mt-2 h-3 w-2/3 bg-slate-200" />
                    </div>
                  ))}
                </div>
                <div className="border border-slate-300 bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="h-3 w-1/2 bg-slate-300" />
                    <div className="h-8 w-24 border border-slate-500 bg-slate-200" />
                  </div>
                  <div className="mt-4 grid gap-2">
                    <div className="h-3 bg-slate-200" />
                    <div className="h-3 w-4/5 bg-slate-200" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-24 border-b border-slate-200 py-16 sm:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="wire-kicker">Услуги</p>
              <h2 className="wire-title mt-3">Что мы делаем</h2>
              <p className="wire-subtitle">Закрываем полный цикл: от структуры и дизайна до админки, обучения и поддержки после запуска.</p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => (
                <article key={service.title} className="wire-panel p-5">
                  <div className="h-16 border border-slate-300 bg-slate-100" />
                  <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-900">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="categories" className="scroll-mt-24 border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="wire-kicker">Категории сайтов</p>
                <h2 className="wire-title mt-3">Подбираем формат под задачу</h2>
                <p className="wire-subtitle">Демонстрационные сроки и цены показаны как в брифе. Отдельная страница категорий уже подключена в каркасе.</p>
              </div>
              <button type="button" onClick={() => handleNavigate('/categories')} className="wire-button">
                Открыть страницу категорий
                <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden />
              </button>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <article key={category.title} className="flex h-full flex-col wire-panel bg-white p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="h-16 w-16 border border-slate-300 bg-slate-100" />
                    <span className="border border-slate-300 bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">демо</span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-900">{category.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{category.text}</p>
                  <p className="mt-4 text-sm font-semibold text-slate-700">{category.audience}</p>
                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap gap-2 text-xs font-bold text-slate-600">
                      <span className="border border-slate-300 bg-slate-100 px-3 py-1.5">{category.term}</span>
                      <span className="border border-slate-300 bg-slate-100 px-3 py-1.5">{category.price}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleNavigate('/categories')}
                      className="wire-button mt-5"
                    >
                      Подробнее
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 py-16 sm:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="wire-kicker">Процесс</p>
              <h2 className="wire-title mt-3">Как мы работаем</h2>
              <p className="wire-subtitle">Прозрачные этапы помогают видеть прогресс и понимать, что происходит с проектом сейчас.</p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
              {steps.map((step, index) => (
                <article key={step.title} className="wire-panel p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="h-12 w-12 border border-slate-400 bg-slate-100" />
                    <span className="text-2xl font-black text-slate-300">0{index + 1}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="wire-kicker">Портфолио</p>
              <h2 className="wire-title mt-3">Кейсы, которые решают задачи бизнеса</h2>
              <p className="wire-subtitle">В каркасе используются демонстрационные кейсы без реальных данных заказчиков.</p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {cases.slice(0, 4).map((item) => (
                <article key={item.id} className="wire-panel bg-white">
                  <div className="relative h-44 border-b border-slate-200 bg-slate-100 p-5">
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
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">{item.category}</p>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{item.result}</p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span key={tag} className="border border-slate-300 bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{tag}</span>
                        ))}
                      </div>
                      <button type="button" onClick={() => setModal({ title: item.title, subtitle: item.category, text: `${item.result} ${item.description}`, tags: item.tags })} className="wire-button">
                        Смотреть кейс
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="prices" className="scroll-mt-24 border-b border-slate-200 py-16 sm:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="wire-kicker">Цены</p>
              <h2 className="wire-title mt-3">Три понятных формата старта</h2>
              <p className="wire-subtitle">Стоимость ниже — демонстрационная. Точную смету считаем после брифа и фиксируем в договоре.</p>
            </div>
            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {prices.map((price) => (
                <article key={price.name} className="flex h-full flex-col wire-panel p-5">
                  <h3 className="text-2xl font-bold tracking-tight text-slate-900">{price.name}</h3>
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
                    <button type="button" onClick={openLeadForm} className="wire-button w-full">
                      Рассчитать проект
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="wire-kicker">Почему мы</p>
              <h2 className="wire-title mt-3">Условия, которые снимают риски у заказчика</h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {advantages.map((advantage) => (
                <article key={advantage.title} className="wire-panel bg-white p-5">
                  <div className="h-14 w-14 border border-slate-300 bg-slate-100" />
                  <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-900">{advantage.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{advantage.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="blog" className="scroll-mt-24 border-b border-slate-200 py-16 sm:py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="wire-kicker">Блог</p>
                <h2 className="wire-title mt-3">Полезное перед стартом проекта</h2>
                <p className="wire-subtitle">Короткие материалы о подготовке, выборе формата сайта и управлении бюджетом.</p>
              </div>
              <button type="button" onClick={() => handleNavigate('/blog')} className="wire-button">
                Открыть блог
                <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden />
              </button>
            </div>
            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {articles.slice(0, 3).map((article) => (
                <article key={article.id} className="flex h-full flex-col wire-panel">
                  <div className="relative h-36 border-b border-slate-200 bg-slate-100 p-5">
                    <div className="absolute bottom-5 left-5 h-12 w-2/3 border border-slate-300 bg-white" />
                    <div className="absolute left-8 top-7 grid gap-2">
                      <div className="h-3 w-28 bg-slate-500" />
                      <div className="h-3 w-20 bg-slate-300" />
                    </div>
                  </div>
                  <div className="flex h-full flex-col p-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
                      <span className="border border-slate-300 bg-slate-100 px-3 py-1">{article.category}</span>
                      <span>{article.date}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold leading-7 tracking-tight text-slate-900">{article.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{article.description}</p>
                    <button
                      type="button"
                      onClick={() => setModal({ title: article.title, subtitle: article.category, text: article.text })}
                      className="mt-auto pt-5 text-left text-sm font-bold text-slate-700 underline-offset-4 hover:underline"
                    >
                      Читать статью
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-100 py-16 sm:py-20">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:px-8">
            <div className="max-w-xl">
              <p className="wire-kicker">Заявка</p>
              <h2 className="wire-title mt-3">Рассчитать проект</h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Расскажите, что нужно сделать. В ответ пришлём вопросы по проекту, ориентировочную смету и предложим время для короткого созвона.
              </p>
              <div className="mt-8 grid gap-3 text-sm text-slate-700">
                <a href={contacts.phoneHref} className="wire-button justify-start">{contacts.phone}</a>
                <a href={contacts.telegram} target="_blank" rel="noreferrer" className="wire-button justify-start">Написать в Telegram</a>
                <div className="border border-slate-300 bg-white p-4 text-slate-600">
                  Пн–пт, 10:00–19:00 МСК. Работаем удалённо по всей России.
                </div>
              </div>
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
