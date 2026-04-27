"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen, TrendingUp, Info } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SCHEDULE_P_AUTO_LIABILITY, linkRatios, type TriangleRow } from "@/lib/content/carrier-deep";

export default function Page() {
  const rows = SCHEDULE_P_AUTO_LIABILITY;
  const ratios = linkRatios(rows);

  // Compute ultimate using the link ratios for incomplete cells
  const ultimateByYear = rows.map((r) => projectUltimate(r, ratios));

  const totalPaidLatest = rows.reduce((s, r) => {
    const last = r.paid.filter((v): v is number => v !== null).slice(-1)[0] ?? 0;
    return s + last;
  }, 0);
  const totalUltimate = ultimateByYear.reduce((s, v) => s + v, 0);
  const ibnr = totalUltimate - totalPaidLatest;

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6">
      <Link href="/carrier" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
        <ArrowLeft className="w-4 h-4" /> Carrier hub
      </Link>

      <div>
        <div className="qi-chip mb-3">Carrier · Schedule P</div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Schedule P — loss-development triangle</h1>
        <p className="text-ink-soft mt-1.5 max-w-2xl">
          Statutory paid-loss triangle by accident year × development year. Cumulative paid + ALAE in $M. Used by
          actuaries to project ultimate losses and compute IBNR.
        </p>
      </div>

      {/* KPI row */}
      <div className="grid sm:grid-cols-3 gap-3">
        <Stat k="Cum. paid (latest dev)" v={`$${totalPaidLatest.toFixed(1)}M`} sub="across all accident years" />
        <Stat k="Projected ultimate" v={`$${totalUltimate.toFixed(1)}M`} sub="chain-ladder method" tone="brand" />
        <Stat k="Implied IBNR" v={`$${ibnr.toFixed(1)}M`} sub="ultimate − paid" tone={ibnr > 0 ? "rose" : "emerald"} />
      </div>

      <Card className="p-4 bg-brand-50/40 border-brand-100">
        <div className="flex items-start gap-2 text-[12px] text-brand-900">
          <Info className="w-4 h-4 mt-0.5 shrink-0" />
          <div>
            <b>Schedule P</b> is filed annually with NAIC and decomposes losses by line and accident year. Long-tail
            lines (auto liability, GL, WC, D&amp;O) carry IBNR — claims that happened but haven't been reported yet.
            Pattern: each row matures across development years; link ratios (age-to-age) compound to ultimate.
          </div>
        </div>
      </Card>

      {/* Triangle */}
      <Card className="p-0 overflow-hidden">
        <div className="px-5 py-3 border-b border-brand-100 flex items-center justify-between">
          <div>
            <div className="text-sm font-bold text-ink">Cumulative paid loss + ALAE — Auto Liability</div>
            <div className="text-[11px] text-ink-mute">$M, all accident years</div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-brand-700 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" /> Chain-ladder
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="bg-brand-50/40">
                <th className="text-left px-3 py-2 text-[10px] uppercase tracking-wider font-semibold text-ink-mute sticky left-0 bg-brand-50/40">AY</th>
                {Array.from({ length: 10 }, (_, i) => (
                  <th key={i} className="text-right px-3 py-2 text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{i + 1}</th>
                ))}
                <th className="text-right px-3 py-2 text-[10px] uppercase tracking-wider font-semibold text-brand-700">Ult.</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => {
                const ult = ultimateByYear[ri];
                return (
                  <tr key={r.accidentYear} className="border-t border-brand-100">
                    <td className="px-3 py-2 font-semibold text-ink sticky left-0 bg-white">{r.accidentYear}</td>
                    {r.paid.map((v, i) => (
                      <td
                        key={i}
                        className="px-3 py-2 text-right tabular-nums"
                        style={{ background: v === null ? "transparent" : `rgba(106,27,154,${0.04 + (i / 12)})` }}
                      >
                        {v === null ? <span className="text-ink-mute">—</span> : v.toFixed(1)}
                      </td>
                    ))}
                    <td className="px-3 py-2 text-right tabular-nums font-bold text-brand-700 bg-brand-50/40">{ult.toFixed(1)}</td>
                  </tr>
                );
              })}
              <tr className="border-t border-brand-100 bg-ink-line/10">
                <td className="px-3 py-2 font-semibold text-ink-mute uppercase text-[10px] sticky left-0 bg-ink-line/10">Link</td>
                {ratios.map((r, i) => (
                  <td key={i} className="px-3 py-2 text-right tabular-nums text-ink-soft text-[11px]">
                    {Number.isFinite(r) ? r.toFixed(3) : "—"}
                  </td>
                ))}
                <td className="px-3 py-2 text-right" />
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-3">
        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute inline-flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" /> Methodology
          </div>
          <ul className="mt-3 space-y-2 text-sm text-ink">
            <li>• <b>Link ratio</b> at dev <i>i</i> = Σ paid<sub>i+1</sub> ÷ Σ paid<sub>i</sub> (volume-weighted).</li>
            <li>• <b>Ultimate</b> for incomplete rows = latest cumulative × product of remaining link ratios.</li>
            <li>• <b>IBNR</b> = ultimate − cumulative paid (latest known dev).</li>
            <li>• Tail factor (post-dev-10) not modeled here; would be set by actuary.</li>
          </ul>
        </Card>
        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-ink-mute">Quick reads</div>
          <ul className="mt-3 space-y-2 text-sm text-ink">
            <li>• AY 2017 is fully developed (10 years); paid = ultimate.</li>
            <li>• AY 2026 has 1 dev year — ultimate is heavily projected.</li>
            <li>• Link ratios &gt; 1 mean continued development; &lt; 1 = recoveries / closed claims.</li>
            <li>• Cells shaded by development year — darker = more mature.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

function projectUltimate(row: TriangleRow, ratios: number[]): number {
  const knownIdx = row.paid.findLastIndex?.((v) => v !== null) ?? lastNonNull(row.paid);
  if (knownIdx < 0) return 0;
  let value = row.paid[knownIdx]!;
  for (let i = knownIdx; i < ratios.length; i++) {
    if (Number.isFinite(ratios[i])) value *= ratios[i];
  }
  return value;
}
function lastNonNull(arr: (number | null)[]): number {
  for (let i = arr.length - 1; i >= 0; i--) if (arr[i] !== null) return i;
  return -1;
}

function Stat({ k, v, sub, tone }: { k: string; v: string; sub: string; tone?: "brand" | "rose" | "emerald" }) {
  const c = tone === "brand" ? "text-brand-700" : tone === "rose" ? "text-rose-700" : tone === "emerald" ? "text-emerald-700" : "text-ink";
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-wider font-semibold text-ink-mute">{k}</div>
      <div className={`mt-1 text-2xl font-bold tabular-nums ${c}`}>{v}</div>
      <div className="text-[11px] text-ink-mute mt-0.5">{sub}</div>
    </Card>
  );
}
