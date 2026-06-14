"use client";

import { Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/catalog";
import { useCommerceStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const wishlist = useCommerceStore((state) => state.wishlist);
  const toggleWishlist = useCommerceStore((state) => state.toggleWishlist);
  const discount = product.compareAt
    ? Math.round(100 - (product.price / product.compareAt) * 100)
    : null;

  return (
    <article className="group relative min-w-0">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-mist">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute left-2 top-2 flex flex-col items-start gap-1 text-[11px] uppercase">
            {discount ? <span className="bg-coral px-2 py-1 text-white">-{discount} %</span> : null}
            {product.isNew ? <span className="bg-white/90 px-2 py-1">Nouveaute</span> : null}
          </div>
        </div>
        <div className="space-y-1 px-1 py-3 text-center">
          <p className="truncate text-sm font-semibold uppercase">{product.name}</p>
          <div className="flex items-center justify-center gap-2 text-sm">
            <span>{formatPrice(product.price)}</span>
            {product.compareAt ? (
              <span className="text-neutral-400 line-through">{formatPrice(product.compareAt)}</span>
            ) : null}
          </div>
        </div>
      </Link>
      <button
        type="button"
        onClick={() => toggleWishlist(product.slug)}
        className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-sm"
        aria-label="Ajouter a la wishlist"
      >
        <Heart
          className={cn(
            "h-4 w-4",
            wishlist.includes(product.slug) && "fill-coral text-coral"
          )}
        />
      </button>
    </article>
  );
}
