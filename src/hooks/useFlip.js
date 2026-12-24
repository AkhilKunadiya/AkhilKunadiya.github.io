import { useLayoutEffect, useRef } from 'react'

/** Slides reordered children from their old place to the new one (FLIP technique). */
export default function useFlip(order) {
  const nodes = useRef(new Map())
  const tops = useRef(new Map())

  // Remember positions before React moves anything
  const snapshot = () => nodes.current.forEach((el, id) => tops.current.set(id, el.getBoundingClientRect().top))

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    nodes.current.forEach((el, id) => {
      const before = tops.current.get(id)
      if (before === undefined) return
      const delta = before - el.getBoundingClientRect().top
      if (delta) el.animate([{ transform: `translateY(${delta}px)` }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' })
    })
    tops.current.clear()
  }, [order])

  const register = (id) => (el) => { el ? nodes.current.set(id, el) : nodes.current.delete(id) }
  return { register, snapshot }
}
