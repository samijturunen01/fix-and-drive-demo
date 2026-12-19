/**
 * Ajanvaraus- ja tarjouspyyntö. The service can be preselected with ?palvelu=<id> (links from the
 * service selector and the service pages). Demo builds send and store nothing
 * ("Demoversio – viestiä ei lähetetty.").
 */
import { ChevronDown, Phone } from 'lucide-react'
import { useEffect } from 'react'
import { useSearchParams } from 'react-router'
import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import type { FieldSpec } from '../core/forms/types'
import { useForm, type FormController } from '../core/forms/useForm'
import { PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { FORM_SERVICES } from '../data/company'
import { contactSpec } from '../forms'

const input =
  'mt-1.5 block w-full border-2 border-ink/25 bg-white px-3.5 py-3 text-base text-ink transition-colors placeholder:text-ink-soft/70 hover:border-ink/50 focus:border-ink focus:outline-3 focus:outline-offset-2 focus:outline-red aria-[invalid=true]:border-red'

const HINTS: Record<string, string> = {
  viesti: 'Esimerkiksi ”Jarrut kirskuvat edestä” tai ”Talvirenkaat alle, 205/55 R16”.',
  auto: 'Esimerkiksi ”Skoda Octavia 2014”. Auttaa arvioimaan työn ja tilaamaan osat.',
  ajankohta: 'Esimerkiksi ”tiistai-ilta” tai ”lauantaina aamupäivällä”.',
}

const WIDE = new Set(['palvelu', 'viesti', 'auto', 'nouto', 'ajankohta', 'email'])

function Label({ field }: { field: FieldSpec }) {
  return (
    <>
      {field.label}
      {field.required ? (
        <span className="text-red-deep" aria-hidden="true">
          {' '}
          *
        </span>
      ) : (
        <span className="font-normal text-ink-soft"> (vapaaehtoinen)</span>
      )}
    </>
  )
}

/** Keeps the error message reference that useForm adds, plus the hint. */
function describedBy(form: FormController, name: string, hintId?: string) {
  const fromForm = (form.input(name) as { 'aria-describedby'?: string })['aria-describedby']
  return [hintId, fromForm].filter(Boolean).join(' ') || undefined
}

function Field({ form, field }: { form: FormController; field: FieldSpec }) {
  const error = <FieldError form={form} name={field.name} className="mt-1.5 text-sm font-semibold text-red-deep" />
  const hint = HINTS[field.name]
  const hintId = hint ? `${form.ids[field.name]}-hint` : undefined
  const wide = WIDE.has(field.name) ? 'sm:col-span-2' : ''

  if (field.type === 'radio') {
    return (
      <fieldset className={wide}>
        <legend className="font-bold text-ink">
          <Label field={field} />
        </legend>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
          {field.options!.map((o) => (
            <label
              key={o.value}
              className="flex min-h-12 items-center gap-3 border-2 border-ink/15 bg-white px-4 py-2.5 transition-colors hover:border-ink/40 has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-red"
            >
              <input {...form.option(field.name, o.value)} className="size-4.5 accent-red" />
              <span className="leading-snug">{o.label}</span>
            </label>
          ))}
        </div>
        {error}
      </fieldset>
    )
  }

  return (
    <div className={wide}>
      <label htmlFor={form.ids[field.name]} className="font-bold text-ink">
        <Label field={field} />
      </label>
      {hint && (
        <p id={hintId} className="mt-0.5 text-sm text-ink-soft">
          {hint}
        </p>
      )}
      {field.type === 'textarea' ? (
        <textarea {...form.input(field.name)} rows={4} className={input} aria-describedby={describedBy(form, field.name, hintId)} />
      ) : field.type === 'select' ? (
        <div className="relative">
          <select {...form.input(field.name)} className={`${input} appearance-none pr-11`} aria-describedby={describedBy(form, field.name, hintId)}>
            <option value="">Valitse palvelu</option>
            {field.options!.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-ink" aria-hidden="true" />
        </div>
      ) : (
        <input {...form.input(field.name)} className={input} aria-describedby={describedBy(form, field.name, hintId)} />
      )}
      {error}
    </div>
  )
}

export function ContactForm() {
  const form = useForm(contactSpec)
  const [params] = useSearchParams()
  const preset = params.get('palvelu')
  const { setValue } = form

  // Preselection from the link the visitor came with (client-only: the query is not prerendered).
  useEffect(() => {
    if (preset && FORM_SERVICES.some((s) => s.value === preset)) setValue('palvelu', preset)
    // Re-run only when the query changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset])

  return (
    <form {...form.formProps} className="grid gap-6 sm:grid-cols-2" aria-labelledby="lomake-otsikko">
      <ErrorSummary
        form={form}
        className="border-2 border-red bg-white p-4 text-ink sm:col-span-2 [&_a]:font-semibold [&_a]:text-red-deep [&_a]:underline [&_h2]:text-xl [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5"
      />
      <p className="text-sm text-ink-soft sm:col-span-2">
        Tähdellä (<span className="text-red-deep">*</span>) merkityt kentät ovat pakollisia.
      </p>
      {form.visibleFields.map((field) => (
        <Field key={field.name} form={form} field={field} />
      ))}
      <Honeypot form={form} />
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button {...form.submitProps} className="btn btn-primary w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60">
          {form.isSubmitting ? 'Lähetetään…' : 'Lähetä pyyntö'}
        </button>
        <p className="flex items-center gap-2 text-sm text-ink-soft">
          <Phone className="size-4 shrink-0 text-red" aria-hidden="true" />
          <span>
            Voit myös soittaa:{' '}
            <PhoneLink phone={site.business.phone} location="form" className="link nowrap" />
          </span>
        </p>
      </div>
      <FormStatusMessage form={form} className="border-l-4 border-red bg-paper-2 p-4 font-semibold text-ink empty:hidden sm:col-span-2" />
    </form>
  )
}
