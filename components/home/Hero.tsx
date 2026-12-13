import { ButtonLink } from "@/components/ui/Button"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-sand-200">
      <div className="container py-12 lg:py-20">
        <div className="relative z-10 max-w-2xl">
          <h1 className="font-display text-4xl font-bold leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
            Des produits utiles,
            <br />
            des prix accessibles.
          </h1>
          <p className="mt-5 text-base text-ink-600 sm:text-lg">
            Des packs pratiques pour tous les besoins et tous les âges, jamais plus de 99 TND.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/deals" size="lg">Voir les packs</ButtonLink>
            <ButtonLink href="/search" variant="outline" size="lg">Rechercher</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
