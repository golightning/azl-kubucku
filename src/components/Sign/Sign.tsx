import s from './Sign.module.css'

// Nachbau des Leuchtschilds an der Halle (Rahmen, CK, PERFORMANCE).
// shortcut: in Archivo nachgebaut, ersetzen sobald die Logodatei (SVG) vom Inhaber da ist
export default function Sign({ lit = false, label, className = '' }: { lit?: boolean; label?: string; className?: string }) {
  return (
    <span className={`${s.sign} ${lit ? s.lit : ''} ${className}`} {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>
      <b>CK</b><small>PERFORMANCE</small>
    </span>
  )
}
