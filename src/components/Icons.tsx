export const Phone = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" /></svg>
)

export const Star = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2l3 6.6 7 .7-5.3 4.8 1.5 7L12 17.5 5.8 21l1.5-7L2 9.3l7-.7z" /></svg>
)

/** Platzhalter-Silhouette, bis echte Fotos vom Hof da sind */
export const Car = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 400 140" aria-hidden="true">
    <path d="M16 104c0-12 7-19 24-21l70-8c22-20 52-34 92-35h44c28 0 54 14 74 33l44 6c16 2 24 10 24 22v9H16z" />
    <path fill="#ffffff10" d="M126 76c18-16 42-25 74-26h8v26zm92-26h30c22 0 40 9 56 26h-86z" />
    <circle cx="96" cy="110" r="25" /><circle cx="312" cy="110" r="25" />
    <circle cx="96" cy="110" r="12" fill="#ffffff1c" /><circle cx="312" cy="110" r="12" fill="#ffffff1c" />
  </svg>
)
