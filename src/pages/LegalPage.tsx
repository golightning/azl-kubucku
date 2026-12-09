import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import useSEO from '../hooks/useSEO'
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import s from './LegalPage.module.css'

/** Rahmen für Impressum und Datenschutz (Rechtstexte in der Sie-Form) */
export default function LegalPage({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  useSEO({ title: `${title} | AZL Kubukcu`, description, noindex: true })
  return (
    <>
      <Header />
      <main className={s.page}>
        <div className="wrap">
          <Link to="/" className={s.back}>← Zur Startseite</Link>
          <h1 className={s.title}>{title}</h1>
          <div className={s.body}>{children}</div>
        </div>
      </main>
      <Footer />
    </>
  )
}
