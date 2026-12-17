'use client'
import { useEffect, useState } from 'react'

// The site is a static export, so the year in the HTML is the year of the last build. This corrects it in the browser
// on the first paint after load, so the footer is right on January 1 without a redeploy.
export default function CurrentYear() {
  const [year, setYear] = useState(new Date().getFullYear())
  useEffect(() => setYear(new Date().getFullYear()), [])
  return <span suppressHydrationWarning>{year}</span>
}
