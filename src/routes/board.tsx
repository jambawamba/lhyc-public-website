import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteShell } from "@/components/site-shell";
import { links, publicUrl } from "@/lib/site";

export const Route = createFileRoute("/board")({ component: BoardPage });

const BYLAWS = "https://www.lhycsailing.com/resources/Documents/Bylaws/LHYC%20Bylaws%20Oct2023.pdf";
const EXPENSE =
  "https://www.lhycsailing.com/Resources/documents/Lake%20Harriet%20Yacht%20Club%20Expense%20Form.docx";

const directors = [
  ["Commodore", "John B", links.commodore],
  ["Vice Commodore", "Mary M", null],
  ["Rear Commodore", "Eric W", null],
  ["Secretary", "Bob C", null],
  ["Treasurer", "Steve L", null],
  ["Director — Youth Program", "Jake S", links.youth],
  ["Director — Adaptive Program", "Margaret K", null],
  ["Director — Membership", "Rob B", "mailto:memberinfo@lhycsailing.com"],
  ["Director — Education", "Mary M", null],
  ["Director — At Large", "Chris S", null],
  ["TCSC Rep & Racing Coord", "Rich G", null],
] as const;

function BoardPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="The club"
        title="Board Members"
        lede="The 2025 board of directors. Meetings are held monthly, and the location varies."
        image={publicUrl("/images/visit-pavilion.jpg")}
        alt="Lake Harriet sailing pavilion and dock"
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1.5fr_0.8fr]">
        <div>
          <h2 className="font-display text-4xl">2025 Board of Directors</h2>
          <p className="mt-3 text-muted">As published by the club. Names are listed the way they appear on the original site.</p>
          <div className="mt-8 overflow-hidden rounded-lg border border-line">
            <table className="w-full text-left">
              <thead className="bg-sand/50 text-sm tracking-wide text-muted uppercase">
                <tr>
                  <th className="px-4 py-3 font-medium">Role</th>
                  <th className="px-4 py-3 font-medium">Name</th>
                </tr>
              </thead>
              <tbody>
                {directors.map(([role, name, mail]) => (
                  <tr key={role} className="border-t border-line">
                    <td className="px-4 py-3">{role}</td>
                    <td className="px-4 py-3">
                      <span className="font-medium">{name}</span>
                      {mail ? (
                        <a className="mt-1 block text-sm text-lake hover:text-brass" href={mail}>
                          {mail.replace("mailto:", "")}
                        </a>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-lg border border-line p-6">
            <h2 className="font-display text-2xl">Meetings</h2>
            <p className="mt-3 leading-relaxed text-muted">
              The board meets monthly. The location changes from meeting to meeting. For the next date, write the commodore.
            </p>
            <a className="mt-4 inline-block text-lake hover:text-brass" href={links.commodore}>
              commodore@lhycsailing.com
            </a>
          </div>

          <div className="rounded-lg border border-line p-6">
            <h2 className="font-display text-2xl">Bylaws and expenses</h2>
            <ul className="mt-3 space-y-3">
              <li>
                <a className="text-lake hover:text-brass" href={BYLAWS} target="_blank" rel="noreferrer">
                  Bylaws, last revised October 2023
                </a>
              </li>
              <li>
                <a className="text-lake hover:text-brass" href={EXPENSE} target="_blank" rel="noreferrer">
                  Download the expense report
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-line p-6">
            <h2 className="font-display text-2xl">Club office</h2>
            <p className="mt-3 leading-relaxed">
              Lake Harriet Yacht Club
              <br />
              P.O. Box 24164
              <br />
              Minneapolis, MN 55424
            </p>
            <p className="mt-3 text-muted">(612) 920-9420 — Sailing Pavilion / Boat Shed</p>
          </div>
        </aside>
      </section>
    </SiteShell>
  );
}
