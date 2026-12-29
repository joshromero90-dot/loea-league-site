import { Suspense } from "react";
import Image from "next/image";
import { Card } from "@/components/Card";
import HeritageHero from "@/components/HeritageHero";
import { HomeGreeting, HomeUpdates, HomeStandings } from "@/components/HomePanels";

export default function Home() {
  return (
    <div>
      <HeritageHero welcome={
        <Suspense fallback="Welcome back."><HomeGreeting /></Suspense>
      } />
      <Suspense fallback={
        <div className="heritage-updates mb-8 grid grid-cols-1 gap-6 md:grid-cols-2" role="status" aria-busy="true">
          <Card className="heritage-update-card bg-neo-accent"><h2>New Notes</h2><p className="mt-3">Loading notes…</p></Card>
          <Card className="heritage-update-card bg-neo-accent"><h2>Open Polls</h2><p className="mt-3">Loading polls…</p></Card>
        </div>
      }>
        <HomeUpdates />
      </Suspense>
      <Suspense fallback={
        <Card className="heritage-standings"><h2>Standings</h2><p className="mt-3" role="status">Loading standings…</p></Card>
      }>
        <HomeStandings />
      </Suspense>
      <div className="prize-panel mt-10 grid grid-cols-1 sm:grid-cols-[1fr_1fr]">
        <div className="heritage-trophy-image bg-neo-paper p-2">
          <Image
            src="/trophy.jpg"
            alt="The league championship trophy: a guy in a recliner wearing a football helmet, working a laptop"
            width={900}
            height={792}
            loading="lazy"
            sizes="(max-width: 639px) 100vw, 544px"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="heritage-prize-copy flex flex-col justify-center bg-neo-accent p-6 sm:p-8">
          <span className="heritage-prize-stamp text-xs font-bold uppercase tracking-wide text-neo-ink">
            The Prize
          </span>
          <h2 className="mt-1 text-2xl font-black uppercase leading-tight tracking-tight text-neo-ink sm:text-3xl">
            Win the league.
            <br />
            Take the chair.
          </h2>
          <p className="mt-3 text-sm font-bold text-neo-ink">
            Current Champion: Ryan Long AKA OJ&apos;s house OJ Didn&apos;t Do It.
          </p>
        </div>
      </div>
    </div>
  );
}
