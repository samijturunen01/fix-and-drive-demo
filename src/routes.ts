/**
 * PROJECT ROUTE REGISTRY – Fix & Drive Oy (Apollo). Pure data: also read by Playwright and the
 * Node build scripts (see RouteDef in src/core/routing/routes.ts).
 */
import { site } from '../site.config'
import { defineRoutes, type RouteDef } from './core/routing/routes'
import { faqJsonLd, serviceJsonLd } from './core/seo/jsonld'
import { absoluteUrl } from './core/urls'
import { TYRE_FAQ, WORKSHOP_FAQ } from './data/faq'

const AREA = ['Kontiolahti', 'Kontioniemi', 'Lehmo', 'Joensuu'] as const

const routeList: RouteDef[] = [
  {
    id: 'home',
    path: '/',
    title: 'Autokorjaamo ja rengastyöt Kontioniemessä',
    description:
      'Fix & Drive Autokorjaamo Kyllönen: huollot, korjaukset ja rengastyöt Kontioniemessä 60 €/h. Arkisin klo 16–21, viikonloppuisin kellon ympäri. Nouto Joensuusta 20 €.',
    nav: { label: 'Etusivu', order: 0 },
  },
  {
    id: 'huolto',
    path: '/huolto-ja-korjaus',
    title: 'Huolto ja korjaus 60 €/h',
    description:
      'Määräaikaishuollot, öljynvaihdot, jarruremontit, jakopää- ja moottorityöt, alustakorjaukset ja vikakoodien luku Kontioniemessä. 60 €/h sis. alv, nouto Joensuusta 20 €.',
    nav: { label: 'Huolto ja korjaus', order: 10 },
    jsonLd: ({ siteUrl }) => [
      serviceJsonLd({
        name: 'Auton huolto ja korjaus',
        description: 'Määräaikaishuollot, öljynvaihdot, jarru-, jakopää-, moottori- ja alustakorjaukset sekä vikakoodien luku.',
        url: absoluteUrl('/huolto-ja-korjaus', siteUrl),
        siteUrl,
        areaServed: AREA,
      }),
      faqJsonLd(WORKSHOP_FAQ),
    ],
  },
  {
    id: 'renkaat',
    path: '/renkaat',
    title: 'Renkaat ja rengastyöt',
    description:
      'Renkaat alle asennettuna ja rengastyöt Kontioniemessä: renkaanvaihto 30 €, tasapainotus 7 €/kpl, vannetyöt 14–20 €/kpl. Hankook, Kumho, Triangle ja muut merkit.',
    nav: { label: 'Renkaat', order: 20 },
    jsonLd: ({ siteUrl }) => [
      serviceJsonLd({
        name: 'Rengasmyynti ja rengastyöt',
        description: 'Renkaat alle asennettuna, renkaanvaihdot, renkaiden asennus vanteille ja tasapainotukset.',
        url: absoluteUrl('/renkaat', siteUrl),
        siteUrl,
        areaServed: AREA,
      }),
      faqJsonLd(TYRE_FAQ),
    ],
  },
  {
    id: 'hinnasto',
    path: '/hinnasto',
    title: 'Hinnasto',
    description:
      'Fix & Driven hinnasto: korjaukset 60 €/h, öljynvaihto 82–107 €, vikakoodien luku 20 €, katsastus 65 €, renkaanvaihto 30 € ja nouto 10–20 € (sis. alv).',
    nav: { label: 'Hinnasto', order: 30 },
  },
  {
    id: 'korjaamo',
    path: '/korjaamo',
    title: 'Paikallinen iltakorjaamo Kontioniemessä',
    description:
      'Fix & Drive on Vellun, Viljamin ja Maijun autokorjaamo Kontioniemessä. Palvelemme iltaisin ja viikonloppuisin, ja yrityksen tuotot ohjataan urheilun tukemiseen.',
    nav: { label: 'Korjaamo', order: 40 },
  },
  {
    id: 'contact',
    path: '/yhteystiedot',
    title: 'Yhteystiedot ja ajanvaraus',
    description:
      'Varaa aika Fix & Driveen: soita 040 567 6802 tai jätä ajanvarauspyyntö. Hirviseläntie 6, Kontioniemi. Arkisin klo 16–21, viikonloppuisin kellon ympäri.',
    nav: { label: 'Yhteystiedot', order: 50 },
  },
  {
    id: 'privacy',
    path: '/tietosuojaseloste',
    translationKey: 'privacy',
    title: 'Tietosuojaseloste',
    description: 'Miten Fix & Driven verkkosivusto käsittelee henkilötietoja: rekisterinpitäjä, kerättävät tiedot, palveluntarjoajat ja oikeutesi.',
  },
  {
    id: 'notFound',
    path: '/404',
    kind: 'notFound',
    title: 'Sivua ei löytynyt',
    description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle tai katso huollot, renkaat, hinnasto ja yhteystiedot.',
  },
]

export const routes = defineRoutes(routeList, site)
