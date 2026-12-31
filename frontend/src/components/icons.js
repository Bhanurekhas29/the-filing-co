import { Briefcase, Building2, Calculator, ChartNoAxesCombined, FileCheck2, Files, Flag, ScanEye, Target, BookText, CreditCard, Landmark, PieChart, FolderOpen, CalendarCheck, ClipboardCheck, ChartLine, UserRound, Gem, Headset, Zap, FilePenLine, Handshake, LaptopMinimalCheck, MessagesSquare, ReceiptText, Settings, ShieldCheck, UsersRound } from 'lucide-react'

import { figmaIcons, figmaIconNames } from './figmaIcons'

// Icons offered in the page editors. Keys match the list in the backend.
export const icons = {
  tax: ReceiptText, gst: FileCheck2, briefcase: Briefcase, calculator: Calculator, building: Building2,
  chart: ChartNoAxesCombined, shield: ShieldCheck, users: UsersRound, settings: Settings,
  handshake: Handshake, edit: FilePenLine, message: MessagesSquare, laptop: LaptopMinimalCheck,
  target: Target, eye: ScanEye, files: Files, flag: Flag,
  book: BookText, card: CreditCard, bank: Landmark, pie: PieChart, folder: FolderOpen, calendar: CalendarCheck, clipboard: ClipboardCheck, trend: ChartLine,
  user: UserRound, gem: Gem, headset: Headset, zap: Zap, receipt: ReceiptText,
  ...figmaIcons,
}
export const iconNames = {
  tax: 'Tax document', gst: 'Checked document', briefcase: 'Briefcase', calculator: 'Calculator', building: 'Building',
  chart: 'Growth chart', shield: 'Shield', users: 'People', settings: 'Gear',
  handshake: 'Handshake', edit: 'Form and pen', message: 'Conversation', laptop: 'Laptop',
  target: 'Target', eye: 'Focus eye', files: 'Two pages', flag: 'Flag',
  book: 'Ledger book', card: 'Account card', bank: 'Bank', pie: 'Pie chart', folder: 'Folder', calendar: 'Calendar', clipboard: 'Checklist', trend: 'Line chart',
  user: 'Person', gem: 'Diamond', headset: 'Headset', zap: 'Lightning', receipt: 'Receipt',
  ...figmaIconNames,
}
