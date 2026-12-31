import pruser from '../assets/pricing/user.png'
import prgem from '../assets/pricing/gem.png'
import prdoc from '../assets/pricing/doc.png'
import prfolder from '../assets/pricing/folder.png'
import prheadset from '../assets/pricing/headset.png'
import prbook from '../assets/pricing/book.png'
import prpie from '../assets/pricing/pie.png'
import prbriefcase from '../assets/pricing/briefcase.png'
import prbank from '../assets/pricing/bank.png'
import prbolt from '../assets/pricing/bolt.png'
import prtaxdoc from '../assets/pricing/taxdoc.png'
import prreceipt from '../assets/pricing/receipt.png'
import prcalc from '../assets/pricing/calc.png'
import prbuilding from '../assets/pricing/building.png'
import prtrend from '../assets/pricing/trend.png'
import prshield from '../assets/pricing/shield.png'
import svctaxation1 from '../assets/services/taxation-1.png'
import svctaxation2 from '../assets/services/taxation-2.png'
import svctaxation3 from '../assets/services/taxation-3.png'
import svctaxation4 from '../assets/services/taxation-4.png'
import svcgst1 from '../assets/services/gst-1.png'
import svcgst2 from '../assets/services/gst-2.png'
import svcgst3 from '../assets/services/gst-3.png'
import svcgst4 from '../assets/services/gst-4.png'
import svcaccounting1 from '../assets/services/accounting-1.png'
import svcaccounting2 from '../assets/services/accounting-2.png'
import svcaccounting3 from '../assets/services/accounting-3.png'
import svcaccounting4 from '../assets/services/accounting-4.png'
import svcregistration1 from '../assets/services/registration-1.png'
import svcregistration2 from '../assets/services/registration-2.png'
import svcregistration3 from '../assets/services/registration-3.png'
import svcregistration4 from '../assets/services/registration-4.png'
import svcfinancial1 from '../assets/services/financial-1.png'
import svcfinancial2 from '../assets/services/financial-2.png'
import svcfinancial3 from '../assets/services/financial-3.png'
import svcfinancial4 from '../assets/services/financial-4.png'
import svccompliance1 from '../assets/services/compliance-1.png'
import svccompliance2 from '../assets/services/compliance-2.png'
import svccompliance3 from '../assets/services/compliance-3.png'
import svccompliance4 from '../assets/services/compliance-4.png'
import integrityArt from '../assets/values/integrity.png'
import transparencyArt from '../assets/values/transparency.png'
import accuracyArt from '../assets/values/accuracy.png'
import commitmentArt from '../assets/values/commitment.png'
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

// The four "Why" icons are traced from screenshots of the design, so each uses the screenshot's own coordinates.
const Traced = ({ box, size = 34, children }) => <Art box={box} size={size} stroke="22">{children}</Art>

// The tick badge sits on a white ring that separates it from the lines behind.
const Badge = ({ x, y }) => (
  <>
    <circle cx={x} cy={y} r="56" fill="#fff" stroke="none" />
    <Tick x={x} y={y} r={42} />
  </>
)

const Team = ({ size }) => (
  <Traced box="226 230 260 260" size={size}>
    <circle cx="355" cy="293" r="32" />
    <circle cx="281" cy="316" r="25" />
    <circle cx="430" cy="317" r="24" />
    <path d="M297 410C297 376 320 350 354 350C379 350 396 362 405 378M238 410C240 383 258 367 285 367" />
    <Badge x={437} y={425} />
  </Traced>
)

const GearTick = ({ size }) => (
  <Traced box="1538 174 260 260" size={size}>
    <path d="M1655 198 1674 224 1706 221 1711 253 1741 273 1724 302 1739 334 1711 351 1706 385 1673 383 1655 409 1637 383 1602 385 1599 352 1569 333 1585 302 1569 273 1598 254 1601 221 1636 224Z" />
    <circle cx="1655" cy="303" r="33" />
    <Badge x={1729} y={366} />
  </Traced>
)

const HandshakeTick = ({ size }) => (
  <Traced box="908 185 260 260" size={size}>
    <path d="M920 297 972 244 1022 277 1070 243 1155 313 1113 365 1035 309M1093 345 1054 382Q1034 394 1013 379L962 328" />
    <path d="M1022 320 988 356M1046 345 1015 378" stroke={GREEN} />
  </Traced>
)

const SolidBars = ({ size }) => (
  <Traced box="2124 192 260 260" size={size}>
    <g fill="currentColor" stroke="none">
      {[[2160, 365], [2209, 333], [2258, 308], [2307, 275]].map(([x, y]) => <rect key={x} x={x} y={y} width="31" height={431 - y} rx="7" />)}
    </g>
    <path d="M2160 315 2228 267 2273 287 2346 224M2307 224H2346V263" stroke={GREEN} />
  </Traced>
)

// The four "How We Work" icons, traced from screenshots of the design in the same way.
const Step = ({ box, size = 34, children }) => <Art box={box} size={size} stroke="30">{children}</Art>

const FormPen = ({ size }) => (
  <Step box="56 102 520 520" size={size}>
    <path d="M122 148Q122 128 142 128H336L430 222V580Q430 596 412 596H140Q122 596 122 578Z" fill="#fff" />
    <path d="M333 130V228H428" />
    <path d="M175 298H305M175 383H290M175 468H263" strokeWidth="24" />
    <path d="M304 552 320 493 472 342 518 385 364 537Z" fill={GREEN} strokeWidth="24" />
  </Step>
)

const Advice = ({ size }) => (
  <Step box="662 4 520 520" size={size}>
    <ellipse cx="922" cy="143" rx="126" ry="87" fill="#fff" />
    <g fill="currentColor" stroke="none">
      {[872, 922, 972].map(x => <circle key={x} cx={x} cy="143" r="17" />)}
      <circle cx="779" cy="312" r="49" />
      <circle cx="1062" cy="312" r="49" />
      <path d="M697 480C697 354 867 354 867 480ZM978 480C978 354 1148 354 1148 480Z" />
    </g>
  </Step>
)

const DocumentTick = ({ size }) => (
  <Step box="1368 70 520 520" size={size}>
    <path d="M1426 105Q1426 87 1446 87H1640L1736 186V538Q1736 555 1718 555H1444Q1426 555 1426 537Z" fill="#fff" />
    <path d="M1638 90V186H1734" />
    <path d="M1482 257H1608M1482 342H1608M1482 427H1553" />
    <circle cx="1736" cy="470" r="115" fill="#fff" stroke="none" />
    <Tick x={1736} y={470} r={92} />
  </Step>
)

const LaptopTick = ({ size }) => (
  <Step box="1965 88 520 520" size={size}>
    <rect x="2028" y="186" width="397" height="282" rx="26" fill="#fff" />
    <path d="M1972 484H2478L2455 522H1998Z" fill="currentColor" stroke="none" />
    <Tick x={2225} y={327} r={85} />
  </Step>
)

// The "Our Purpose" mark on About Us.
const PurposeMark = ({ size }) => (
  <Art box="0 0 48 48" size={size} stroke="4.5">
    <rect x="3" y="3" width="42" height="42" rx="10" />
    <circle cx="24" cy="24" r="11" />
    <circle cx="24" cy="24" r="5" fill="currentColor" stroke="none" />
  </Art>
)

// Core Values artworks, used as supplied from the design. Their background matches the card colour.
const picture = src => () => <img src={src} alt="" loading="lazy" />

// Our Services card icons, cut from the design. See-through around the edges, so they sit on either card colour.
const card = src => () => <img className="card-art" src={src} alt="" loading="lazy" />
const cardArt = { svctaxation1, svctaxation2, svctaxation3, svctaxation4, svcgst1, svcgst2, svcgst3, svcgst4, svcaccounting1, svcaccounting2, svcaccounting3, svcaccounting4, svcregistration1, svcregistration2, svcregistration3, svcregistration4, svcfinancial1, svcfinancial2, svcfinancial3, svcfinancial4, svccompliance1, svccompliance2, svccompliance3, svccompliance4 }

// Pricing icons, cut from the design. Each picture is used as a stencil, so the icon takes the text colour.
const stencil = src => ({ size = 34 }) => <span className="stencil" aria-hidden="true" style={{ display: 'inline-block', flex: 'none', width: size, height: size, background: 'currentColor', mask: `url("${src}") center / contain no-repeat` }} />
const pricingArt = { pruser, prgem, prdoc, prfolder, prheadset, prbook, prpie, prbriefcase, prbank, prbolt, prtaxdoc, prreceipt, prcalc, prbuilding, prtrend, prshield }

export const figmaIcons = {
  ...Object.fromEntries(Object.entries(pricingArt).map(([key, src]) => [key, stencil(src)])),
  ...Object.fromEntries(Object.entries(cardArt).map(([key, src]) => [key, card(src)])),
  taxdoc: TaxDocument, gstdoc: GstDocument, casebag: CaseBag, calccoins: CalculatorCoins,
  buildings: Buildings, growth: GrowthBars, shieldtick: ShieldTick,
  team: Team, geartick: GearTick, shaketick: HandshakeTick, solidbars: SolidBars,
  formpen: FormPen, advice: Advice, doctick: DocumentTick, laptoptick: LaptopTick, purposemark: PurposeMark,
  artintegrity: picture(integrityArt), arttransparency: picture(transparencyArt), artaccuracy: picture(accuracyArt), artcommitment: picture(commitmentArt),
}
export const figmaIconNames = {
  ...Object.fromEntries(Object.keys(pricingArt).map(key => [key, `Pricing: ${key.slice(2)} (design)`])),
  ...Object.fromEntries(Object.keys(cardArt).map(key => [key, `Services card: ${key.slice(3, -1)} ${key.slice(-1)} (design)`])),
  taxdoc: 'Tax form with coins (design)', gstdoc: 'GST form with tick (design)', casebag: 'Briefcase (design)', calccoins: 'Calculator with coins (design)',
  buildings: 'Buildings (design)', growth: 'Growth bars (design)', shieldtick: 'Shield with tick (design)',
  team: 'Team with tick (design)', geartick: 'Gear with tick (design)', shaketick: 'Handshake (design)', solidbars: 'Solid bars (design)',
  formpen: 'Form with pen (design)', advice: 'People talking (design)', doctick: 'Document with tick (design)', laptoptick: 'Laptop with tick (design)', purposemark: 'Purpose mark (design)',
  artintegrity: 'Integrity artwork (design)', arttransparency: 'Transparency artwork (design)', artaccuracy: 'Accuracy artwork (design)', artcommitment: 'Commitment artwork (design)',
}
