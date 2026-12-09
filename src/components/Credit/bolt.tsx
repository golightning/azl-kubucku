// Blitz von Lightning Solutions: derselbe Umriss wie im Logo auf golightning.ai (golightning-website/src/site/Logo.tsx)
const CAP = 'M9.2 1 47.5 2.2 48.8 51.6 35.2 52.8 37.9 64.5 40.6 76.3 33.8 77.5 37.9 101 18.7 65.7 22.8 64.5 10.5 37.5 25.6 36.3Z'
const WALL = 'M5.7 3.5 44 4.7 45.3 54.1 31.7 55.3 34.4 67 37.1 78.8 30.3 80 34.4 103.5 15.2 68.2 19.3 67 7 40 22.1 38.8ZM9.2 1 47.5 2.2 44 4.7 5.7 3.5ZM47.5 2.2 48.8 51.6 45.3 54.1 44 4.7ZM45.3 54.1 31.7 55.3 35.2 52.8 48.8 51.6ZM35.2 52.8 37.9 64.5 34.4 67 31.7 55.3ZM37.9 64.5 40.6 76.3 37.1 78.8 34.4 67ZM37.1 78.8 30.3 80 33.8 77.5 40.6 76.3ZM33.8 77.5 37.9 101 34.4 103.5 30.3 80ZM34.4 103.5 15.2 68.2 18.7 65.7 37.9 101ZM18.7 65.7 22.8 64.5 19.3 67 15.2 68.2ZM19.3 67 7 40 10.5 37.5 22.8 64.5ZM10.5 37.5 25.6 36.3 22.1 38.8 7 40ZM22.1 38.8 5.7 3.5 9.2 1 25.6 36.3Z'

export const LS_URL = 'https://golightning.ai'

export function Bolt({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 50 106" aria-hidden="true">
      <path d={WALL} fill="#9a6ef0" />
      <path d={CAP} fill="#6c2ad6" />
    </svg>
  )
}

/** kleiner Pfeil ↗: zeigt, dass der Name ein Link nach außen ist */
export function OutArrow({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
