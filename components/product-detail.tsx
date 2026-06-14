"use client";

import { Minus, Plus, Star, X, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { formatPrice, products, type Product } from "@/lib/catalog";
import { useCommerceStore } from "@/lib/store";
import { ProductGrid } from "./product-grid";

export function ProductDetail({ product }: { product: Product }) {
  const [imageIndex, setImageIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const addToCart = useCommerceStore((state) => state.addToCart);
  const addRecent = useCommerceStore((state) => state.addRecent);
  const related = products
    .filter((item) => item.categorySlug === product.categorySlug && item.slug !== product.slug)
    .slice(0, 4);
  const activeVariant = useMemo(
    () => product.variants.find((variant) => variant.color === color && variant.size === size),
    [product.variants, color, size]
  );
  const canBuy = Boolean(activeVariant?.stock);

  useEffect(() => {
    addRecent(product.slug);
  }, [addRecent, product.slug]);

  const handleAdd = () => {
    if (!canBuy) return;
    addToCart(product, color, size, quantity);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="grid gap-4 md:grid-cols-[96px_1fr]">
          <div className="order-2 flex gap-3 overflow-x-auto md:order-1 md:block md:space-y-3">
            {product.images.map((image, index) => (
              <button
                key={image}
                onClick={() => setImageIndex(index)}
                className={`relative h-24 w-20 shrink-0 overflow-hidden border ${imageIndex === index ? "border-ink" : "border-transparent"}`}
                type="button"
              >
                <Image src={image} alt={`${product.name} thumbnail`} fill className="object-cover" />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setZoom(true)}
            className="group relative order-1 aspect-[3/4] overflow-hidden bg-mist md:order-2"
          >
            <Image src={product.images[imageIndex]} alt={product.name} fill priority className="object-cover" />
            <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white/90">
              <ZoomIn className="h-5 w-5" />
            </span>
          </button>
        </section>

        <section className="lg:sticky lg:top-28 lg:self-start">
          <div className="mb-6 text-sm text-neutral-500">Accueil -&gt; {product.sku}</div>
          <p className="text-sm uppercase text-neutral-500">{product.subtitle}</p>
          <h1 className="mt-2 text-3xl font-semibold uppercase">{product.name}</h1>
          <div className="mt-4 flex items-center gap-3 text-xl">
            <span>{formatPrice(product.price)}</span>
            {product.compareAt ? <span className="text-neutral-400 line-through">{formatPrice(product.compareAt)}</span> : null}
          </div>
          <p className="mt-5 leading-7 text-neutral-600">{product.description}</p>

          <div className="mt-8">
            <p className="mb-3 font-semibold">Couleur <span className="font-normal uppercase">{color}</span></p>
            <div className="flex gap-2">
              {product.colors.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setColor(item);
                    setSize("");
                  }}
                  className={`h-10 min-w-20 border px-4 text-sm ${item === color ? "border-ink bg-ink text-white" : ""}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-3 font-semibold">Tailles</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((item) => {
                const available = product.variants.some(
                  (variant) => variant.color === color && variant.size === item && variant.stock > 0
                );
                return (
                  <button
                    key={item}
                    type="button"
                    disabled={!available}
                    onClick={() => setSize(item)}
                    className={`h-10 min-w-16 border px-4 text-sm ${size === item ? "border-ink bg-ink text-white" : ""} ${!available ? "cursor-not-allowed bg-neutral-100 text-neutral-400 line-through" : ""}`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex h-11 w-36 items-center justify-between border">
            <button type="button" className="grid h-full w-11 place-items-center" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
              <Minus className="h-4 w-4" />
            </button>
            <span>{quantity}</span>
            <button type="button" className="grid h-full w-11 place-items-center" onClick={() => setQuantity(quantity + 1)}>
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 grid gap-3">
            <button
              type="button"
              onClick={handleAdd}
              disabled={!canBuy}
              className="h-12 bg-ink text-sm font-semibold uppercase text-white disabled:bg-neutral-300"
            >
              Ajouter au panier
            </button>
            <button
              type="button"
              onClick={handleAdd}
              disabled={!canBuy}
              className="h-12 border border-ink text-sm font-semibold uppercase disabled:border-neutral-300 disabled:text-neutral-400"
            >
              Finaliser ma commande
            </button>
          </div>
        </section>
      </div>

      <section className="mt-16">
        <h2 className="heading-rule mb-8 font-display text-2xl uppercase">Avis clients</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {["Matiere agreable et coupe fidele.", "Le panier garde bien mes choix de taille.", "Livraison rapide, couleur tres jolie."].map((body, index) => (
            <article key={body} className="border p-5">
              <div className="mb-3 flex text-coral">
                {Array.from({ length: 5 }).map((_, star) => (
                  <Star key={star} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-neutral-600">{body}</p>
              <p className="mt-4 text-sm font-semibold">Cliente {index + 1}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="heading-rule mb-8 font-display text-2xl uppercase">Autres produits</h2>
        <ProductGrid products={related.length ? related : products.slice(0, 4)} />
      </section>

      {zoom ? (
        <div className="fixed inset-0 z-50 bg-white p-4">
          <button className="absolute right-5 top-5 z-10" onClick={() => setZoom(false)} type="button" aria-label="Fermer le zoom">
            <X className="h-7 w-7" />
          </button>
          <div className="relative h-full w-full">
            <Image src={product.images[imageIndex]} alt={product.name} fill className="object-contain" />
          </div>
        </div>
      ) : null}
    </div>
  );
}
