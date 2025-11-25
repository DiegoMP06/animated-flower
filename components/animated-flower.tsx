"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

export default function AnimatedFlower() {
  const flowerRef = useRef<SVGSVGElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!flowerRef.current) return

    const petals = flowerRef.current.querySelectorAll(".petal")
    const center = flowerRef.current.querySelector(".flower-center")
    const stem = flowerRef.current.querySelector(".stem")
    const leaves = flowerRef.current.querySelectorAll(".leaf")
    const innerDetails = flowerRef.current.querySelectorAll(".inner-detail")
    const sparkles = flowerRef.current.querySelectorAll(".sparkle")

    // Timeline principal
    const tl = gsap.timeline()

    // Animación inicial - todo empieza pequeño
    gsap.set([petals, center, leaves, innerDetails], {
      scale: 0,
      transformOrigin: "center center",
    })
    gsap.set(stem, { scaleY: 0, transformOrigin: "bottom center" })
    gsap.set(sparkles, { scale: 0, opacity: 0 })

    // El tallo crece primero
    tl.to(stem, {
      scaleY: 1,
      duration: 1.5,
      ease: "power2.out",
    })

      // Las hojas aparecen
      .to(
        leaves,
        {
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.7)",
        },
        "-=0.5",
      )

      // Los pétalos florecen uno por uno
      .to(
        petals,
        {
          scale: 1,
          duration: 0.6,
          stagger: {
            each: 0.1,
            from: "random",
          },
          ease: "back.out(1.7)",
        },
        "-=0.3",
      )

      // El centro aparece
      .to(
        center,
        {
          scale: 1,
          duration: 0.5,
          ease: "elastic.out(1, 0.5)",
        },
        "-=0.2",
      )

      // Detalles internos
      .to(
        innerDetails,
        {
          scale: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: "power2.out",
        },
        "-=0.3",
      )

      // Sparkles aparecen
      .to(sparkles, {
        scale: 1,
        opacity: 1,
        duration: 0.3,
        stagger: 0.1,
        ease: "power2.out",
      })

    // Animaciones continuas
    // Pétalos balanceándose suavemente
    gsap.to(petals, {
      rotation: "+=3",
      duration: 2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      stagger: {
        each: 0.1,
        from: "random",
      },
      delay: 3,
    })

    // Hojas moviéndose con el viento
    gsap.to(leaves, {
      rotation: "+=5",
      duration: 1.5,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      stagger: 0.3,
      delay: 3,
    })

    // Centro pulsando
    gsap.to(center, {
      scale: 1.05,
      duration: 1,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: 3,
    })

    // Sparkles parpadeando
    gsap.to(sparkles, {
      opacity: 0.3,
      scale: 0.8,
      duration: 0.8,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      stagger: {
        each: 0.2,
        from: "random",
      },
      delay: 3,
    })

    // Flor completa respirando
    gsap.to(flowerRef.current, {
      y: -5,
      duration: 2.5,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: 3,
    })

    // Hover effect
    const handleMouseEnter = () => {
      gsap.to(petals, {
        scale: 1.1,
        duration: 0.4,
        ease: "power2.out",
        stagger: 0.02,
      })
      gsap.to(sparkles, {
        scale: 1.5,
        opacity: 1,
        duration: 0.3,
      })
    }

    const handleMouseLeave = () => {
      gsap.to(petals, {
        scale: 1,
        duration: 0.4,
        ease: "power2.out",
        stagger: 0.02,
      })
      gsap.to(sparkles, {
        scale: 1,
        opacity: 0.7,
        duration: 0.3,
      })
    }

    const container = containerRef.current
    container?.addEventListener("mouseenter", handleMouseEnter)
    container?.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      container?.removeEventListener("mouseenter", handleMouseEnter)
      container?.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  return (
    <div ref={containerRef} className="relative cursor-pointer">
      <svg ref={flowerRef} viewBox="0 0 400 500" className="w-72 h-96 md:w-96 md:h-[500px]">
        <defs>
          {/* Gradientes para los pétalos */}
          <radialGradient id="petalGradient1" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#FFB6C1" />
            <stop offset="50%" stopColor="#FF69B4" />
            <stop offset="100%" stopColor="#DB7093" />
          </radialGradient>
          <radialGradient id="petalGradient2" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#FFC0CB" />
            <stop offset="50%" stopColor="#FF1493" />
            <stop offset="100%" stopColor="#C71585" />
          </radialGradient>
          <radialGradient id="petalGradient3" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#FFE4E1" />
            <stop offset="50%" stopColor="#FF6B6B" />
            <stop offset="100%" stopColor="#EE82EE" />
          </radialGradient>
          <linearGradient id="stemGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#228B22" />
            <stop offset="100%" stopColor="#006400" />
          </linearGradient>
          <linearGradient id="leafGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#32CD32" />
            <stop offset="100%" stopColor="#228B22" />
          </linearGradient>
          <radialGradient id="centerGradient" cx="40%" cy="40%">
            <stop offset="0%" stopColor="#FFD700" />
            <stop offset="50%" stopColor="#FFA500" />
            <stop offset="100%" stopColor="#FF8C00" />
          </radialGradient>
          {/* Filtro de brillo */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Tallo */}
        <path
          className="stem"
          d="M200 500 Q200 400 195 350 Q190 300 200 250"
          stroke="url(#stemGradient)"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
        />

        {/* Hoja izquierda */}
        <path className="leaf" d="M195 380 Q140 360 120 390 Q140 420 195 380" fill="url(#leafGradient)" />
        <path className="leaf" d="M190 340 Q150 310 130 340 Q150 370 190 340" fill="url(#leafGradient)" />

        {/* Hoja derecha */}
        <path className="leaf" d="M205 360 Q260 340 280 370 Q260 400 205 360" fill="url(#leafGradient)" />

        {/* Pétalos exteriores - capa 1 */}
        <ellipse className="petal" cx="200" cy="150" rx="35" ry="70" fill="url(#petalGradient1)" filter="url(#glow)" />
        <ellipse className="petal" cx="200" cy="250" rx="35" ry="70" fill="url(#petalGradient1)" filter="url(#glow)" />
        <ellipse className="petal" cx="130" cy="200" rx="70" ry="35" fill="url(#petalGradient1)" filter="url(#glow)" />
        <ellipse className="petal" cx="270" cy="200" rx="70" ry="35" fill="url(#petalGradient1)" filter="url(#glow)" />

        {/* Pétalos diagonales - capa 2 */}
        <ellipse
          className="petal"
          cx="145"
          cy="145"
          rx="30"
          ry="60"
          fill="url(#petalGradient2)"
          transform="rotate(-45 145 145)"
          filter="url(#glow)"
        />
        <ellipse
          className="petal"
          cx="255"
          cy="145"
          rx="30"
          ry="60"
          fill="url(#petalGradient2)"
          transform="rotate(45 255 145)"
          filter="url(#glow)"
        />
        <ellipse
          className="petal"
          cx="145"
          cy="255"
          rx="30"
          ry="60"
          fill="url(#petalGradient2)"
          transform="rotate(45 145 255)"
          filter="url(#glow)"
        />
        <ellipse
          className="petal"
          cx="255"
          cy="255"
          rx="30"
          ry="60"
          fill="url(#petalGradient2)"
          transform="rotate(-45 255 255)"
          filter="url(#glow)"
        />

        {/* Pétalos internos - capa 3 */}
        <ellipse className="petal" cx="200" cy="165" rx="25" ry="45" fill="url(#petalGradient3)" />
        <ellipse className="petal" cx="200" cy="235" rx="25" ry="45" fill="url(#petalGradient3)" />
        <ellipse className="petal" cx="155" cy="200" rx="45" ry="25" fill="url(#petalGradient3)" />
        <ellipse className="petal" cx="245" cy="200" rx="45" ry="25" fill="url(#petalGradient3)" />

        {/* Centro de la flor */}
        <circle className="flower-center" cx="200" cy="200" r="40" fill="url(#centerGradient)" filter="url(#glow)" />

        {/* Detalles del centro */}
        <circle className="inner-detail" cx="190" cy="190" r="5" fill="#FFE4B5" />
        <circle className="inner-detail" cx="210" cy="190" r="4" fill="#FFE4B5" />
        <circle className="inner-detail" cx="200" cy="210" r="4" fill="#FFE4B5" />
        <circle className="inner-detail" cx="185" cy="205" r="3" fill="#FFE4B5" />
        <circle className="inner-detail" cx="215" cy="205" r="3" fill="#FFE4B5" />
        <circle className="inner-detail" cx="195" cy="195" r="2" fill="#FFF8DC" />
        <circle className="inner-detail" cx="205" cy="195" r="2" fill="#FFF8DC" />

        {/* Sparkles / Brillos */}
        <circle className="sparkle" cx="120" cy="130" r="4" fill="#FFD700" />
        <circle className="sparkle" cx="280" cy="140" r="3" fill="#FFD700" />
        <circle className="sparkle" cx="100" cy="220" r="3" fill="#FF69B4" />
        <circle className="sparkle" cx="300" cy="200" r="4" fill="#FF69B4" />
        <circle className="sparkle" cx="150" cy="280" r="3" fill="#FFD700" />
        <circle className="sparkle" cx="250" cy="270" r="4" fill="#FFD700" />
        <circle className="sparkle" cx="200" cy="100" r="3" fill="#FF69B4" />
      </svg>
    </div>
  )
}
