/**
 * PROJECT FORM REGISTRY – the one inquiry form of Fix & Drive (ajanvaraus- ja tarjouspyyntö).
 * apps-script/Site.js mirrors it (formId "contact"); apps-script/site-sync.test.ts checks that.
 *
 * The workshop books work by phone and message (fixdrive.fi, Facebook: "Soita tai laita viesti"),
 * so the form asks for what a callback needs: the job, the car, a phone number and a preferred time.
 */
import type { FormSpec } from './core/forms/types'
import { FORM_SERVICES } from './data/company'

export const PICKUP_OPTIONS = [
  { value: 'ei', label: 'Tuon auton itse' },
  { value: 'kontiolahti', label: 'Nouto Kontiolahdelta (10 €)' },
  { value: 'lehmo', label: 'Nouto Lehmosta (15 €)' },
  { value: 'joensuu', label: 'Nouto Joensuusta (20 €)' },
] as const

export const contactSpec: FormSpec = {
  id: 'contact',
  fields: [
    { name: 'palvelu', label: 'Mitä autolle tehdään?', type: 'select', required: true, options: FORM_SERVICES },
    { name: 'viesti', label: 'Kerro lyhyesti, mitä tarvitset', type: 'textarea', required: true, minLength: 5, maxLength: 2000 },
    { name: 'auto', label: 'Auton merkki, malli ja vuosimalli', type: 'text', maxLength: 120 },
    { name: 'nouto', label: 'Auton tuonti', type: 'radio', options: PICKUP_OPTIONS },
    { name: 'ajankohta', label: 'Toivottu ajankohta', type: 'text', maxLength: 120 },
    { name: 'nimi', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'puhelin', label: 'Puhelinnumero', type: 'tel', required: true, maxLength: 30, autoComplete: 'tel' },
    { name: 'email', label: 'Sähköposti', type: 'email', maxLength: 120, autoComplete: 'email' },
  ],
}

export const forms: Record<string, FormSpec> = {
  contact: contactSpec,
}
