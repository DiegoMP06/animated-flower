"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

export default function PoemSection() {
  const poemRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!poemRef.current) return

    const lines = poemRef.current.querySelectorAll(".poem-line")

    gsap.set(lines, { opacity: 0, y: 20 })

    gsap.to(lines, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.4,
      ease: "power2.out",
      delay: 3.5,
    })

    // Animación suave continua
    gsap.to(lines, {
      y: -3,
      duration: 2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      stagger: 0.2,
      delay: 6,
    })
  }, [])

  return (
    <div
      ref={poemRef}
      className="max-w-lg mx-auto text-center bg-card/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-primary/20 shadow-lg"
    >
      <p className="poem-line text-xl md:text-2xl text-foreground leading-relaxed mb-4 italic">
        Como flor que nace al alba,
      </p>
      <p className="poem-line text-xl md:text-2xl text-foreground leading-relaxed mb-4 italic">
        con pétalos de terciopelo,
      </p>
      <p className="poem-line text-xl md:text-2xl text-foreground leading-relaxed mb-4 italic">
        así florece en mi pecho
      </p>
      <p className="poem-line text-xl md:text-2xl text-foreground leading-relaxed mb-6 italic">
        este amor sincero y bello.
      </p>
      <div className="poem-line pt-4 border-t border-primary/30">
        <p className="text-muted-foreground text-lg">Cada pétalo es un verso,</p>
        <p className="text-muted-foreground text-lg">cada color un sentimiento,</p>
        <p className="text-muted-foreground text-lg mb-4">y esta flor que hoy te entrego,</p>
        <p className="text-primary text-2xl font-semibold" style={{ fontFamily: "var(--font-dancing)" }}>
          es mi corazón abierto ♥
        </p>
      </div>
    </div>
  )
}
