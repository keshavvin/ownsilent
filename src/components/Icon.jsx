// Lightweight inline-SVG icon set. Use <Icon name="check" className="w-5 h-5" />.
const paths = {
  check: <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />,
  arrow: <path strokeLinecap="round" d="M5 12h14M13 6l6 6-6 6" />,
  box: <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />,
  shield: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5 2a9 9 0 11-18 0 9 9 0 0118 0z" />,
  wrench: <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.4-9.4a2 2 0 112.8 2.8L12 19l-4 1 1-4 9.6-9.6z" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path strokeLinecap="round" d="M21 21l-4-4" />
    </>
  ),
  cart: <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l2 12h10l2-8H6m1 13a1 1 0 100-2 1 1 0 000 2zm9 0a1 1 0 100-2 1 1 0 000 2z" />,
  truck: <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zm10 0a2 2 0 11-4 0 2 2 0 014 0zM13 16V5H1v11M13 8h5l3 4v4h-2" />,
  bolt: <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />,
  chart: <path strokeLinecap="round" strokeLinejoin="round" d="M3 17l6-6 4 4 8-8" />,
  users: <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-1.13a4 4 0 10-4-4 4 4 0 004 4z" />,
  mail: <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l9 6 9-6M3 8v10h18V8M3 8l9-5 9 5" />,
  phone: <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h2l2 5-2 1a11 11 0 005 5l1-2 5 2v2a2 2 0 01-2 2A16 16 0 013 5z" />,
  shieldCheck: <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-4z" />,
  menu: <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />,
  close: <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />,
  support: <path strokeLinecap="round" strokeLinejoin="round" d="M18 8a6 6 0 10-12 0v4M4 13v-1a2 2 0 012-2h1v6H6a2 2 0 01-2-2v-1zm16 0v-1a2 2 0 00-2-2h-1v6h1a2 2 0 002-2v-1zM18 16v1a3 3 0 01-3 3h-3" />,
  refresh: <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5M19.4 9A8 8 0 006 5.3L4 7m16 10a8 8 0 01-13.4 1.7L4 17" />,
  tag: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0l-7-7A2 2 0 013 12.2V4a2 2 0 012-2h8.2a2 2 0 011.4.6l7 7a2 2 0 010 2.8z" />
      <circle cx="7.5" cy="7.5" r="1.3" />
    </>
  ),
  disc: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  wheel: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.4" />
      <path strokeLinecap="round" d="M12 3v5M12 16v5M3 12h5M16 12h5" />
    </>
  ),
  bulb: <path strokeLinecap="round" strokeLinejoin="round" d="M9 18h6m-5 3h4M12 2a7 7 0 00-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0012 2z" />,
  car: <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l1.5-4.5A2 2 0 018.4 7h7.2a2 2 0 011.9 1.4L19 13m-14 0h14m-14 0v4m14-4v4M7.5 17h0m9 0h0" />,
  seat: <path strokeLinecap="round" strokeLinejoin="round" d="M6 9V6a2 2 0 012-2h2a2 2 0 012 2v5m6 0a2 2 0 00-2-2h-8a2 2 0 00-2 2m0 0v3a2 2 0 002 2h7l3 3v-3a2 2 0 002-2v-3" />,
  gauge: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 15a8 8 0 1116 0" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15l3.5-3.5" />
      <circle cx="12" cy="15" r="1" />
    </>
  ),
  wind: <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h10a2 2 0 100-4M3 12h14a2 2 0 110 4M3 16h7a2 2 0 110 4" />,
  heart: <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-4.5-9.5-9A5 5 0 0112 4a5 5 0 019.5 8c-2.5 4.5-9.5 9-9.5 9z" />,
}

export default function Icon({ name, className = 'w-6 h-6', strokeWidth = 1.8 }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} viewBox="0 0 24 24">
      {paths[name]}
    </svg>
  )
}
