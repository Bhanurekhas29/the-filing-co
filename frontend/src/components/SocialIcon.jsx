// Brand marks for the footer social links, chosen by the link's title.
const box = (color) => <rect x="1" y="1" width="22" height="22" rx="6" fill={color} />
const icons = {
  instagram: <>
    <defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#feda75" /><stop offset=".35" stopColor="#fa7e1e" /><stop offset=".65" stopColor="#d62976" /><stop offset="1" stopColor="#4f5bd5" /></linearGradient></defs>
    {box('url(#ig)')}
    <g fill="none" stroke="#fff" strokeWidth="1.8"><rect x="5.5" y="5.5" width="13" height="13" rx="4" /><circle cx="12" cy="12" r="3.2" /></g>
    <circle cx="16" cy="8" r="1.1" fill="#fff" />
  </>,
  facebook: <><circle cx="12" cy="12" r="11" fill="#1877f2" /><path fill="#fff" d="M13.4 23v-8.2h2.7l.4-3.2h-3.1V9.6c0-.9.3-1.6 1.6-1.6h1.7V5.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V23z" /></>,
  youtube: <><rect x="1" y="4.5" width="22" height="15" rx="4" fill="#f00" /><path fill="#fff" d="M10 8.5v7l6-3.5z" /></>,
  linkedin: <>{box('#0a66c2')}<path fill="#fff" d="M5.5 9.5h2.8V18H5.5zM6.9 5.6a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2M10.2 9.5h2.7v1.2c.4-.7 1.3-1.4 2.7-1.4 2.9 0 3.4 1.9 3.4 4.3V18h-2.8v-3.9c0-.9 0-2.1-1.3-2.1s-1.5 1-1.5 2V18h-2.8z" /></>,
  twitter: <>{box('#000')}<path fill="#fff" d="M5 5h4.3l3.4 4.8L16.800 5h1.9l-5.1 5.900L19.500 19h-4.300l-3.700-5.200L7 19H5.100l5.500-6.3zm2.800 1.3 8.200 11.400h1.200L9.000 6.300z" /></>,
  google: <>{box('#4285f4')}<path fill="none" stroke="#fff" strokeWidth="2.200" d="M16.5 8.3A6 6 0 1 0 18 12h-5.500" /></>,
  other: <><circle cx="12" cy="12" r="11" fill="var(--color-primary)" /><path fill="none" stroke="#fff" strokeWidth="1.800" strokeLinecap="round" d="M10.500 13.500l3-3M9 11l-1.500 1.500a2.800 2.800 0 0 0 4 4L13 15M11 9l1.500-1.500a2.800 2.800 0 0 1 4 4L15 13" /></>,
}

export default function SocialIcon({ title }) {
  const key = Object.keys(icons).find((k) => title.toLowerCase().includes(k)) ?? 'other'
  return <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">{icons[key]}</svg>
}
