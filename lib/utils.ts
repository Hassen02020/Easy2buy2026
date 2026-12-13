import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Les montants sont stockés en centièmes de dinar (19,90 TND = 1990). Affichage à 2 décimales.
export function formatPrice(cents: number, currency = "TND") {
  return new Intl.NumberFormat("fr-TN", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(cents / 100)
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

/**
 * JSON.stringify does not escape `<`, so a value like a review body
 * containing `</script>` would break out of a `<script type="application/
 * ld+json">` tag it's embedded in via dangerouslySetInnerHTML. Escape it
 * to a JSON-safe unicode sequence before rendering.
 */
export function safeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
