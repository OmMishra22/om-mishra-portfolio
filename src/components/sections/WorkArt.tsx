// Decorative illustrations use the card's hover and focus states.
export function PaymentArt() {
  return (
    <svg className="work-art" viewBox="0 0 240 210" fill="none" aria-hidden>
      <defs>
        <linearGradient id="plastic" x2=".8" y2="1">
          <stop stopColor="#57ffe2"/><stop offset=".45" stopColor="#0f9cad"/><stop offset="1" stopColor="#083c71"/>
        </linearGradient>
        <linearGradient id="back-card" x2=".3" y2="1">
          <stop stopColor="#3992ff"/><stop offset=".6" stopColor="#093275"/><stop offset="1" stopColor="#06152b"/>
        </linearGradient>
        <clipPath id="plastic-edge"><rect width="164" height="104" rx="12"/></clipPath>
      </defs>
      <g transform="translate(60 25) rotate(13) skewX(-8)">
        <rect width="164" height="104" rx="12" fill="url(#back-card)" stroke="#67bbff" />
        <path d="M1 16h162v20H1z" fill="#0a255a"/>
      </g>
      <g transform="translate(9 78) rotate(-16) skewX(6)">
        <rect y="4" width="164" height="104" rx="12" fill="#084573" stroke="#2acddd"/>
        <rect width="164" height="104" rx="12" fill="url(#plastic)" stroke="#8cffff"/>
        <g clipPath="url(#plastic-edge)" opacity=".38" stroke="#97fff9" strokeWidth=".75">
          {Array.from({length:28},(_,i)=><ellipse key={i} cx="90" cy="130" rx={54+i*4} ry={55+i*2} transform={`rotate(${i*2} 90 130)`} />)}
        </g>
        <g transform="translate(16 21)">
          <rect width="25" height="19" rx="4" fill="#d4ffef"/>
          <path d="M0 6h8l3 -6M0 13h8l3 6M8 6v7M25 6h-8l-3 -6M25 13h-8l-3 6M17 6v7" stroke="#117289"/>
        </g>
        <path d="M132 18q5 5 0 10m4 -13q8 8 0 16m4 -19q11 11 0 22" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M17 67h90" stroke="#dbffff" strokeDasharray="1 6" strokeWidth="3" strokeLinecap="round"/>
        <path d="M17 85h43" stroke="#c1fffb" strokeWidth="4"/>
        <circle cx="131" cy="82" r="10" fill="#32e5ee"/><circle cx="143" cy="82" r="10" fill="white" opacity=".7"/>
      </g>
    </svg>
  )
}

export function BankArt() {
  return (
    <svg className="work-art" viewBox="0 0 240 210" aria-hidden fill="none" stroke="#bcacff" strokeLinejoin="round">
      <defs>
        <linearGradient id="stone">
          <stop stopColor="#977cff"/><stop offset=".24" stopColor="#4e41a7"/><stop offset="1" stopColor="#171747"/>
        </linearGradient>
        <linearGradient id="pediment" x2=".2" y2="1">
          <stop stopColor="#9c8afb"/><stop offset="1" stopColor="#352784"/>
        </linearGradient>
      </defs>
      <g transform="translate(25 51) skewY(-10)">
        <path d="M6 118l36 23h153l-34 -23V36H6Z" fill="#100f36"/>
        <path d="M157 37l38 20v84l-38 -19Z" fill="#231b5b"/>
        {[0,1,2,3].map(i => <g key={i} transform={`translate(${14+i*40} 37)`} fill="url(#stone)">
          <rect width="18" height="76" x="2"/>
          <path d="M6 6v66M10 6v66M14 6v66" opacity=".6"/>
          <path d="M-2 0h26v7H-2zM-2 72h26v7H-2z"/>
        </g>)}
        <path d="M-2 25 85 -16l86 41v12H-2Z" fill="url(#pediment)"/>
        <path d="M18 24 85 -7l66 31Z" fill="#221e55"/>
        <circle cx="85" cy="12" r="6" fill="url(#stone)"/>
        <path d="M85 -16l36 16 86 43v12l-36 -18V25Z" fill="url(#stone)"/>
        <path d="M-2 28h173l36 18M169 35h-170" />
        {[0,1,2].map(i=><g key={i} transform={`translate(${4-i*5} ${116+i*8})`}>
          <rect width={160+i*10} height="8" fill="url(#pediment)"/>
          <path d={`M${160+i*10} 0l36 18v8l-36 -18Z`} fill="#32246f"/>
        </g>)}
      </g>
    </svg>
  )
}
