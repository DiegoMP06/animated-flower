import AnimatedFlower from "@/components/animated-flower"
import PoemSection from "@/components/poem-section"
import FloatingHearts from "@/components/floating-hearts"

export default function Home() {
  return (
    <main className="min-h-screen bg-background overflow-hidden relative">
      <FloatingHearts />
      <div className="container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-screen gap-12">
        <header className="text-center">
          <h1
            className="text-5xl md:text-7xl font-semibold text-primary tracking-wide"
            style={{ fontFamily: "var(--font-dancing)" }}
          >
            Para ti <span className="text-red-400">♥</span>
          </h1>
          <p className="mt-4 text-muted-foreground text-lg md:text-xl italic">Una flor que florece con amor</p>
        </header>

        <AnimatedFlower />

        <PoemSection />
      </div>
    </main>
  )
}
