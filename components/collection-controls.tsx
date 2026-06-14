"use client";

import { SlidersHorizontal } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { products } from "@/lib/catalog";

const sizes = Array.from(new Set(products.flatMap((product) => product.sizes)));
const colors = Array.from(new Set(products.flatMap((product) => product.colors)));

export function CollectionControls({
  category,
  selectedSize,
  selectedColor,
  sort
}: {
  category: string;
  selectedSize?: string;
  selectedColor?: string;
  sort: string;
}) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  const setParam = (key: string, value?: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    params.delete("page");
    router.push(`/${category}?${params.toString()}`);
  };

  return (
    <aside className="lg:sticky lg:top-28 lg:self-start">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="mb-4 flex w-full items-center justify-between border px-4 py-3 font-semibold lg:hidden"
      >
        Trier et filtrer <SlidersHorizontal className="h-4 w-4" />
      </button>
      <div className={`${open ? "block" : "hidden"} space-y-6 border p-4 lg:block`}>
        <label className="block text-sm font-semibold">
          Trier par :
          <select
            value={sort}
            onChange={(event) => setParam("sort", event.target.value)}
            className="mt-2 w-full border px-3 py-2"
          >
            <option value="new">Nouveaute</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix decroissant</option>
            <option value="sale">Promotions</option>
          </select>
        </label>
        <FilterGroup title="Taille" values={sizes} selected={selectedSize} onSelect={(value) => setParam("size", value === selectedSize ? undefined : value)} />
        <FilterGroup title="Couleur" values={colors} selected={selectedColor} onSelect={(value) => setParam("color", value === selectedColor ? undefined : value)} />
        <div>
          <h3 className="mb-2 font-semibold">Prix</h3>
          <div className="h-2 rounded-full bg-neutral-200">
            <div className="h-2 w-2/3 rounded-full bg-ink" />
          </div>
          <p className="mt-2 text-xs text-neutral-500">0 dhs - 300 dhs</p>
        </div>
      </div>
    </aside>
  );
}

function FilterGroup({
  title,
  values,
  selected,
  onSelect
}: {
  title: string;
  values: string[];
  selected?: string;
  onSelect: (value: string) => void;
}) {
  return (
    <div>
      <h3 className="mb-3 font-semibold">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {values.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => onSelect(value)}
            className={`border px-3 py-2 text-sm ${selected === value ? "border-ink bg-ink text-white" : "hover:border-ink"}`}
          >
            {value}
          </button>
        ))}
      </div>
    </div>
  );
}
