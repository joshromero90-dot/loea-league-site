import type { ReactNode } from "react";
import LeagueSeal from "./LeagueSeal";

export default function HeritageHero({ welcome }: { welcome?: ReactNode }) {
  return (
    <section className="heritage-label" aria-labelledby="league-title">
      <div className="heritage-label-top">
        <span>Established 2013</span>
      </div>
      <div className="heritage-hero-body">
        <div className="heritage-hero-copy">
          <p className="label-kicker">The League of</p>
          <h1 id="league-title"><span>Extraordinary</span><em>Assholes.</em></h1>
        </div>
        <LeagueSeal />
      </div>
      <div className="heritage-orange-band">
        <strong>Fantasy<br />Football</strong>
        <span className="band-motto">10 Teams.<br />1 Champion.</span>
        <span className="band-year">Est.<br /><b>2013</b></span>
      </div>
      <div className="heritage-hero-base">
        <p className="heritage-welcome">{welcome ?? "Welcome back."}</p>
        <p>Everything for The League of Extraordinary Assholes, in one place.</p>
      </div>
    </section>
  );
}
