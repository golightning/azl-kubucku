import { ROUTE, TEL, TEL_LABEL, WA } from '../data/contact'
import { Phone } from './Icons'

const out = { target: '_blank', rel: 'noopener noreferrer' }

export const CallBtn = ({ label = TEL_LABEL, icon = true }: { label?: string; icon?: boolean }) => (
  <a className="btn lit" href={TEL}>{icon && <Phone />}{label}</a>
)

/** WhatsApp, solange keine Nummer da ist: Route planen */
export const SecondBtn = ({ wa = 'WhatsApp' }: { wa?: string }) =>
  WA ? <a className="btn line" href={WA} {...out}>{wa}</a> : <a className="btn line" href={ROUTE} {...out}>Route planen</a>

export const RouteBtn = () => <a className="btn line" href={ROUTE} {...out}>Route planen</a>
