import type { ReactNode } from 'react'
import useReveal from '../hooks/useReveal'

/** Blendet den Inhalt beim ersten Erscheinen ein (siehe useReveal) */
export default function Reveal({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) {
  const [ref, cls] = useReveal<HTMLDivElement>()
  return <div ref={ref} id={id} className={`${className} ${cls}`}>{children}</div>
}
