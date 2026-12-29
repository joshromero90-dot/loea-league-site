import Link from "next/link";
import { Card } from "./Card";
import { getCurrentProfile } from "@/lib/profile";
import { createClient } from "@/lib/supabase/server";
import { espnConfigured, getEspnStandings, type EspnStandings } from "@/lib/espn";

export async function HomeGreeting() {
  const profile = await getCurrentProfile();
  return `Welcome back${profile ? `, ${profile.display_name}` : ""}.`;
}

export async function HomeUpdates() {
  const supabase = await createClient();

  const [{ data: recentNotes }, { data: openPolls }] = await Promise.all([
    supabase
      .from("notes")
      .select("id,title,created_at")
      .order("pinned", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(3),
    supabase
      .from("polls")
      .select("id,question")
      .eq("is_closed", false)
      .order("created_at", { ascending: false })
      .limit(5),
  ]);
  return (
    <div className="heritage-updates mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card className="heritage-update-card bg-neo-accent">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-black uppercase tracking-tight text-neo-ink">New Notes</h2>
            <Link
              href="/notes"
              className="text-xs font-bold uppercase text-neo-ink hover:underline"
            >
              All notes
            </Link>
          </div>
          {recentNotes && recentNotes.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {recentNotes.map((n) => (
                <li key={n.id}>
                  <Link
                    href="/notes"
                    className="text-sm text-neo-ink hover:underline"
                  >
                    {n.title}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-neo-ink">No notes yet.</p>
          )}
        </Card>

        <Card className="heritage-update-card bg-neo-accent">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-black uppercase tracking-tight text-neo-ink">Open Polls</h2>
            <Link
              href="/polls"
              className="text-xs font-bold uppercase text-neo-ink hover:underline"
            >
              All polls
            </Link>
          </div>
          {openPolls && openPolls.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {openPolls.map((p) => (
                <li key={p.id}>
                  <Link
                    href="/polls"
                    className="text-sm text-neo-ink hover:underline"
                  >
                    {p.question}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-neo-ink">No open polls.</p>
          )}
        </Card>
      </div>
  );
}

export async function HomeStandings() {
  let standings: EspnStandings | null = null;
  let standingsError: string | null = null;
  if (espnConfigured()) {
    try {
      standings = await getEspnStandings();
    } catch (err) {
      standingsError =
        err instanceof Error ? err.message : "Couldn't load standings.";
    }
  }
  return (
    <Card className="heritage-standings">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-black uppercase tracking-tight text-neo-ink">Standings</h2>
          <Link
            href="/standings"
            className="text-xs font-bold uppercase text-neo-ink hover:underline"
          >
            Full standings
          </Link>
        </div>

        {!espnConfigured() && (
          <p className="text-sm text-neo-ink">
            Live standings aren&apos;t connected yet.
          </p>
        )}
        {espnConfigured() && standingsError && (
          <p className="text-sm text-neo-error">{standingsError}</p>
        )}
        {standings && standings.teams.length > 0 && (
          <div className="league-table">
            <table className="w-full text-sm">
              <thead className="bg-neo-highlight text-left text-xs uppercase tracking-wide text-neo-ink">
                <tr>
                  <th className="px-3 py-2">#</th>
                  <th className="px-3 py-2">Team</th>
                  <th className="px-3 py-2 text-right">W-L-T</th>
                  <th className="px-3 py-2 text-right">PF</th>
                </tr>
              </thead>
              <tbody>
                {standings.teams.map((team, i) => (
                  <tr
                    key={team.id}
                    className={
                      i === 0
                        ? "border-t border-neo-ink bg-neo-accent text-neo-ink"
                        : "border-t border-neo-ink text-neo-ink"
                    }
                  >
                    <td className={i === 0 ? "px-3 py-2 font-black" : "px-3 py-2 text-neo-ink"}>
                      {i + 1}
                    </td>
                    <td className="px-3 py-2 font-bold">{team.name}</td>
                    <td className="px-3 py-2 text-right">
                      {team.wins}-{team.losses}
                      {team.ties ? `-${team.ties}` : ""}
                    </td>
                    <td className="px-3 py-2 text-right">
                      {team.pointsFor.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
  );
}
