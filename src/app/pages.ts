/**
 * PROJECT WIRING: layout, 404 page and route id → page component (src/routes.ts).
 */
import type { ComponentType } from 'react'
import { Layout as SiteLayout } from '../layout/Layout'
import { Hinnasto } from '../pages/Hinnasto'
import { Home } from '../pages/Home'
import { Huolto } from '../pages/Huolto'
import { Korjaamo } from '../pages/Korjaamo'
import { Renkaat } from '../pages/Renkaat'
import { NotFound, Privacy } from '../pages/Utility'
import { Yhteystiedot } from '../pages/Yhteystiedot'

export const Layout: ComponentType = SiteLayout
export const NotFoundPage: ComponentType = NotFound
export const pages: Record<string, ComponentType> = {
  home: Home,
  huolto: Huolto,
  renkaat: Renkaat,
  hinnasto: Hinnasto,
  korjaamo: Korjaamo,
  contact: Yhteystiedot,
  privacy: Privacy,
}
