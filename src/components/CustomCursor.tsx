import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const outlineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const outline = outlineRef.current
    if (!dot || !outline) return

    let outlineX = 0, outlineY = 0
    let mouseX = 0, mouseY = 0
    let animFrame: number

    const moveCursor = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.left = mouseX + 'px'
      dot.style.top = mouseY + 'px'
    }

    const animateOutline = () => {
      outlineX += (mouseX - outlineX) * 0.12
      outlineY += (mouseY - outlineY) * 0.12
      outline.style.left = outlineX + 'px'
      outline.style.top = outlineY + 'px'
      animFrame = requestAnimationFrame(animateOutline)
    }

    animFrame = requestAnimationFrame(animateOutline)
    window.addEventListener('mousemove', moveCursor)

    // Use event delegation on document instead of per-element listeners
    // so it works for dynamically rendered elements too
    const handleMouseOver = (e: MouseEvent) => {
      const eventTarget = e.target as HTMLElement | null
      const target = eventTarget?.closest('a, button, .card-hover, .team-card, .work-card, input, textarea')
      if (target) {
        dot.classList.add('hovered')
        outline.classList.add('hovered')
      }
    }

    const handleMouseOut = (e: MouseEvent) => {
      const eventTarget = e.target as HTMLElement | null
      const target = eventTarget?.closest('a, button, .card-hover, .team-card, .work-card, input, textarea')
      if (target) {
        dot.classList.remove('hovered')
        outline.classList.remove('hovered')
      }
    }

    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseout', handleMouseOut)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      cancelAnimationFrame(animFrame)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseout', handleMouseOut)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={outlineRef} className="cursor-outline" />
    </>
  )
}
