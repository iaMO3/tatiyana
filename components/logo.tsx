import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="group inline-flex items-end gap-1" aria-label="TATIYANA home">
      <span className="font-display text-3xl italic tracking-normal text-aqua md:text-4xl">
        Tatiyana
      </span>
      <span className="-mb-0.5 h-2 w-7 rounded-full bg-rose transition group-hover:w-10" />
    </Link>
  );
}
