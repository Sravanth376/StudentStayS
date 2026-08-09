import { useState } from "react";

function AnalyticsChart({ data }) {
  const [activeBar, setActiveBar] = useState(null);
  const [activePoint, setActivePoint] = useState(null);

  if (!data || data.length === 0) return null;

  // Chart Dimensions
  const w = 500;
  const h = 200;
  const pad = 40;
  const chartW = w - pad * 2;
  const chartH = h - pad * 2;

  // 1. Data Scaling Calculations (Line Chart: Users vs Properties)
  const maxVal = Math.max(
    ...data.map((d) => Math.max(d.users, d.properties, d.bookings, 5))
  );

  const pointsUsers = data.map((d, idx) => {
    const x = pad + (idx * chartW) / (data.length - 1);
    const y = pad + chartH - (d.users / maxVal) * chartH;
    return { x, y, val: d.users, label: d.month };
  });

  const pointsProperties = data.map((d, idx) => {
    const x = pad + (idx * chartW) / (data.length - 1);
    const y = pad + chartH - (d.properties / maxVal) * chartH;
    return { x, y, val: d.properties, label: d.month };
  });

  // Construct SVG Bezier / Line coordinates
  const makePath = (pts) => pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const makeAreaPath = (pts) => {
    if (pts.length === 0) return "";
    const linePath = makePath(pts);
    return `${linePath} L${pts[pts.length - 1].x},${h - pad} L${pts[0].x},${h - pad} Z`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Chart 1: Platform Growth Line Chart */}
      <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs relative">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="font-extrabold text-gray-900 text-sm">Platform Growth Trends</h4>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">Last 6 Months Listings & Signups</p>
          </div>
          <div className="flex gap-4 text-xs font-bold">
            <span className="flex items-center gap-1.5 text-indigo-650">
              <span className="h-2.5 w-2.5 rounded-full bg-indigo-600"></span> Users
            </span>
            <span className="flex items-center gap-1.5 text-pink-600">
              <span className="h-2.5 w-2.5 rounded-full bg-pink-500"></span> Properties
            </span>
          </div>
        </div>

        <div className="h-56 relative w-full">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="gradUsers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="gradProperties" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#db2777" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#db2777" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Horizontal Gridlines */}
            {Array.from({ length: 4 }).map((_, idx) => {
              const y = pad + (idx * chartH) / 3;
              const labelVal = Math.round(maxVal - (idx * maxVal) / 3);
              return (
                <g key={idx}>
                  <line x1={pad} y1={y} x2={w - pad} y2={y} stroke="#f1f5f9" strokeDasharray="3 3" />
                  <text x={pad - 10} y={y + 4} fill="#94a3b8" fontSize="9" fontWeight="bold" textAnchor="end">
                    {labelVal}
                  </text>
                </g>
              );
            })}

            {/* X-Axis labels */}
            {data.map((d, idx) => {
              const x = pad + (idx * chartW) / (data.length - 1);
              return (
                <text key={idx} x={x} y={h - pad + 18} fill="#94a3b8" fontSize="8" fontWeight="black" textAnchor="middle">
                  {d.month.split(" ")[0]}
                </text>
              );
            })}

            {/* Area Fills */}
            <path d={makeAreaPath(pointsUsers)} fill="url(#gradUsers)" />
            <path d={makeAreaPath(pointsProperties)} fill="url(#gradProperties)" />

            {/* Line Strokes */}
            <path d={makePath(pointsUsers)} fill="none" stroke="#4f46e5" strokeWidth="2.5" strokeLinecap="round" />
            <path d={makePath(pointsProperties)} fill="none" stroke="#db2777" strokeWidth="2.5" strokeLinecap="round" />

            {/* Interaction points (Users) */}
            {pointsUsers.map((p, idx) => (
              <g key={`u-${idx}`} className="cursor-pointer" onMouseEnter={() => setActivePoint({ ...p, type: "Users" })} onMouseLeave={() => setActivePoint(null)}>
                <circle cx={p.x} cy={p.y} r="5" fill="#4f46e5" stroke="#ffffff" strokeWidth="1.5" className="transition-all hover:r-7" />
              </g>
            ))}

            {/* Interaction points (Properties) */}
            {pointsProperties.map((p, idx) => (
              <g key={`p-${idx}`} className="cursor-pointer" onMouseEnter={() => setActivePoint({ ...p, type: "Properties" })} onMouseLeave={() => setActivePoint(null)}>
                <circle cx={p.x} cy={p.y} r="5" fill="#db2777" stroke="#ffffff" strokeWidth="1.5" className="transition-all hover:r-7" />
              </g>
            ))}
          </svg>

          {/* Hover Tooltip Overlay */}
          {activePoint && (
            <div
              className="absolute bg-gray-900 text-white text-[10px] font-black rounded-lg py-1.5 px-2.5 pointer-events-none shadow-md z-10 border border-gray-800 -translate-x-1/2 -translate-y-full"
              style={{
                left: `${(activePoint.x / w) * 100}%`,
                top: `${(activePoint.y / h) * 100 - 8}%`,
              }}
            >
              <p className="text-gray-400 font-bold uppercase tracking-wider text-[8px]">{activePoint.label}</p>
              <p className="mt-0.5">{activePoint.type}: <span className="text-indigo-400 font-black">{activePoint.val}</span></p>
            </div>
          )}
        </div>
      </div>

      {/* Chart 2: Booking Applications Bar Chart */}
      <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs relative">
        <div>
          <h4 className="font-extrabold text-gray-900 text-sm">Monthly Booking Volumes</h4>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">Booking Requests Timeline</p>
        </div>

        <div className="h-56 relative w-full mt-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full overflow-visible">
            {/* Gridlines */}
            {Array.from({ length: 4 }).map((_, idx) => {
              const y = pad + (idx * chartH) / 3;
              const labelVal = Math.round(maxVal - (idx * maxVal) / 3);
              return (
                <g key={idx}>
                  <line x1={pad} y1={y} x2={w - pad} y2={y} stroke="#f1f5f9" strokeDasharray="3 3" />
                  <text x={pad - 10} y={y + 4} fill="#94a3b8" fontSize="9" fontWeight="bold" textAnchor="end">
                    {labelVal}
                  </text>
                </g>
              );
            })}

            {/* Bars */}
            {data.map((d, idx) => {
              const barCount = data.length;
              const barW = Math.min(24, chartW / barCount - 16);
              const x = pad + (idx * chartW) / barCount + (chartW / barCount - barW) / 2;
              const barH = (d.bookings / maxVal) * chartH;
              const y = pad + chartH - barH;

              return (
                <g
                  key={idx}
                  className="cursor-pointer group"
                  onMouseEnter={() => setActiveBar({ val: d.bookings, month: d.month, x: x + barW / 2, y })}
                  onMouseLeave={() => setActiveBar(null)}
                >
                  {/* Backdrop highlight */}
                  <rect
                    x={x - 4}
                    y={pad}
                    width={barW + 8}
                    height={chartH}
                    fill="transparent"
                    className="hover:fill-slate-50/50 transition-colors"
                  />
                  {/* Rounded Top Bar */}
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={barH}
                    rx="4"
                    fill="#6366f1"
                    className="group-hover:fill-indigo-650 transition-colors duration-200"
                  />
                  {/* X-axis Month names */}
                  <text x={x + barW / 2} y={h - pad + 18} fill="#94a3b8" fontSize="8" fontWeight="black" textAnchor="middle">
                    {d.month.split(" ")[0]}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Bar Tooltip Overlay */}
          {activeBar && (
            <div
              className="absolute bg-gray-900 text-white text-[10px] font-black rounded-lg py-1.5 px-2.5 pointer-events-none shadow-md z-10 border border-gray-800 -translate-x-1/2 -translate-y-full"
              style={{
                left: `${(activeBar.x / w) * 100}%`,
                top: `${(activeBar.y / h) * 100 - 8}%`,
              }}
            >
              <p className="text-gray-400 font-bold uppercase tracking-wider text-[8px]">{activeBar.month}</p>
              <p className="mt-0.5">Bookings: <span className="text-indigo-400 font-black">{activeBar.val}</span></p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AnalyticsChart;
