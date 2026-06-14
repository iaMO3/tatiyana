import { BarChart3, Boxes, ShoppingBag, Tags, TicketPercent, Users } from "lucide-react";
import type { ReactNode } from "react";
import { categories, products, formatPrice } from "@/lib/catalog";

export default function AdminPage() {
  const revenue = products.reduce((sum, product) => sum + product.price * 3, 0);
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-8 font-display text-3xl uppercase">Admin TATIYANA</h1>
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        <Metric icon={<ShoppingBag />} label="Commandes" value="42" />
        <Metric icon={<Boxes />} label="Inventaire" value="612" />
        <Metric icon={<Tags />} label="Produits" value={String(products.length)} />
        <Metric icon={<Users />} label="Clients" value="128" />
        <Metric icon={<TicketPercent />} label="Coupons" value="2" />
        <Metric icon={<BarChart3 />} label="CA demo" value={formatPrice(revenue)} />
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <section className="overflow-hidden border">
          <div className="border-b p-4 font-semibold uppercase">Produits</div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead className="bg-neutral-50 text-left">
                <tr>
                  <th className="p-3">SKU</th>
                  <th className="p-3">Nom</th>
                  <th className="p-3">Categorie</th>
                  <th className="p-3">Prix</th>
                  <th className="p-3">Stock</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.sku} className="border-t">
                    <td className="p-3">{product.sku}</td>
                    <td className="p-3">{product.name}</td>
                    <td className="p-3">{product.categorySlug}</td>
                    <td className="p-3">{formatPrice(product.price)}</td>
                    <td className="p-3">{product.variants.reduce((sum, variant) => sum + variant.stock, 0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <aside className="space-y-6">
          <Panel title="Categories" items={categories.map((category) => category.name)} />
          <Panel title="Coupons" items={["WELCOME10 - 10%", "TATIYANA20 - 20%"]} />
          <Panel title="Analytics" items={["Conversion demo: 3.8%", "Panier moyen: 220 dhs", "Ruptures: 6 variants"]} />
        </aside>
      </div>
    </div>
  );
}

function Metric({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="border p-4">
      <div className="mb-4 h-5 w-5">{icon}</div>
      <div className="text-2xl font-semibold">{value}</div>
      <div className="text-xs uppercase text-neutral-500">{label}</div>
    </div>
  );
}

function Panel({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="border p-4">
      <h2 className="mb-3 font-semibold uppercase">{title}</h2>
      <ul className="space-y-2 text-sm text-neutral-600">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </section>
  );
}
