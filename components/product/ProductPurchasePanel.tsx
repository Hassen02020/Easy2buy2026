"use client"

import { useMemo, useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Minus, Plus } from "lucide-react"
import { StarRating } from "@/components/ui/StarRating"
import { Button } from "@/components/ui/Button"
import { addToCartAction } from "@/lib/actions/cart"
import { trackAddToCart } from "@/lib/analytics"
import { formatPrice, cn } from "@/lib/utils"
import type { ProductDetailData } from "@/lib/types"

export function ProductPurchasePanel({ product }: { product: ProductDetailData }) {
  const router = useRouter()
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id ?? null)
  const [quantity, setQuantity] = useState(1)
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  const selectedVariant = useMemo(
    () => product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0],
    [product.variants, selectedVariantId]
  )

  const onSale =
    selectedVariant?.compareAtPriceCents != null &&
    selectedVariant.compareAtPriceCents > selectedVariant.priceCents

  const displayPriceCents = selectedVariant?.priceCents ?? 0

  function handleAddToCart(redirectToCheckout: boolean) {
    if (!selectedVariant) return
    setError(null)
    startTransition(async () => {
      const result = await addToCartAction(selectedVariant.id, quantity)
      if (!result.success) {
        setError(result.error ?? "Une erreur est survenue.")
        return
      }
      trackAddToCart({ id: selectedVariant.id, name: product.name, priceCents: selectedVariant.priceCents, quantity })
      router.push(redirectToCheckout ? "/checkout" : "/cart")
      router.refresh()
    })
  }

  return (
    <div>
      {product.brandName && (
        <span className="text-sm font-medium uppercase tracking-wide text-forest">{product.brandName}</span>
      )}
      <h1 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">{product.name}</h1>
      <div className="mt-2">
        <StarRating rating={product.rating} count={product.reviewCount} />
      </div>

      <div className="mt-4 flex items-baseline gap-3">
        <span className="text-2xl font-bold text-ink">{formatPrice(displayPriceCents)}</span>
        {onSale && (
          <span className="text-base text-ink-400 line-through">
            {formatPrice(selectedVariant!.compareAtPriceCents!)}
          </span>
        )}
      </div>
      <p className="mt-1 text-xs text-ink-500">Frais de livraison affichés séparément à la commande.</p>

      {product.shortDescription && <p className="mt-3 text-sm text-ink-600">{product.shortDescription}</p>}

      {product.variants.length > 1 && (
        <div className="mt-6">
          <span className="mb-2 block text-sm font-medium text-ink-700">Variante</span>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <button
                key={v.id}
                type="button"
                disabled={!v.inStock}
                onClick={() => setSelectedVariantId(v.id)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                  v.id === selectedVariantId
                    ? "border-forest bg-forest text-white"
                    : "border-ink-200 text-ink-700 hover:border-forest"
                )}
              >
                {v.size ?? v.flavor ?? v.sku}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 flex items-center gap-4">
        <div className="flex items-center rounded-full border border-ink-200">
          <button
            type="button"
            aria-label="Diminuer la quantité"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex h-11 w-11 items-center justify-center text-ink-600"
          >
            <Minus size={16} />
          </button>
          <span className="w-8 text-center text-sm font-medium">{quantity}</span>
          <button
            type="button"
            aria-label="Augmenter la quantité"
            onClick={() => setQuantity((q) => q + 1)}
            className="flex h-11 w-11 items-center justify-center text-ink-600"
          >
            <Plus size={16} />
          </button>
        </div>
        {selectedVariant && !selectedVariant.inStock && (
          <span className="text-sm font-medium text-coral-600">Rupture de stock</span>
        )}
      </div>

      {error && <p className="mt-3 text-sm text-coral-600">{error}</p>}

      <div className="mt-6 hidden flex-col gap-3 sm:flex-row lg:flex">
        <Button
          size="lg"
          variant="outline"
          className="flex-1"
          disabled={isPending || !selectedVariant?.inStock}
          onClick={() => handleAddToCart(false)}
        >
          Ajouter au panier
        </Button>
        <Button
          size="lg"
          className="flex-1"
          disabled={isPending || !selectedVariant?.inStock}
          onClick={() => handleAddToCart(true)}
        >
          Acheter maintenant
        </Button>
      </div>

      {/* Barre d'achat mobile */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-ink-100 bg-white p-3 lg:hidden">
        <span className="shrink-0 text-base font-semibold text-ink">{formatPrice(displayPriceCents)}</span>
        <Button className="flex-1" disabled={isPending || !selectedVariant?.inStock} onClick={() => handleAddToCart(false)}>
          Ajouter au panier
        </Button>
      </div>
    </div>
  )
}
