import { useState } from "react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Area, AreaChart, Cell, ReferenceLine
} from "recharts";

const data = [
  { year: "FY2015", medicare_ffs: 43.3, medicare_adv: 14.1, part_d: 2.8, medicaid: 29.6, total: 89.8, rate: 12.7,  ffs_spent: 341 },
  { year: "FY2016", medicare_ffs: 41.1, medicare_adv: 14.3, part_d: 2.9, medicaid: 36.7, total: 95.0, rate: 11.0,  ffs_spent: 374 },
  { year: "FY2017", medicare_ffs: 37.1, medicare_adv: 14.0, part_d: 3.1, medicaid: 36.7, total: 90.9, rate: 10.1,  ffs_spent: 367 },
  { year: "FY2018", medicare_ffs: 30.8, medicare_adv: 13.2, part_d: 3.0, medicaid: 57.0, total: 104.0, rate: 8.1,  ffs_spent: 380 },
  { year: "FY2019", medicare_ffs: 31.2, medicare_adv: 16.3, part_d: 3.2, medicaid: 57.4, total: 108.1, rate: 7.9,  ffs_spent: 395 },
  { year: "FY2020", medicare_ffs: 25.5, medicare_adv: 16.0, part_d: 3.4, medicaid: 86.5, total: 131.4, rate: 6.3,  ffs_spent: 405 },
  { year: "FY2021", medicare_ffs: 30.6, medicare_adv: 17.1, part_d: 3.5, medicaid: 98.7, total: 149.9, rate: 7.2,  ffs_spent: 425 },
  { year: "FY2022", medicare_ffs: 32.7, medicare_adv: 17.0, part_d: 3.6, medicaid: 80.6, total: 133.9, rate: 7.46, ffs_spent: 438 },
  { year: "FY2023", medicare_ffs: 31.4, medicare_adv: 18.0, part_d: 3.6, medicaid: 50.3, total: 103.3, rate: 7.4,  ffs_spent: 424 },
  { year: "FY2024", medicare_ffs: 31.7, medicare_adv: 19.1, part_d: 3.6, medicaid: 31.1, total: 85.5,  rate: 7.66, ffs_spent: 414 },
];

const totalLost = data.reduce((s, d) => s + d.total, 0).toFixed(0);
const peakYear = data.reduce((a, b) => (a.total > b.total ? a : b));
const avgAnnual = (data.reduce((s, d) => s + d.total, 0) / data.length).toFixed(1);

const COLORS = {
  bg: "#0a0e1a",
  card: "#0f1629",
  border: "#1e2d50",
  red: "#ff3b5c",
  orange: "#ff7b2c",
  yellow: "#ffd23f",
  blue: "#3b82f6",
  teal: "#00d4aa",
  muted: "#6b7fa3",
  text: "#e2e8f0",
  dim: "#94a3b8",
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "#0f1629", border: "1px solid #1e2d50", borderRadius: 8,
      padding: "12px 16px", fontSize: 13,
    }}>
      <p style={{ color: "#ffd23f", fontWeight: 700, marginBottom: 8 }}>{label}</p>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, marginBottom: 3 }}>
          {p.name}: <strong>${p.value}B</strong>
        </div>
      ))}
    </div>
  );
};

const RateTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "#0f1629", border: "1px solid #1e2d50", borderRadius: 8,
      padding: "12px 16px", fontSize: 13,
    }}>
      <p style={{ color: "#ffd23f", fontWeight: 700, marginBottom: 8 }}>{label}</p>
      <div style={{ color: "#ff3b5c" }}>Error Rate: <strong>{payload[0].value}%</strong></div>
    </div>
  );
};

export default function App() {
  const [view, setView] = useState("stacked");
  const [selYear, setSelYear] = useState("FY2024");
  const [selTarget, setSelTarget] = useState(5);

  return (
    <div style={{
      background: COLORS.bg, minHeight: "100vh", fontFamily: "'Georgia', serif",
      color: COLORS.text, padding: "32px 24px",
    }}>
      {/* Header */}
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <div style={{ marginBottom: 8 }}>
          <span style={{
            background: COLORS.red, color: "#fff", fontSize: 10, fontWeight: 700,
            letterSpacing: 2, padding: "3px 8px", borderRadius: 3, textTransform: "uppercase",
          }}>CLASSIFIED FINANCIAL REPORT</span>
        </div>
        <h1 style={{
          fontSize: "clamp(26px, 5vw, 44px)", fontWeight: 900, margin: "8px 0 4px",
          lineHeight: 1.1, letterSpacing: "-1px",
          background: "linear-gradient(135deg, #ff3b5c, #ffd23f)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          Medicare Fraud & Improper Payments
        </h1>
        <p style={{ color: COLORS.dim, fontSize: 15, marginBottom: 32, fontStyle: "italic" }}>
          10-Year Analysis · FY2015–FY2024 · Official U.S. Government Data (CMS / GAO / HHS-OIG)
        </p>

        {/* KPI Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 36 }}>
          {[
            { label: "10-Year Total Lost", value: `$${totalLost}B`, sub: "Combined Medicare + Medicaid", color: COLORS.red },
            { label: "Avg Annual Loss", value: `$${avgAnnual}B`, sub: "Per fiscal year", color: COLORS.orange },
            { label: "Peak Single Year", value: `$${peakYear.total}B`, sub: peakYear.year, color: COLORS.yellow },
            { label: "2024 FFS Error Rate", value: "7.66%", sub: "Medicare Fee-for-Service", color: COLORS.teal },
          ].map((kpi, i) => (
            <div key={i} style={{
              background: COLORS.card, border: `1px solid ${COLORS.border}`,
              borderTop: `3px solid ${kpi.color}`, borderRadius: 10, padding: "18px 20px",
            }}>
              <div style={{ fontSize: 12, color: COLORS.muted, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>
                {kpi.label}
              </div>
              <div style={{ fontSize: 32, fontWeight: 900, color: kpi.color, lineHeight: 1 }}>{kpi.value}</div>
              <div style={{ fontSize: 12, color: COLORS.dim, marginTop: 4 }}>{kpi.sub}</div>
            </div>
          ))}
        </div>

        {/* Chart Toggle */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
          {[
            { key: "stacked", label: "📊 By Program" },
            { key: "total", label: "📈 Total Trend" },
            { key: "rate", label: "⚠️ Error Rate %" },
            { key: "yearanalysis", label: "📅 Year Analysis" },
            { key: "savings", label: "💰 Savings Simulator" },
            { key: "explain", label: "💡 Explanation" },
          ].map(({ key, label }) => (
            <button key={key} onClick={() => setView(key)} style={{
              background: view === key
                ? (key === "savings" ? "#14331a" : key === "explain" || key === "yearanalysis" ? "#1e3a5f" : COLORS.red)
                : COLORS.card,
              color: view === key ? "#fff" : COLORS.muted,
              border: `1px solid ${view === key
                ? (key === "savings" ? "#22c55e" : key === "explain" || key === "yearanalysis" ? "#3b82f6" : COLORS.red)
                : COLORS.border}`,
              borderRadius: 6, padding: "7px 16px", fontSize: 13, cursor: "pointer",
              fontFamily: "inherit", fontWeight: view === key ? 700 : 400,
              transition: "all 0.2s",
            }}>{label}</button>
          ))}
        </div>

        {/* Charts */}
        <div style={{
          background: COLORS.card, border: `1px solid ${COLORS.border}`,
          borderRadius: 12, padding: "28px 16px 16px", marginBottom: 32,
        }}>
          {view === "stacked" && (
            <>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: COLORS.text, margin: "0 0 20px 16px" }}>
                Improper Payments by Program ($B)
              </h2>
              <ResponsiveContainer width="100%" height={340}>
                <BarChart data={data} margin={{ left: 0, right: 16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e2d50" />
                  <XAxis dataKey="year" tick={{ fill: COLORS.dim, fontSize: 11 }} axisLine={{ stroke: COLORS.border }} />
                  <YAxis tick={{ fill: COLORS.dim, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}B`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="medicaid" stackId="a" name="Medicaid" fill="#6366f1" radius={[0,0,0,0]} />
                  <Bar dataKey="medicare_adv" stackId="a" name="Medicare Advantage" fill="#00d4aa" />
                  <Bar dataKey="part_d" stackId="a" name="Part D (Drugs)" fill="#ffd23f" />
                  <Bar dataKey="medicare_ffs" stackId="a" name="Medicare FFS" fill="#ff3b5c" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
              <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 12, flexWrap: "wrap" }}>
                {[
                  { color: "#ff3b5c", label: "Medicare FFS" },
                  { color: "#ffd23f", label: "Part D (Drugs)" },
                  { color: "#00d4aa", label: "Medicare Advantage" },
                  { color: "#6366f1", label: "Medicaid" },
                ].map(({ color, label }) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: COLORS.dim }}>
                    <div style={{ width: 12, height: 12, borderRadius: 2, background: color }} />
                    {label}
                  </div>
                ))}
              </div>
            </>
          )}

          {view === "total" && (
            <>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: COLORS.text, margin: "0 0 20px 16px" }}>
                Total Improper Payments Across All Programs ($B)
              </h2>
              <ResponsiveContainer width="100%" height={340}>
                <AreaChart data={data} margin={{ left: 0, right: 16 }}>
                  <defs>
                    <linearGradient id="totalGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ff3b5c" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#ff3b5c" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e2d50" />
                  <XAxis dataKey="year" tick={{ fill: COLORS.dim, fontSize: 11 }} axisLine={{ stroke: COLORS.border }} />
                  <YAxis tick={{ fill: COLORS.dim, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}B`} domain={[60, 170]} />
                  <Tooltip content={<CustomTooltip />} />
                  <ReferenceLine y={100} stroke="#ffd23f" strokeDasharray="6 3" label={{ value: "$100B threshold", fill: "#ffd23f", fontSize: 11 }} />
                  <Area type="monotone" dataKey="total" name="Total Improper Payments" stroke="#ff3b5c" strokeWidth={3} fill="url(#totalGrad)" dot={{ r: 5, fill: "#ff3b5c", strokeWidth: 0 }} activeDot={{ r: 7 }} />
                </AreaChart>
              </ResponsiveContainer>
            </>
          )}

          {view === "rate" && (
            <>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: COLORS.text, margin: "0 0 20px 16px" }}>
                Medicare Fee-for-Service Improper Payment Rate (%)
              </h2>
              <ResponsiveContainer width="100%" height={340}>
                <LineChart data={data} margin={{ left: 0, right: 16 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e2d50" />
                  <XAxis dataKey="year" tick={{ fill: COLORS.dim, fontSize: 11 }} axisLine={{ stroke: COLORS.border }} />
                  <YAxis tick={{ fill: COLORS.dim, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} domain={[5, 14]} />
                  <Tooltip content={<RateTooltip />} />
                  <ReferenceLine y={10} stroke="#ff7b2c" strokeDasharray="6 3" label={{ value: "10% compliance threshold", fill: "#ff7b2c", fontSize: 11 }} />
                  <Line type="monotone" dataKey="rate" name="FFS Error Rate" stroke="#00d4aa" strokeWidth={3} dot={{ r: 5, fill: "#00d4aa", strokeWidth: 0 }} activeDot={{ r: 7 }} />
                </LineChart>
              </ResponsiveContainer>
              <p style={{ fontSize: 12, color: COLORS.muted, textAlign: "center", marginTop: 8 }}>
                Rate has been below the 10% compliance threshold for 8 consecutive years — but dollar losses remain high due to overall spending growth.
              </p>
            </>
          )}

          {view === "yearanalysis" && (() => {
            const totalSpent = data.reduce((s, d) => s + d.ffs_spent, 0);
            const totalFraud = data.reduce((s, d) => s + d.medicare_ffs, 0);
            const selectedYear = data[data.length - 1];
            return (
              <div style={{ padding: "8px" }}>
                <h2 style={{ fontSize: 16, fontWeight: 700, color: COLORS.text, marginBottom: 4 }}>
                  📅 Year-by-Year: Govt Spent vs Lost (FFS Only)
                </h2>
                <p style={{ fontSize: 12, color: COLORS.muted, marginBottom: 20 }}>
                  Calculated as: <span style={{ color: COLORS.yellow }}>Lost = FFS Total Spent × FFS Error Rate</span>. Shows how much of each year's Medicare FFS budget was improperly paid.
                </p>

                {/* Summary bar */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 24 }}>
                  {[
                    { label: "10-Year FFS Spending", value: `$${totalSpent.toLocaleString()}B`, color: COLORS.teal },
                    { label: "10-Year FFS Lost", value: `$${totalFraud.toFixed(1)}B`, color: COLORS.red },
                    { label: "Lost as % of Spent", value: `${((totalFraud / totalSpent) * 100).toFixed(1)}%`, color: COLORS.orange },
                  ].map(k => (
                    <div key={k.label} style={{ background: "#0a0e1a", border: `1px solid ${COLORS.border}`, borderTop: `3px solid ${k.color}`, borderRadius: 8, padding: "12px 14px" }}>
                      <div style={{ fontSize: 10, color: COLORS.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>{k.label}</div>
                      <div style={{ fontSize: 24, fontWeight: 900, color: k.color }}>{k.value}</div>
                    </div>
                  ))}
                </div>

                {/* Visual bar chart: spent vs lost */}
                <div style={{ marginBottom: 24 }}>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={data} margin={{ left: 0, right: 16, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e2d50" />
                      <XAxis dataKey="year" tick={{ fill: COLORS.dim, fontSize: 11 }} axisLine={{ stroke: COLORS.border }} />
                      <YAxis tick={{ fill: COLORS.dim, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}B`} />
                      <Tooltip content={({ active, payload, label }) => {
                        if (!active || !payload?.length) return null;
                        const row = data.find(d => d.year === label);
                        const pct = ((row.medicare_ffs / row.ffs_spent) * 100).toFixed(2);
                        return (
                          <div style={{ background: "#0f1629", border: "1px solid #1e2d50", borderRadius: 8, padding: "12px 16px", fontSize: 12 }}>
                            <p style={{ color: COLORS.yellow, fontWeight: 700, marginBottom: 8 }}>{label}</p>
                            <div style={{ color: COLORS.teal, marginBottom: 3 }}>💰 Govt Spent: <strong>${row.ffs_spent}B</strong></div>
                            <div style={{ color: COLORS.red, marginBottom: 3 }}>🚨 Lost to Fraud: <strong>${row.medicare_ffs}B</strong></div>
                            <div style={{ color: COLORS.orange, marginBottom: 3 }}>📊 Error Rate: <strong>{row.rate}%</strong></div>
                            <div style={{ color: COLORS.dim, marginTop: 6, borderTop: "1px solid #1e2d50", paddingTop: 6 }}>
                              For every <strong style={{ color: "#fff" }}>$100</strong> spent → <strong style={{ color: COLORS.red }}>${pct}</strong> lost
                            </div>
                          </div>
                        );
                      }} />
                      <Bar dataKey="ffs_spent" name="Total FFS Spent" fill="#1e3a5f" radius={[4,4,0,0]} />
                      <Bar dataKey="medicare_ffs" name="Lost (Improper)" fill="#ff3b5c" radius={[4,4,0,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                  <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: COLORS.dim }}>
                      <div style={{ width: 12, height: 12, borderRadius: 2, background: "#1e3a5f", border: "1px solid #3b82f6" }} /> Total FFS Spent
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: COLORS.dim }}>
                      <div style={{ width: 12, height: 12, borderRadius: 2, background: COLORS.red }} /> Lost to Fraud / Errors
                    </div>
                  </div>
                </div>

                {/* Detailed year rows */}
                <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: 16 }}>
                  <h3 style={{ fontSize: 13, fontWeight: 700, color: COLORS.yellow, textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>
                    Detailed Breakdown — Every $100 Spent
                  </h3>
                  {data.map((row, i) => {
                    const lostPct = ((row.medicare_ffs / row.ffs_spent) * 100).toFixed(2);
                    const savedPct = (100 - parseFloat(lostPct)).toFixed(2);
                    const barWidth = parseFloat(lostPct);
                    const isWorst = row.year === "FY2015";
                    const isBest = row.year === "FY2020";
                    return (
                      <div key={row.year} style={{
                        background: i % 2 === 0 ? "#0a0e1a" : "#0d1425",
                        border: `1px solid ${COLORS.border}`,
                        borderLeft: `3px solid ${isBest ? COLORS.teal : isWorst ? COLORS.red : COLORS.border}`,
                        borderRadius: 8, padding: "12px 16px", marginBottom: 8,
                      }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8, flexWrap: "wrap", gap: 6 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <span style={{ fontSize: 14, fontWeight: 800, color: COLORS.yellow, minWidth: 64 }}>{row.year}</span>
                            {isWorst && <span style={{ background: "#ff3b5c22", color: COLORS.red, fontSize: 10, padding: "2px 7px", borderRadius: 10, fontWeight: 700, border: "1px solid #ff3b5c55" }}>WORST YEAR</span>}
                            {isBest && <span style={{ background: "#00d4aa22", color: COLORS.teal, fontSize: 10, padding: "2px 7px", borderRadius: 10, fontWeight: 700, border: "1px solid #00d4aa55" }}>BEST YEAR</span>}
                          </div>
                          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                            <span style={{ fontSize: 12, color: COLORS.teal }}>Spent: <strong>${row.ffs_spent}B</strong></span>
                            <span style={{ fontSize: 12, color: COLORS.red }}>Lost: <strong>${row.medicare_ffs}B</strong></span>
                            <span style={{ fontSize: 12, color: COLORS.orange }}>Rate: <strong>{row.rate}%</strong></span>
                            <span style={{ fontSize: 12, color: COLORS.dim }}>Saved: <strong style={{ color: COLORS.text }}>${(row.ffs_spent - row.medicare_ffs).toFixed(1)}B</strong></span>
                          </div>
                        </div>
                        {/* Visual $100 bar */}
                        <div style={{ marginBottom: 4 }}>
                          <div style={{ fontSize: 10, color: COLORS.muted, marginBottom: 4 }}>For every $100 spent by government:</div>
                          <div style={{ height: 18, background: "#00d4aa33", borderRadius: 4, overflow: "hidden", position: "relative" }}>
                            <div style={{
                              position: "absolute", left: 0, top: 0, height: "100%",
                              width: `${barWidth}%`, background: `linear-gradient(90deg, #ff3b5c, #ff7b2c)`,
                              borderRadius: "4px 0 0 4px", minWidth: 2,
                              display: "flex", alignItems: "center", paddingLeft: 6,
                            }}>
                              {barWidth > 5 && <span style={{ fontSize: 10, color: "#fff", fontWeight: 700 }}>${lostPct} lost</span>}
                            </div>
                            <div style={{
                              position: "absolute", right: 8, top: 0, height: "100%",
                              display: "flex", alignItems: "center",
                            }}>
                              <span style={{ fontSize: 10, color: COLORS.teal, fontWeight: 700 }}>${savedPct} reached patients ✓</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div style={{ marginTop: 12, background: "#0a0e1a", border: `1px solid #ffd23f40`, borderRadius: 8, padding: "10px 14px", fontSize: 11, color: COLORS.dim, lineHeight: 1.7 }}>
                  <strong style={{ color: COLORS.yellow }}>⚠ Note:</strong> FFS spending is derived from improper payment amounts ÷ error rate. "Lost" = improper payments (fraud + errors + waste). True fraud alone is estimated at ~60% of this figure. Source: CMS CERT Annual Reports, HHS-OIG.
                </div>
              </div>
            );
          })()}

          {view === "savings" && (() => {
            const programMeta = [
              { key: "medicare_ffs",  label: "Medicare FFS",       color: "#ff3b5c", rateKey: "rate",     spendKey: "ffs_spent",      icon: "🏥" },
              { key: "medicare_adv",  label: "Medicare Advantage", color: "#00d4aa", avgRate: 5.61,       icon: "🏢" },
              { key: "part_d",        label: "Part D (Drugs)",     color: "#ffd23f", avgRate: 3.70,       icon: "💊" },
              { key: "medicaid",      label: "Medicaid",           color: "#6366f1", avgRate: 7.50,       icon: "🏗️" },
            ];
            const targets = [5, 4, 3];
            const yearRow = data.find(d => d.year === selYear);

            const getSpend = (prog, row) => {
              if (prog.spendKey) return row[prog.spendKey];
              return parseFloat((row[prog.key] / (prog.avgRate / 100)).toFixed(1));
            };
            const getCurrentRate = (prog, row) => prog.rateKey ? row[prog.rateKey] : prog.avgRate;

            return (
              <div style={{ padding: "8px" }}>
                <h2 style={{ fontSize: 16, fontWeight: 700, color: COLORS.text, marginBottom: 4 }}>
                  💰 Savings Simulator — What If Error Rates Were Lower?
                </h2>
                <p style={{ fontSize: 12, color: COLORS.muted, marginBottom: 20 }}>
                  Shows how much the government could save per program if error rates were reduced to <span style={{ color: "#22c55e" }}>5%</span>, <span style={{ color: "#86efac" }}>4%</span>, or <span style={{ color: "#bbf7d0" }}>3%</span>. Select a year and target rate below.
                </p>

                {/* Controls */}
                <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 11, color: COLORS.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>Select Year</div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {data.map(d => (
                        <button key={d.year} onClick={() => setSelYear(d.year)} style={{
                          background: selYear === d.year ? "#1a2e1a" : "#0a0e1a",
                          color: selYear === d.year ? "#22c55e" : COLORS.muted,
                          border: `1px solid ${selYear === d.year ? "#22c55e" : COLORS.border}`,
                          borderRadius: 5, padding: "5px 10px", fontSize: 11, cursor: "pointer", fontFamily: "inherit",
                        }}>{d.year}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: COLORS.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>Target Rate</div>
                    <div style={{ display: "flex", gap: 6 }}>
                      {targets.map(t => (
                        <button key={t} onClick={() => setSelTarget(t)} style={{
                          background: selTarget === t ? "#14331a" : "#0a0e1a",
                          color: selTarget === t ? "#22c55e" : COLORS.muted,
                          border: `1px solid ${selTarget === t ? "#22c55e" : COLORS.border}`,
                          borderRadius: 5, padding: "5px 14px", fontSize: 12, cursor: "pointer", fontFamily: "inherit", fontWeight: selTarget === t ? 700 : 400,
                        }}>{t}%</button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Per-program cards */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 14, marginBottom: 24 }}>
                  {programMeta.map(prog => {
                    const spent = getSpend(prog, yearRow);
                    const currentRate = getCurrentRate(prog, yearRow);
                    const currentLost = parseFloat((spent * currentRate / 100).toFixed(2));
                    const targetLost = parseFloat((spent * selTarget / 100).toFixed(2));
                    const saving = parseFloat((currentLost - targetLost).toFixed(2));
                    const savingPct = ((saving / currentLost) * 100).toFixed(1);
                    const canSave = saving > 0;
                    return (
                      <div key={prog.key} style={{
                        background: "#0a0e1a", border: `1px solid ${COLORS.border}`,
                        borderTop: `3px solid ${prog.color}`, borderRadius: 10, padding: "16px",
                      }}>
                        <div style={{ fontSize: 18, marginBottom: 4 }}>{prog.icon}</div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: prog.color, marginBottom: 10 }}>{prog.label}</div>
                        <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 3 }}>
                          Total Spent: <span style={{ color: COLORS.text, fontWeight: 600 }}>${spent}B</span>
                        </div>
                        <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 3 }}>
                          Current Rate: <span style={{ color: COLORS.red, fontWeight: 600 }}>{currentRate}%</span>
                        </div>
                        <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 3 }}>
                          Currently Lost: <span style={{ color: COLORS.red, fontWeight: 600 }}>${currentLost}B</span>
                        </div>
                        <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 3 }}>
                          At {selTarget}% Rate: <span style={{ color: "#86efac", fontWeight: 600 }}>${targetLost}B</span>
                        </div>
                        <div style={{ marginTop: 10, padding: "8px 10px", background: canSave ? "#14331a" : "#1a1a0a", borderRadius: 7, border: `1px solid ${canSave ? "#22c55e44" : "#ffd23f44"}` }}>
                          {canSave ? (
                            <>
                              <div style={{ fontSize: 11, color: "#86efac" }}>💚 Govt saves:</div>
                              <div style={{ fontSize: 22, fontWeight: 900, color: "#22c55e" }}>${saving}B</div>
                              <div style={{ fontSize: 10, color: "#86efac" }}>({savingPct}% reduction in losses)</div>
                            </>
                          ) : (
                            <>
                              <div style={{ fontSize: 11, color: COLORS.yellow }}>✅ Already below {selTarget}%</div>
                              <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.yellow }}>No additional savings needed</div>
                            </>
                          )}
                        </div>
                        {/* mini progress bar */}
                        <div style={{ marginTop: 10 }}>
                          <div style={{ fontSize: 10, color: COLORS.muted, marginBottom: 3 }}>Lost: current vs target</div>
                          <div style={{ height: 8, background: "#1e2d50", borderRadius: 4, overflow: "hidden" }}>
                            <div style={{ height: "100%", width: `${Math.min((currentLost / spent) * 100 * 5, 100)}%`, background: `linear-gradient(90deg, ${prog.color}, ${prog.color}88)`, borderRadius: 4 }} />
                          </div>
                          <div style={{ height: 8, background: "#1e2d50", borderRadius: 4, overflow: "hidden", marginTop: 3 }}>
                            <div style={{ height: "100%", width: `${Math.min((targetLost / spent) * 100 * 5, 100)}%`, background: "linear-gradient(90deg, #22c55e, #22c55e88)", borderRadius: 4 }} />
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: COLORS.muted, marginTop: 2 }}>
                            <span style={{ color: prog.color }}>■ Current</span><span style={{ color: "#22c55e" }}>■ At {selTarget}%</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Total savings summary for selected year + target */}
                {(() => {
                  const totalCurrentLost = programMeta.reduce((sum, prog) => {
                    const spent = getSpend(prog, yearRow);
                    const rate = getCurrentRate(prog, yearRow);
                    return sum + spent * rate / 100;
                  }, 0);
                  const totalTargetLost = programMeta.reduce((sum, prog) => {
                    const spent = getSpend(prog, yearRow);
                    return sum + spent * selTarget / 100;
                  }, 0);
                  const totalSaving = Math.max(totalCurrentLost - totalTargetLost, 0);
                  return (
                    <div style={{ background: "#0d2818", border: "1px solid #22c55e55", borderRadius: 10, padding: "18px 20px", marginBottom: 24 }}>
                      <div style={{ fontSize: 12, color: "#86efac", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
                        🏆 {selYear} — Total Savings if ALL programs hit {selTarget}%
                      </div>
                      <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "flex-end" }}>
                        <div>
                          <div style={{ fontSize: 11, color: COLORS.muted }}>Currently lost (all programs)</div>
                          <div style={{ fontSize: 26, fontWeight: 900, color: COLORS.red }}>${totalCurrentLost.toFixed(1)}B</div>
                        </div>
                        <div style={{ fontSize: 24, color: COLORS.muted, paddingBottom: 4 }}>→</div>
                        <div>
                          <div style={{ fontSize: 11, color: COLORS.muted }}>At {selTarget}% target (all programs)</div>
                          <div style={{ fontSize: 26, fontWeight: 900, color: "#86efac" }}>${totalTargetLost.toFixed(1)}B</div>
                        </div>
                        <div style={{ marginLeft: "auto", textAlign: "right" }}>
                          <div style={{ fontSize: 11, color: "#86efac" }}>Government saves</div>
                          <div style={{ fontSize: 36, fontWeight: 900, color: "#22c55e" }}>${totalSaving.toFixed(1)}B</div>
                          <div style={{ fontSize: 11, color: "#86efac" }}>in {selYear} alone</div>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* All-years comparison table for selected target */}
                <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: 16 }}>
                  <h3 style={{ fontSize: 13, fontWeight: 700, color: COLORS.yellow, textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>
                    All Years Summary — If All Programs Hit {selTarget}%
                  </h3>
                  <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                      <thead>
                        <tr style={{ background: "#0a0e1a" }}>
                          {["Year", "FFS Save", "Medicare Adv Save", "Part D Save", "Medicaid Save", "Total Save"].map(h => (
                            <th key={h} style={{ padding: "8px 12px", textAlign: "right", color: COLORS.muted, fontSize: 10, textTransform: "uppercase", letterSpacing: 0.5, borderBottom: `1px solid ${COLORS.border}` }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {data.map((row, i) => {
                          const savings = programMeta.map(prog => {
                            const spent = getSpend(prog, row);
                            const curRate = getCurrentRate(prog, row);
                            const saving = Math.max((spent * curRate / 100) - (spent * selTarget / 100), 0);
                            return saving;
                          });
                          const rowTotal = savings.reduce((a, b) => a + b, 0);
                          return (
                            <tr key={row.year} style={{ background: i % 2 === 0 ? "transparent" : "#0d1425", borderBottom: `1px solid #131c30` }}>
                              <td style={{ padding: "8px 12px", textAlign: "right", color: COLORS.yellow, fontWeight: 700 }}>{row.year}</td>
                              {savings.map((s, si) => (
                                <td key={si} style={{ padding: "8px 12px", textAlign: "right", color: s > 0 ? "#22c55e" : COLORS.muted }}>
                                  {s > 0 ? `$${s.toFixed(1)}B` : "—"}
                                </td>
                              ))}
                              <td style={{ padding: "8px 12px", textAlign: "right", fontWeight: 700, color: rowTotal > 20 ? "#22c55e" : "#86efac" }}>
                                ${rowTotal.toFixed(1)}B
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                      <tfoot>
                        <tr style={{ borderTop: `2px solid ${COLORS.border}`, background: "#0a0e1a" }}>
                          <td style={{ padding: "10px 12px", textAlign: "right", color: COLORS.yellow, fontWeight: 700 }}>10-YR TOTAL</td>
                          {programMeta.map(prog => {
                            const total = data.reduce((sum, row) => {
                              const spent = getSpend(prog, row);
                              const curRate = getCurrentRate(prog, row);
                              return sum + Math.max((spent * curRate / 100) - (spent * selTarget / 100), 0);
                            }, 0);
                            return <td key={prog.key} style={{ padding: "10px 12px", textAlign: "right", fontWeight: 700, color: "#22c55e" }}>${total.toFixed(1)}B</td>;
                          })}
                          <td style={{ padding: "10px 12px", textAlign: "right", fontWeight: 900, fontSize: 15, color: "#22c55e" }}>
                            ${programMeta.reduce((grandSum, prog) => {
                              return grandSum + data.reduce((sum, row) => {
                                const spent = getSpend(prog, row);
                                const curRate = getCurrentRate(prog, row);
                                return sum + Math.max((spent * curRate / 100) - (spent * selTarget / 100), 0);
                              }, 0);
                            }, 0).toFixed(1)}B
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>

                <div style={{ marginTop: 14, background: "#0a0e1a", border: `1px solid #22c55e30`, borderRadius: 8, padding: "10px 14px", fontSize: 11, color: COLORS.dim, lineHeight: 1.7 }}>
                  <strong style={{ color: "#86efac" }}>📌 How it's calculated:</strong> Savings = (Current Spent × Current Rate%) − (Current Spent × Target Rate%). Medicare Advantage avg rate 5.61%, Part D avg 3.70%, Medicaid avg 7.50% used where individual-year rates aren't published. Source: CMS CERT, HHS-OIG.
                </div>
              </div>
            );
          })()}

          {view === "explain" && (
            <div style={{ padding: "8px 8px 4px" }}>
              {/* Tab explanations */}
              <h2 style={{ fontSize: 16, fontWeight: 700, color: COLORS.text, marginBottom: 20 }}>
                📖 How to Read This Dashboard
              </h2>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14, marginBottom: 28 }}>
                {[
                  {
                    icon: "📊", title: "By Program", color: "#ff3b5c",
                    what: "Shows improper payments split across 4 programs as a stacked bar chart.",
                    insight: "Each color = one program. Taller bar = more money lost that year. Medicaid (purple) dominates in 2020–2021 due to COVID expansion."
                  },
                  {
                    icon: "📈", title: "Total Trend", color: "#ff7b2c",
                    what: "Shows the combined total of ALL programs per year as an area chart.",
                    insight: "The yellow dashed line = $100B warning threshold. When the red area crosses it, the government lost over $100 billion that year."
                  },
                  {
                    icon: "⚠️", title: "Error Rate %", color: "#00d4aa",
                    what: "Shows only Medicare FFS error rate (%) — not dollar amount.",
                    insight: "Rate dropped from 12.7% → 7.66%, which looks like progress. But total dollar losses stayed high because overall spending tripled."
                  },
                ].map(({ icon, title, color, what, insight }) => (
                  <div key={title} style={{
                    background: "#0a0e1a", border: `1px solid ${COLORS.border}`,
                    borderLeft: `3px solid ${color}`, borderRadius: 8, padding: "16px"
                  }}>
                    <div style={{ fontSize: 18, marginBottom: 6 }}>{icon} <span style={{ color, fontWeight: 700, fontSize: 14 }}>{title}</span></div>
                    <div style={{ fontSize: 12, color: COLORS.dim, marginBottom: 8 }}><strong style={{ color: COLORS.text }}>What it shows:</strong> {what}</div>
                    <div style={{ fontSize: 12, color: COLORS.dim }}><strong style={{ color: COLORS.yellow }}>Key insight:</strong> {insight}</div>
                  </div>
                ))}
              </div>

              {/* Medicare vs Medicaid */}
              <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: 20, marginBottom: 20 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: COLORS.yellow, marginBottom: 14, letterSpacing: 1, textTransform: "uppercase" }}>
                  Medicare vs Medicaid — What's the Difference?
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {[
                    {
                      name: "Medicare", color: "#ff3b5c",
                      who: "People aged 65+ and some disabled",
                      fund: "100% Federal Government",
                      parts: ["FFS (Parts A+B): Hospital & doctor visits", "Medicare Advantage (Part C): Private insurance version", "Part D: Prescription drugs"],
                      fraud: "Hospitals upcoding, fake equipment billing, risk score inflation by insurers"
                    },
                    {
                      name: "Medicaid", color: "#6366f1",
                      who: "Low-income people of ANY age",
                      fund: "Federal + State governments jointly",
                      parts: ["Covers children, pregnant women, disabled", "Each state runs its own version", "Eligibility checked differently per state"],
                      fraud: "Fake enrollees, ineligible recipients, states not verifying income properly"
                    },
                  ].map(({ name, color, who, fund, parts, fraud }) => (
                    <div key={name} style={{
                      background: "#0a0e1a", border: `1px solid ${COLORS.border}`,
                      borderTop: `3px solid ${color}`, borderRadius: 8, padding: "16px"
                    }}>
                      <div style={{ fontWeight: 800, fontSize: 15, color, marginBottom: 10 }}>{name}</div>
                      <div style={{ fontSize: 12, marginBottom: 6 }}>
                        <span style={{ color: COLORS.muted }}>👤 Who: </span>
                        <span style={{ color: COLORS.dim }}>{who}</span>
                      </div>
                      <div style={{ fontSize: 12, marginBottom: 8 }}>
                        <span style={{ color: COLORS.muted }}>💰 Funded by: </span>
                        <span style={{ color: COLORS.dim }}>{fund}</span>
                      </div>
                      <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>Covers:</div>
                      {parts.map(p => (
                        <div key={p} style={{ fontSize: 11, color: COLORS.dim, marginBottom: 3, paddingLeft: 8, borderLeft: `2px solid ${color}40` }}>• {p}</div>
                      ))}
                      <div style={{ fontSize: 11, marginTop: 10, background: "#0f1629", borderRadius: 6, padding: "8px 10px" }}>
                        <span style={{ color: COLORS.red, fontWeight: 600 }}>⚠ Common fraud: </span>
                        <span style={{ color: COLORS.dim }}>{fraud}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Medicare Advantage & Part D Deep Dive */}
              <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: 20, marginBottom: 20 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: COLORS.yellow, marginBottom: 14, letterSpacing: 1, textTransform: "uppercase" }}>
                  🏢 Medicare Advantage (Part C) — Deep Dive
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12, marginBottom: 14 }}>
                  {[
                    { icon: "🤔", title: "What is it?", color: "#00d4aa", desc: "Instead of going directly through the government (FFS), seniors can choose a PRIVATE insurance company to manage their Medicare benefits. The govt pays the insurer a fixed amount per enrollee per month." },
                    { icon: "🧑‍🤝‍🧑", title: "Who uses it?", color: "#00d4aa", desc: "Over 33 million seniors — more than half of all Medicare enrollees. Plans often include extras like dental, vision, and gym memberships that traditional Medicare doesn't cover." },
                    { icon: "💰", title: "How is it funded?", color: "#00d4aa", desc: "The federal government pays private insurers a 'capitation rate' based on how sick the patient is (called a risk score). Sicker patient = higher monthly payment from govt to insurer." },
                    { icon: "🚨", title: "Why is fraud growing?", color: "#ff3b5c", desc: "Insurers game the risk score system — they add fake or exaggerated diagnoses to patient records to make patients look sicker, triggering higher govt payments. UnitedHealth was sued for $1B+ for exactly this." },
                  ].map(({ icon, title, color, desc }) => (
                    <div key={title} style={{ background: "#0a0e1a", border: `1px solid ${COLORS.border}`, borderLeft: `3px solid ${color}`, borderRadius: 8, padding: "14px" }}>
                      <div style={{ fontSize: 18, marginBottom: 4 }}>{icon}</div>
                      <div style={{ fontSize: 12, fontWeight: 700, color, marginBottom: 6 }}>{title}</div>
                      <div style={{ fontSize: 11, color: COLORS.dim, lineHeight: 1.6 }}>{desc}</div>
                    </div>
                  ))}
                </div>
                <div style={{ background: "#001a14", border: "1px solid #00d4aa33", borderRadius: 8, padding: "12px 16px", fontSize: 12, color: COLORS.dim, lineHeight: 1.7 }}>
                  <strong style={{ color: "#00d4aa" }}>📊 In the dashboard:</strong> The teal bar in "By Program" is Medicare Advantage. Notice it keeps <strong style={{ color: COLORS.text }}>growing every year</strong> from $14B → $19B — because more seniors are enrolling and insurer fraud is increasing faster than the govt can detect it.
                </div>
              </div>

              <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: 20, marginBottom: 20 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: COLORS.yellow, marginBottom: 14, letterSpacing: 1, textTransform: "uppercase" }}>
                  💊 Part D (Prescription Drugs) — Deep Dive
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12, marginBottom: 14 }}>
                  {[
                    { icon: "🤔", title: "What is it?", color: "#ffd23f", desc: "Part D is Medicare's prescription drug program. Seniors enroll in a drug plan (run by private insurers) and Medicare subsidizes the cost of their medications. Added in 2006 — it's the newest part of Medicare." },
                    { icon: "🧑‍🤝‍🧑", title: "Who uses it?", color: "#ffd23f", desc: "About 50 million Medicare enrollees. It covers brand-name and generic drugs at pharmacies. The government negotiates prices with drug companies and pays the insurer, who pays the pharmacy." },
                    { icon: "💰", title: "How is it funded?", color: "#ffd23f", desc: "The federal government pays about 75% of drug costs. Seniors pay premiums (~$35/month avg), deductibles, and copays. Drug companies and pharmacies are paid by the insurer using govt subsidy money." },
                    { icon: "🚨", title: "Common fraud types?", color: "#ff3b5c", desc: "Pharmacies bill for drugs never dispensed. Doctors write prescriptions for drugs patients don't need. Drug switching — dispense cheap generic, bill for expensive brand. Pill mills prescribing opioids for kickbacks." },
                  ].map(({ icon, title, color, desc }) => (
                    <div key={title} style={{ background: "#0a0e1a", border: `1px solid ${COLORS.border}`, borderLeft: `3px solid ${color}`, borderRadius: 8, padding: "14px" }}>
                      <div style={{ fontSize: 18, marginBottom: 4 }}>{icon}</div>
                      <div style={{ fontSize: 12, fontWeight: 700, color, marginBottom: 6 }}>{title}</div>
                      <div style={{ fontSize: 11, color: COLORS.dim, lineHeight: 1.6 }}>{desc}</div>
                    </div>
                  ))}
                </div>

                {/* Part D real example */}
                <div style={{ background: "#1a1500", border: "1px solid #ffd23f33", borderRadius: 8, padding: "14px 16px", marginBottom: 12 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.yellow, marginBottom: 8 }}>💡 Real-World Example of Part D Fraud:</div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10 }}>
                    {[
                      { step: "Step 1", color: "#ffd23f", text: "Criminal calls senior, offers 'free cancer genetic test' or 'free back brace'" },
                      { step: "Step 2", color: "#ff7b2c", text: "Senior gives their Medicare number. Criminal finds a crooked doctor to sign prescription" },
                      { step: "Step 3", color: "#ff3b5c", text: "Pharmacy bills Medicare $8,000–$15,000 for equipment/drugs the senior never received" },
                      { step: "Step 4", color: "#ec4899", text: "Money is wired to offshore accounts. Medicare pays first, discovers fraud months later" },
                    ].map(({ step, color, text }) => (
                      <div key={step} style={{ background: "#0a0e1a", borderRadius: 6, padding: "10px 12px" }}>
                        <div style={{ fontSize: 10, fontWeight: 700, color, textTransform: "uppercase", marginBottom: 4 }}>{step}</div>
                        <div style={{ fontSize: 11, color: COLORS.dim, lineHeight: 1.5 }}>{text}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ background: "#0a0e1a", border: "1px solid #ffd23f33", borderRadius: 8, padding: "12px 16px", fontSize: 12, color: COLORS.dim, lineHeight: 1.7 }}>
                  <strong style={{ color: "#ffd23f" }}>📊 In the dashboard:</strong> Part D (yellow bar) is the <strong style={{ color: COLORS.text }}>smallest program</strong> by dollar loss (~$3.6B/year) but has one of the <strong style={{ color: COLORS.text }}>lowest error rates</strong> at 3.70% — because drug transactions are more trackable than hospital services. Still, $3.6B/year is significant.
                </div>
              </div>

              {/* Fraud Types */}
              <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: 20 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: COLORS.yellow, marginBottom: 14, letterSpacing: 1, textTransform: "uppercase" }}>
                  🔴 Types of Fraud in These Programs
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
                  {[
                    { icon: "🏥", type: "Upcoding", desc: "Bill for expensive procedure that wasn't done. E.g. routine checkup billed as complex surgery.", color: "#ff3b5c" },
                    { icon: "👻", type: "Phantom Billing", desc: "Charge for services never provided at all. E.g. 10 therapy sessions billed, only 2 happened.", color: "#ff7b2c" },
                    { icon: "✂️", type: "Unbundling", desc: "Split one procedure into multiple separate charges to inflate the total bill.", color: "#ffd23f" },
                    { icon: "💊", type: "Drug Fraud", desc: "Prescribe unnecessary drugs or dispense cheap generic while billing for expensive brand.", color: "#00d4aa" },
                    { icon: "📋", type: "Risk Score Inflation", desc: "Insurers make patients look sicker on paper to get higher government payments.", color: "#6366f1" },
                    { icon: "🪪", type: "Identity Theft", desc: "Steal a senior's Medicare number and bill for fake services without ever seeing them.", color: "#ec4899" },
                  ].map(({ icon, type, desc, color }) => (
                    <div key={type} style={{
                      background: "#0a0e1a", border: `1px solid ${COLORS.border}`,
                      borderRadius: 8, padding: "12px 14px",
                    }}>
                      <div style={{ fontSize: 18, marginBottom: 4 }}>{icon}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color, marginBottom: 4 }}>{type}</div>
                      <div style={{ fontSize: 11, color: COLORS.dim, lineHeight: 1.5 }}>{desc}</div>
                    </div>
                  ))}
                </div>

                <div style={{
                  marginTop: 16, background: "#0a0e1a", border: `1px solid #ffd23f40`,
                  borderRadius: 8, padding: "12px 16px", fontSize: 12, color: COLORS.dim, lineHeight: 1.7
                }}>
                  <strong style={{ color: COLORS.yellow }}>⚡ Bottom line:</strong> "Improper payments" in this dashboard ≠ pure fraud. They include real fraud (~$60B/yr),
                  administrative errors (wrong documentation), and waste (unnecessary but real services). The government <strong style={{ color: COLORS.text }}>pays first, investigates later</strong> — which is why fraud is so rampant and hard to recover.
                </div>
              </div>
            </div>
          )}
            <>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: COLORS.text, margin: "0 0 20px 16px" }}>
                Medicare Fee-for-Service Improper Payment Rate (%)
              </h2>
              <ResponsiveContainer width="100%" height={340}>
                <LineChart data={data} margin={{ left: 0, right: 16 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e2d50" />
                  <XAxis dataKey="year" tick={{ fill: COLORS.dim, fontSize: 11 }} axisLine={{ stroke: COLORS.border }} />
                  <YAxis tick={{ fill: COLORS.dim, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} domain={[5, 14]} />
                  <Tooltip content={<RateTooltip />} />
                  <ReferenceLine y={10} stroke="#ff7b2c" strokeDasharray="6 3" label={{ value: "10% compliance threshold", fill: "#ff7b2c", fontSize: 11 }} />
                  <Line type="monotone" dataKey="rate" name="FFS Error Rate" stroke="#00d4aa" strokeWidth={3} dot={{ r: 5, fill: "#00d4aa", strokeWidth: 0 }} activeDot={{ r: 7 }} />
                </LineChart>
              </ResponsiveContainer>
              <p style={{ fontSize: 12, color: COLORS.muted, textAlign: "center", marginTop: 8 }}>
                Rate has been below the 10% compliance threshold for 8 consecutive years — but dollar losses remain high due to overall spending growth.
              </p>
            </>
          )}
        </div>

        {/* Year-by-year table */}
        <div style={{
          background: COLORS.card, border: `1px solid ${COLORS.border}`,
          borderRadius: 12, overflow: "hidden", marginBottom: 32,
        }}>
          <div style={{ padding: "18px 24px", borderBottom: `1px solid ${COLORS.border}` }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>Year-by-Year Breakdown</h2>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#0a0e1a" }}>
                  {["Year", "Medicare FFS", "Medicare Adv.", "Part D", "Medicaid", "TOTAL", "FFS Rate"].map(h => (
                    <th key={h} style={{
                      padding: "10px 16px", textAlign: "right", color: COLORS.muted,
                      letterSpacing: 0.5, fontWeight: 600, fontSize: 11, textTransform: "uppercase",
                      borderBottom: `1px solid ${COLORS.border}`,
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((row, i) => (
                  <tr key={row.year} style={{ borderBottom: `1px solid #131c30`, background: i % 2 === 0 ? "transparent" : "#0d1425" }}>
                    <td style={{ padding: "10px 16px", textAlign: "right", color: COLORS.yellow, fontWeight: 700 }}>{row.year}</td>
                    <td style={{ padding: "10px 16px", textAlign: "right", color: COLORS.red }}>${row.medicare_ffs}B</td>
                    <td style={{ padding: "10px 16px", textAlign: "right", color: COLORS.teal }}>${row.medicare_adv}B</td>
                    <td style={{ padding: "10px 16px", textAlign: "right", color: COLORS.yellow }}>${row.part_d}B</td>
                    <td style={{ padding: "10px 16px", textAlign: "right", color: "#6366f1" }}>${row.medicaid}B</td>
                    <td style={{ padding: "10px 16px", textAlign: "right", fontWeight: 700, color: row.total > 130 ? COLORS.red : COLORS.text }}>
                      ${row.total}B
                    </td>
                    <td style={{ padding: "10px 16px", textAlign: "right", color: row.rate > 10 ? COLORS.orange : COLORS.dim }}>
                      {row.rate}%
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr style={{ borderTop: `2px solid ${COLORS.border}`, background: "#0a0e1a" }}>
                  <td style={{ padding: "12px 16px", textAlign: "right", color: COLORS.yellow, fontWeight: 700 }}>TOTAL</td>
                  <td style={{ padding: "12px 16px", textAlign: "right", color: COLORS.red, fontWeight: 700 }}>
                    ${data.reduce((s, d) => s + d.medicare_ffs, 0).toFixed(1)}B
                  </td>
                  <td style={{ padding: "12px 16px", textAlign: "right", color: COLORS.teal, fontWeight: 700 }}>
                    ${data.reduce((s, d) => s + d.medicare_adv, 0).toFixed(1)}B
                  </td>
                  <td style={{ padding: "12px 16px", textAlign: "right", color: COLORS.yellow, fontWeight: 700 }}>
                    ${data.reduce((s, d) => s + d.part_d, 0).toFixed(1)}B
                  </td>
                  <td style={{ padding: "12px 16px", textAlign: "right", color: "#6366f1", fontWeight: 700 }}>
                    ${data.reduce((s, d) => s + d.medicaid, 0).toFixed(1)}B
                  </td>
                  <td style={{ padding: "12px 16px", textAlign: "right", color: COLORS.red, fontWeight: 900, fontSize: 15 }}>
                    ${totalLost}B
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Notes */}
        <div style={{ fontSize: 11, color: COLORS.muted, lineHeight: 1.7, borderTop: `1px solid ${COLORS.border}`, paddingTop: 16 }}>
          <strong style={{ color: COLORS.dim }}>⚠ Important Notes:</strong> "Improper payments" ≠ pure fraud. They include overpayments, underpayments, and documentation errors.
          Estimated true fraud is ~$60B/year. Medicaid figures fluctuate significantly based on whether CMS conducted eligibility audits (suspended 2015–2018 and 2021–2024).
          FY2021 peak driven by COVID-era Medicaid expansion + suspended eligibility checks. Sources: CMS, GAO, HHS-OIG official reports.
        </div>
      </div>
    </div>
  );
}
