/**
 * Verified Fix & Drive facts used across the site. Sources and check dates: docs/CONTENT_SOURCES.md.
 * Business identity, phone, email and address live in src/content/business.json (site.business).
 *
 * Prices: fixdrive.fi price list (checked 19.12.2026) and the company's newest Facebook/Instagram
 * flyer (60 €/h). Older Facebook prices (45⁠–⁠46 €/h, oil change offer 55⁠–⁠62 €) are outdated and never shown.
 */

export const PEOPLE = 'Vellu, Viljami ja Maiju'

export const LINKS = {
  facebook: 'https://www.facebook.com/profile.php?id=61566368592678',
  instagram: 'https://www.instagram.com/fixanddrive_autokorjaamo/',
  googleReviews: 'https://www.google.com/maps/search/?api=1&query=Fix%26Drive%20Oy%20Hirvisel%C3%A4ntie%206%20Kontiolahti&query_place_id=ChIJzx6HuUV_nEYRAb46aTrl2z0',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=Hirvisel%C3%A4ntie%206%2C%2080780%20Kontiolahti&destination_place_id=ChIJzx6HuUV_nEYRAb46aTrl2z0',
  mapsEmbed: 'https://maps.google.com/maps?q=62.7488509,29.8058573&z=15&hl=fi&output=embed',
} as const

/* ───────────────────────────── Opening hours ───────────────────────────── */

/** 0 = Sunday … 6 = Saturday (Date.getDay order). */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6

/**
 * Weekly service hours in minutes after midnight, Finnish time. Weekdays 16⁠–⁠21, weekends round the
 * clock (fixdrive.fi, Google Business Profile, flyers). end 1440 = midnight.
 */
export const HOURS: Record<Weekday, { start: number; end: number } | null> = {
  0: { start: 0, end: 1440 },
  1: { start: 16 * 60, end: 21 * 60 },
  2: { start: 16 * 60, end: 21 * 60 },
  3: { start: 16 * 60, end: 21 * 60 },
  4: { start: 16 * 60, end: 21 * 60 },
  5: { start: 16 * 60, end: 21 * 60 },
  6: { start: 0, end: 1440 },
}

/** The visible opening-hours list, read from the same data as the live status. */
export const HOURS_ROWS = [
  { days: 'Maanantai⁠–⁠perjantai', short: 'Ma⁠–⁠pe', hours: 'klo 16⁠–⁠21' },
  { days: 'Lauantai ja sunnuntai', short: 'La⁠–⁠su', hours: 'kellon ympäri' },
] as const

export const HOLIDAY_NOTE = 'Pyhäpäivien palveluajat voivat poiketa – soita ja varmista.'

/* ───────────────────────────── Prices ───────────────────────────── */

export interface PriceRow {
  label: string
  price: string
  detail?: string
}

export const HOURLY_RATE = '60 €/h'
export const VAT_NOTE = 'Kaikki hinnat sisältävät arvonlisäveron 25,5 %.'

export const WORKSHOP_PRICES: readonly PriceRow[] = [
  { label: 'Huollot ja korjaukset', price: '60 €/h', detail: 'Tuntiveloitus, sis. alv 25,5 %' },
  { label: 'Vikakoodien luku', price: '20 €' },
  { label: 'Auton katsastus', price: '65 €', detail: 'Viemme auton katsastusasemalle – hinta sisältää katsastuksen ja käytön' },
  { label: 'Uusintakatsastus', price: '35 €', detail: 'Katsastus ja käyttö katsastusasemalla' },
]

export const PICKUP_PRICES: readonly PriceRow[] = [
  { label: 'Kontiolahti', price: '10 €' },
  { label: 'Lehmo', price: '15 €' },
  { label: 'Joensuu', price: '20 €' },
]

export const TYRE_PRICES: readonly PriceRow[] = [
  { label: 'Rengassarjan alle asennus', price: '30 €', detail: 'Renkaanvaihto valmiiksi vanteilla olevilla renkailla' },
  { label: 'Alle asennus rengastyön yhteydessä', price: '15 €' },
  { label: 'Renkaan tasapainotus', price: '7 €/kpl' },
]

export const RIM_PRICES: readonly PriceRow[] = [
  { label: 'Alle 16″ vanne', price: '14 €/kpl' },
  { label: '17⁠–⁠18″ vanne', price: '16 €/kpl' },
  { label: '19⁠–⁠20″ vanne', price: '18 €/kpl' },
  { label: '21″ vanne', price: '20 €/kpl' },
]

export interface OilRow {
  oil: string
  price: string
  extra: string
  specs: string
}

/** Öljynvaihtohinnasto (fixdrive.fi). Specs are the approvals listed in the company's own price list. */
export const OIL_PRICES: readonly OilRow[] = [
  {
    oil: '5W-30 C3',
    price: '82 €',
    extra: 'lisäöljy 9 €/l',
    specs: 'Esim. VW 502.00/504.00/507.00/505.00/505.01, ACEA C2/C3, MB 229.31/229.51/229.52, BMW LL-04, Porsche C30, GM Dexos 2, Fiat 9.55535-S1, Renault RN0700',
  },
  { oil: '5W-30 Ford', price: '82 €', extra: 'lisäöljy 9 €/l', specs: 'Ford WSS-M2C913-C ja -D, ACEA A1/B1, A3/B3, A5/B5, Renault RN0700, Jaguar / Land Rover STJLR.03.5003' },
  { oil: '5W-30 C4', price: '107 €', extra: 'lisäöljy 13 €/l', specs: 'ACEA C4, MB 229.51, MB 226.51, Renault RN0720' },
  { oil: '0W-30 A5/B5', price: '107 €', extra: 'lisäöljy 14 €/l', specs: 'ACEA A5/B5, API SL, Volvo VCC 95200377' },
  { oil: '0W-30 C2', price: '107 €', extra: 'lisäöljy 15 €/l', specs: 'ACEA C2, API SP, Fiat 9.55535-GS1/-DS1, Ford WSS-M2C-934B, PSA B71 2302 / B71 2312, STJLR.03.5007' },
  {
    oil: '0W-20 C5/C6',
    price: '107 €',
    extra: 'lisäöljy 15 €/l',
    specs: 'ACEA C5/C6, ILSAC GF-6A, BMW LL-14 FE+ / LL-17 FE+, Ford WSS-M2C947-B1 ja M2C952/954/962-A1, MB 229.71/229.72, Opel OV0401547, Volvo VCC RBS0-2AE',
  },
]

/** Accessory offer from the company's current flyer (valid while stocks last). */
export const LIGHTS_OFFER = { label: 'Lisävalot asennettuna', price: '249 €', detail: 'Hinta sisältää tarvikkeet ja asennuksen. Tarjous voimassa niin kauan kuin tavaraa riittää.' }

/* ───────────────────────────── Services ───────────────────────────── */

export type ServiceId = 'huolto' | 'jarrut' | 'jakopaa' | 'alusta' | 'vikakoodit' | 'renkaat' | 'varusteet'

export interface Service {
  id: ServiceId
  /** Short tab label. */
  tab: string
  title: string
  text: string
  points: readonly string[]
  price?: { label: string; value: string }
  image: string
  imageAlt: string
  stock: boolean
  /** Where "Lue lisää" leads. */
  more: string
}

export const SERVICES: readonly Service[] = [
  {
    id: 'huolto',
    tab: 'Huollot ja öljynvaihdot',
    title: 'Määräaikaishuolto valmistajan ohjeiden mukaan',
    text: 'Huollamme auton huolto-ohjelman mukaisesti ja vaihdamme öljyt kaikkiin automerkkeihin. Öljynvaihdolle on kiinteä hinta öljylaadun mukaan.',
    points: ['Määräaikaishuollot', 'Öljynvaihdot kaikkiin automerkkeihin', 'Akkujen tarkastus ja vaihto'],
    price: { label: 'Öljynvaihto alk.', value: '82 €' },
    image: 'svc-oljynvaihto',
    imageAlt: 'Moottoriöljyä kaadetaan auton moottoriin.',
    stock: true,
    more: '/huolto-ja-korjaus#huolto',
  },
  {
    id: 'jarrut',
    tab: 'Jarrut',
    title: 'Jarruremontit',
    text: 'Kuluneet levyt ja palat, jumittavat satulat tai vetävät jarrut korjataan kuntoon. Kysy tarjous jarruremonttiin omaan autoosi.',
    points: ['Jarrulevyt ja -palat', 'Jarrusatulat', 'Jarrujen tarkastus'],
    price: { label: 'Työ', value: '60 €/h' },
    image: 'svc-jarrut',
    imageAlt: 'Mekaanikko käsittelee auton jarrulevyä.',
    stock: true,
    more: '/huolto-ja-korjaus#jarrut',
  },
  {
    id: 'jakopaa',
    tab: 'Jakopää ja moottori',
    title: 'Jakopäähuollot ja moottorin korjaukset',
    text: 'Jakohihnan tai -ketjun vaihto ajoissa säästää moottorin. Teemme myös muut moottorin korjaustyöt.',
    points: ['Jakohihnan ja -ketjun vaihdot', 'Moottorikorjaukset', 'Vesipumput ja apulaitehihnat'],
    price: { label: 'Työ', value: '60 €/h' },
    image: 'svc-jakohihna',
    imageAlt: 'Lähikuva auton moottorin jakohihnasta ja hihnapyörästä.',
    stock: true,
    more: '/huolto-ja-korjaus#jakopaa',
  },
  {
    id: 'alusta',
    tab: 'Alusta ja jousitus',
    title: 'Alusta-, iskunvaimennin- ja jousitustyöt',
    text: 'Kolina, vetäminen tai epätasainen rengaskuluma kertovat usein alustan vioista. Tarkastamme alustan nostimella ja korjaamme viat.',
    points: ['Iskunvaimentimet ja jouset', 'Tukivarret, nivelet ja puslat', 'Alustan tarkastus'],
    price: { label: 'Työ', value: '60 €/h' },
    image: 'svc-alusta',
    imageAlt: 'Mekaanikko tarkastaa nostimella olevan auton pyöränripustusta.',
    stock: true,
    more: '/huolto-ja-korjaus#alusta',
  },
  {
    id: 'vikakoodit',
    tab: 'Vikakoodit ja tarkastukset',
    title: 'Vikakoodien luku ja ajoneuvon tarkastus',
    text: 'Palaako vikavalo? Luemme vikakoodit ja kerromme, mitä ne tarkoittavat. Tarkastamme myös auton ennen kauppaa – ja viemme sen halutessasi katsastukseen.',
    points: ['Vikakoodien luku ja analyysi', 'Auton tarkastus ennen ostoa', 'Katsastuspalvelu'],
    price: { label: 'Vikakoodien luku', value: '20 €' },
    image: 'svc-diagnostiikka',
    imageAlt: 'Diagnostiikkalaite auton sisällä, ruudulla vikakoodien lukuohjelma.',
    stock: true,
    more: '/huolto-ja-korjaus#vikakoodit',
  },
  {
    id: 'renkaat',
    tab: 'Renkaat ja vanteet',
    title: 'Renkaat alle asennettuna ja rengastyöt',
    text: 'Myymme uudet renkaat alle asennettuna ja hoidamme renkaanvaihdot, vannetyöt ja tasapainotukset. Laaja rengasvalikoima myös esitteiden ulkopuolelta.',
    points: ['Rengasmyynti', 'Renkaanvaihto ja tasapainotus', 'Renkaiden asennus vanteille'],
    price: { label: 'Renkaanvaihto', value: '30 €' },
    image: 'rengas-kylki-vaaka',
    imageAlt: 'Fix & Driven myymän rengassarjan kylki, koko 235/60 R18.',
    stock: false,
    more: '/renkaat',
  },
  {
    id: 'varusteet',
    tab: 'Valot, lämmittimet ja akut',
    title: 'Lisävalot, lämmityslaitteet ja akut',
    text: 'Pimeälle tielle lisää näkyvyyttä, pakkasaamuun lämmin auto ja varma käynnistys. Asennamme lisävalot ja lämmityslaitteet sekä tarkastamme ja vaihdamme akut.',
    points: ['Lisävalojen asennus', 'Lämmityslaitteiden asennus', 'Akkujen tarkastus ja vaihto'],
    price: { label: 'Lisävalot asennettuna', value: '249 €' },
    image: 'svc-valot',
    imageAlt: 'Auton ajovalot valaisevat lumista metsätietä pimeällä.',
    stock: true,
    more: '/huolto-ja-korjaus#varusteet',
  },
]

/** Services offered in the inquiry form (value = ServiceId or "muu"). */
export const FORM_SERVICES = [
  { value: 'huolto', label: 'Huolto tai öljynvaihto' },
  { value: 'jarrut', label: 'Jarrut' },
  { value: 'jakopaa', label: 'Jakopää tai moottori' },
  { value: 'alusta', label: 'Alusta ja jousitus' },
  { value: 'vikakoodit', label: 'Vikakoodit, tarkastus tai katsastus' },
  { value: 'renkaat', label: 'Renkaat ja rengastyöt' },
  { value: 'varusteet', label: 'Lisävalot, lämmitin tai akku' },
  { value: 'muu', label: 'Muu asia' },
] as const

/** Tyre brands named in the company's newest flyers (logos in public/brands). */
export const TYRE_BRANDS = [
  { name: 'Hankook', file: 'brands/hankook.svg', width: 74.994, height: 9.5 },
  { name: 'Kumho Tire', file: 'brands/kumho.svg', width: 179.1, height: 46.9 },
  { name: 'Triangle', file: 'brands/triangle.svg', width: 74.992, height: 5.542 },
] as const

/* ───────────────────────────── Google reviews ───────────────────────────── */

/**
 * Every review on the Google Business Profile (all five have text, all 5/5, all in Finnish),
 * quoted word for word. Checked 19.12.2026.
 */
export const GOOGLE = {
  rating: '5,0',
  count: 5,
  checked: '19.12.2026',
  reviews: [
    {
      author: 'Jan H.',
      stars: 5,
      date: 'marraskuu 2025',
      text: 'Moitteetonta ja asiantuntevaa palvelua ja vikkelää reagointia sekä korjaamista ongelmatilanteisiin. Palveluna Renkaiden vaihto nykyisille vanteille ja diagnostiikkaa. Ehdottomasti suosittelen tätä pajaa kaikille.',
    },
    {
      author: 'Panu J.',
      stars: 5,
      date: 'joulukuu 2024',
      text: 'Erittäin hyvä ja ammattitaitoinen palvelu! Työt tehdään suurella sydämmellä ja asiakkaan tarpeita kuunnellen. 5/5 ⭐⭐⭐⭐⭐',
    },
    {
      author: 'Jokumuu N.',
      stars: 5,
      date: 'huhtikuu 2026',
      text: 'Miellyttävä asiakaspalvelu.Korjaus onnistui juuri kuten sovittu ja hyvinkin sopuhintainen.',
    },
    { author: 'Pasijukka S.', stars: 5, date: 'kesäkuu 2026', text: 'Hyvää palvelua ja homma toimii hyvin 👍' },
    { author: 'Vesa T.', stars: 5, date: 'huhtikuu 2025', text: 'Renkaanvaihto onnistui hyvin!' },
  ],
} as const
