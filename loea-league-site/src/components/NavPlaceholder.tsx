import Image from "next/image";
import Link from "next/link";

export default function NavPlaceholder() {
  return (
    <header className="league-nav border-b-4 border-neo-ink bg-neo-paper sticky top-0 z-20" aria-busy="true">
      <div className="heritage-nav-inner mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="heritage-brand" aria-label="The League of Extraordinary Assholes — Home">
          <Image src="/LoEA6@4x.png" alt="The League of Extraordinary Assholes — Est. 2013" width={649} height={240} className="heritage-brand-image" priority unoptimized />
        </Link>
        <span className="label-kicker" role="status">Loading navigation…</span>
      </div>
    </header>
  );
}
