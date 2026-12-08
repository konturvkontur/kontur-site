import { useState } from 'react'
import { ArrowLeft, CheckCircle2, Loader2 } from 'lucide-react'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { contacts } from '@/data/site'
import { cn } from '@/lib/utils'

type ContactFormState = {
  name: string
  contact: string
  message: string
}

type ContactErrors = Partial<Record<keyof ContactFormState, string>>

const initialState: ContactFormState = {
  name: '',
  contact: '',
  message: '',
}

function scrollToId(href: string) {
  const target = document.querySelector(href)
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Contacts() {
  const [form, setForm] = useState<ContactFormState>(initialState)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const openLeadForm = () => scrollToId('#contact-form')

  const update = (field: keyof ContactFormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    if (status === 'sent') setStatus('idle')
  }

  const validate = () => {
    const next: ContactErrors = {}
    if (form.name.trim().length < 2) next.name = 'Укажите имя — минимум 2 символа.'
    if (form.contact.trim().length < 5) next.contact = 'Укажите телефон или Telegram для связи.'
    if (form.message.trim().length < 10) next.message = 'Напишите сообщение — минимум 10 символов.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) return
    setStatus('sending')
    window.setTimeout(() => {
      setStatus('sent')
      setForm(initialState)
    }, 500)
  }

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
              <p className="wire-kicker">Контакты</p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Свяжитесь с нами</h1>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Работаем удалённо по всей России. Отвечаем в рабочие дни с 10:00 до 19:00 по московскому времени.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
            <div className="grid gap-4">
              <article className="wire-panel p-5">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">Контакты</h2>
                <div className="mt-5 grid gap-3">
                  <a href={contacts.phoneHref} className="wire-button justify-start">{contacts.phone}</a>
                  <a href={`mailto:${contacts.email}`} className="wire-button justify-start">{contacts.email}</a>
                  <a href={contacts.telegram} target="_blank" rel="noreferrer" className="wire-button justify-start">Telegram</a>
                  <a href={contacts.whatsapp} target="_blank" rel="noreferrer" className="wire-button justify-start">WhatsApp</a>
                </div>
              </article>

              <article className="wire-panel p-5">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">Работаем удалённо по всей России</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Все встречи, демонстрации и согласования проходят онлайн. Это удобно для команд из разных городов и не тормозит проект.
                </p>
                <div className="mt-5 h-36 border border-slate-300 bg-slate-100" aria-hidden />
              </article>

              <article className="wire-panel p-5">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">Часы работы</h2>
                <div className="mt-5 grid gap-3 text-sm text-slate-700">
                  <div className="flex items-center justify-between border border-slate-300 bg-slate-50 px-4 py-3">
                    <span>Понедельник — пятница</span>
                    <span className="font-bold">10:00–19:00 МСК</span>
                  </div>
                  <div className="flex items-center justify-between border border-slate-300 bg-slate-50 px-4 py-3">
                    <span>Суббота — воскресенье</span>
                    <span className="font-bold">Выходной</span>
                  </div>
                </div>
              </article>
            </div>

            <div id="contact-form" className="scroll-mt-24">
              {status === 'sent' ? (
                <div className="wire-panel p-6 sm:p-8">
                  <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                    <span className="flex h-16 w-16 items-center justify-center border border-slate-400 bg-slate-100">
                      <CheckCircle2 className="h-8 w-8 text-slate-600" aria-hidden />
                    </span>
                    <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">Сообщение отправлено</h2>
                    <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600">
                      Демонстрационная отправка. В рабочей версии здесь появится интеграция с почтой или мессенджером студии.
                    </p>
                    <button type="button" onClick={() => setStatus('idle')} className="wire-button mt-6">
                      Заполнить ещё раз
                    </button>
                  </div>
                </div>
              ) : (
                <form className="wire-panel p-6 sm:p-8" onSubmit={onSubmit} noValidate>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900">Форма обратной связи</h2>
                  <p className="mt-2 text-sm leading-7 text-slate-600">Ответим в рабочее время и предложим удобный формат созвона.</p>

                  <label className="mt-6 grid gap-2 text-sm font-semibold text-slate-800">
                    Имя
                    <input
                      value={form.name}
                      onChange={(event) => update('name', event.target.value)}
                      className={cn('wire-input', errors.name && 'border-slate-700 bg-slate-50')}
                      placeholder="Как к вам обращаться"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <span className="wire-error">{errors.name}</span>}
                  </label>

                  <label className="mt-4 grid gap-2 text-sm font-semibold text-slate-800">
                    Телефон или Telegram
                    <input
                      value={form.contact}
                      onChange={(event) => update('contact', event.target.value)}
                      className={cn('wire-input', errors.contact && 'border-slate-700 bg-slate-50')}
                      placeholder="+7 900 000-00-00 или @username"
                      aria-invalid={Boolean(errors.contact)}
                    />
                    {errors.contact && <span className="wire-error">{errors.contact}</span>}
                  </label>

                  <label className="mt-4 grid gap-2 text-sm font-semibold text-slate-800">
                    Сообщение
                    <textarea
                      value={form.message}
                      onChange={(event) => update('message', event.target.value)}
                      className={cn('wire-input wire-textarea', errors.message && 'border-slate-700 bg-slate-50')}
                      placeholder="Коротко о задаче или вопросе"
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && <span className="wire-error">{errors.message}</span>}
                  </label>

                  <button type="submit" disabled={status === 'sending'} className="wire-button wire-button-primary mt-6 w-full sm:w-auto">
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
                        Отправляем
                      </>
                    ) : (
                      'Отправить сообщение'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer onDiscuss={openLeadForm} />
    </div>
  )
}
