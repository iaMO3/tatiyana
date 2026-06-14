import { Facebook, Instagram, MapPin, Music2, Send } from "lucide-react";
import Link from "next/link";

const columns = [
  {
    title: "Ma commande",
    links: ["Suivre ma commande", "Livraison", "Politique de retours", "Annuler ma commande", "Moyens de paiement", "Delais de livraison"]
  },
  {
    title: "Mes services",
    links: ["Trouver une boutique", "WhatsApp : +212 (0)06 00 00 00", "Mentions legales & Conditions", "Charte de confidentialite", "Carte cadeau"]
  },
  {
    title: "La marque",
    links: ["Decouvrir TATIYANA", "La marque TATIYANA", "Mon programme de fidelite"]
  }
];

export function Footer() {
  return (
    <footer className="mt-16 border-t bg-white">
      <div className="grid grid-cols-2 border-b text-center text-xs font-semibold uppercase md:grid-cols-4">
        {["Livraison a domicile", "Retours", "Paiement securise", "Contacter le service client"].map((item) => (
          <div key={item} className="border-r px-3 py-5 last:border-r-0">
            {item}
          </div>
        ))}
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 md:grid-cols-[1.2fr_2fr]">
        <div className="space-y-4">
          <h2 className="font-display text-2xl">Restons connecte.e.s</h2>
          <form className="flex max-w-md border-b border-ink">
            <input
              type="email"
              placeholder="Votre Email Adresse"
              className="min-w-0 flex-1 py-3 outline-none"
            />
            <button className="inline-flex items-center gap-2 px-2 text-sm font-semibold" type="button">
              <Send className="h-4 w-4" /> Envoyer
            </button>
          </form>
          <p className="max-w-md text-sm leading-6 text-neutral-600">
            Rejoignez notre newsletter pour recevoir les dernieres tendances homewear,
            les offres privees et les nouveaux essentiels TATIYANA.
          </p>
          <div className="flex gap-3">
            {[Facebook, Music2, Instagram, MapPin].map((Icon, index) => (
              <span key={index} className="grid h-9 w-9 place-items-center rounded-full border">
                <Icon className="h-4 w-4" />
              </span>
            ))}
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-4 font-semibold">{column.title}</h3>
              <ul className="space-y-3 text-sm text-neutral-600">
                {column.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="hover:text-ink">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t py-5 text-center text-xs text-neutral-500">
        © 2026 TATIYANA. Interface clone with original catalog content.
      </div>
    </footer>
  );
}
