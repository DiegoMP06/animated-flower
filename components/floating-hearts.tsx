"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

export default function FloatingHearts() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const hearts = containerRef.current.querySelectorAll(".floating-heart")

    hearts.forEach((heart, index) => {
      const startX = Math.random() * 100
      const duration = 8 + Math.random() * 6
      const delay = index * 0.5

      gsap.set(heart, {
        x: `${startX}vw`,
        y: "110vh",
        scale: 0.5 + Math.random() * 0.5,
        opacity: 0.3 + Math.random() * 0.4,
      })

      gsap.to(heart, {
        y: "-10vh",
        x: `+=${Math.random() * 100 - 50}`,
        rotation: Math.random() * 360,
        duration: duration,
        delay: delay,
        repeat: -1,
        ease: "none",
        onRepeat: () => {
          gsap.set(heart, {
            x: `${Math.random() * 100}vw`,
            rotation: 0,
          })
        },
      })

      // Movimiento lateral suave
      gsap.to(heart, {
        x: `+=${Math.random() * 40 - 20}`,
        duration: 2 + Math.random() * 2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: delay,
      })
    })
  }, [])

  const hearts = Array.from({ length: 15 }, (_, i) => i)

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((i) => (
        <div
          key={i}
          className="floating-heart absolute text-2xl md:text-3xl"
          style={{ color: i % 2 === 0 ? "#FF69B4" : "#FFB6C1" }}
        >
          ♥
        </div>
      ))}
    </div>
  )
}
