export function DashboardMockup() {
  return (
    <div className="relative w-full">
      <svg
        viewBox="0 0 720 460"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-2xl"
        aria-label="SmartSociety management dashboard preview"
        role="img"
      >
        {/* Window frame */}
        <rect width="720" height="460" rx="12" fill="#0D1E38" />

        {/* Title bar */}
        <rect width="720" height="42" rx="12" fill="#162236" />
        <rect y="30" width="720" height="12" fill="#162236" />

        {/* Traffic lights */}
        <circle cx="22" cy="21" r="5.5" fill="#FF5F57" />
        <circle cx="40" cy="21" r="5.5" fill="#FFBD2E" />
        <circle cx="58" cy="21" r="5.5" fill="#28C840" />

        {/* URL bar */}
        <rect x="76" y="12" width="420" height="18" rx="9" fill="#0A1628" />
        <text x="286" y="24" textAnchor="middle" fill="#4A5568" fontSize="9" fontFamily="monospace">
          app.smartsociety.pk/dashboard
        </text>

        {/* Sidebar */}
        <rect x="0" y="42" width="168" height="418" fill="#0D1E38" />

        {/* Sidebar logo area */}
        <rect x="0" y="42" width="168" height="48" fill="#162236" />
        <circle cx="24" cy="66" r="10" fill="#0FB8C9" fillOpacity="0.2" />
        <text x="24" y="70" textAnchor="middle" fill="#0FB8C9" fontSize="10" fontWeight="bold">SS</text>
        <text x="40" y="70" fill="#FFFFFF" fontSize="11" fontWeight="bold">SmartSociety</text>

        {/* Sidebar nav items */}
        <rect x="8" y="100" width="152" height="30" rx="6" fill="#0FB8C9" fillOpacity="0.15" />
        <rect x="20" y="112" width="8" height="8" rx="2" fill="#0FB8C9" />
        <text x="36" y="120" fill="#0FB8C9" fontSize="11">Dashboard</text>

        {[
          ['Billing', 140],
          ['Residents', 172],
          ['Security', 204],
          ['Complaints', 236],
          ['Marketplace', 268],
          ['Reports', 300],
          ['Settings', 332],
        ].map(([label, y]) => (
          <g key={label as string}>
            <rect x="20" y={(y as number) - 8} width="8" height="8" rx="2" fill="#4A5568" />
            <text x="36" y={y as number} fill="#4A5568" fontSize="11">{label}</text>
          </g>
        ))}

        {/* Avatar at bottom of sidebar */}
        <circle cx="24" cy="430" r="14" fill="#162236" />
        <text x="24" y="434" textAnchor="middle" fill="#0FB8C9" fontSize="10">KA</text>
        <text x="46" y="428" fill="#FFFFFF" fontSize="9" fontWeight="600">Khalid Ahmad</text>
        <text x="46" y="440" fill="#4A5568" fontSize="8">Society Manager</text>

        {/* Main content */}
        <rect x="168" y="42" width="552" height="418" fill="#0A1628" />

        {/* Page header */}
        <text x="186" y="74" fill="#FFFFFF" fontSize="14" fontWeight="bold">Dashboard Overview</text>
        <text x="702" y="74" fill="#4A5568" fontSize="9" textAnchor="end">W.E.C.H.S Multan · June 2026</text>

        {/* Stat cards row */}
        {/* Card 1 */}
        <rect x="186" y="86" width="120" height="66" rx="8" fill="#0D1E38" />
        <text x="200" y="105" fill="#4A5568" fontSize="8">Total Residents</text>
        <text x="200" y="128" fill="#FFFFFF" fontSize="18" fontWeight="bold">12,450</text>
        <text x="200" y="143" fill="#0FB8C9" fontSize="8">↑ 3.2% this month</text>

        {/* Card 2 */}
        <rect x="316" y="86" width="120" height="66" rx="8" fill="#0D1E38" />
        <text x="330" y="105" fill="#4A5568" fontSize="8">Bills Issued</text>
        <text x="330" y="128" fill="#FFFFFF" fontSize="18" fontWeight="bold">3,890</text>
        <text x="330" y="143" fill="#4A5568" fontSize="8">June cycle</text>

        {/* Card 3 */}
        <rect x="446" y="86" width="120" height="66" rx="8" fill="#0D1E38" />
        <text x="460" y="105" fill="#4A5568" fontSize="8">Collection Rate</text>
        <text x="460" y="128" fill="#0FB8C9" fontSize="18" fontWeight="bold">84%</text>
        <text x="460" y="143" fill="#0FB8C9" fontSize="8">↑ from 60% baseline</text>

        {/* Card 4 */}
        <rect x="576" y="86" width="116" height="66" rx="8" fill="#0D1E38" />
        <text x="590" y="105" fill="#4A5568" fontSize="8">Open Complaints</text>
        <text x="590" y="128" fill="#FFFFFF" fontSize="18" fontWeight="bold">23</text>
        <text x="590" y="143" fill="#F0A500" fontSize="8">Avg 48hr resolve</text>

        {/* Bar chart */}
        <rect x="186" y="164" width="296" height="156" rx="8" fill="#0D1E38" />
        <text x="202" y="183" fill="#FFFFFF" fontSize="10" fontWeight="bold">Monthly Collection (Rs. Lakh)</text>

        {/* Chart bars - growing trend */}
        {[
          ['Jan', 202, 72, 0.4],
          ['Feb', 250, 84, 0.5],
          ['Mar', 298, 96, 0.6],
          ['Apr', 346, 108, 0.7],
          ['May', 394, 116, 0.85],
          ['Jun', 442, 124, 1.0],
        ].map(([month, x, h, opacity]) => (
          <g key={month as string}>
            <rect
              x={x as number}
              y={305 - (h as number)}
              width="28"
              height={h as number}
              rx="3"
              fill="#0FB8C9"
              fillOpacity={opacity as number}
            />
            <text
              x={(x as number) + 14}
              y="318"
              textAnchor="middle"
              fill={opacity === 1 ? '#0FB8C9' : '#4A5568'}
              fontSize="8"
            >
              {month}
            </text>
          </g>
        ))}
        <line x1="196" y1="308" x2="476" y2="308" stroke="#162236" strokeWidth="1" />

        {/* Activity list */}
        <rect x="492" y="164" width="200" height="156" rx="8" fill="#0D1E38" />
        <text x="508" y="183" fill="#FFFFFF" fontSize="10" fontWeight="bold">Recent Activity</text>
        <line x1="500" y1="190" x2="684" y2="190" stroke="#162236" strokeWidth="1" />

        {[
          ['#0FB8C9', 'Payment received', 'Unit 204B · Rs. 4,500', 210],
          ['#F0A500', 'Complaint raised', 'Water leak · Block C', 240],
          ['#0FB8C9', 'Visitor pass issued', 'Gate 1 · Unit 108A', 270],
          ['#276749', 'Bill dispatched', '3,890 invoices · June', 300],
        ].map(([color, title, sub, y]) => (
          <g key={title as string}>
            <circle cx="512" cy={(y as number) - 4} r="4" fill={color as string} />
            <text x="522" y={y as number} fill="#FFFFFF" fontSize="9">{title}</text>
            <text x="522" y={(y as number) + 11} fill="#4A5568" fontSize="8">{sub}</text>
          </g>
        ))}

        {/* Collection by block */}
        <rect x="186" y="330" width="406" height="108" rx="8" fill="#0D1E38" />
        <text x="202" y="350" fill="#FFFFFF" fontSize="10" fontWeight="bold">Collection by Block</text>

        {[
          ['Block A', 360, 89],
          ['Block B', 320, 78],
          ['Block C', 344, 85],
        ].map(([block, filled, pct], i) => (
          <g key={block as string}>
            <text x="202" y={376 + i * 26} fill="#4A5568" fontSize="9">{block}</text>
            <rect x="248" y={365 + i * 26} width="320" height="8" rx="4" fill="#162236" />
            <rect x="248" y={365 + i * 26} width={filled as number} height="8" rx="4" fill="#0FB8C9" />
            <text x="576" y={376 + i * 26} fill="#0FB8C9" fontSize="9" textAnchor="end">{pct}%</text>
          </g>
        ))}

        {/* Donut ring placeholder */}
        <rect x="602" y="330" width="90" height="108" rx="8" fill="#0D1E38" />
        <circle cx="647" cy="372" r="24" fill="none" stroke="#162236" strokeWidth="10" />
        <circle cx="647" cy="372" r="24" fill="none" stroke="#0FB8C9" strokeWidth="10"
          strokeDasharray="120 31" strokeDashoffset="31" strokeLinecap="round" />
        <text x="647" y="376" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">84%</text>
        <text x="647" y="416" textAnchor="middle" fill="#4A5568" fontSize="8">Collected</text>
      </svg>
    </div>
  )
}
