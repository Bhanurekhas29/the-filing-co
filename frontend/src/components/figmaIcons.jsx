// Two-tone icons redrawn from the Figma design. Navy follows the text colour, green is the accent.
const GREEN = 'var(--color-accent)'

function Art({ box, size = 34, stroke = '15', children }) {
  return (
    <svg viewBox={box} width={size} height={size} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
}

const Text = ({ x, y, children }) => (
  <text x={x} y={y} textAnchor="middle" fill="currentColor" stroke="none" fontFamily="Poppins, sans-serif" fontSize="54" fontWeight="700">{children}</text>
)

// The small stack of coins in the corner of two of the icons.
const Coins = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 16C0 -6 92 -6 92 16V82C92 104 0 104 0 82Z" fill="#fff" />
    <path d="M0 50H92V82C92 104 0 104 0 82Z" fill={GREEN} />
    <path d="M12 9C30 2 62 2 80 9" stroke={GREEN} strokeWidth="9" />
    <path d="M0 24H92" strokeWidth="11" />
  </g>
)

function TaxDocument({ size }) {
  return (
    <Art box="12 29 300 300" size={size}>
      <path d="M67 45H185L238 99V280Q238 293 225 293H67Q53 293 53 280V58Q53 45 67 45Z" />
      <path d="M185 45V99H238" />
      <Text x="142" y="168">TAX</Text>
      <path d="M85 207H161M85 244H137" />
      <Coins x={185} y={220} />
    </Art>
  )
}

function GstDocument({ size }) {
  return (
    <Art box="24 20 300 300" size={size}>
      <path d="M180 271H77Q64 271 64 258V54Q64 41 77 41H196L248 93V190" />
      <path d="M196 41V93H248" />
      <Text x="151" y="152">GST</Text>
      <path d="M94 195H165M94 233H150" />
      <circle cx="240" cy="256" r="47" fill={GREEN} stroke="none" />
      <path d="M216 258L233 275L266 241" stroke="#fff" />
    </Art>
  )
}

function CaseBag({ size }) {
  return (
    <Art box="32 17 300 300" size={size}>
      <rect x="78" y="104" width="209" height="157" rx="20" />
      <path d="M143 104V84Q143 72 155 72H209Q221 72 221 84V104M78 163H287" />
      <rect x="161" y="142" width="41" height="41" rx="5" fill={GREEN} />
    </Art>
  )
}

function CalculatorCoins({ size }) {
  const dots = [[112, 161], [152, 161], [192, 161], [112, 202], [152, 202], [112, 243], [152, 243]]
  return (
    <Art box="32 30 300 300" size={size}>
      <path d="M205 280H88Q71 280 71 263V75Q71 58 88 58H217Q234 58 234 75V205" />
      <rect x="101" y="87" width="106" height="40" rx="7" fill="#eef2f8" strokeWidth="12" />
      {dots.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="10" fill="currentColor" stroke="none" />)}
      <Coins x={204} y={210} />
    </Art>
  )
}

// The other Home icons are drawn on a 48 x 48 grid.
const Small = ({ size = 34, children }) => <Art box="0 0 48 48" size={size} stroke="2.8">{children}</Art>

// Green round tick used as a badge.
const Tick = ({ x, y, r = 7 }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 7})`}>
    <circle r="7" fill={GREEN} stroke="none" />
    <path d="M-3 .5 -.8 2.7 3.3 -1.8" stroke="#fff" strokeWidth="2" />
  </g>
)

const Buildings = ({ size }) => (
  <Small size={size}>
    <path d="M4 43H44M7 43V20H17V43M17 43V6H31V43M31 43V17H41V43" />
    <path d="M22 14H26M22 21H26" stroke={GREEN} />
    <path d="M22 28H26M22 35H26M11 27H13M11 35H13M35 25H37M35 34H37" />
  </Small>
)

const GrowthBars = ({ size }) => (
  <Small size={size}>
    <path d="M5 43V33H11V43ZM15 43V27H21V43ZM25 43V30H31V43ZM35 43V21H41V43Z" />
    <path d="M6 24 18 14 25 19 40 7M31 6H41V16" stroke={GREEN} strokeWidth="3.4" />
  </Small>
)

const ShieldTick = ({ size }) => (
  <Small size={size}>
    <path d="M24 4 41 10V23C41 34 34 41 24 45C14 41 7 34 7 23V10Z" />
    <Tick x="24" y="23" r="10" />
  </Small>
)

const Team = ({ size }) => (
  <Small size={size}>
    <circle cx="23" cy="14" r="6" />
    <circle cx="9" cy="19" r="4" />
    <circle cx="37" cy="19" r="4" />
    <path d="M13 38C13 24 33 24 33 38M2 34C2 27 8 26 13 28M46 29C44 26 38 26 33 28" />
    <Tick x="39" y="38" r="8" />
  </Small>
)

const GearTick = ({ size }) => (
  <Small size={size}>
    <path d="M19 4H27L28 9L33 11L37 8L42 14L39 18L41 22L45 24V28M34 39L31 37L28 39L27 44H19L18 39L13 37L9 40L4 33L8 30L7 27L2 26V20L7 19L9 14L6 11L12 6L16 10L18 9L19 4" />
    <circle cx="23" cy="23" r="7" />
    <Tick x="39" y="37" r="8.5" />
  </Small>
)

const HandshakeTick = ({ size }) => (
  <Small size={size}>
    <path d="M3 14 10 11 17 14 25 11 31 14 38 11 45 14M3 14 8 28 13 29M45 14 40 28 35 29M24 15 17 22C19 26 24 25 27 21L40 30C41 34 37 36 34 34M34 34C34 38 29 39 27 37M27 37C25 41 20 40 18 37L11 29" />
    <path d="M17 30 22 35 30 28" stroke={GREEN} strokeWidth="4" />
  </Small>
)

const SolidBars = ({ size }) => (
  <Small size={size}>
    <path d="M8 43V34M18 43V29M28 43V32M38 43V23" strokeWidth="6" strokeLinecap="butt" />
    <path d="M6 25 18 15 25 20 39 9M30 7H41V18" stroke={GREEN} strokeWidth="4" />
  </Small>
)

const FormPen = ({ size }) => (
  <Small size={size}>
    <path d="M27 44H9V4H28L37 13V20M28 4V13H37M15 17H24M15 25H28M15 33H23" />
    <path d="M27 35 40 22 45 27 32 40 26 41Z" fill="#fff" stroke={GREEN} />
  </Small>
)

const Advice = ({ size }) => (
  <Small size={size}>
    <path d="M24 3C32 3 37 6 37 12S32 21 24 21L19 24V20C14 19 11 16 11 12C11 6 16 3 24 3Z" />
    <path d="M18 12H18.1M24 12H24.1M30 12H30.1" strokeWidth="3.4" />
    <g fill="currentColor" stroke="none">
      <circle cx="12" cy="31" r="5" />
      <circle cx="36" cy="31" r="5" />
      <path d="M3 46C3 35 21 35 21 46ZM27 46C27 35 45 35 45 46Z" />
    </g>
  </Small>
)

const DocumentTick = ({ size }) => (
  <Small size={size}>
    <path d="M27 44H8V4H29L39 14V26M29 4V14H39M15 17H25M15 25H31M15 33H24" />
    <Tick x="36" y="37" r="9" />
  </Small>
)

const LaptopTick = ({ size }) => (
  <Small size={size}>
    <path d="M8 36V9H40V36M2 37H46L42 42H6Z" />
    <Tick x="24" y="22" r="9" />
  </Small>
)

export const figmaIcons = {
  taxdoc: TaxDocument, gstdoc: GstDocument, casebag: CaseBag, calccoins: CalculatorCoins,
  buildings: Buildings, growth: GrowthBars, shieldtick: ShieldTick,
  team: Team, geartick: GearTick, shaketick: HandshakeTick, solidbars: SolidBars,
  formpen: FormPen, advice: Advice, doctick: DocumentTick, laptoptick: LaptopTick,
}
export const figmaIconNames = {
  taxdoc: 'Tax form with coins (design)', gstdoc: 'GST form with tick (design)', casebag: 'Briefcase (design)', calccoins: 'Calculator with coins (design)',
  buildings: 'Buildings (design)', growth: 'Growth bars (design)', shieldtick: 'Shield with tick (design)',
  team: 'Team with tick (design)', geartick: 'Gear with tick (design)', shaketick: 'Handshake (design)', solidbars: 'Solid bars (design)',
  formpen: 'Form with pen (design)', advice: 'People talking (design)', doctick: 'Document with tick (design)', laptoptick: 'Laptop with tick (design)',
}
