/**
 * Site-specific settings for the contact form backend (Code.js).
 * Nothing secret here: TURNSTILE_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties.
 *
 * Fix & Drive Oy: mirrors the ajanvaraus- ja tarjouspyyntö form in src/forms.ts (formId "contact").
 * The unit test apps-script/site-sync.test.ts fails if these fields drift from the frontend form.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'contact',
  name: 'Fix & Drive Oy',
  senderName: 'Verkkosivujen yhteydenottolomake',
  subjectPrefix: 'Uusi ajanvaraus- tai tarjouspyyntö verkkosivuilta',
  /** Turnstile action. Must match site.config.ts → forms.captchaAction. */
  captchaAction: 'contact',
  /**
   * Hostnames a Turnstile token may come from (subdomains included). Keep the list identical to
   * the Turnstile widget's domains (`npm run turnstile -- show`): the customer's production
   * domain and, while testing, the GitHub Pages host. An empty list would accept any hostname:
   * never deploy that.
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email. */
  accentColor: '#E91B24',
  /**
   * Form fields in email order – the same keys and limits as the frontend form.
   * type: 'email' | 'phone' | 'long' (multi-line) | omitted (one line)
   * options: { value: 'Label', ... } limits the value to a fixed list.
   */
  fields: [
    {
      key: 'palvelu',
      label: 'Palvelu',
      required: true,
      max: 200,
      options: {
        huolto: 'Huolto tai öljynvaihto',
        jarrut: 'Jarrut',
        jakopaa: 'Jakopää tai moottori',
        alusta: 'Alusta ja jousitus',
        vikakoodit: 'Vikakoodit, tarkastus tai katsastus',
        renkaat: 'Renkaat ja rengastyöt',
        varusteet: 'Lisävalot, lämmitin tai akku',
        muu: 'Muu asia',
      },
    },
    { key: 'viesti', label: 'Viesti', required: true, min: 5, max: 2000, type: 'long' },
    { key: 'auto', label: 'Auto', max: 120 },
    { key: 'nouto', label: 'Auton tuonti', max: 200, options: { ei: 'Tuon auton itse', kontiolahti: 'Nouto Kontiolahdelta (10 €)', lehmo: 'Nouto Lehmosta (15 €)', joensuu: 'Nouto Joensuusta (20 €)' } },
    { key: 'ajankohta', label: 'Toivottu ajankohta', max: 120 },
    { key: 'nimi', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'puhelin', label: 'Puhelinnumero', required: true, max: 30, type: 'phone' },
    { key: 'email', label: 'Sähköposti', max: 120, type: 'email' },
  ],
}
