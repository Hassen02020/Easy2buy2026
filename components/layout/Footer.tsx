import Link from "next/link"

const COLUMNS = [
  {
    title: "Boutique",
    links: [
      { label: "Packs", href: "/deals" },
      { label: "Rechercher", href: "/search" },
      { label: "Marques", href: "/brands" },
    ],
  },
  {
    title: "Easy2Buy",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Marques", href: "/brands" },
    ],
  },
  {
    title: "Aide",
    links: [
      { label: "Suivre ma commande", href: "/account/orders" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="mt-16 border-t border-ink-100 bg-forest-900 text-white">
      <div className="container grid grid-cols-2 gap-8 py-12 md:grid-cols-5">
        <div className="col-span-2">
          <span className="font-display text-2xl font-bold">Easy2Buy</span>
          <p className="mt-3 max-w-xs text-sm text-ink-200">
            Des produits utiles, des packs pratiques et des prix accessibles pour tous les âges.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-semibold text-white">{col.title}</h3>
            <ul className="mt-3 space-y-2">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ink-200 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 py-6">
        <div className="container flex flex-col items-center justify-between gap-3 text-xs text-ink-300 sm:flex-row">
          <span>&copy; {new Date().getFullYear()} Easy2Buy. Tous droits réservés.</span>
          <div className="flex gap-4">
            <Link href="/legal/privacy" className="hover:text-white">Confidentialité</Link>
            <Link href="/legal/terms" className="hover:text-white">Conditions générales</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
