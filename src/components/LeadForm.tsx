import { useMemo, useState } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { categoryTypes } from '@/data/site'
import { cn } from '@/lib/utils'

type LeadFormProps = {
  id?: string
  compact?: boolean
  title?: string
  subtitle?: string
}

type FormState = {
  name: string
  phone: string
  email: string
  siteType: string
  comment: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

const initialState: FormState = {
  name: '',
  phone: '',
  email: '',
  siteType: '',
  comment: '',
}

export function LeadForm({ id = 'lead-form', compact = false, title = 'Форма заявки', subtitle }: LeadFormProps) {
  const [form, setForm] = useState<FormState>(initialState)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const selectedLabel = useMemo(() => categoryTypes.find((item) => item === form.siteType) ?? '', [form.siteType])

  const update = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    if (status === 'sent') setStatus('idle')
  }

  const validate = () => {
    const next: FormErrors = {}
    if (form.name.trim().length < 2) next.name = 'Укажите имя — минимум 2 символа.'
    const phoneDigits = form.phone.replace(/\D/g, '')
    if (phoneDigits.length < 10) next.phone = 'Укажите телефон в формате +7 900 000-00-00.'
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Проверьте email: нужен формат name@example.ru.'
    if (!form.siteType) next.siteType = 'Выберите тип сайта.'
    if (form.comment.trim().length > 800) next.comment = 'Комментарий слишком длинный — до 800 символов.'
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

  if (status === 'sent') {
    return (
      <div id={id} className="wire-panel p-6 sm:p-8" tabIndex={-1}>
        <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
          <span className="flex h-16 w-16 items-center justify-center border border-slate-400 bg-slate-100">
            <CheckCircle2 className="h-8 w-8 text-slate-600" aria-hidden />
          </span>
          <h3 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">Заявка отправлена</h3>
          <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600">
            Демонстрационная отправка. В рабочей версии здесь появится интеграция с почтой или CRM, а менеджер свяжется с вами в течение рабочего дня.
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="wire-button mt-6"
          >
            Заполнить ещё раз
          </button>
        </div>
      </div>
    )
  }

  return (
    <form id={id} className="wire-panel p-6 sm:p-8" onSubmit={onSubmit} noValidate>
      {!compact && (
        <div className="mb-6">
          <h3 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h3>
          {subtitle && <p className="mt-2 text-sm leading-7 text-slate-600">{subtitle}</p>}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-slate-800">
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

        <label className="grid gap-2 text-sm font-semibold text-slate-800">
          Телефон
          <input
            value={form.phone}
            onChange={(event) => update('phone', event.target.value)}
            className={cn('wire-input', errors.phone && 'border-slate-700 bg-slate-50')}
            placeholder="+7 900 000-00-00"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <span className="wire-error">{errors.phone}</span>}
        </label>
      </div>

      <label className="mt-4 grid gap-2 text-sm font-semibold text-slate-800">
        Email
        <input
          value={form.email}
          onChange={(event) => update('email', event.target.value)}
          className={cn('wire-input', errors.email && 'border-slate-700 bg-slate-50')}
          placeholder="name@example.ru"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email && <span className="wire-error">{errors.email}</span>}
      </label>

      <div className="mt-4 grid gap-2 text-sm font-semibold text-slate-800">
        Тип сайта
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Тип сайта">
          {categoryTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => update('siteType', type)}
              className={cn('wire-chip', selectedLabel === type && 'wire-chip-active')}
              aria-pressed={selectedLabel === type}
            >
              {type}
            </button>
          ))}
        </div>
        {errors.siteType && <span className="wire-error">{errors.siteType}</span>}
      </div>

      <label className="mt-4 grid gap-2 text-sm font-semibold text-slate-800">
        Комментарий
        <textarea
          value={form.comment}
          onChange={(event) => update('comment', event.target.value)}
          className={cn('wire-input wire-textarea', errors.comment && 'border-slate-700 bg-slate-50')}
          placeholder="Коротко о задаче: что нужно сделать, есть ли сайт, когда планируете запуск"
          aria-invalid={Boolean(errors.comment)}
        />
        {errors.comment && <span className="wire-error">{errors.comment}</span>}
      </label>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="wire-button wire-button-primary mt-6 w-full sm:w-auto"
      >
        {status === 'sending' ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
            Отправляем
          </>
        ) : (
          'Рассчитать проект'
        )}
      </button>
      <p className="mt-4 text-xs leading-6 text-slate-500">
        Демонстрационная форма. Условия обработки данных и интеграции подключаются после согласования прототипа.
      </p>
    </form>
  )
}
