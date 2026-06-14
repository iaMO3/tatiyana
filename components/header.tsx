"use client";

import {
  Home,
  Menu,
  PackageCheck,
  Search,
  ShoppingBag,
  UserRound,
  X
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import { categories, products } from "@/lib/catalog";
import { useCommerceStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const cartCount = useCommerceStore((state) =>
    state.cart.reduce((sum, item) => sum + item.quantity, 0)
  );
  const matches = useMemo(
    () =>
      products.filter((product) =>
        product.name.toLowerCase().includes(query.toLowerCase().trim())
      ),
    [query]
  );

  return (
    <>
      <div className="relative z-40 h-9 overflow-hidden bg-coral text-white">
        <div className="animate-[ticker_25s_linear_infinite] whitespace-nowrap py-2 text-center text-xs font-semibold">
          {Array.from({ length: 8 }).map((_, index) => (
            <span key={index} className="mx-8">
              Nouvelle collection TATIYANA a petits prix <Link href="/soldes" className="underline">Cliquez ici</Link>
            </span>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[58px] max-w-7xl items-center justify-between px-4">
          <div className="flex min-w-0 items-center gap-4">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="grid h-10 w-10 place-items-center lg:hidden"
              aria-label="Ouvrir le menu"
            >
              <Menu className="h-6 w-6" />
            </button>
            <div className="hidden lg:block">
              <Logo />
            </div>
          </div>

          <nav className="hidden min-w-0 flex-1 justify-center px-4 lg:flex">
            <ul className="flex max-w-full items-center gap-6 overflow-x-auto text-sm font-medium">
              {categories.map((category) => (
                <li key={category.slug} className="shrink-0">
                  <Link href={`/${category.slug}`} className="hover:text-coral">
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="absolute left-1/2 -translate-x-1/2 lg:hidden">
            <Logo />
          </div>

          <div className="flex items-center gap-2">
            <IconButton label="Shop" onClick={() => setSearchOpen(true)} icon={<Search />} />
            <Link href="/cart" className="relative hidden text-center text-[11px] md:block">
              <ShoppingBag className="mx-auto h-6 w-6" />
              {cartCount > 0 ? (
                <span className="absolute -right-2 -top-1 grid h-5 w-5 place-items-center rounded-full bg-ink text-[10px] text-white">
                  {cartCount}
                </span>
              ) : null}
              Panier
            </Link>
            <Link href="/track-orders" className="hidden text-center text-[11px] md:block">
              <PackageCheck className="mx-auto h-6 w-6" />
              Commandes
            </Link>
            <Link href="/account/login" className="hidden text-center text-[11px] md:block">
              <UserRound className="mx-auto h-6 w-6" />
              Compte
            </Link>
            <Link href="/cart" className="relative md:hidden" aria-label="Panier">
              <ShoppingBag className="h-6 w-6" />
              {cartCount > 0 ? (
                <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-ink text-[10px] text-white">
                  {cartCount}
                </span>
              ) : null}
            </Link>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        query={query}
        setQuery={setQuery}
        matches={matches}
      />
      <MobileBottomNav cartCount={cartCount} onSearch={() => setSearchOpen(true)} />
    </>
  );
}

function IconButton({
  icon,
  label,
  onClick
}: {
  icon: ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button type="button" onClick={onClick} className="hidden text-center text-[11px] md:block">
      <span className="mx-auto block h-6 w-6">{icon}</span>
      {label}
    </button>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div className={cn("fixed inset-0 z-50 lg:hidden", !open && "pointer-events-none")}>
      <div
        className={cn("absolute inset-0 bg-black/30 transition", open ? "opacity-100" : "opacity-0")}
        onClick={onClose}
      />
      <aside
        className={cn(
          "absolute left-0 top-0 h-full w-full max-w-[390px] bg-white shadow-soft transition-transform duration-300",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-[74px] items-center justify-between border-b px-5">
          <Logo />
          <button type="button" onClick={onClose} aria-label="Fermer le menu">
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4 p-4">
          <Link href="/" className="grid h-44 place-items-center bg-mist text-sm font-semibold" onClick={onClose}>
            Shop
          </Link>
          <Link href="/track-orders" className="grid h-44 place-items-center bg-sand text-sm font-semibold" onClick={onClose}>
            Mes commandes
          </Link>
        </div>
        <nav className="px-4">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/${category.slug}`}
              onClick={onClose}
              className="flex h-[51px] items-center justify-between border-b text-sm font-semibold"
            >
              {category.name}
              <span>+</span>
            </Link>
          ))}
        </nav>
      </aside>
    </div>
  );
}

function SearchOverlay({
  open,
  onClose,
  query,
  setQuery,
  matches
}: {
  open: boolean;
  onClose: () => void;
  query: string;
  setQuery: (query: string) => void;
  matches: typeof products;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-white/95 p-4 backdrop-blur">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-3 border-b border-ink py-4">
          <Search className="h-5 w-5" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rechercher un produit"
            className="min-w-0 flex-1 bg-transparent text-xl outline-none"
          />
          <button type="button" onClick={onClose} aria-label="Fermer">
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="grid gap-3 py-6">
          {(query ? matches : products.slice(0, 6)).map((product) => (
            <Link
              href={`/product/${product.slug}`}
              key={product.slug}
              onClick={onClose}
              className="flex items-center justify-between border-b py-3 text-sm"
            >
              <span>{product.name}</span>
              <span className="text-neutral-500">{product.subtitle}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileBottomNav({
  cartCount,
  onSearch
}: {
  cartCount: number;
  onSearch: () => void;
}) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 grid h-16 grid-cols-4 border-t bg-white text-[11px] md:hidden">
      <button type="button" onClick={onSearch} className="grid place-items-center">
        <Search className="h-5 w-5" />
        Shop
      </button>
      <Link href="/" className="grid place-items-center">
        <Home className="h-5 w-5" />
        Accueil
      </Link>
      <Link href="/cart" className="relative grid place-items-center">
        <ShoppingBag className="h-5 w-5" />
        {cartCount > 0 ? (
          <span className="absolute right-8 top-1 grid h-5 w-5 place-items-center rounded-full bg-ink text-[10px] text-white">
            {cartCount}
          </span>
        ) : null}
        Panier
      </Link>
      <Link href="/account/login" className="grid place-items-center">
        <UserRound className="h-5 w-5" />
        Compte
      </Link>
    </nav>
  );
}
