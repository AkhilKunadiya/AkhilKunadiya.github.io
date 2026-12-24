import { useEffect, useState } from 'react'

/** Id of the last section whose top has passed the upper third of the screen. */
export default function useScrollSpy(ids) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight / 3
      const passed = ids.filter((id) => document.getElementById(id)?.getBoundingClientRect().top <= line)
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      setActive((atEnd ? ids.at(-1) : passed.at(-1)) ?? null)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ids])
  return active
}
