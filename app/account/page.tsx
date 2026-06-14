import Link from "next/link";

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-8 text-center font-display text-3xl uppercase">Mon compte</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["Mes commandes", "Consulter les statuts et details de livraison."],
          ["Wishlist", "Retrouver mes articles preferes."],
          ["Adresses", "Gerer mes informations de livraison."]
        ].map(([title, body]) => (
          <Link key={title} href="#" className="border p-6 hover:border-ink">
            <h2 className="font-semibold uppercase">{title}</h2>
            <p className="mt-3 text-sm text-neutral-600">{body}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
