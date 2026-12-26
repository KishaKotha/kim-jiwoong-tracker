import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  LayoutGrid,
  List,
  Check,
  Heart,
  Folder,
  Sparkles,
  Store,
  Disc3,
  ShoppingBag,
  Star,
  Ticket,
  Layers,
  User,
  ShieldCheck,
  Upload,
  Image as ImageIcon,
  X,
  ChevronDown,
  ChevronRight,
  RotateCcw,
  Trash2,
  Plus
} from 'lucide-react';

// Helper to generate clean SVG artwork for photocard placeholders
function createCardArt(title, subtitle, colors, isBack = false) {
  const [bg1, bg2, text] = colors;
  const escapeXml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  const safeTitle = escapeXml(title);
  const safeSubtitle = escapeXml(subtitle);
  const svg = isBack
    ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${bg1}"/>
            <stop offset="100%" stop-color="${bg2}"/>
          </linearGradient>
        </defs>
        <rect width="300" height="420" rx="18" fill="url(#g)"/>
        <rect x="18" y="18" width="264" height="384" rx="12" fill="none" stroke="${text}" stroke-opacity="0.2" stroke-width="1.5" stroke-dasharray="6 6"/>
        <circle cx="150" cy="185" r="44" fill="${text}" fill-opacity="0.08"/>
        <text x="150" y="191" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="${text}" opacity="0.7">ZB1</text>
        <text x="150" y="265" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" letter-spacing="2" fill="${text}" opacity="0.7">${safeSubtitle}</text>
        <text x="150" y="290" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="10" fill="${text}" opacity="0.45">${safeTitle}</text>
      </svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${bg1}"/>
            <stop offset="100%" stop-color="${bg2}"/>
          </linearGradient>
        </defs>
        <rect width="300" height="420" rx="18" fill="url(#g)"/>
        <circle cx="150" cy="155" r="56" fill="${text}" fill-opacity="0.1"/>
        <path d="M75 330 C75 260, 225 260, 225 330" fill="${text}" fill-opacity="0.09"/>
        <rect x="24" y="346" width="252" height="48" rx="10" fill="#ffffff" fill-opacity="0.65"/>
        <text x="150" y="367" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="${text}">${safeTitle}</text>
        <text x="150" y="384" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="600" letter-spacing="1" fill="${text}" opacity="0.7">${safeSubtitle}</text>
      </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const INITIAL_CATEGORIES = [
  { id: 'albums', name: 'Albums', description: 'Official photocards included in physical album versions.' },
  { id: 'pobs', name: 'Store Benefits and Lucky Draws', description: 'Pre-order benefits and Lucky Draw events organized by store, album, or round.' },
  { id: 'special', name: 'Broadcast and Special', description: 'Broadcast, Fansign, Japan Exclusive, and other special editions.' },
  { id: 'merch-collabs', name: "Merch, Collab's and Others", description: 'Official merch, collaborations, magazines, and other releases.' },
  { id: 'fancon-tour', name: 'Fancon and Tours', description: 'Exclusive photocards from Fan Cons, concerts, and tours.' }
];

const INITIAL_STORES = [
  'Apple Music',
  'Ktown4u',
  'Soundwave',
  'Withmuu',
  'Music Art',
  'Music Plant',
  'QQ Music',
  'Starriver',
  'House Of Kpop',
  'Tower Records',
  'Yes24',
  'Music & Drama',
  'Yizhiyu',
  'Blue Dream Media',
  'Plus Chat',
  'Aladdin',
  'Everline',
  'MMT',
  'Olive Young',
  'GS25',
  '4Nologue',
  'K-Monstar',
  'Yetimall'
];

const INITIAL_ALBUMS = [
  { id: 'youth-in-the-shade', artistId: 'zb1', title: 'Youth In The Shade', era: '1st Mini Album', releaseDate: '2023-07-10', versions: ['Youth Ver.', 'Shade Ver.', 'Digipack'] },
  { id: 'melting-point', artistId: 'zb1', title: 'Melting Point', era: '2nd Mini Album', releaseDate: '2023-11-06', versions: ['Fairytale Ver.', 'Mystery Ver.', 'Loyalty Ver.'] },
  { id: 'yura-yura', artistId: 'zb1', title: 'Yura Yura', era: '1st JP Single', releaseDate: '2024-03-20', versions: ['Regular A', 'Limited B', 'Solo C'] },
  { id: 'you-had-me-at-hello', artistId: 'zb1', title: 'You Had Me At Hello', era: '3rd Mini Album', releaseDate: '2024-05-13', versions: ['Eclipse Ver.', 'Sunshower Ver.', 'Solar Ver.'] },
  { id: 'cinema-paradise', artistId: 'zb1', title: 'Cinema Paradise', era: '4th Mini Album', releaseDate: '2024-08-26', versions: ['Romance Ver.', 'SF Ver.', 'Film Ver.'] },
  { id: 'prezent', artistId: 'zb1', title: 'Prezent', era: '1st JP EP', releaseDate: '2025-01-29', versions: ['Regular A', 'Limited B', 'Solo C'] },
  { id: 'blue-paradise', artistId: 'zb1', title: 'Blue Paradise', era: '5th Mini Album', releaseDate: '2025-02-24', versions: ['Blue Ver.', 'Paradise Ver.', 'Digipack'] },
  { id: 'never-say-never', artistId: 'zb1', title: 'Never Say Never', era: 'Release', releaseDate: '2025-06-01', versions: ['Standard Ver.'] },
  { id: 'iconik', artistId: 'zb1', title: 'Iconik', era: 'Release', releaseDate: '2025-09-01', versions: ['Standard Ver.'] },
  { id: 're-flow', artistId: 'zb1', title: 'Re-Flow', era: 'Release', releaseDate: '2026-01-01', versions: ['Standard Ver.'] },
  { id: 'ascend', artistId: 'zb1', title: 'Ascend', era: 'Release', releaseDate: '2026-04-01', versions: ['Standard Ver.'] },
  { id: 'kaikilove', artistId: 'zb1', title: 'Kaikilove', era: 'Release', releaseDate: '2026-07-01', versions: ['Standard Ver.'] },
  { id: 'fine-control', artistId: 'zb1', title: 'Fine Control', era: 'Release', releaseDate: '2026-10-01', versions: ['Standard Ver.'] },
  { id: 'special', artistId: 'zb1', title: 'Special', era: 'Special', releaseDate: '2026-12-01', versions: ['Standard Ver.'] },
  // Fancon and Tours subcategories
  { id: 'fc-2023-zb1', artistId: 'zb1', title: '2023 Zerobaseone Fancon', era: 'Fancon', releaseDate: '2023-08-15', versions: ['Standard Ver.'] },
  { id: 'fc-2024-jp', artistId: 'zb1', title: '2024 Zerobaseone Fancon: In Japan', era: 'Fancon', releaseDate: '2024-03-23', versions: ['Standard Ver.'] },
  { id: 'tour-2024-timeless', artistId: 'zb1', title: '2024 Zerobaseone First Tour: Timeless World', era: 'Tour', releaseDate: '2024-09-20', versions: ['Standard Ver.'] },
  { id: 'tour-2024-timeless-jp', artistId: 'zb1', title: '2024 Zerobaseone First Tour: Timeless World In Japan', era: 'Tour', releaseDate: '2024-11-29', versions: ['Standard Ver.'] },
  { id: 'tour-timeless-cinema', artistId: 'zb1', title: 'Timeless World In Cinema', era: 'Cinema', releaseDate: '2025-03-12', versions: ['Standard Ver.'] },
  { id: 'fc-2025-blue-mansion', artistId: 'zb1', title: '2025 Zerobaseone Fancon: Blue Mansion', era: 'Fancon', releaseDate: '2025-04-18', versions: ['Standard Ver.'] },
  { id: 'tour-2025-here-now', artistId: 'zb1', title: '2025 Zerobaseone World Tour: Here & Now', era: 'Tour', releaseDate: '2025-10-03', versions: ['Standard Ver.'] },
  { id: 'tour-2025-here-now-jp', artistId: 'zb1', title: '2025 Zerobaseone World Tour: Here & Now In Japan', era: 'Tour', releaseDate: '2025-11-01', versions: ['Standard Ver.'] },
  { id: 'tour-2026-here-now-encore', artistId: 'zb1', title: '2026 Zerobaseone World Tour: Here & Now Encore', era: 'Tour', releaseDate: '2026-03-01', versions: ['Standard Ver.'] },
  // Merch, Collab's and Others subcategories
  { id: 'mc-dicon-beach-boy', artistId: 'zb1', title: 'Dicon: The Beach Boy', era: 'Merch', releaseDate: '2023-09-01', versions: ['Standard Ver.'] },
  { id: 'mc-moving-seoul', artistId: 'zb1', title: 'The Moving Seoul: Pop-Up Store', era: 'Pop-Up', releaseDate: '2023-10-01', versions: ['Standard Ver.'] },
  { id: 'mc-sg-2024', artistId: 'zb1', title: '2024 Seasons Greetings', era: 'Seasons Greetings', releaseDate: '2023-12-01', versions: ['Standard Ver.'] },
  { id: 'mc-shibuya109', artistId: 'zb1', title: 'Shibuya109 Summer: Pop-Up Store', era: 'Pop-Up', releaseDate: '2024-07-01', versions: ['Standard Ver.'] },
  { id: 'mc-line-friends', artistId: 'zb1', title: 'Line Friends: Pop-Up Store', era: 'Pop-Up', releaseDate: '2024-08-01', versions: ['Standard Ver.'] },
  { id: 'mc-sg-2025', artistId: 'zb1', title: '2025 Seasons Greetings', era: 'Seasons Greetings', releaseDate: '2024-12-01', versions: ['Standard Ver.'] },
  { id: 'mc-blue-paradise-popup', artistId: 'zb1', title: 'Blue Paradise: Pop-Up Store', era: 'Pop-Up', releaseDate: '2025-03-01', versions: ['Standard Ver.'] },
  { id: 'mc-our-blue-bakery', artistId: 'zb1', title: 'Our Blue Bakery: Pop-Up Store', era: 'Pop-Up', releaseDate: '2025-04-01', versions: ['Standard Ver.'] },
  { id: 'mc-sg-2026', artistId: 'zb1', title: '2026 Seasons Greetings', era: 'Seasons Greetings', releaseDate: '2025-12-01', versions: ['Standard Ver.'] },
  { id: 'mc-nsn-merch', artistId: 'zb1', title: 'Never Say Never Merch', era: 'Merch', releaseDate: '2025-06-15', versions: ['Standard Ver.'] },
  { id: 'mc-kcon', artistId: 'zb1', title: 'Kcon', era: 'Event', releaseDate: '2024-05-01', versions: ['Standard Ver.'] },
  { id: 'mc-ascend-merch', artistId: 'zb1', title: 'Ascend Merch', era: 'Merch', releaseDate: '2026-04-15', versions: ['Standard Ver.'] },
  { id: 'mc-sg-2027', artistId: 'zb1', title: '2027 Seasons Greetings', era: 'Seasons Greetings', releaseDate: '2026-12-01', versions: ['Standard Ver.'] },
  { id: 'mc-superstar-wakeone', artistId: 'zb1', title: 'Superstar Wakeone', era: 'Game', releaseDate: '2025-01-01', versions: ['Standard Ver.'] },
  { id: 'mc-official-merch', artistId: 'zb1', title: 'Official Merch', era: 'Merch', releaseDate: '2025-02-01', versions: ['Standard Ver.'] },
  { id: 'mc-magazines', artistId: 'zb1', title: 'Magazines', era: 'Magazine', releaseDate: '2024-01-01', versions: ['Standard Ver.'] },
  { id: 'mc-collaborations', artistId: 'zb1', title: 'Collaborations', era: 'Collab', releaseDate: '2024-06-01', versions: ['Standard Ver.'] },
  // Solo Content Albums
  { id: 'solo-noise-in-blue', artistId: 'solo', title: 'Noise In Blue', era: 'Solo Album', releaseDate: '2026-08-01', versions: ['Photobook', 'Digipack'] },
  // Solo Content - Merch, Special and Others
  { id: 'solo-mc-special-online-lives', artistId: 'solo', title: 'Special Online Lives', era: 'Special', releaseDate: '2022-01-01', versions: ['Standard Ver.'] },
  { id: 'solo-mc-pro-teen', artistId: 'solo', title: 'Pro Teen', era: 'Merch', releaseDate: '2022-06-01', versions: ['Standard Ver.'] },
  { id: 'solo-mc-kissable-lips', artistId: 'solo', title: 'Kissable Lips', era: 'Drama', releaseDate: '2022-02-03', versions: ['Standard Ver.'] },
  { id: 'solo-mc-roommates-poongduck', artistId: 'solo', title: 'Roommates Of Poongduck 304', era: 'Drama', releaseDate: '2022-10-13', versions: ['Standard Ver.'] },
  { id: 'solo-mc-membership', artistId: 'solo', title: 'Membership', era: 'Membership', releaseDate: '2025-01-01', versions: ['Standard Ver.'] },
  { id: 'solo-mc-fanmeeting-2026', artistId: 'solo', title: '2026 Fanmeeting Take 1: Unique Story', era: 'Fanmeeting', releaseDate: '2026-05-01', versions: ['Standard Ver.'] },
  { id: 'solo-mc-jiwoong-cafe', artistId: 'solo', title: 'Jiwoong Cafe - Fan Event', era: 'Fan Event', releaseDate: '2026-07-01', versions: ['Standard Ver.'] },
  { id: 'solo-mc-birthday-wishlist', artistId: 'solo', title: 'Birthday Party - Wishlist', era: 'Birthday Party', releaseDate: '2026-12-14', versions: ['Standard Ver.'] }
];

const SOLO_ALBUM_IDS = [
  'solo-noise-in-blue'
];

const SOLO_MERCH_IDS = [
  'solo-mc-special-online-lives',
  'solo-mc-pro-teen',
  'solo-mc-kissable-lips',
  'solo-mc-roommates-poongduck',
  'solo-mc-membership',
  'solo-mc-fanmeeting-2026',
  'solo-mc-jiwoong-cafe',
  'solo-mc-birthday-wishlist'
];

const BROADCAST_SPECIAL_ALBUM_IDS = [
  'youth-in-the-shade',
  'melting-point',
  'you-had-me-at-hello',
  'cinema-paradise',
  'blue-paradise',
  'never-say-never',
  'ascend',
  'special'
];

const FANCON_TOUR_ALBUM_IDS = [
  'fc-2023-zb1',
  'fc-2024-jp',
  'tour-2024-timeless',
  'tour-2024-timeless-jp',
  'tour-timeless-cinema',
  'fc-2025-blue-mansion',
  'tour-2025-here-now',
  'tour-2025-here-now-jp',
  'tour-2026-here-now-encore'
];

const MERCH_COLLABS_ALBUM_IDS = [
  'mc-dicon-beach-boy',
  'mc-moving-seoul',
  'mc-sg-2024',
  'mc-shibuya109',
  'mc-line-friends',
  'mc-sg-2025',
  'mc-blue-paradise-popup',
  'mc-our-blue-bakery',
  'mc-sg-2026',
  'mc-nsn-merch',
  'mc-kcon',
  'mc-ascend-merch',
  'mc-sg-2027',
  'mc-superstar-wakeone',
  'mc-official-merch',
  'mc-magazines',
  'mc-collaborations'
];

const INITIAL_PHOTOCARDS = [
  {
    id: 'pc-yits-1',
    name: 'Youth Version',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'youth-in-the-shade',
    era: 'YOUTH IN THE SHADE',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'YOUTH VER.', ['#FEF3C7', '#FFFBEB', '#92400E']),
    backImage: createCardArt('Kim Jiwoong', 'YOUTH IN THE SHADE', ['#FEF3C7', '#FFFBEB', '#92400E'], true)
  },
  {
    id: 'pc-yits-2',
    name: 'Youth Version',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'youth-in-the-shade',
    era: 'YOUTH IN THE SHADE',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'YOUTH VER.', ['#FEF3C7', '#FFFBEB', '#92400E']),
    backImage: createCardArt('Kim Jiwoong', 'YOUTH IN THE SHADE', ['#FEF3C7', '#FFFBEB', '#92400E'], true)
  },
  {
    id: 'pc-yits-3',
    name: 'Shade Version',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'youth-in-the-shade',
    era: 'YOUTH IN THE SHADE',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'SHADE VER.', ['#E2E8F0', '#F8FAFC', '#334155']),
    backImage: createCardArt('Kim Jiwoong', 'YOUTH IN THE SHADE', ['#E2E8F0', '#F8FAFC', '#334155'], true)
  },
  {
    id: 'pc-yits-4',
    name: 'Shade Version',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'youth-in-the-shade',
    era: 'YOUTH IN THE SHADE',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'SHADE VER.', ['#E2E8F0', '#F8FAFC', '#334155']),
    backImage: createCardArt('Kim Jiwoong', 'YOUTH IN THE SHADE', ['#E2E8F0', '#F8FAFC', '#334155'], true)
  },
  {
    id: 'pc-yits-5',
    name: 'Digipack',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'youth-in-the-shade',
    era: 'YOUTH IN THE SHADE',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'DIGIPACK VER.', ['#FDE68A', '#FFFBEB', '#78350F']),
    backImage: createCardArt('Kim Jiwoong', 'YOUTH IN THE SHADE', ['#FDE68A', '#FFFBEB', '#78350F'], true)
  },
  {
    id: 'pc-001',
    name: 'Fairytale Ver. A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'MELTING POINT • FAIRYTALE', ['#DBEAFE', '#F8FAFC', '#1E3A8A']),
    backImage: createCardArt('Kim Jiwoong', 'MELTING POINT', ['#DBEAFE', '#F8FAFC', '#1E3A8A'], true)
  },
  {
    id: 'pc-mp-2',
    name: 'Mystery Ver. B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'MYSTERY VER.', ['#E0E7FF', '#EEF2FF', '#3730A3']),
    backImage: createCardArt('Kim Jiwoong', 'MELTING POINT', ['#E0E7FF', '#EEF2FF', '#3730A3'], true)
  },
  {
    id: 'pc-mp-3',
    name: 'Loyalty Ver. C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'LOYALTY VER.', ['#F1F5F9', '#FFFFFF', '#0F172A']),
    backImage: createCardArt('Kim Jiwoong', 'MELTING POINT', ['#F1F5F9', '#FFFFFF', '#0F172A'], true)
  },
  {
    id: 'pc-mp-4',
    name: 'Fairytale Ver. D',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'FAIRYTALE VER. D', ['#DBEAFE', '#F8FAFC', '#1E3A8A']),
    backImage: createCardArt('Kim Jiwoong', 'MELTING POINT', ['#DBEAFE', '#F8FAFC', '#1E3A8A'], true)
  },
  {
    id: 'pc-mp-5',
    name: 'Mystery Ver. E',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'MYSTERY VER. E', ['#E0E7FF', '#EEF2FF', '#3730A3']),
    backImage: createCardArt('Kim Jiwoong', 'MELTING POINT', ['#E0E7FF', '#EEF2FF', '#3730A3'], true)
  },
  {
    id: 'pc-mp-6',
    name: 'Loyalty Ver. F',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'LOYALTY VER. F', ['#F1F5F9', '#FFFFFF', '#0F172A']),
    backImage: createCardArt('Kim Jiwoong', 'MELTING POINT', ['#F1F5F9', '#FFFFFF', '#0F172A'], true)
  },
  {
    id: 'pc-mp-7',
    name: 'Fairytale Ver. G',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'FAIRYTALE VER. G', ['#DBEAFE', '#F8FAFC', '#1E3A8A']),
    backImage: createCardArt('Kim Jiwoong', 'MELTING POINT', ['#DBEAFE', '#F8FAFC', '#1E3A8A'], true)
  },
  {
    id: 'pc-mp-8',
    name: 'Mystery Ver. H',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'MYSTERY VER. H', ['#E0E7FF', '#EEF2FF', '#3730A3']),
    backImage: createCardArt('Kim Jiwoong', 'MELTING POINT', ['#E0E7FF', '#EEF2FF', '#3730A3'], true)
  },
  {
    id: 'pc-mp-9',
    name: 'Loyalty Ver. I',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'LOYALTY VER. I', ['#F1F5F9', '#FFFFFF', '#0F172A']),
    backImage: createCardArt('Kim Jiwoong', 'MELTING POINT', ['#F1F5F9', '#FFFFFF', '#0F172A'], true)
  },
  {
    id: 'pc-002',
    name: 'Soundwave R2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Round 2',
    store: 'Soundwave',
    year: 2023,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'SOUNDWAVE • POB', ['#FCE7F3', '#FFF1F2', '#9D174D']),
    backImage: createCardArt('Kim Jiwoong', 'SOUNDWAVE POB', ['#FCE7F3', '#FFF1F2', '#9D174D'], true)
  },
  {
    id: 'pc-011',
    name: 'M Countdown Broadcast',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'Photobook',
    categoryId: 'special',
    subcategory: 'Broadcast',
    store: 'Mnet M Countdown',
    year: 2023,
    notes: 'Music show recording gift.',
    frontImage: createCardArt('Kim Jiwoong', 'BROADCAST', ['#E7E5E4', '#F5F5F4', '#44403C']),
    backImage: createCardArt('Kim Jiwoong', 'BROADCAST', ['#E7E5E4', '#F5F5F4', '#44403C'], true)
  },
  {
    id: 'pc-yy-1',
    name: 'Yura Yura Regular A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'yura-yura',
    era: 'YURA YURA',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'YURA YURA • A', ['#FCE7F3', '#FFF1F2', '#BE185D']),
    backImage: createCardArt('Kim Jiwoong', 'YURA YURA', ['#FCE7F3', '#FFF1F2', '#BE185D'], true)
  },
  {
    id: 'pc-yy-2',
    name: 'Yura Yura Limited B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'yura-yura',
    era: 'YURA YURA',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'YURA YURA • B', ['#FBCFE8', '#FDF2F8', '#9D174D']),
    backImage: createCardArt('Kim Jiwoong', 'YURA YURA', ['#FBCFE8', '#FDF2F8', '#9D174D'], true)
  },
  {
    id: 'pc-yy-3',
    name: 'Yura Yura Solo C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'yura-yura',
    era: 'YURA YURA',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'YURA YURA • C', ['#FFE4E6', '#FFF1F2', '#9F1239']),
    backImage: createCardArt('Kim Jiwoong', 'YURA YURA', ['#FFE4E6', '#FFF1F2', '#9F1239'], true)
  },
  {
    id: 'pc-yhmah-1',
    name: 'Eclipse Ver. A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'you-had-me-at-hello',
    era: 'YOU HAD ME AT HELLO',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'ECLIPSE VER.', ['#FEF08A', '#FEFCE8', '#854D0E']),
    backImage: createCardArt('Kim Jiwoong', 'YOU HAD ME AT HELLO', ['#FEF08A', '#FEFCE8', '#854D0E'], true)
  },
  {
    id: 'pc-yhmah-2',
    name: 'Sunshower Ver. B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'you-had-me-at-hello',
    era: 'YOU HAD ME AT HELLO',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'SUNSHOWER VER.', ['#BAE6FD', '#F0F9FF', '#075985']),
    backImage: createCardArt('Kim Jiwoong', 'YOU HAD ME AT HELLO', ['#BAE6FD', '#F0F9FF', '#075985'], true)
  },
  {
    id: 'pc-yhmah-3',
    name: 'Solar Ver. C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'you-had-me-at-hello',
    era: 'YOU HAD ME AT HELLO',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'SOLAR VER.', ['#FED7AA', '#FFF7ED', '#9A3412']),
    backImage: createCardArt('Kim Jiwoong', 'YOU HAD ME AT HELLO', ['#FED7AA', '#FFF7ED', '#9A3412'], true)
  },
  {
    id: 'pc-cp-1',
    name: 'Romance Ver. A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'cinema-paradise',
    era: 'CINEMA PARADISE',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'ROMANCE VER.', ['#DDD6FE', '#F5F3FF', '#5B21B6']),
    backImage: createCardArt('Kim Jiwoong', 'CINEMA PARADISE', ['#DDD6FE', '#F5F3FF', '#5B21B6'], true)
  },
  {
    id: 'pc-cp-2',
    name: 'SF Ver. B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'cinema-paradise',
    era: 'CINEMA PARADISE',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'SF VER.', ['#CBD5E1', '#F8FAFC', '#0F172A']),
    backImage: createCardArt('Kim Jiwoong', 'CINEMA PARADISE', ['#CBD5E1', '#F8FAFC', '#0F172A'], true)
  },
  {
    id: 'pc-cp-3',
    name: 'Film Ver. C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'cinema-paradise',
    era: 'CINEMA PARADISE',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'FILM VER.', ['#E5E7EB', '#F9FAFB', '#374151']),
    backImage: createCardArt('Kim Jiwoong', 'CINEMA PARADISE', ['#E5E7EB', '#F9FAFB', '#374151'], true)
  },
  {
    id: 'pc-pz-1',
    name: 'Prezent A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'prezent',
    era: 'PREZENT',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'PREZENT • A', ['#FECACA', '#FEF2F2', '#991B1B']),
    backImage: createCardArt('Kim Jiwoong', 'PREZENT', ['#FECACA', '#FEF2F2', '#991B1B'], true)
  },
  {
    id: 'pc-pz-2',
    name: 'Prezent B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'prezent',
    era: 'PREZENT',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'PREZENT • B', ['#BBF7D0', '#F0FDF4', '#166534']),
    backImage: createCardArt('Kim Jiwoong', 'PREZENT', ['#BBF7D0', '#F0FDF4', '#166534'], true)
  },
  {
    id: 'pc-pz-3',
    name: 'Prezent C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'prezent',
    era: 'PREZENT',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'PREZENT • C', ['#FDE68A', '#FFFBEB', '#92400E']),
    backImage: createCardArt('Kim Jiwoong', 'PREZENT', ['#FDE68A', '#FFFBEB', '#92400E'], true)
  },
  {
    id: 'pc-bp-1',
    name: 'Blue Ver. A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'blue-paradise',
    era: 'BLUE PARADISE',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'BLUE VER.', ['#BFDBFE', '#EFF6FF', '#1D4ED8']),
    backImage: createCardArt('Kim Jiwoong', 'BLUE PARADISE', ['#BFDBFE', '#EFF6FF', '#1D4ED8'], true)
  },
  {
    id: 'pc-bp-2',
    name: 'Paradise Ver. B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'blue-paradise',
    era: 'BLUE PARADISE',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'PARADISE VER.', ['#99F6E4', '#F0FDFA', '#115E59']),
    backImage: createCardArt('Kim Jiwoong', 'BLUE PARADISE', ['#99F6E4', '#F0FDFA', '#115E59'], true)
  },
  {
    id: 'pc-bp-3',
    name: 'Blue Digipack C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'blue-paradise',
    era: 'BLUE PARADISE',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'DIGIPACK VER.', ['#BAE6FD', '#F0F9FF', '#0369A1']),
    backImage: createCardArt('Kim Jiwoong', 'BLUE PARADISE', ['#BAE6FD', '#F0F9FF', '#0369A1'], true)
  },
  // Never Say Never
  {
    id: 'pc-nsn-1',
    name: 'Never Say Never Ver. A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'never-say-never',
    era: 'NEVER SAY NEVER',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER • A', ['#FECDD3', '#FFF1F2', '#9F1239']),
    backImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER', ['#FECDD3', '#FFF1F2', '#9F1239'], true)
  },
  {
    id: 'pc-nsn-2',
    name: 'Never Say Never Ver. B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'never-say-never',
    era: 'NEVER SAY NEVER',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER • B', ['#E2E8F0', '#F8FAFC', '#1E293B']),
    backImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER', ['#E2E8F0', '#F8FAFC', '#1E293B'], true)
  },
  {
    id: 'pc-nsn-3',
    name: 'Never Say Never Ver. C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'never-say-never',
    era: 'NEVER SAY NEVER',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER • C', ['#FDE68A', '#FFFBEB', '#92400E']),
    backImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER', ['#FDE68A', '#FFFBEB', '#92400E'], true)
  },
  // Iconik
  {
    id: 'pc-ico-1',
    name: 'Iconik Ver. A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'iconik',
    era: 'ICONIK',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'ICONIK • A', ['#DDD6FE', '#F5F3FF', '#5B21B6']),
    backImage: createCardArt('Kim Jiwoong', 'ICONIK', ['#DDD6FE', '#F5F3FF', '#5B21B6'], true)
  },
  {
    id: 'pc-ico-2',
    name: 'Iconik Ver. B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'iconik',
    era: 'ICONIK',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'ICONIK • B', ['#C7D2FE', '#EEF2FF', '#3730A3']),
    backImage: createCardArt('Kim Jiwoong', 'ICONIK', ['#C7D2FE', '#EEF2FF', '#3730A3'], true)
  },
  {
    id: 'pc-ico-3',
    name: 'Iconik Ver. C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'iconik',
    era: 'ICONIK',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'ICONIK • C', ['#F1F5F9', '#FFFFFF', '#0F172A']),
    backImage: createCardArt('Kim Jiwoong', 'ICONIK', ['#F1F5F9', '#FFFFFF', '#0F172A'], true)
  },
  // Re-Flow
  {
    id: 'pc-ref-1',
    name: 'Re-Flow Ver. A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 're-flow',
    era: 'RE-FLOW',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'RE-FLOW • A', ['#A7F3D0', '#ECFDF5', '#065F46']),
    backImage: createCardArt('Kim Jiwoong', 'RE-FLOW', ['#A7F3D0', '#ECFDF5', '#065F46'], true)
  },
  {
    id: 'pc-ref-2',
    name: 'Re-Flow Ver. B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 're-flow',
    era: 'RE-FLOW',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'RE-FLOW • B', ['#99F6E4', '#F0FDFA', '#115E59']),
    backImage: createCardArt('Kim Jiwoong', 'RE-FLOW', ['#99F6E4', '#F0FDFA', '#115E59'], true)
  },
  {
    id: 'pc-ref-3',
    name: 'Re-Flow Ver. C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 're-flow',
    era: 'RE-FLOW',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'RE-FLOW • C', ['#BAE6FD', '#F0F9FF', '#075985']),
    backImage: createCardArt('Kim Jiwoong', 'RE-FLOW', ['#BAE6FD', '#F0F9FF', '#075985'], true)
  },
  // Ascend
  {
    id: 'pc-asc-1',
    name: 'Ascend Ver. A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'ascend',
    era: 'ASCEND',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'ASCEND • A', ['#FED7AA', '#FFF7ED', '#9A3412']),
    backImage: createCardArt('Kim Jiwoong', 'ASCEND', ['#FED7AA', '#FFF7ED', '#9A3412'], true)
  },
  {
    id: 'pc-asc-2',
    name: 'Ascend Ver. B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'ascend',
    era: 'ASCEND',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'ASCEND • B', ['#FEF08A', '#FEFCE8', '#854D0E']),
    backImage: createCardArt('Kim Jiwoong', 'ASCEND', ['#FEF08A', '#FEFCE8', '#854D0E'], true)
  },
  {
    id: 'pc-asc-3',
    name: 'Ascend Ver. C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'ascend',
    era: 'ASCEND',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'ASCEND • C', ['#FDE68A', '#FFFBEB', '#78350F']),
    backImage: createCardArt('Kim Jiwoong', 'ASCEND', ['#FDE68A', '#FFFBEB', '#78350F'], true)
  },
  // Kaikilove
  {
    id: 'pc-kai-1',
    name: 'Kaikilove Ver. A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'kaikilove',
    era: 'KAIKILOVE',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'KAIKILOVE • A', ['#FBCFE8', '#FDF2F8', '#9D174D']),
    backImage: createCardArt('Kim Jiwoong', 'KAIKILOVE', ['#FBCFE8', '#FDF2F8', '#9D174D'], true)
  },
  {
    id: 'pc-kai-2',
    name: 'Kaikilove Ver. B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'kaikilove',
    era: 'KAIKILOVE',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'KAIKILOVE • B', ['#FFE4E6', '#FFF1F2', '#BE123C']),
    backImage: createCardArt('Kim Jiwoong', 'KAIKILOVE', ['#FFE4E6', '#FFF1F2', '#BE123C'], true)
  },
  {
    id: 'pc-kai-3',
    name: 'Kaikilove Ver. C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'kaikilove',
    era: 'KAIKILOVE',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'KAIKILOVE • C', ['#FCE7F3', '#FFF1F2', '#831843']),
    backImage: createCardArt('Kim Jiwoong', 'KAIKILOVE', ['#FCE7F3', '#FFF1F2', '#831843'], true)
  },
  // Fine Control
  {
    id: 'pc-fc-1',
    name: 'Fine Control Ver. A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'fine-control',
    era: 'FINE CONTROL',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'FINE CONTROL • A', ['#CBD5E1', '#F8FAFC', '#0F172A']),
    backImage: createCardArt('Kim Jiwoong', 'FINE CONTROL', ['#CBD5E1', '#F8FAFC', '#0F172A'], true)
  },
  {
    id: 'pc-fc-2',
    name: 'Fine Control Ver. B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'fine-control',
    era: 'FINE CONTROL',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'FINE CONTROL • B', ['#E5E7EB', '#F9FAFB', '#1F2937']),
    backImage: createCardArt('Kim Jiwoong', 'FINE CONTROL', ['#E5E7EB', '#F9FAFB', '#1F2937'], true)
  },
  {
    id: 'pc-fc-3',
    name: 'Fine Control Ver. C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'fine-control',
    era: 'FINE CONTROL',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'FINE CONTROL • C', ['#DBEAFE', '#EFF6FF', '#1E40AF']),
    backImage: createCardArt('Kim Jiwoong', 'FINE CONTROL', ['#DBEAFE', '#EFF6FF', '#1E40AF'], true)
  },
  // Store Benefits and Lucky Draws (3 cards per era using only the specified stores)
  // Youth In The Shade
  {
    id: 'pc-pob-yits-1',
    name: 'Soundwave POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'youth-in-the-shade',
    era: 'YOUTH IN THE SHADE',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Soundwave',
    year: 2023,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'SOUNDWAVE • POB', ['#FEF3C7', '#FFFBEB', '#92400E']),
    backImage: createCardArt('Kim Jiwoong', 'YOUTH IN THE SHADE', ['#FEF3C7', '#FFFBEB', '#92400E'], true)
  },
  {
    id: 'pc-pob-yits-2',
    name: 'Withmuu Lucky Draw',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'youth-in-the-shade',
    era: 'YOUTH IN THE SHADE',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Lucky Draw',
    store: 'Withmuu',
    year: 2023,
    notes: 'Lucky Draw',
    frontImage: createCardArt('Kim Jiwoong', 'WITHMUU • LD', ['#E2E8F0', '#F8FAFC', '#334155']),
    backImage: createCardArt('Kim Jiwoong', 'YOUTH IN THE SHADE', ['#E2E8F0', '#F8FAFC', '#334155'], true)
  },
  {
    id: 'pc-pob-yits-3',
    name: 'Ktown4u POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'youth-in-the-shade',
    era: 'YOUTH IN THE SHADE',
    version: 'Digipack',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Ktown4u',
    year: 2023,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'KTOWN4U • POB', ['#FDE68A', '#FFFBEB', '#78350F']),
    backImage: createCardArt('Kim Jiwoong', 'YOUTH IN THE SHADE', ['#FDE68A', '#FFFBEB', '#78350F'], true)
  },
  // Melting Point (already has pc-002 Soundwave R2)
  {
    id: 'pc-pob-mp-2',
    name: 'Withmuu Lucky Draw',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Lucky Draw',
    store: 'Withmuu',
    year: 2023,
    notes: 'Lucky Draw',
    frontImage: createCardArt('Kim Jiwoong', 'WITHMUU • LD', ['#E0E7FF', '#EEF2FF', '#3730A3']),
    backImage: createCardArt('Kim Jiwoong', 'MELTING POINT', ['#E0E7FF', '#EEF2FF', '#3730A3'], true)
  },
  {
    id: 'pc-pob-mp-3',
    name: 'Everline POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'Digipack',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Everline',
    year: 2023,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'EVERLINE • POB', ['#DBEAFE', '#F8FAFC', '#1E3A8A']),
    backImage: createCardArt('Kim Jiwoong', 'MELTING POINT', ['#DBEAFE', '#F8FAFC', '#1E3A8A'], true)
  },
  // Yura Yura
  {
    id: 'pc-pob-yy-1',
    name: 'Tower Records POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'yura-yura',
    era: 'YURA YURA',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Tower Records',
    year: 2024,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'TOWER • POB', ['#FCE7F3', '#FFF1F2', '#BE185D']),
    backImage: createCardArt('Kim Jiwoong', 'YURA YURA', ['#FCE7F3', '#FFF1F2', '#BE185D'], true)
  },
  {
    id: 'pc-pob-yy-2',
    name: 'Music Art Lucky Draw',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'yura-yura',
    era: 'YURA YURA',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Lucky Draw',
    store: 'Music Art',
    year: 2024,
    notes: 'Lucky Draw',
    frontImage: createCardArt('Kim Jiwoong', 'MUSIC ART • LD', ['#FBCFE8', '#FDF2F8', '#9D174D']),
    backImage: createCardArt('Kim Jiwoong', 'YURA YURA', ['#FBCFE8', '#FDF2F8', '#9D174D'], true)
  },
  {
    id: 'pc-pob-yy-3',
    name: 'Music Plant POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'yura-yura',
    era: 'YURA YURA',
    version: 'Digipack',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Music Plant',
    year: 2024,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'MUSIC PLANT • POB', ['#FFE4E6', '#FFF1F2', '#9F1239']),
    backImage: createCardArt('Kim Jiwoong', 'YURA YURA', ['#FFE4E6', '#FFF1F2', '#9F1239'], true)
  },
  // You Had Me At Hello
  {
    id: 'pc-pob-yhmah-1',
    name: 'Soundwave POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'you-had-me-at-hello',
    era: 'YOU HAD ME AT HELLO',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Soundwave',
    year: 2024,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'SOUNDWAVE • POB', ['#FEF08A', '#FEFCE8', '#854D0E']),
    backImage: createCardArt('Kim Jiwoong', 'YOU HAD ME AT HELLO', ['#FEF08A', '#FEFCE8', '#854D0E'], true)
  },
  {
    id: 'pc-pob-yhmah-2',
    name: 'Withmuu Lucky Draw',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'you-had-me-at-hello',
    era: 'YOU HAD ME AT HELLO',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Lucky Draw',
    store: 'Withmuu',
    year: 2024,
    notes: 'Lucky Draw',
    frontImage: createCardArt('Kim Jiwoong', 'WITHMUU • LD', ['#BAE6FD', '#F0F9FF', '#075985']),
    backImage: createCardArt('Kim Jiwoong', 'YOU HAD ME AT HELLO', ['#BAE6FD', '#F0F9FF', '#075985'], true)
  },
  {
    id: 'pc-pob-yhmah-3',
    name: 'Yes24 POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'you-had-me-at-hello',
    era: 'YOU HAD ME AT HELLO',
    version: 'Digipack',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Yes24',
    year: 2024,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'YES24 • POB', ['#FED7AA', '#FFF7ED', '#9A3412']),
    backImage: createCardArt('Kim Jiwoong', 'YOU HAD ME AT HELLO', ['#FED7AA', '#FFF7ED', '#9A3412'], true)
  },
  // Cinema Paradise
  {
    id: 'pc-pob-cp-1',
    name: 'Soundwave POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'cinema-paradise',
    era: 'CINEMA PARADISE',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Soundwave',
    year: 2024,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'SOUNDWAVE • POB', ['#DDD6FE', '#F5F3FF', '#5B21B6']),
    backImage: createCardArt('Kim Jiwoong', 'CINEMA PARADISE', ['#DDD6FE', '#F5F3FF', '#5B21B6'], true)
  },
  {
    id: 'pc-pob-cp-2',
    name: 'Apple Music Lucky Draw',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'cinema-paradise',
    era: 'CINEMA PARADISE',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Lucky Draw',
    store: 'Apple Music',
    year: 2024,
    notes: 'Lucky Draw',
    frontImage: createCardArt('Kim Jiwoong', 'APPLE MUSIC • LD', ['#CBD5E1', '#F8FAFC', '#0F172A']),
    backImage: createCardArt('Kim Jiwoong', 'CINEMA PARADISE', ['#CBD5E1', '#F8FAFC', '#0F172A'], true)
  },
  {
    id: 'pc-pob-cp-3',
    name: 'Everline POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'cinema-paradise',
    era: 'CINEMA PARADISE',
    version: 'Digipack',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Everline',
    year: 2024,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'EVERLINE • POB', ['#E5E7EB', '#F9FAFB', '#374151']),
    backImage: createCardArt('Kim Jiwoong', 'CINEMA PARADISE', ['#E5E7EB', '#F9FAFB', '#374151'], true)
  },
  // Prezent
  {
    id: 'pc-pob-pz-1',
    name: 'Tower Records POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'prezent',
    era: 'PREZENT',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Tower Records',
    year: 2025,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'TOWER • POB', ['#FECACA', '#FEF2F2', '#991B1B']),
    backImage: createCardArt('Kim Jiwoong', 'PREZENT', ['#FECACA', '#FEF2F2', '#991B1B'], true)
  },
  {
    id: 'pc-pob-pz-2',
    name: 'Aladdin Lucky Draw',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'prezent',
    era: 'PREZENT',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Lucky Draw',
    store: 'Aladdin',
    year: 2025,
    notes: 'Lucky Draw',
    frontImage: createCardArt('Kim Jiwoong', 'ALADDIN • LD', ['#BBF7D0', '#F0FDF4', '#166534']),
    backImage: createCardArt('Kim Jiwoong', 'PREZENT', ['#BBF7D0', '#F0FDF4', '#166534'], true)
  },
  {
    id: 'pc-pob-pz-3',
    name: 'K-Monstar POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'prezent',
    era: 'PREZENT',
    version: 'Digipack',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'K-Monstar',
    year: 2025,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'K-MONSTAR • POB', ['#FDE68A', '#FFFBEB', '#92400E']),
    backImage: createCardArt('Kim Jiwoong', 'PREZENT', ['#FDE68A', '#FFFBEB', '#92400E'], true)
  },
  // Blue Paradise
  {
    id: 'pc-pob-bp-1',
    name: 'Soundwave POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'blue-paradise',
    era: 'BLUE PARADISE',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Soundwave',
    year: 2025,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'SOUNDWAVE • POB', ['#BFDBFE', '#EFF6FF', '#1D4ED8']),
    backImage: createCardArt('Kim Jiwoong', 'BLUE PARADISE', ['#BFDBFE', '#EFF6FF', '#1D4ED8'], true)
  },
  {
    id: 'pc-pob-bp-2',
    name: 'Withmuu Lucky Draw',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'blue-paradise',
    era: 'BLUE PARADISE',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Lucky Draw',
    store: 'Withmuu',
    year: 2025,
    notes: 'Lucky Draw',
    frontImage: createCardArt('Kim Jiwoong', 'WITHMUU • LD', ['#99F6E4', '#F0FDFA', '#115E59']),
    backImage: createCardArt('Kim Jiwoong', 'BLUE PARADISE', ['#99F6E4', '#F0FDFA', '#115E59'], true)
  },
  {
    id: 'pc-pob-bp-3',
    name: 'Ktown4u POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'blue-paradise',
    era: 'BLUE PARADISE',
    version: 'Digipack',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Ktown4u',
    year: 2025,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'KTOWN4U • POB', ['#BAE6FD', '#F0F9FF', '#0369A1']),
    backImage: createCardArt('Kim Jiwoong', 'BLUE PARADISE', ['#BAE6FD', '#F0F9FF', '#0369A1'], true)
  },
  // Never Say Never
  {
    id: 'pc-pob-nsn-1',
    name: 'Soundwave POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'never-say-never',
    era: 'NEVER SAY NEVER',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Soundwave',
    year: 2025,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'SOUNDWAVE • POB', ['#FECDD3', '#FFF1F2', '#9F1239']),
    backImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER', ['#FECDD3', '#FFF1F2', '#9F1239'], true)
  },
  {
    id: 'pc-pob-nsn-2',
    name: 'Withmuu Lucky Draw',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'never-say-never',
    era: 'NEVER SAY NEVER',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Lucky Draw',
    store: 'Withmuu',
    year: 2025,
    notes: 'Lucky Draw',
    frontImage: createCardArt('Kim Jiwoong', 'WITHMUU • LD', ['#E2E8F0', '#F8FAFC', '#1E293B']),
    backImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER', ['#E2E8F0', '#F8FAFC', '#1E293B'], true)
  },
  {
    id: 'pc-pob-nsn-3',
    name: 'MMT POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'never-say-never',
    era: 'NEVER SAY NEVER',
    version: 'Digipack',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'MMT',
    year: 2025,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'MMT • POB', ['#FDE68A', '#FFFBEB', '#92400E']),
    backImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER', ['#FDE68A', '#FFFBEB', '#92400E'], true)
  },
  // Iconik
  {
    id: 'pc-pob-ico-1',
    name: 'Soundwave POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'iconik',
    era: 'ICONIK',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Soundwave',
    year: 2025,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'SOUNDWAVE • POB', ['#DDD6FE', '#F5F3FF', '#5B21B6']),
    backImage: createCardArt('Kim Jiwoong', 'ICONIK', ['#DDD6FE', '#F5F3FF', '#5B21B6'], true)
  },
  {
    id: 'pc-pob-ico-2',
    name: 'Withmuu Lucky Draw',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'iconik',
    era: 'ICONIK',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Lucky Draw',
    store: 'Withmuu',
    year: 2025,
    notes: 'Lucky Draw',
    frontImage: createCardArt('Kim Jiwoong', 'WITHMUU • LD', ['#C7D2FE', '#EEF2FF', '#3730A3']),
    backImage: createCardArt('Kim Jiwoong', 'ICONIK', ['#C7D2FE', '#EEF2FF', '#3730A3'], true)
  },
  {
    id: 'pc-pob-ico-3',
    name: 'Everline POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'iconik',
    era: 'ICONIK',
    version: 'Digipack',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Everline',
    year: 2025,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'EVERLINE • POB', ['#F1F5F9', '#FFFFFF', '#0F172A']),
    backImage: createCardArt('Kim Jiwoong', 'ICONIK', ['#F1F5F9', '#FFFFFF', '#0F172A'], true)
  },
  // Re-Flow
  {
    id: 'pc-pob-ref-1',
    name: 'Soundwave POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 're-flow',
    era: 'RE-FLOW',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Soundwave',
    year: 2026,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'SOUNDWAVE • POB', ['#A7F3D0', '#ECFDF5', '#065F46']),
    backImage: createCardArt('Kim Jiwoong', 'RE-FLOW', ['#A7F3D0', '#ECFDF5', '#065F46'], true)
  },
  {
    id: 'pc-pob-ref-2',
    name: 'Withmuu Lucky Draw',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 're-flow',
    era: 'RE-FLOW',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Lucky Draw',
    store: 'Withmuu',
    year: 2026,
    notes: 'Lucky Draw',
    frontImage: createCardArt('Kim Jiwoong', 'WITHMUU • LD', ['#99F6E4', '#F0FDFA', '#115E59']),
    backImage: createCardArt('Kim Jiwoong', 'RE-FLOW', ['#99F6E4', '#F0FDFA', '#115E59'], true)
  },
  {
    id: 'pc-pob-ref-3',
    name: 'Ktown4u POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 're-flow',
    era: 'RE-FLOW',
    version: 'Digipack',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Ktown4u',
    year: 2026,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'KTOWN4U • POB', ['#BAE6FD', '#F0F9FF', '#075985']),
    backImage: createCardArt('Kim Jiwoong', 'RE-FLOW', ['#BAE6FD', '#F0F9FF', '#075985'], true)
  },
  // Ascend
  {
    id: 'pc-pob-asc-1',
    name: 'Soundwave POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'ascend',
    era: 'ASCEND',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Soundwave',
    year: 2026,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'SOUNDWAVE • POB', ['#FED7AA', '#FFF7ED', '#9A3412']),
    backImage: createCardArt('Kim Jiwoong', 'ASCEND', ['#FED7AA', '#FFF7ED', '#9A3412'], true)
  },
  {
    id: 'pc-pob-asc-2',
    name: 'Withmuu Lucky Draw',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'ascend',
    era: 'ASCEND',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Lucky Draw',
    store: 'Withmuu',
    year: 2026,
    notes: 'Lucky Draw',
    frontImage: createCardArt('Kim Jiwoong', 'WITHMUU • LD', ['#FEF08A', '#FEFCE8', '#854D0E']),
    backImage: createCardArt('Kim Jiwoong', 'ASCEND', ['#FEF08A', '#FEFCE8', '#854D0E'], true)
  },
  {
    id: 'pc-pob-asc-3',
    name: 'Starriver POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'ascend',
    era: 'ASCEND',
    version: 'Digipack',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Starriver',
    year: 2026,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'STARRIVER • POB', ['#FDE68A', '#FFFBEB', '#78350F']),
    backImage: createCardArt('Kim Jiwoong', 'ASCEND', ['#FDE68A', '#FFFBEB', '#78350F'], true)
  },
  // Kaikilove
  {
    id: 'pc-pob-kai-1',
    name: 'Soundwave POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'kaikilove',
    era: 'KAIKILOVE',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Soundwave',
    year: 2026,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'SOUNDWAVE • POB', ['#FBCFE8', '#FDF2F8', '#9D174D']),
    backImage: createCardArt('Kim Jiwoong', 'KAIKILOVE', ['#FBCFE8', '#FDF2F8', '#9D174D'], true)
  },
  {
    id: 'pc-pob-kai-2',
    name: 'Withmuu Lucky Draw',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'kaikilove',
    era: 'KAIKILOVE',
    version: 'Photobook',
    categoryId: 'pobs',
    subcategory: 'Lucky Draw',
    store: 'Withmuu',
    year: 2026,
    notes: 'Lucky Draw',
    frontImage: createCardArt('Kim Jiwoong', 'WITHMUU • LD', ['#FFE4E6', '#FFF1F2', '#BE123C']),
    backImage: createCardArt('Kim Jiwoong', 'KAIKILOVE', ['#FFE4E6', '#FFF1F2', '#BE123C'], true)
  },
  {
    id: 'pc-pob-kai-3',
    name: 'Everline POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'kaikilove',
    era: 'KAIKILOVE',
    version: 'Digipack',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Everline',
    year: 2026,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'EVERLINE • POB', ['#FCE7F3', '#FFF1F2', '#831843']),
    backImage: createCardArt('Kim Jiwoong', 'KAIKILOVE', ['#FCE7F3', '#FFF1F2', '#831843'], true)
  },
  // Fine Control
  {
    id: 'pc-pob-fc-3',
    name: 'Yetimall POB',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'fine-control',
    era: 'FINE CONTROL',
    version: 'Digipack',
    categoryId: 'pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Yetimall',
    year: 2026,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'YETIMALL • POB', ['#DBEAFE', '#EFF6FF', '#1E40AF']),
    backImage: createCardArt('Kim Jiwoong', 'FINE CONTROL', ['#DBEAFE', '#EFF6FF', '#1E40AF'], true)
  },
  // Broadcast and Special (3 cards per subcategory)
  // Youth In The Shade
  {
    id: 'pc-sp-yits-1',
    name: 'M Countdown Broadcast',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'youth-in-the-shade',
    era: 'YOUTH IN THE SHADE',
    version: 'M Countdown Exclusive',
    categoryId: 'special',
    subcategory: 'Broadcast',
    store: 'Mnet M Countdown',
    year: 2023,
    notes: 'First Week',
    frontImage: createCardArt('Kim Jiwoong', 'BROADCAST • YITS', ['#FEF3C7', '#FFFBEB', '#92400E']),
    backImage: createCardArt('Kim Jiwoong', 'YOUTH IN THE SHADE', ['#FEF3C7', '#FFFBEB', '#92400E'], true)
  },
  {
    id: 'pc-sp-yits-2',
    name: 'Inkigayo Broadcast',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'youth-in-the-shade',
    era: 'YOUTH IN THE SHADE',
    version: 'Comeback Premiere Gift',
    categoryId: 'special',
    subcategory: 'Broadcast',
    store: 'SBS Inkigayo',
    year: 2023,
    notes: 'Second Week',
    frontImage: createCardArt('Kim Jiwoong', 'INKIGAYO • YITS', ['#E2E8F0', '#F8FAFC', '#334155']),
    backImage: createCardArt('Kim Jiwoong', 'YOUTH IN THE SHADE', ['#E2E8F0', '#F8FAFC', '#334155'], true)
  },
  {
    id: 'pc-sp-yits-3',
    name: 'Showcase Benefit',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'youth-in-the-shade',
    era: 'YOUTH IN THE SHADE',
    version: 'Showcase Benefit',
    categoryId: 'special',
    subcategory: 'Special',
    store: 'Debut Showcase',
    year: 2023,
    notes: 'Third Week',
    frontImage: createCardArt('Kim Jiwoong', 'SHOWCASE • YITS', ['#FDE68A', '#FFFBEB', '#78350F']),
    backImage: createCardArt('Kim Jiwoong', 'YOUTH IN THE SHADE', ['#FDE68A', '#FFFBEB', '#78350F'], true)
  },
  // Melting Point (already has pc-011 M Countdown Broadcast)
  {
    id: 'pc-sp-mp-2',
    name: 'Music Bank Broadcast',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'M Countdown Exclusive',
    categoryId: 'special',
    subcategory: 'Broadcast',
    store: 'KBS Music Bank',
    year: 2023,
    notes: 'Broadcast',
    frontImage: createCardArt('Kim Jiwoong', 'MUSIC BANK • MP', ['#DBEAFE', '#F8FAFC', '#1E3A8A']),
    backImage: createCardArt('Kim Jiwoong', 'MELTING POINT', ['#DBEAFE', '#F8FAFC', '#1E3A8A'], true)
  },
  {
    id: 'pc-sp-mp-3',
    name: 'Showcase Benefit',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'Showcase Benefit',
    categoryId: 'special',
    subcategory: 'Special',
    store: 'Comeback Showcase',
    year: 2023,
    notes: 'Showcase',
    frontImage: createCardArt('Kim Jiwoong', 'SHOWCASE • MP', ['#E0E7FF', '#EEF2FF', '#3730A3']),
    backImage: createCardArt('Kim Jiwoong', 'MELTING POINT', ['#E0E7FF', '#EEF2FF', '#3730A3'], true)
  },
  // You Had Me At Hello
  {
    id: 'pc-sp-yhmah-1',
    name: 'M Countdown Broadcast',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'you-had-me-at-hello',
    era: 'YOU HAD ME AT HELLO',
    version: 'M Countdown Exclusive',
    categoryId: 'special',
    subcategory: 'Broadcast',
    store: 'Mnet M Countdown',
    year: 2024,
    notes: 'Broadcast',
    frontImage: createCardArt('Kim Jiwoong', 'BROADCAST • YHMAH', ['#FEF08A', '#FEFCE8', '#854D0E']),
    backImage: createCardArt('Kim Jiwoong', 'YOU HAD ME AT HELLO', ['#FEF08A', '#FEFCE8', '#854D0E'], true)
  },
  {
    id: 'pc-sp-yhmah-2',
    name: 'Inkigayo Broadcast',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'you-had-me-at-hello',
    era: 'YOU HAD ME AT HELLO',
    version: 'Comeback Premiere Gift',
    categoryId: 'special',
    subcategory: 'Broadcast',
    store: 'SBS Inkigayo',
    year: 2024,
    notes: 'Broadcast',
    frontImage: createCardArt('Kim Jiwoong', 'INKIGAYO • YHMAH', ['#BAE6FD', '#F0F9FF', '#075985']),
    backImage: createCardArt('Kim Jiwoong', 'YOU HAD ME AT HELLO', ['#BAE6FD', '#F0F9FF', '#075985'], true)
  },
  {
    id: 'pc-sp-yhmah-3',
    name: 'Showcase Benefit',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'you-had-me-at-hello',
    era: 'YOU HAD ME AT HELLO',
    version: 'Showcase Benefit',
    categoryId: 'special',
    subcategory: 'Special',
    store: 'Comeback Showcase',
    year: 2024,
    notes: 'Showcase',
    frontImage: createCardArt('Kim Jiwoong', 'SHOWCASE • YHMAH', ['#FED7AA', '#FFF7ED', '#9A3412']),
    backImage: createCardArt('Kim Jiwoong', 'YOU HAD ME AT HELLO', ['#FED7AA', '#FFF7ED', '#9A3412'], true)
  },
  // Cinema Paradise
  {
    id: 'pc-sp-cp-1',
    name: 'M Countdown Broadcast',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'cinema-paradise',
    era: 'CINEMA PARADISE',
    version: 'M Countdown Exclusive',
    categoryId: 'special',
    subcategory: 'Broadcast',
    store: 'Mnet M Countdown',
    year: 2024,
    notes: 'Broadcast',
    frontImage: createCardArt('Kim Jiwoong', 'BROADCAST • CP', ['#DDD6FE', '#F5F3FF', '#5B21B6']),
    backImage: createCardArt('Kim Jiwoong', 'CINEMA PARADISE', ['#DDD6FE', '#F5F3FF', '#5B21B6'], true)
  },
  {
    id: 'pc-sp-cp-2',
    name: 'Music Core Broadcast',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'cinema-paradise',
    era: 'CINEMA PARADISE',
    version: 'Comeback Premiere Gift',
    categoryId: 'special',
    subcategory: 'Broadcast',
    store: 'MBC Music Core',
    year: 2024,
    notes: 'Broadcast',
    frontImage: createCardArt('Kim Jiwoong', 'MUSIC CORE • CP', ['#CBD5E1', '#F8FAFC', '#0F172A']),
    backImage: createCardArt('Kim Jiwoong', 'CINEMA PARADISE', ['#CBD5E1', '#F8FAFC', '#0F172A'], true)
  },
  {
    id: 'pc-sp-cp-3',
    name: 'Showcase Benefit',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'cinema-paradise',
    era: 'CINEMA PARADISE',
    version: 'Showcase Benefit',
    categoryId: 'special',
    subcategory: 'Special',
    store: 'Comeback Showcase',
    year: 2024,
    notes: 'Showcase',
    frontImage: createCardArt('Kim Jiwoong', 'SHOWCASE • CP', ['#E5E7EB', '#F9FAFB', '#374151']),
    backImage: createCardArt('Kim Jiwoong', 'CINEMA PARADISE', ['#E5E7EB', '#F9FAFB', '#374151'], true)
  },
  // Blue Paradise
  {
    id: 'pc-sp-bp-1',
    name: 'M Countdown Broadcast',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'blue-paradise',
    era: 'BLUE PARADISE',
    version: 'M Countdown Exclusive',
    categoryId: 'special',
    subcategory: 'Broadcast',
    store: 'Mnet M Countdown',
    year: 2025,
    notes: 'Broadcast',
    frontImage: createCardArt('Kim Jiwoong', 'BROADCAST • BP', ['#BFDBFE', '#EFF6FF', '#1D4ED8']),
    backImage: createCardArt('Kim Jiwoong', 'BLUE PARADISE', ['#BFDBFE', '#EFF6FF', '#1D4ED8'], true)
  },
  {
    id: 'pc-sp-bp-2',
    name: 'Inkigayo Broadcast',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'blue-paradise',
    era: 'BLUE PARADISE',
    version: 'Comeback Premiere Gift',
    categoryId: 'special',
    subcategory: 'Broadcast',
    store: 'SBS Inkigayo',
    year: 2025,
    notes: 'Broadcast',
    frontImage: createCardArt('Kim Jiwoong', 'INKIGAYO • BP', ['#99F6E4', '#F0FDFA', '#115E59']),
    backImage: createCardArt('Kim Jiwoong', 'BLUE PARADISE', ['#99F6E4', '#F0FDFA', '#115E59'], true)
  },
  {
    id: 'pc-sp-bp-3',
    name: 'Showcase Benefit',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'blue-paradise',
    era: 'BLUE PARADISE',
    version: 'Showcase Benefit',
    categoryId: 'special',
    subcategory: 'Special',
    store: 'Comeback Showcase',
    year: 2025,
    notes: 'Showcase',
    frontImage: createCardArt('Kim Jiwoong', 'SHOWCASE • BP', ['#BAE6FD', '#F0F9FF', '#0369A1']),
    backImage: createCardArt('Kim Jiwoong', 'BLUE PARADISE', ['#BAE6FD', '#F0F9FF', '#0369A1'], true)
  },
  // Never Say Never
  {
    id: 'pc-sp-nsn-1',
    name: 'M Countdown Broadcast',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'never-say-never',
    era: 'NEVER SAY NEVER',
    version: 'M Countdown Exclusive',
    categoryId: 'special',
    subcategory: 'Broadcast',
    store: 'Mnet M Countdown',
    year: 2025,
    notes: 'Broadcast',
    frontImage: createCardArt('Kim Jiwoong', 'BROADCAST • NSN', ['#FECDD3', '#FFF1F2', '#9F1239']),
    backImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER', ['#FECDD3', '#FFF1F2', '#9F1239'], true)
  },
  {
    id: 'pc-sp-nsn-2',
    name: 'Music Bank Broadcast',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'never-say-never',
    era: 'NEVER SAY NEVER',
    version: 'Comeback Premiere Gift',
    categoryId: 'special',
    subcategory: 'Broadcast',
    store: 'KBS Music Bank',
    year: 2025,
    notes: 'Broadcast',
    frontImage: createCardArt('Kim Jiwoong', 'MUSIC BANK • NSN', ['#E2E8F0', '#F8FAFC', '#1E293B']),
    backImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER', ['#E2E8F0', '#F8FAFC', '#1E293B'], true)
  },
  {
    id: 'pc-sp-nsn-3',
    name: 'Showcase Benefit',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'never-say-never',
    era: 'NEVER SAY NEVER',
    version: 'Showcase Benefit',
    categoryId: 'special',
    subcategory: 'Special',
    store: 'Comeback Showcase',
    year: 2025,
    notes: 'Showcase',
    frontImage: createCardArt('Kim Jiwoong', 'SHOWCASE • NSN', ['#FDE68A', '#FFFBEB', '#92400E']),
    backImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER', ['#FDE68A', '#FFFBEB', '#92400E'], true)
  },
  // Ascend
  {
    id: 'pc-sp-asc-1',
    name: 'M Countdown Broadcast',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'ascend',
    era: 'ASCEND',
    version: 'M Countdown Exclusive',
    categoryId: 'special',
    subcategory: 'Broadcast',
    store: 'Mnet M Countdown',
    year: 2026,
    notes: 'Broadcast',
    frontImage: createCardArt('Kim Jiwoong', 'BROADCAST • ASC', ['#FED7AA', '#FFF7ED', '#9A3412']),
    backImage: createCardArt('Kim Jiwoong', 'ASCEND', ['#FED7AA', '#FFF7ED', '#9A3412'], true)
  },
  {
    id: 'pc-sp-asc-2',
    name: 'Inkigayo Broadcast',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'ascend',
    era: 'ASCEND',
    version: 'Comeback Premiere Gift',
    categoryId: 'special',
    subcategory: 'Broadcast',
    store: 'SBS Inkigayo',
    year: 2026,
    notes: 'Broadcast',
    frontImage: createCardArt('Kim Jiwoong', 'INKIGAYO • ASC', ['#FEF08A', '#FEFCE8', '#854D0E']),
    backImage: createCardArt('Kim Jiwoong', 'ASCEND', ['#FEF08A', '#FEFCE8', '#854D0E'], true)
  },
  {
    id: 'pc-sp-asc-3',
    name: 'Showcase Benefit',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'ascend',
    era: 'ASCEND',
    version: 'Showcase Benefit',
    categoryId: 'special',
    subcategory: 'Special',
    store: 'Comeback Showcase',
    year: 2026,
    notes: 'Showcase',
    frontImage: createCardArt('Kim Jiwoong', 'SHOWCASE • ASC', ['#FDE68A', '#FFFBEB', '#78350F']),
    backImage: createCardArt('Kim Jiwoong', 'ASCEND', ['#FDE68A', '#FFFBEB', '#78350F'], true)
  },
  // Special
  {
    id: 'pc-sp-special-1',
    name: 'Anniversary Special',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'special',
    era: 'SPECIAL',
    version: 'Gift Pack',
    categoryId: 'special',
    subcategory: 'Special',
    store: 'Special Event',
    year: 2026,
    notes: 'Special',
    frontImage: createCardArt('Kim Jiwoong', 'ANNIVERSARY', ['#FBCFE8', '#FDF2F8', '#9D174D']),
    backImage: createCardArt('Kim Jiwoong', 'SPECIAL', ['#FBCFE8', '#FDF2F8', '#9D174D'], true)
  },
  {
    id: 'pc-sp-special-2',
    name: 'Year-End Award Gift',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'special',
    era: 'SPECIAL',
    version: 'Lottery Prize',
    categoryId: 'special',
    subcategory: 'Special',
    store: 'Award Show',
    year: 2026,
    notes: 'Special',
    frontImage: createCardArt('Kim Jiwoong', 'AWARD SPECIAL', ['#CBD5E1', '#F8FAFC', '#0F172A']),
    backImage: createCardArt('Kim Jiwoong', 'SPECIAL', ['#CBD5E1', '#F8FAFC', '#0F172A'], true)
  },
  {
    id: 'pc-sp-special-3',
    name: 'Holiday Special Edition',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'special',
    era: 'SPECIAL',
    version: 'Set Benefit',
    categoryId: 'special',
    subcategory: 'Special',
    store: 'Official Event',
    year: 2026,
    notes: 'Special',
    frontImage: createCardArt('Kim Jiwoong', 'HOLIDAY SPECIAL', ['#A7F3D0', '#ECFDF5', '#065F46']),
    backImage: createCardArt('Kim Jiwoong', 'SPECIAL', ['#A7F3D0', '#ECFDF5', '#065F46'], true)
  },
  // Fancon and Tours (3 cards per subcategory)
  // 2023 ZEROBASEONE FANCON
  {
    id: 'pc-ft-fc23-1',
    name: 'Trading Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'fc-2023-zb1',
    era: '2023 ZEROBASEONE FANCON',
    version: 'Photobook',
    categoryId: 'fancon-tour',
    subcategory: 'Fancon',
    store: '2023 ZEROBASEONE FANCON',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', '2023 FANCON • 1', ['#DBEAFE', '#EFF6FF', '#1E3A8A']),
    backImage: createCardArt('Kim Jiwoong', '2023 FANCON', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], true)
  },
  {
    id: 'pc-ft-fc23-2',
    name: 'Trading Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'fc-2023-zb1',
    era: '2023 ZEROBASEONE FANCON',
    version: 'Photobook',
    categoryId: 'fancon-tour',
    subcategory: 'Fancon',
    store: '2023 ZEROBASEONE FANCON',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', '2023 FANCON • 2', ['#E0E7FF', '#EEF2FF', '#3730A3']),
    backImage: createCardArt('Kim Jiwoong', '2023 FANCON', ['#E0E7FF', '#EEF2FF', '#3730A3'], true)
  },
  {
    id: 'pc-ft-fc23-3',
    name: 'Trading Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'fc-2023-zb1',
    era: '2023 ZEROBASEONE FANCON',
    version: 'Photobook',
    categoryId: 'fancon-tour',
    subcategory: 'Fancon',
    store: '2023 ZEROBASEONE FANCON',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', '2023 FANCON • 3', ['#BAE6FD', '#F0F9FF', '#075985']),
    backImage: createCardArt('Kim Jiwoong', '2023 FANCON', ['#BAE6FD', '#F0F9FF', '#075985'], true)
  },
  // 2024 ZEROBASEONE FANCON: IN JAPAN
  {
    id: 'pc-ft-fc24jp-1',
    name: 'Trading Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'fc-2024-jp',
    era: '2024 ZEROBASEONE FANCON: IN JAPAN',
    version: 'Photobook',
    categoryId: 'fancon-tour',
    subcategory: 'Fancon',
    store: '2024 FANCON: IN JAPAN',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'FANCON JP • 1', ['#FCE7F3', '#FFF1F2', '#BE185D']),
    backImage: createCardArt('Kim Jiwoong', 'FANCON JP', ['#FCE7F3', '#FFF1F2', '#BE185D'], true)
  },
  {
    id: 'pc-ft-fc24jp-2',
    name: 'Trading Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'fc-2024-jp',
    era: '2024 ZEROBASEONE FANCON: IN JAPAN',
    version: 'Photobook',
    categoryId: 'fancon-tour',
    subcategory: 'Fancon',
    store: '2024 FANCON: IN JAPAN',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'FANCON JP • 2', ['#FBCFE8', '#FDF2F8', '#9D174D']),
    backImage: createCardArt('Kim Jiwoong', 'FANCON JP', ['#FBCFE8', '#FDF2F8', '#9D174D'], true)
  },
  {
    id: 'pc-ft-fc24jp-3',
    name: 'Trading Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'fc-2024-jp',
    era: '2024 ZEROBASEONE FANCON: IN JAPAN',
    version: 'Photobook',
    categoryId: 'fancon-tour',
    subcategory: 'Fancon',
    store: '2024 FANCON: IN JAPAN',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'FANCON JP • 3', ['#FFE4E6', '#FFF1F2', '#9F1239']),
    backImage: createCardArt('Kim Jiwoong', 'FANCON JP', ['#FFE4E6', '#FFF1F2', '#9F1239'], true)
  },
  // 2024 ZEROBASEONE FIRST TOUR: TIMELESS WORLD
  {
    id: 'pc-ft-tw24-1',
    name: 'Timeless World Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'tour-2024-timeless',
    era: '2024 ZEROBASEONE FIRST TOUR: TIMELESS WORLD',
    version: 'Day 1',
    categoryId: 'fancon-tour',
    subcategory: 'Tour',
    store: 'TIMELESS WORLD',
    merch: 'Umbrella',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'TIMELESS • 1', ['#DDD6FE', '#F5F3FF', '#5B21B6']),
    backImage: createCardArt('Kim Jiwoong', 'TIMELESS WORLD', ['#DDD6FE', '#F5F3FF', '#5B21B6'], true)
  },
  {
    id: 'pc-ft-tw24-2',
    name: 'Timeless World Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'tour-2024-timeless',
    era: '2024 ZEROBASEONE FIRST TOUR: TIMELESS WORLD',
    version: 'Day 2',
    categoryId: 'fancon-tour',
    subcategory: 'Tour',
    store: 'TIMELESS WORLD',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'TIMELESS • 2', ['#CBD5E1', '#F8FAFC', '#0F172A']),
    backImage: createCardArt('Kim Jiwoong', 'TIMELESS WORLD', ['#CBD5E1', '#F8FAFC', '#0F172A'], true)
  },
  {
    id: 'pc-ft-tw24-3',
    name: 'Timeless World Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'tour-2024-timeless',
    era: '2024 ZEROBASEONE FIRST TOUR: TIMELESS WORLD',
    version: 'Day 3',
    categoryId: 'fancon-tour',
    subcategory: 'Tour',
    store: 'TIMELESS WORLD',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'TIMELESS • 3', ['#E5E7EB', '#F9FAFB', '#374151']),
    backImage: createCardArt('Kim Jiwoong', 'TIMELESS WORLD', ['#E5E7EB', '#F9FAFB', '#374151'], true)
  },
  // 2024 ZEROBASEONE FIRST TOUR: TIMELESS WORLD IN JAPAN
  {
    id: 'pc-ft-tw24jp-1',
    name: 'Timeless World JP Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'tour-2024-timeless-jp',
    era: '2024 ZEROBASEONE FIRST TOUR: TIMELESS WORLD IN JAPAN',
    version: 'Day 1',
    categoryId: 'fancon-tour',
    subcategory: 'Tour',
    store: 'TIMELESS WORLD IN JAPAN',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'TIMELESS JP • 1', ['#C7D2FE', '#EEF2FF', '#3730A3']),
    backImage: createCardArt('Kim Jiwoong', 'TIMELESS JP', ['#C7D2FE', '#EEF2FF', '#3730A3'], true)
  },
  {
    id: 'pc-ft-tw24jp-2',
    name: 'Timeless World JP Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'tour-2024-timeless-jp',
    era: '2024 ZEROBASEONE FIRST TOUR: TIMELESS WORLD IN JAPAN',
    version: 'Day 2',
    categoryId: 'fancon-tour',
    subcategory: 'Tour',
    store: 'TIMELESS WORLD IN JAPAN',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'TIMELESS JP • 2', ['#E0E7FF', '#EEF2FF', '#1E3A8A']),
    backImage: createCardArt('Kim Jiwoong', 'TIMELESS JP', ['#E0E7FF', '#EEF2FF', '#1E3A8A'], true)
  },
  {
    id: 'pc-ft-tw24jp-3',
    name: 'Timeless World JP Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'tour-2024-timeless-jp',
    era: '2024 ZEROBASEONE FIRST TOUR: TIMELESS WORLD IN JAPAN',
    version: 'Day 3',
    categoryId: 'fancon-tour',
    subcategory: 'Tour',
    store: 'TIMELESS WORLD IN JAPAN',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'TIMELESS JP • 3', ['#DBEAFE', '#EFF6FF', '#1D4ED8']),
    backImage: createCardArt('Kim Jiwoong', 'TIMELESS JP', ['#DBEAFE', '#EFF6FF', '#1D4ED8'], true)
  },
  // TIMELESS WORLD IN CINEMA
  {
    id: 'pc-ft-twc-1',
    name: 'Timeless Cinema Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'tour-timeless-cinema',
    era: 'TIMELESS WORLD IN CINEMA',
    version: 'Photobook',
    categoryId: 'fancon-tour',
    subcategory: 'Cinema',
    store: 'TIMELESS WORLD IN CINEMA',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'CINEMA • 1', ['#FEF08A', '#FEFCE8', '#854D0E']),
    backImage: createCardArt('Kim Jiwoong', 'IN CINEMA', ['#FEF08A', '#FEFCE8', '#854D0E'], true)
  },
  {
    id: 'pc-ft-twc-2',
    name: 'Timeless Cinema Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'tour-timeless-cinema',
    era: 'TIMELESS WORLD IN CINEMA',
    version: 'Photobook',
    categoryId: 'fancon-tour',
    subcategory: 'Cinema',
    store: 'TIMELESS WORLD IN CINEMA',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'CINEMA • 2', ['#FDE68A', '#FFFBEB', '#78350F']),
    backImage: createCardArt('Kim Jiwoong', 'IN CINEMA', ['#FDE68A', '#FFFBEB', '#78350F'], true)
  },
  {
    id: 'pc-ft-twc-3',
    name: 'Timeless Cinema Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'tour-timeless-cinema',
    era: 'TIMELESS WORLD IN CINEMA',
    version: 'Photobook',
    categoryId: 'fancon-tour',
    subcategory: 'Cinema',
    store: 'TIMELESS WORLD IN CINEMA',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'CINEMA • 3', ['#FED7AA', '#FFF7ED', '#9A3412']),
    backImage: createCardArt('Kim Jiwoong', 'IN CINEMA', ['#FED7AA', '#FFF7ED', '#9A3412'], true)
  },
  // 2025 ZEROBASEONE FANCON: BLUE MANSION
  {
    id: 'pc-ft-bm25-1',
    name: 'Trading Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'fc-2025-blue-mansion',
    era: '2025 ZEROBASEONE FANCON: BLUE MANSION',
    version: 'Photobook',
    categoryId: 'fancon-tour',
    subcategory: 'Fancon',
    store: 'BLUE MANSION',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'BLUE MANSION • 1', ['#BFDBFE', '#EFF6FF', '#1D4ED8']),
    backImage: createCardArt('Kim Jiwoong', 'BLUE MANSION', ['#BFDBFE', '#EFF6FF', '#1D4ED8'], true)
  },
  {
    id: 'pc-ft-bm25-2',
    name: 'Trading Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'fc-2025-blue-mansion',
    era: '2025 ZEROBASEONE FANCON: BLUE MANSION',
    version: 'Photobook',
    categoryId: 'fancon-tour',
    subcategory: 'Fancon',
    store: 'BLUE MANSION',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'BLUE MANSION • 2', ['#99F6E4', '#F0FDFA', '#115E59']),
    backImage: createCardArt('Kim Jiwoong', 'BLUE MANSION', ['#99F6E4', '#F0FDFA', '#115E59'], true)
  },
  {
    id: 'pc-ft-bm25-3',
    name: 'Trading Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'fc-2025-blue-mansion',
    era: '2025 ZEROBASEONE FANCON: BLUE MANSION',
    version: 'Photobook',
    categoryId: 'fancon-tour',
    subcategory: 'Fancon',
    store: 'BLUE MANSION',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'BLUE MANSION • 3', ['#BAE6FD', '#F0F9FF', '#0369A1']),
    backImage: createCardArt('Kim Jiwoong', 'BLUE MANSION', ['#BAE6FD', '#F0F9FF', '#0369A1'], true)
  },
  // 2025 ZEROBASEONE WORLD TOUR: HERE & NOW
  {
    id: 'pc-ft-hn25-1',
    name: 'Here & Now Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'tour-2025-here-now',
    era: '2025 ZEROBASEONE WORLD TOUR: HERE & NOW',
    version: 'Day 1',
    categoryId: 'fancon-tour',
    subcategory: 'Tour',
    store: 'HERE & NOW',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'HERE & NOW • 1', ['#A7F3D0', '#ECFDF5', '#065F46']),
    backImage: createCardArt('Kim Jiwoong', 'HERE & NOW', ['#A7F3D0', '#ECFDF5', '#065F46'], true)
  },
  {
    id: 'pc-ft-hn25-2',
    name: 'Here & Now Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'tour-2025-here-now',
    era: '2025 ZEROBASEONE WORLD TOUR: HERE & NOW',
    version: 'Day 2',
    categoryId: 'fancon-tour',
    subcategory: 'Tour',
    store: 'HERE & NOW',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'HERE & NOW • 2', ['#BBF7D0', '#F0FDF4', '#166534']),
    backImage: createCardArt('Kim Jiwoong', 'HERE & NOW', ['#BBF7D0', '#F0FDF4', '#166534'], true)
  },
  {
    id: 'pc-ft-hn25-3',
    name: 'Here & Now Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'tour-2025-here-now',
    era: '2025 ZEROBASEONE WORLD TOUR: HERE & NOW',
    version: 'Day 3',
    categoryId: 'fancon-tour',
    subcategory: 'Tour',
    store: 'HERE & NOW',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'HERE & NOW • 3', ['#99F6E4', '#F0FDFA', '#115E59']),
    backImage: createCardArt('Kim Jiwoong', 'HERE & NOW', ['#99F6E4', '#F0FDFA', '#115E59'], true)
  },
  // 2025 ZEROBASEONE WORLD TOUR: HERE & NOW IN JAPAN
  {
    id: 'pc-ft-hn25jp-1',
    name: 'Here & Now JP Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'tour-2025-here-now-jp',
    era: '2025 ZEROBASEONE WORLD TOUR: HERE & NOW IN JAPAN',
    version: 'Day 1',
    categoryId: 'fancon-tour',
    subcategory: 'Tour',
    store: 'HERE & NOW IN JAPAN',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'HERE & NOW JP • 1', ['#FECDD3', '#FFF1F2', '#9F1239']),
    backImage: createCardArt('Kim Jiwoong', 'HERE & NOW JP', ['#FECDD3', '#FFF1F2', '#9F1239'], true)
  },
  {
    id: 'pc-ft-hn25jp-2',
    name: 'Here & Now JP Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'tour-2025-here-now-jp',
    era: '2025 ZEROBASEONE WORLD TOUR: HERE & NOW IN JAPAN',
    version: 'Day 2',
    categoryId: 'fancon-tour',
    subcategory: 'Tour',
    store: 'HERE & NOW IN JAPAN',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'HERE & NOW JP • 2', ['#FBCFE8', '#FDF2F8', '#9D174D']),
    backImage: createCardArt('Kim Jiwoong', 'HERE & NOW JP', ['#FBCFE8', '#FDF2F8', '#9D174D'], true)
  },
  {
    id: 'pc-ft-hn25jp-3',
    name: 'Here & Now JP Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'tour-2025-here-now-jp',
    era: '2025 ZEROBASEONE WORLD TOUR: HERE & NOW IN JAPAN',
    version: 'Day 3',
    categoryId: 'fancon-tour',
    subcategory: 'Tour',
    store: 'HERE & NOW IN JAPAN',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'HERE & NOW JP • 3', ['#FFE4E6', '#FFF1F2', '#BE123C']),
    backImage: createCardArt('Kim Jiwoong', 'HERE & NOW JP', ['#FFE4E6', '#FFF1F2', '#BE123C'], true)
  },
  // 2026 ZEROBASEONE WORLD TOUR: HERE & NOW ENCORE
  {
    id: 'pc-ft-hn26enc-1',
    name: 'Here & Now Encore Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'tour-2026-here-now-encore',
    era: '2026 ZEROBASEONE WORLD TOUR: HERE & NOW ENCORE',
    version: 'Day 1',
    categoryId: 'fancon-tour',
    subcategory: 'Tour',
    store: 'HERE & NOW ENCORE',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'ENCORE • 1', ['#E2E8F0', '#F8FAFC', '#1E293B']),
    backImage: createCardArt('Kim Jiwoong', 'ENCORE', ['#E2E8F0', '#F8FAFC', '#1E293B'], true)
  },
  {
    id: 'pc-ft-hn26enc-2',
    name: 'Here & Now Encore Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'tour-2026-here-now-encore',
    era: '2026 ZEROBASEONE WORLD TOUR: HERE & NOW ENCORE',
    version: 'Day 2',
    categoryId: 'fancon-tour',
    subcategory: 'Tour',
    store: 'HERE & NOW ENCORE',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'ENCORE • 2', ['#CBD5E1', '#F8FAFC', '#0F172A']),
    backImage: createCardArt('Kim Jiwoong', 'ENCORE', ['#CBD5E1', '#F8FAFC', '#0F172A'], true)
  },
  {
    id: 'pc-ft-hn26enc-3',
    name: 'Here & Now Encore Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'tour-2026-here-now-encore',
    era: '2026 ZEROBASEONE WORLD TOUR: HERE & NOW ENCORE',
    version: 'Day 3',
    categoryId: 'fancon-tour',
    subcategory: 'Tour',
    store: 'HERE & NOW ENCORE',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'ENCORE • 3', ['#F1F5F9', '#FFFFFF', '#334155']),
    backImage: createCardArt('Kim Jiwoong', 'ENCORE', ['#F1F5F9', '#FFFFFF', '#334155'], true)
  },
  // Merch, Collab's and Others (3 cards per subcategory)
  // Dicon: The Beach Boy
  {
    id: 'pc-mc-dicon-1',
    name: 'Dicon Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-dicon-beach-boy',
    era: 'Dicon: The Beach Boy',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Merch',
    store: 'Dicon: The Beach Boy',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'DICON • 1', ['#BAE6FD', '#F0F9FF', '#0369A1']),
    backImage: createCardArt('Kim Jiwoong', 'THE BEACH BOY', ['#BAE6FD', '#F0F9FF', '#0369A1'], true)
  },
  {
    id: 'pc-mc-dicon-2',
    name: 'Dicon Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-dicon-beach-boy',
    era: 'Dicon: The Beach Boy',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Merch',
    store: 'Dicon: The Beach Boy',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'DICON • 2', ['#FEF3C7', '#FFFBEB', '#92400E']),
    backImage: createCardArt('Kim Jiwoong', 'THE BEACH BOY', ['#FEF3C7', '#FFFBEB', '#92400E'], true)
  },
  {
    id: 'pc-mc-dicon-3',
    name: 'Dicon Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-dicon-beach-boy',
    era: 'Dicon: The Beach Boy',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Merch',
    store: 'Dicon: The Beach Boy',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'DICON • 3', ['#E0F2FE', '#F8FAFC', '#0C4A6E']),
    backImage: createCardArt('Kim Jiwoong', 'THE BEACH BOY', ['#E0F2FE', '#F8FAFC', '#0C4A6E'], true)
  },
  // The Moving Seoul: Pop-Up Store
  {
    id: 'pc-mc-ms-1',
    name: 'The Moving Seoul Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-moving-seoul',
    era: 'The Moving Seoul: Pop-Up Store',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Pop-Up',
    store: 'The Moving Seoul',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'MOVING SEOUL • 1', ['#E2E8F0', '#F8FAFC', '#334155']),
    backImage: createCardArt('Kim Jiwoong', 'POP-UP STORE', ['#E2E8F0', '#F8FAFC', '#334155'], true)
  },
  {
    id: 'pc-mc-ms-2',
    name: 'The Moving Seoul Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-moving-seoul',
    era: 'The Moving Seoul: Pop-Up Store',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Pop-Up',
    store: 'The Moving Seoul',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'MOVING SEOUL • 2', ['#CBD5E1', '#F8FAFC', '#0F172A']),
    backImage: createCardArt('Kim Jiwoong', 'POP-UP STORE', ['#CBD5E1', '#F8FAFC', '#0F172A'], true)
  },
  {
    id: 'pc-mc-ms-3',
    name: 'The Moving Seoul Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-moving-seoul',
    era: 'The Moving Seoul: Pop-Up Store',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Pop-Up',
    store: 'The Moving Seoul',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'MOVING SEOUL • 3', ['#F1F5F9', '#FFFFFF', '#1E293B']),
    backImage: createCardArt('Kim Jiwoong', 'POP-UP STORE', ['#F1F5F9', '#FFFFFF', '#1E293B'], true)
  },
  // 2024 Seasons Greetings
  {
    id: 'pc-mc-sg24-1',
    name: '2024 SG Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-sg-2024',
    era: '2024 Seasons Greetings',
    version: 'Pre-Order Benefit',
    categoryId: 'merch-collabs',
    subcategory: 'Seasons Greetings',
    store: 'Apple Music',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', '2024 SG • 1', ['#FCE7F3', '#FFF1F2', '#9D174D']),
    backImage: createCardArt('Kim Jiwoong', 'SEASONS GREETINGS', ['#FCE7F3', '#FFF1F2', '#9D174D'], true)
  },
  {
    id: 'pc-mc-sg24-2',
    name: '2024 SG Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-sg-2024',
    era: '2024 Seasons Greetings',
    version: 'Pre-Order Benefit',
    categoryId: 'merch-collabs',
    subcategory: 'Seasons Greetings',
    store: 'Apple Music',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', '2024 SG • 2', ['#FBCFE8', '#FDF2F8', '#831843']),
    backImage: createCardArt('Kim Jiwoong', 'SEASONS GREETINGS', ['#FBCFE8', '#FDF2F8', '#831843'], true)
  },
  {
    id: 'pc-mc-sg24-3',
    name: '2024 SG Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-sg-2024',
    era: '2024 Seasons Greetings',
    version: 'Pre-Order Benefit',
    categoryId: 'merch-collabs',
    subcategory: 'Seasons Greetings',
    store: 'Apple Music',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', '2024 SG • 3', ['#FFE4E6', '#FFF1F2', '#9F1239']),
    backImage: createCardArt('Kim Jiwoong', 'SEASONS GREETINGS', ['#FFE4E6', '#FFF1F2', '#9F1239'], true)
  },
  // Shibuya109 Summer: Pop-Up Store
  {
    id: 'pc-mc-s109-1',
    name: 'Shibuya109 Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-shibuya109',
    era: 'Shibuya109 Summer: Pop-Up Store',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Pop-Up',
    store: 'Shibuya109 Summer',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'SHIBUYA109 • 1', ['#FEF08A', '#FEFCE8', '#854D0E']),
    backImage: createCardArt('Kim Jiwoong', 'POP-UP STORE', ['#FEF08A', '#FEFCE8', '#854D0E'], true)
  },
  {
    id: 'pc-mc-s109-2',
    name: 'Shibuya109 Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-shibuya109',
    era: 'Shibuya109 Summer: Pop-Up Store',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Pop-Up',
    store: 'Shibuya109 Summer',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'SHIBUYA109 • 2', ['#FED7AA', '#FFF7ED', '#9A3412']),
    backImage: createCardArt('Kim Jiwoong', 'POP-UP STORE', ['#FED7AA', '#FFF7ED', '#9A3412'], true)
  },
  {
    id: 'pc-mc-s109-3',
    name: 'Shibuya109 Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-shibuya109',
    era: 'Shibuya109 Summer: Pop-Up Store',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Pop-Up',
    store: 'Shibuya109 Summer',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'SHIBUYA109 • 3', ['#FDE68A', '#FFFBEB', '#78350F']),
    backImage: createCardArt('Kim Jiwoong', 'POP-UP STORE', ['#FDE68A', '#FFFBEB', '#78350F'], true)
  },
  // Line Friends: Pop-Up Store
  {
    id: 'pc-mc-lf-1',
    name: 'Line Friends Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-line-friends',
    era: 'Line Friends: Pop-Up Store',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Pop-Up',
    store: 'Line Friends',
    year: 2024,
    notes: 'Trading Card',
    frontImage: createCardArt('Kim Jiwoong', 'LINE FRIENDS • 1', ['#BBF7D0', '#F0FDF4', '#166534']),
    backImage: createCardArt('Kim Jiwoong', 'POP-UP STORE', ['#BBF7D0', '#F0FDF4', '#166534'], true)
  },
  {
    id: 'pc-mc-lf-2',
    name: 'Line Friends Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-line-friends',
    era: 'Line Friends: Pop-Up Store',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Pop-Up',
    store: 'Line Friends',
    year: 2024,
    notes: 'Trading Card',
    frontImage: createCardArt('Kim Jiwoong', 'LINE FRIENDS • 2', ['#A7F3D0', '#ECFDF5', '#065F46']),
    backImage: createCardArt('Kim Jiwoong', 'POP-UP STORE', ['#A7F3D0', '#ECFDF5', '#065F46'], true)
  },
  {
    id: 'pc-mc-lf-3',
    name: 'Line Friends Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-line-friends',
    era: 'Line Friends: Pop-Up Store',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Pop-Up',
    store: 'Line Friends',
    year: 2024,
    notes: 'Trading Card',
    frontImage: createCardArt('Kim Jiwoong', 'LINE FRIENDS • 3', ['#99F6E4', '#F0FDFA', '#115E59']),
    backImage: createCardArt('Kim Jiwoong', 'POP-UP STORE', ['#99F6E4', '#F0FDFA', '#115E59'], true)
  },
  // 2025 Seasons Greetings
  {
    id: 'pc-mc-sg25-1',
    name: '2025 SG Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-sg-2025',
    era: '2025 Seasons Greetings',
    version: 'Pre-Order Benefit',
    categoryId: 'merch-collabs',
    subcategory: 'Seasons Greetings',
    store: 'Apple Music',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', '2025 SG • 1', ['#DDD6FE', '#F5F3FF', '#5B21B6']),
    backImage: createCardArt('Kim Jiwoong', 'SEASONS GREETINGS', ['#DDD6FE', '#F5F3FF', '#5B21B6'], true)
  },
  {
    id: 'pc-mc-sg25-2',
    name: '2025 SG Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-sg-2025',
    era: '2025 Seasons Greetings',
    version: 'Pre-Order Benefit',
    categoryId: 'merch-collabs',
    subcategory: 'Seasons Greetings',
    store: 'Apple Music',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', '2025 SG • 2', ['#C7D2FE', '#EEF2FF', '#3730A3']),
    backImage: createCardArt('Kim Jiwoong', 'SEASONS GREETINGS', ['#C7D2FE', '#EEF2FF', '#3730A3'], true)
  },
  {
    id: 'pc-mc-sg25-3',
    name: '2025 SG Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-sg-2025',
    era: '2025 Seasons Greetings',
    version: 'Pre-Order Benefit',
    categoryId: 'merch-collabs',
    subcategory: 'Seasons Greetings',
    store: 'Apple Music',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', '2025 SG • 3', ['#E0E7FF', '#EEF2FF', '#1E3A8A']),
    backImage: createCardArt('Kim Jiwoong', 'SEASONS GREETINGS', ['#E0E7FF', '#EEF2FF', '#1E3A8A'], true)
  },
  // Blue Paradise: Pop-Up Store
  {
    id: 'pc-mc-bp-1',
    name: 'Blue Paradise Pop-Up Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-blue-paradise-popup',
    era: 'Blue Paradise: Pop-Up Store',
    version: 'First Week',
    categoryId: 'merch-collabs',
    subcategory: 'Pop-Up',
    store: 'Blue Paradise Pop-Up',
    year: 2025,
    notes: 'Trading Card',
    frontImage: createCardArt('Kim Jiwoong', 'BP POP-UP • 1', ['#BFDBFE', '#EFF6FF', '#1D4ED8']),
    backImage: createCardArt('Kim Jiwoong', 'POP-UP STORE', ['#BFDBFE', '#EFF6FF', '#1D4ED8'], true)
  },
  {
    id: 'pc-mc-bp-2',
    name: 'Blue Paradise Pop-Up Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-blue-paradise-popup',
    era: 'Blue Paradise: Pop-Up Store',
    version: 'First Week',
    categoryId: 'merch-collabs',
    subcategory: 'Pop-Up',
    store: 'Blue Paradise Pop-Up',
    year: 2025,
    notes: 'Trading Card',
    frontImage: createCardArt('Kim Jiwoong', 'BP POP-UP • 2', ['#BAE6FD', '#F0F9FF', '#075985']),
    backImage: createCardArt('Kim Jiwoong', 'POP-UP STORE', ['#BAE6FD', '#F0F9FF', '#075985'], true)
  },
  {
    id: 'pc-mc-bp-3',
    name: 'Blue Paradise Pop-Up Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-blue-paradise-popup',
    era: 'Blue Paradise: Pop-Up Store',
    version: 'First Week',
    categoryId: 'merch-collabs',
    subcategory: 'Pop-Up',
    store: 'Blue Paradise Pop-Up',
    year: 2025,
    notes: 'Trading Card',
    frontImage: createCardArt('Kim Jiwoong', 'BP POP-UP • 3', ['#DBEAFE', '#EFF6FF', '#1E40AF']),
    backImage: createCardArt('Kim Jiwoong', 'POP-UP STORE', ['#DBEAFE', '#EFF6FF', '#1E40AF'], true)
  },
  // Our Blue Bakery: Pop-Up Store
  {
    id: 'pc-mc-obb-1',
    name: 'Our Blue Bakery Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-our-blue-bakery',
    era: 'Our Blue Bakery: Pop-Up Store',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Pop-Up',
    store: 'Our Blue Bakery',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'BLUE BAKERY • 1', ['#E0F2FE', '#F0F9FF', '#0369A1']),
    backImage: createCardArt('Kim Jiwoong', 'POP-UP STORE', ['#E0F2FE', '#F0F9FF', '#0369A1'], true)
  },
  {
    id: 'pc-mc-obb-2',
    name: 'Our Blue Bakery Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-our-blue-bakery',
    era: 'Our Blue Bakery: Pop-Up Store',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Pop-Up',
    store: 'Our Blue Bakery',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'BLUE BAKERY • 2', ['#FEF3C7', '#FFFBEB', '#92400E']),
    backImage: createCardArt('Kim Jiwoong', 'POP-UP STORE', ['#FEF3C7', '#FFFBEB', '#92400E'], true)
  },
  {
    id: 'pc-mc-obb-3',
    name: 'Our Blue Bakery Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-our-blue-bakery',
    era: 'Our Blue Bakery: Pop-Up Store',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Pop-Up',
    store: 'Our Blue Bakery',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'BLUE BAKERY • 3', ['#BFDBFE', '#EFF6FF', '#1E3A8A']),
    backImage: createCardArt('Kim Jiwoong', 'POP-UP STORE', ['#BFDBFE', '#EFF6FF', '#1E3A8A'], true)
  },
  // 2026 Seasons Greetings
  {
    id: 'pc-mc-sg26-1',
    name: '2026 SG Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-sg-2026',
    era: '2026 Seasons Greetings',
    version: 'Pre-Order Benefit',
    categoryId: 'merch-collabs',
    subcategory: 'Seasons Greetings',
    store: 'Apple Music',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', '2026 SG • 1', ['#F1F5F9', '#FFFFFF', '#0F172A']),
    backImage: createCardArt('Kim Jiwoong', 'SEASONS GREETINGS', ['#F1F5F9', '#FFFFFF', '#0F172A'], true)
  },
  {
    id: 'pc-mc-sg26-2',
    name: '2026 SG Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-sg-2026',
    era: '2026 Seasons Greetings',
    version: 'Pre-Order Benefit',
    categoryId: 'merch-collabs',
    subcategory: 'Seasons Greetings',
    store: 'Apple Music',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', '2026 SG • 2', ['#E2E8F0', '#F8FAFC', '#334155']),
    backImage: createCardArt('Kim Jiwoong', 'SEASONS GREETINGS', ['#E2E8F0', '#F8FAFC', '#334155'], true)
  },
  {
    id: 'pc-mc-sg26-3',
    name: '2026 SG Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-sg-2026',
    era: '2026 Seasons Greetings',
    version: 'Pre-Order Benefit',
    categoryId: 'merch-collabs',
    subcategory: 'Seasons Greetings',
    store: 'Apple Music',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', '2026 SG • 3', ['#CBD5E1', '#F8FAFC', '#1E293B']),
    backImage: createCardArt('Kim Jiwoong', 'SEASONS GREETINGS', ['#CBD5E1', '#F8FAFC', '#1E293B'], true)
  },
  // Never Say Never Merch
  {
    id: 'pc-mc-nsn-1',
    name: 'NSN Merch Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-nsn-merch',
    era: 'Never Say Never Merch',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Merch',
    store: 'Never Say Never Merch',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'NSN MERCH • 1', ['#FECDD3', '#FFF1F2', '#9F1239']),
    backImage: createCardArt('Kim Jiwoong', 'MERCH', ['#FECDD3', '#FFF1F2', '#9F1239'], true)
  },
  {
    id: 'pc-mc-nsn-2',
    name: 'NSN Merch Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-nsn-merch',
    era: 'Never Say Never Merch',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Merch',
    store: 'Never Say Never Merch',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'NSN MERCH • 2', ['#FFE4E6', '#FFF1F2', '#BE123C']),
    backImage: createCardArt('Kim Jiwoong', 'MERCH', ['#FFE4E6', '#FFF1F2', '#BE123C'], true)
  },
  {
    id: 'pc-mc-nsn-3',
    name: 'NSN Merch Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-nsn-merch',
    era: 'Never Say Never Merch',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Merch',
    store: 'Never Say Never Merch',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'NSN MERCH • 3', ['#FECACA', '#FEF2F2', '#991B1B']),
    backImage: createCardArt('Kim Jiwoong', 'MERCH', ['#FECACA', '#FEF2F2', '#991B1B'], true)
  },
  // Kcon
  {
    id: 'pc-mc-kcon-1',
    name: 'Kcon Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-kcon',
    era: 'Kcon',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Event',
    store: 'Kcon',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'KCON • 1', ['#FDE68A', '#FFFBEB', '#92400E']),
    backImage: createCardArt('Kim Jiwoong', 'KCON', ['#FDE68A', '#FFFBEB', '#92400E'], true)
  },
  {
    id: 'pc-mc-kcon-2',
    name: 'Kcon Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-kcon',
    era: 'Kcon',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Event',
    store: 'Kcon',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'KCON • 2', ['#FEF08A', '#FEFCE8', '#854D0E']),
    backImage: createCardArt('Kim Jiwoong', 'KCON', ['#FEF08A', '#FEFCE8', '#854D0E'], true)
  },
  {
    id: 'pc-mc-kcon-3',
    name: 'Kcon Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-kcon',
    era: 'Kcon',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Event',
    store: 'Kcon',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'KCON • 3', ['#FED7AA', '#FFF7ED', '#9A3412']),
    backImage: createCardArt('Kim Jiwoong', 'KCON', ['#FED7AA', '#FFF7ED', '#9A3412'], true)
  },
  // Ascend Merch
  {
    id: 'pc-mc-asc-1',
    name: 'Ascend Merch Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-ascend-merch',
    era: 'Ascend Merch',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Merch',
    store: 'Ascend Merch',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'ASCEND MERCH • 1', ['#DDD6FE', '#F5F3FF', '#5B21B6']),
    backImage: createCardArt('Kim Jiwoong', 'MERCH', ['#DDD6FE', '#F5F3FF', '#5B21B6'], true)
  },
  {
    id: 'pc-mc-asc-2',
    name: 'Ascend Merch Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-ascend-merch',
    era: 'Ascend Merch',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Merch',
    store: 'Ascend Merch',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'ASCEND MERCH • 2', ['#C7D2FE', '#EEF2FF', '#3730A3']),
    backImage: createCardArt('Kim Jiwoong', 'MERCH', ['#C7D2FE', '#EEF2FF', '#3730A3'], true)
  },
  {
    id: 'pc-mc-asc-3',
    name: 'Ascend Merch Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-ascend-merch',
    era: 'Ascend Merch',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Merch',
    store: 'Ascend Merch',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'ASCEND MERCH • 3', ['#E0E7FF', '#EEF2FF', '#1E3A8A']),
    backImage: createCardArt('Kim Jiwoong', 'MERCH', ['#E0E7FF', '#EEF2FF', '#1E3A8A'], true)
  },
  // 2027 Seasons Greetings
  {
    id: 'pc-mc-sg27-1',
    name: '2027 SG Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-sg-2027',
    era: '2027 Seasons Greetings',
    version: 'Pre-Order Benefit',
    categoryId: 'merch-collabs',
    subcategory: 'Seasons Greetings',
    store: 'Apple Music',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', '2027 SG • 1', ['#99F6E4', '#F0FDFA', '#115E59']),
    backImage: createCardArt('Kim Jiwoong', 'SEASONS GREETINGS', ['#99F6E4', '#F0FDFA', '#115E59'], true)
  },
  {
    id: 'pc-mc-sg27-2',
    name: '2027 SG Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-sg-2027',
    era: '2027 Seasons Greetings',
    version: 'Pre-Order Benefit',
    categoryId: 'merch-collabs',
    subcategory: 'Seasons Greetings',
    store: 'Apple Music',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', '2027 SG • 2', ['#A7F3D0', '#ECFDF5', '#065F46']),
    backImage: createCardArt('Kim Jiwoong', 'SEASONS GREETINGS', ['#A7F3D0', '#ECFDF5', '#065F46'], true)
  },
  {
    id: 'pc-mc-sg27-3',
    name: '2027 SG Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-sg-2027',
    era: '2027 Seasons Greetings',
    version: 'Pre-Order Benefit',
    categoryId: 'merch-collabs',
    subcategory: 'Seasons Greetings',
    store: 'Apple Music',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', '2027 SG • 3', ['#BBF7D0', '#F0FDF4', '#166534']),
    backImage: createCardArt('Kim Jiwoong', 'SEASONS GREETINGS', ['#BBF7D0', '#F0FDF4', '#166534'], true)
  },
  // Superstar Wakeone
  {
    id: 'pc-mc-sswo-1',
    name: 'Superstar Wakeone Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-superstar-wakeone',
    era: 'Superstar Wakeone',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Game',
    store: 'Superstar Wakeone',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'SSWO • 1', ['#FBCFE8', '#FDF2F8', '#9D174D']),
    backImage: createCardArt('Kim Jiwoong', 'SUPERSTAR', ['#FBCFE8', '#FDF2F8', '#9D174D'], true)
  },
  {
    id: 'pc-mc-sswo-2',
    name: 'Superstar Wakeone Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-superstar-wakeone',
    era: 'Superstar Wakeone',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Game',
    store: 'Superstar Wakeone',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'SSWO • 2', ['#FCE7F3', '#FFF1F2', '#BE185D']),
    backImage: createCardArt('Kim Jiwoong', 'SUPERSTAR', ['#FCE7F3', '#FFF1F2', '#BE185D'], true)
  },
  {
    id: 'pc-mc-sswo-3',
    name: 'Superstar Wakeone Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-superstar-wakeone',
    era: 'Superstar Wakeone',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Game',
    store: 'Superstar Wakeone',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'SSWO • 3', ['#FFE4E6', '#FFF1F2', '#9F1239']),
    backImage: createCardArt('Kim Jiwoong', 'SUPERSTAR', ['#FFE4E6', '#FFF1F2', '#9F1239'], true)
  },
  // Official Merch
  {
    id: 'pc-mc-om-1',
    name: 'Official Merch Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-official-merch',
    era: 'Official Merch',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Merch',
    store: 'Official Merch',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'OFFICIAL • 1', ['#E5E7EB', '#F9FAFB', '#374151']),
    backImage: createCardArt('Kim Jiwoong', 'OFFICIAL MERCH', ['#E5E7EB', '#F9FAFB', '#374151'], true)
  },
  {
    id: 'pc-mc-om-2',
    name: 'Official Merch Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-official-merch',
    era: 'Official Merch',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Merch',
    store: 'Official Merch',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'OFFICIAL • 2', ['#CBD5E1', '#F8FAFC', '#0F172A']),
    backImage: createCardArt('Kim Jiwoong', 'OFFICIAL MERCH', ['#CBD5E1', '#F8FAFC', '#0F172A'], true)
  },
  {
    id: 'pc-mc-om-3',
    name: 'Official Merch Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-official-merch',
    era: 'Official Merch',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Merch',
    store: 'Official Merch',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'OFFICIAL • 3', ['#F1F5F9', '#FFFFFF', '#1E293B']),
    backImage: createCardArt('Kim Jiwoong', 'OFFICIAL MERCH', ['#F1F5F9', '#FFFFFF', '#1E293B'], true)
  },
  // Magazines
  {
    id: 'pc-mc-mag-1',
    name: 'Magazine Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-magazines',
    era: 'Magazines',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Magazine',
    store: 'Magazines',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'MAGAZINE • 1', ['#FEF3C7', '#FFFBEB', '#92400E']),
    backImage: createCardArt('Kim Jiwoong', 'MAGAZINE', ['#FEF3C7', '#FFFBEB', '#92400E'], true)
  },
  {
    id: 'pc-mc-mag-2',
    name: 'Magazine Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-magazines',
    era: 'Magazines',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Magazine',
    store: 'Magazines',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'MAGAZINE • 2', ['#FDE68A', '#FFFBEB', '#78350F']),
    backImage: createCardArt('Kim Jiwoong', 'MAGAZINE', ['#FDE68A', '#FFFBEB', '#78350F'], true)
  },
  {
    id: 'pc-mc-mag-3',
    name: 'Magazine Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-magazines',
    era: 'Magazines',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Magazine',
    store: 'Magazines',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'MAGAZINE • 3', ['#FED7AA', '#FFF7ED', '#9A3412']),
    backImage: createCardArt('Kim Jiwoong', 'MAGAZINE', ['#FED7AA', '#FFF7ED', '#9A3412'], true)
  },
  // Collaborations
  {
    id: 'pc-mc-col-1',
    name: 'Collaboration Card 1',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-collaborations',
    era: 'Collaborations',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Collab',
    store: 'Collaborations',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'COLLAB • 1', ['#DBEAFE', '#EFF6FF', '#1D4ED8']),
    backImage: createCardArt('Kim Jiwoong', 'COLLABORATION', ['#DBEAFE', '#EFF6FF', '#1D4ED8'], true)
  },
  {
    id: 'pc-mc-col-2',
    name: 'Collaboration Card 2',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-collaborations',
    era: 'Collaborations',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Collab',
    store: 'Collaborations',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'COLLAB • 2', ['#BFDBFE', '#EFF6FF', '#1E3A8A']),
    backImage: createCardArt('Kim Jiwoong', 'COLLABORATION', ['#BFDBFE', '#EFF6FF', '#1E3A8A'], true)
  },
  {
    id: 'pc-mc-col-3',
    name: 'Collaboration Card 3',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'mc-collaborations',
    era: 'Collaborations',
    version: 'Standard Ver.',
    categoryId: 'merch-collabs',
    subcategory: 'Collab',
    store: 'Collaborations',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'COLLAB • 3', ['#BAE6FD', '#F0F9FF', '#075985']),
    backImage: createCardArt('Kim Jiwoong', 'COLLABORATION', ['#BAE6FD', '#F0F9FF', '#075985'], true)
  },
  // Solo Content - Albums: Noise In Blue
  {
    id: 'pc-solo-nib-1',
    name: 'Noise In Blue Ver. A',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-noise-in-blue',
    era: 'Noise In Blue',
    version: 'Photobook',
    categoryId: 'solo-albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'NOISE IN BLUE • A', ['#BFDBFE', '#EFF6FF', '#1E3A8A']),
    backImage: createCardArt('Kim Jiwoong', 'NOISE IN BLUE', ['#BFDBFE', '#EFF6FF', '#1E3A8A'], true)
  },
  {
    id: 'pc-solo-nib-2',
    name: 'Noise In Blue Ver. B',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-noise-in-blue',
    era: 'Noise In Blue',
    version: 'Photobook',
    categoryId: 'solo-albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'NOISE IN BLUE • B', ['#BAE6FD', '#F0F9FF', '#0369A1']),
    backImage: createCardArt('Kim Jiwoong', 'NOISE IN BLUE', ['#BAE6FD', '#F0F9FF', '#0369A1'], true)
  },
  {
    id: 'pc-solo-nib-3',
    name: 'Noise In Blue Ver. C',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-noise-in-blue',
    era: 'Noise In Blue',
    version: 'Digipack',
    categoryId: 'solo-albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'NOISE IN BLUE • C', ['#E0E7FF', '#EEF2FF', '#3730A3']),
    backImage: createCardArt('Kim Jiwoong', 'NOISE IN BLUE', ['#E0E7FF', '#EEF2FF', '#3730A3'], true)
  },
  // Solo Content - Store Benefits and Lucky Draws: Noise In Blue
  {
    id: 'pc-solo-pob-nib-1',
    name: 'Soundwave POB',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-noise-in-blue',
    era: 'Noise In Blue',
    version: 'Photobook',
    categoryId: 'solo-pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Soundwave',
    year: 2026,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'SOUNDWAVE • POB', ['#BFDBFE', '#EFF6FF', '#1E3A8A']),
    backImage: createCardArt('Kim Jiwoong', 'NOISE IN BLUE', ['#BFDBFE', '#EFF6FF', '#1E3A8A'], true)
  },
  {
    id: 'pc-solo-pob-nib-2',
    name: 'Withmuu Lucky Draw',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-noise-in-blue',
    era: 'Noise In Blue',
    version: 'Photobook',
    categoryId: 'solo-pobs',
    subcategory: 'Lucky Draw',
    store: 'Withmuu',
    year: 2026,
    notes: 'Lucky Draw',
    frontImage: createCardArt('Kim Jiwoong', 'WITHMUU • LD', ['#BAE6FD', '#F0F9FF', '#0369A1']),
    backImage: createCardArt('Kim Jiwoong', 'NOISE IN BLUE', ['#BAE6FD', '#F0F9FF', '#0369A1'], true)
  },
  {
    id: 'pc-solo-pob-nib-3',
    name: 'Ktown4u POB',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-noise-in-blue',
    era: 'Noise In Blue',
    version: 'Digipack',
    categoryId: 'solo-pobs',
    subcategory: 'Pre-Order Benefit',
    store: 'Ktown4u',
    year: 2026,
    notes: 'Pre-Order Benefit',
    frontImage: createCardArt('Kim Jiwoong', 'KTOWN4U • POB', ['#E0E7FF', '#EEF2FF', '#3730A3']),
    backImage: createCardArt('Kim Jiwoong', 'NOISE IN BLUE', ['#E0E7FF', '#EEF2FF', '#3730A3'], true)
  },
  // Solo Content - Merch, Special and Others
  // Special Online Lives
  {
    id: 'pc-solo-sol-1',
    name: 'Online Live Card 1',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-special-online-lives',
    era: 'Special Online Lives',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Special',
    store: 'Special Online Lives',
    year: 2022,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'ONLINE LIVE • 1', ['#E0E7FF', '#EEF2FF', '#3730A3']),
    backImage: createCardArt('Kim Jiwoong', 'ONLINE LIVES', ['#E0E7FF', '#EEF2FF', '#3730A3'], true)
  },
  {
    id: 'pc-solo-sol-2',
    name: 'Online Live Card 2',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-special-online-lives',
    era: 'Special Online Lives',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Special',
    store: 'Special Online Lives',
    year: 2022,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'ONLINE LIVE • 2', ['#DBEAFE', '#EFF6FF', '#1E3A8A']),
    backImage: createCardArt('Kim Jiwoong', 'ONLINE LIVES', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], true)
  },
  {
    id: 'pc-solo-sol-3',
    name: 'Online Live Card 3',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-special-online-lives',
    era: 'Special Online Lives',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Special',
    store: 'Special Online Lives',
    year: 2022,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'ONLINE LIVE • 3', ['#C7D2FE', '#EEF2FF', '#312E81']),
    backImage: createCardArt('Kim Jiwoong', 'ONLINE LIVES', ['#C7D2FE', '#EEF2FF', '#312E81'], true)
  },
  // Pro Teen
  {
    id: 'pc-solo-pt-1',
    name: 'Pro Teen Card 1',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-pro-teen',
    era: 'Pro Teen',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Merch',
    store: 'Pro Teen',
    year: 2022,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'PRO TEEN • 1', ['#FCE7F3', '#FFF1F2', '#9D174D']),
    backImage: createCardArt('Kim Jiwoong', 'PRO TEEN', ['#FCE7F3', '#FFF1F2', '#9D174D'], true)
  },
  {
    id: 'pc-solo-pt-2',
    name: 'Pro Teen Card 2',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-pro-teen',
    era: 'Pro Teen',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Merch',
    store: 'Pro Teen',
    year: 2022,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'PRO TEEN • 2', ['#FBCFE8', '#FDF2F8', '#831843']),
    backImage: createCardArt('Kim Jiwoong', 'PRO TEEN', ['#FBCFE8', '#FDF2F8', '#831843'], true)
  },
  {
    id: 'pc-solo-pt-3',
    name: 'Pro Teen Card 3',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-pro-teen',
    era: 'Pro Teen',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Merch',
    store: 'Pro Teen',
    year: 2022,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'PRO TEEN • 3', ['#FFE4E6', '#FFF1F2', '#9F1239']),
    backImage: createCardArt('Kim Jiwoong', 'PRO TEEN', ['#FFE4E6', '#FFF1F2', '#9F1239'], true)
  },
  // Kissable Lips
  {
    id: 'pc-solo-kl-1',
    name: 'Kissable Lips Card 1',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-kissable-lips',
    era: 'Kissable Lips',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Special',
    store: 'Kissable Lips',
    year: 2022,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'KISSABLE LIPS • 1', ['#FECDD3', '#FFF1F2', '#9F1239']),
    backImage: createCardArt('Kim Jiwoong', 'KISSABLE LIPS', ['#FECDD3', '#FFF1F2', '#9F1239'], true)
  },
  {
    id: 'pc-solo-kl-2',
    name: 'Kissable Lips Card 2',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-kissable-lips',
    era: 'Kissable Lips',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Special',
    store: 'Kissable Lips',
    year: 2022,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'KISSABLE LIPS • 2', ['#FECACA', '#FEF2F2', '#991B1B']),
    backImage: createCardArt('Kim Jiwoong', 'KISSABLE LIPS', ['#FECACA', '#FEF2F2', '#991B1B'], true)
  },
  {
    id: 'pc-solo-kl-3',
    name: 'Kissable Lips Card 3',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-kissable-lips',
    era: 'Kissable Lips',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Special',
    store: 'Kissable Lips',
    year: 2022,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'KISSABLE LIPS • 3', ['#E2E8F0', '#F8FAFC', '#1E293B']),
    backImage: createCardArt('Kim Jiwoong', 'KISSABLE LIPS', ['#E2E8F0', '#F8FAFC', '#1E293B'], true)
  },
  // Roommates Of Poongduck 304
  {
    id: 'pc-solo-rop-1',
    name: 'Poongduck 304 Card 1',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-roommates-poongduck',
    era: 'Roommates Of Poongduck 304',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Special',
    store: 'Roommates Of Poongduck 304',
    year: 2022,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'POONGDUCK 304 • 1', ['#FEF3C7', '#FFFBEB', '#92400E']),
    backImage: createCardArt('Kim Jiwoong', 'POONGDUCK 304', ['#FEF3C7', '#FFFBEB', '#92400E'], true)
  },
  {
    id: 'pc-solo-rop-2',
    name: 'Poongduck 304 Card 2',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-roommates-poongduck',
    era: 'Roommates Of Poongduck 304',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Special',
    store: 'Roommates Of Poongduck 304',
    year: 2022,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'POONGDUCK 304 • 2', ['#FDE68A', '#FFFBEB', '#78350F']),
    backImage: createCardArt('Kim Jiwoong', 'POONGDUCK 304', ['#FDE68A', '#FFFBEB', '#78350F'], true)
  },
  {
    id: 'pc-solo-rop-3',
    name: 'Poongduck 304 Card 3',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-roommates-poongduck',
    era: 'Roommates Of Poongduck 304',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Special',
    store: 'Roommates Of Poongduck 304',
    year: 2022,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'POONGDUCK 304 • 3', ['#FED7AA', '#FFF7ED', '#9A3412']),
    backImage: createCardArt('Kim Jiwoong', 'POONGDUCK 304', ['#FED7AA', '#FFF7ED', '#9A3412'], true)
  },
  // Membership
  {
    id: 'pc-solo-mem-1',
    name: 'Membership Card 1',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-membership',
    era: 'Membership',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Merch',
    store: 'Membership',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'MEMBERSHIP • 1', ['#CBD5E1', '#F8FAFC', '#0F172A']),
    backImage: createCardArt('Kim Jiwoong', 'MEMBERSHIP', ['#CBD5E1', '#F8FAFC', '#0F172A'], true)
  },
  {
    id: 'pc-solo-mem-2',
    name: 'Membership Card 2',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-membership',
    era: 'Membership',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Merch',
    store: 'Membership',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'MEMBERSHIP • 2', ['#E2E8F0', '#F8FAFC', '#334155']),
    backImage: createCardArt('Kim Jiwoong', 'MEMBERSHIP', ['#E2E8F0', '#F8FAFC', '#334155'], true)
  },
  {
    id: 'pc-solo-mem-3',
    name: 'Membership Card 3',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-membership',
    era: 'Membership',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Merch',
    store: 'Membership',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'MEMBERSHIP • 3', ['#F1F5F9', '#FFFFFF', '#1E293B']),
    backImage: createCardArt('Kim Jiwoong', 'MEMBERSHIP', ['#F1F5F9', '#FFFFFF', '#1E293B'], true)
  },
  // 2026 Fanmeeting Take 1: Unique Story
  {
    id: 'pc-solo-fm26-1',
    name: 'Unique Story Card 1',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-fanmeeting-2026',
    era: '2026 Fanmeeting Take 1: Unique Story',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Event',
    store: '2026 Fanmeeting Take 1: Unique Story',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'UNIQUE STORY • 1', ['#DDD6FE', '#F5F3FF', '#5B21B6']),
    backImage: createCardArt('Kim Jiwoong', 'UNIQUE STORY', ['#DDD6FE', '#F5F3FF', '#5B21B6'], true)
  },
  {
    id: 'pc-solo-fm26-2',
    name: 'Unique Story Card 2',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-fanmeeting-2026',
    era: '2026 Fanmeeting Take 1: Unique Story',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Event',
    store: '2026 Fanmeeting Take 1: Unique Story',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'UNIQUE STORY • 2', ['#C7D2FE', '#EEF2FF', '#3730A3']),
    backImage: createCardArt('Kim Jiwoong', 'UNIQUE STORY', ['#C7D2FE', '#EEF2FF', '#3730A3'], true)
  },
  {
    id: 'pc-solo-fm26-3',
    name: 'Unique Story Card 3',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-fanmeeting-2026',
    era: '2026 Fanmeeting Take 1: Unique Story',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Event',
    store: '2026 Fanmeeting Take 1: Unique Story',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'UNIQUE STORY • 3', ['#E0E7FF', '#EEF2FF', '#1E3A8A']),
    backImage: createCardArt('Kim Jiwoong', 'UNIQUE STORY', ['#E0E7FF', '#EEF2FF', '#1E3A8A'], true)
  },
  // Jiwoong Cafe - Fan Event
  {
    id: 'pc-solo-cafe-1',
    name: 'Jiwoong Cafe Card 1',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-jiwoong-cafe',
    era: 'Jiwoong Cafe - Fan Event',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Event',
    store: 'Jiwoong Cafe - Fan Event',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'JIWOONG CAFE • 1', ['#A7F3D0', '#ECFDF5', '#065F46']),
    backImage: createCardArt('Kim Jiwoong', 'JIWOONG CAFE', ['#A7F3D0', '#ECFDF5', '#065F46'], true)
  },
  {
    id: 'pc-solo-cafe-2',
    name: 'Jiwoong Cafe Card 2',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-jiwoong-cafe',
    era: 'Jiwoong Cafe - Fan Event',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Event',
    store: 'Jiwoong Cafe - Fan Event',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'JIWOONG CAFE • 2', ['#BBF7D0', '#F0FDF4', '#166534']),
    backImage: createCardArt('Kim Jiwoong', 'JIWOONG CAFE', ['#BBF7D0', '#F0FDF4', '#166534'], true)
  },
  {
    id: 'pc-solo-cafe-3',
    name: 'Jiwoong Cafe Card 3',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-jiwoong-cafe',
    era: 'Jiwoong Cafe - Fan Event',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Event',
    store: 'Jiwoong Cafe - Fan Event',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'JIWOONG CAFE • 3', ['#99F6E4', '#F0FDFA', '#115E59']),
    backImage: createCardArt('Kim Jiwoong', 'JIWOONG CAFE', ['#99F6E4', '#F0FDFA', '#115E59'], true)
  },
  // Birthday Party - Wishlist
  {
    id: 'pc-solo-bday-1',
    name: 'Birthday Wishlist Card 1',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-birthday-wishlist',
    era: 'Birthday Party - Wishlist',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Event',
    store: 'Birthday Party - Wishlist',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'BIRTHDAY • 1', ['#BAE6FD', '#F0F9FF', '#0369A1']),
    backImage: createCardArt('Kim Jiwoong', 'WISHLIST', ['#BAE6FD', '#F0F9FF', '#0369A1'], true)
  },
  {
    id: 'pc-solo-bday-2',
    name: 'Birthday Wishlist Card 2',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-birthday-wishlist',
    era: 'Birthday Party - Wishlist',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Event',
    store: 'Birthday Party - Wishlist',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'BIRTHDAY • 2', ['#BFDBFE', '#EFF6FF', '#1D4ED8']),
    backImage: createCardArt('Kim Jiwoong', 'WISHLIST', ['#BFDBFE', '#EFF6FF', '#1D4ED8'], true)
  },
  {
    id: 'pc-solo-bday-3',
    name: 'Birthday Wishlist Card 3',
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId: 'solo-mc-birthday-wishlist',
    era: 'Birthday Party - Wishlist',
    version: 'Standard Ver.',
    categoryId: 'solo-merch',
    subcategory: 'Event',
    store: 'Birthday Party - Wishlist',
    year: 2026,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', 'BIRTHDAY • 3', ['#E0F2FE', '#F8FAFC', '#0C4A6E']),
    backImage: createCardArt('Kim Jiwoong', 'WISHLIST', ['#E0F2FE', '#F8FAFC', '#0C4A6E'], true)
  }
];

export default function App() {
  // Supabase configuration (connected to your live project)
  const SUPABASE_URL = 'https://gwnnlcjgzsjhlsdwrpri.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_vKMpk1vZs8ZnX3o6Zt2gKA_HG1tO33N';

  // Admin credentials (change these before deploying to GitHub/Vercel)
  const ADMIN_EMAIL = 'admin@kimjiwoongtracker.com';
  const ADMIN_PASSWORD = 'jiwoong-admin';

  // Helper to call Supabase REST API without needing extra npm packages
  const sbHeaders = (token) => ({
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${token || SUPABASE_KEY}`,
    'Content-Type': 'application/json'
  });

  // Core catalog state
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [albums, setAlbums] = useState(INITIAL_ALBUMS);
  const [photocards, setPhotocards] = useState(INITIAL_PHOTOCARDS);
  const [userStatuses, setUserStatuses] = useState({});

  // Auth state
  const [currentUser, setCurrentUser] = useState(null); // { id, email, name, isAdmin, token }
  const [role, setRole] = useState('USER'); // 'USER' | 'ADMIN'
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Navigation & UI state
  const [activePage, setActivePage] = useState('home');
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('recent');
  const [selectedAlbumId, setSelectedAlbumId] = useState('ALL');
  const [selectedStore, setSelectedStore] = useState('ALL');

  // Sidebar collapsible sections
  const [zb1Expanded, setZb1Expanded] = useState(true);
  const [soloExpanded, setSoloExpanded] = useState(true);
  const [personalExpanded, setPersonalExpanded] = useState(true);

  // Collapsible album sections inside catalog views
  const [collapsedAlbums, setCollapsedAlbums] = useState({});
  const toggleAlbumCollapse = (albumId) => {
    setCollapsedAlbums((prev) => ({ ...prev, [albumId]: !prev[albumId] }));
  };

  // Batch selection
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedCardIds, setSelectedCardIds] = useState([]);

  // Card preview modal
  const [activeCard, setActiveCard] = useState(null);
  const [showBack, setShowBack] = useState(false);

  // Admin panel state
  const [adminTab, setAdminTab] = useState('cards');
  const [newCard, setNewCard] = useState({
    name: '',
    artistId: 'zb1',
    albumId: 'youth-in-the-shade',
    categoryId: 'albums',
    store: '',
    version: '',
    notes: '',
    merch: '',
    region: '',
    frontPreview: null,
    backPreview: null
  });

  // Admin category / album creation inputs
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [newAlbumTitle, setNewAlbumTitle] = useState('');
  const [newAlbumEra, setNewAlbumEra] = useState('');

  // Inline custom option inputs (Version / Type / Store)
  const [addingVersion, setAddingVersion] = useState(false);
  const [newVersionInput, setNewVersionInput] = useState('');
  const [addingType, setAddingType] = useState(false);
  const [newTypeInput, setNewTypeInput] = useState('');
  const [addingStore, setAddingStore] = useState(false);
  const [newStoreInput, setNewStoreInput] = useState('');

  // Persisted custom options & Info Fields configuration
  const [customVersions, setCustomVersions] = useState(() => {
    try {
      const saved = localStorage.getItem('kjt_custom_versions');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [customTypes, setCustomTypes] = useState(() => {
    try {
      const saved = localStorage.getItem('kjt_custom_types');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [customStores, setCustomStores] = useState(() => {
    try {
      const saved = localStorage.getItem('kjt_custom_stores');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [categoryInfoFields, setCategoryInfoFields] = useState(() => {
    try {
      const saved = localStorage.getItem('kjt_info_fields');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [savedFieldValues, setSavedFieldValues] = useState(() => {
    try {
      const saved = localStorage.getItem('kjt_saved_field_values');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Info Fields editor & modal inline editor state
  const [editingInfoCatId, setEditingInfoCatId] = useState('albums');
  const [editingInfoSubId, setEditingInfoSubId] = useState('ALL');
  const [newInfoFieldLabel, setNewInfoFieldLabel] = useState('');
  const [newInfoFieldKey, setNewInfoFieldKey] = useState('custom');
  const [isEditingModalCard, setIsEditingModalCard] = useState(false);
  const [modalNewFieldLabel, setModalNewFieldLabel] = useState('');

  // Sync global settings (Info Fields, custom options & saved values) to Supabase app_settings
  const syncSettingsToCloud = async (patch) => {
    try {
      const payload = {
        customVersions: patch.customVersions ?? customVersions,
        customTypes: patch.customTypes ?? customTypes,
        customStores: patch.customStores ?? customStores,
        categoryInfoFields: patch.categoryInfoFields ?? categoryInfoFields,
        savedFieldValues: patch.savedFieldValues ?? savedFieldValues
      };
      await fetch(`${SUPABASE_URL}/rest/v1/app_settings`, {
        method: 'POST',
        headers: {
          ...sbHeaders(currentUser?.token),
          Prefer: 'resolution=merge-duplicates,return=minimal'
        },
        body: JSON.stringify({
          id: 'global',
          data: payload,
          updated_at: new Date().toISOString()
        })
      });
    } catch (err) {
      console.error('Error syncing app_settings to Supabase:', err);
    }
  };

  const handleExportBackup = () => {
    const backup = {
      exportedAt: new Date().toISOString(),
      categories,
      albums,
      photocards,
      settings: {
        customVersions,
        customTypes,
        customStores,
        categoryInfoFields,
        savedFieldValues
      }
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kim-jiwoong-tracker-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup (.json) exported!');
  };

  const handleImportBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (Array.isArray(data.categories)) setCategories(data.categories);
        if (Array.isArray(data.albums)) setAlbums(data.albums);
        if (Array.isArray(data.photocards)) setPhotocards(data.photocards);
        if (data.settings) {
          const s = data.settings;
          if (Array.isArray(s.customVersions)) {
            setCustomVersions(s.customVersions);
            localStorage.setItem('kjt_custom_versions', JSON.stringify(s.customVersions));
          }
          if (Array.isArray(s.customTypes)) {
            setCustomTypes(s.customTypes);
            localStorage.setItem('kjt_custom_types', JSON.stringify(s.customTypes));
          }
          if (Array.isArray(s.customStores)) {
            setCustomStores(s.customStores);
            localStorage.setItem('kjt_custom_stores', JSON.stringify(s.customStores));
          }
          if (s.categoryInfoFields) {
            setCategoryInfoFields(s.categoryInfoFields);
            localStorage.setItem('kjt_info_fields', JSON.stringify(s.categoryInfoFields));
          }
          if (s.savedFieldValues) {
            setSavedFieldValues(s.savedFieldValues);
            localStorage.setItem('kjt_saved_field_values', JSON.stringify(s.savedFieldValues));
          }
          syncSettingsToCloud(s);
        }
        showToast('Backup restored successfully!');
      } catch (err) {
        console.error('Error importing backup:', err);
        showToast('Invalid backup file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const rememberFieldValue = (key, rawVal) => {
    const val = String(rawVal || '').trim();
    if (!val || val === '—') return;
    setSavedFieldValues((prev) => {
      const existing = Array.isArray(prev[key]) ? prev[key] : [];
      if (existing.includes(val)) return prev;
      const next = { ...prev, [key]: [...existing, val] };
      try {
        localStorage.setItem('kjt_saved_field_values', JSON.stringify(next));
      } catch {}
      syncSettingsToCloud({ savedFieldValues: next });
      return next;
    });
  };

  const getSuggestionsForField = (key) => {
    const fromSaved = Array.isArray(savedFieldValues[key]) ? savedFieldValues[key] : [];
    const fromCards = photocards
      .map((c) => {
        if (key === 'album') return getAlbum(c.albumId)?.title || c.era || '';
        if (key === 'type') return c.notes || '';
        return c[key] || '';
      })
      .map((v) => String(v || '').trim())
      .filter((v) => v && v !== '—');
    const hidden =
      key === 'type'
        ? new Set(['Music show recording gift.'])
        : key === 'version'
        ? new Set(['Standard Ver.'])
        : new Set();
    return Array.from(new Set([...fromSaved, ...fromCards])).filter((v) => !hidden.has(v));
  };

  const saveCardEditsToSupabase = async (card) => {
    if (!card?.id) return;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/photocards?id=eq.${card.id}`, {
        method: 'PATCH',
        headers: { ...sbHeaders(currentUser?.token), Prefer: 'return=minimal' },
        body: JSON.stringify({
          era: card.era || '',
          version: card.version || '',
          store: card.store || '',
          notes: card.notes || '',
          merch: card.merch || '',
          region: card.region || ''
        })
      });
      if (res.ok) {
        showToast('Card changes saved!');
      } else {
        showToast('Saved locally (sync pending)');
      }
    } catch (err) {
      console.error('Error updating photocard in Supabase:', err);
      showToast('Saved locally');
    }
  };

  const saveCategoryInfoFields = (next) => {
    setCategoryInfoFields(next);
    try {
      localStorage.setItem('kjt_info_fields', JSON.stringify(next));
    } catch {}
    syncSettingsToCloud({ categoryInfoFields: next });
  };

  const getInfoConfigKey = (catId, subId = 'ALL') => {
    return subId && subId !== 'ALL' ? `${catId}::${subId}` : catId;
  };

  const getSubcategoriesForCategory = (catId) => {
    if (catId === 'merch-collabs') {
      return albums.filter((a) => MERCH_COLLABS_ALBUM_IDS.includes(a.id));
    }
    if (catId === 'fancon-tour') {
      return albums.filter((a) => FANCON_TOUR_ALBUM_IDS.includes(a.id));
    }
    if (catId === 'special') {
      return albums.filter((a) => BROADCAST_SPECIAL_ALBUM_IDS.includes(a.id));
    }
    const matchingAlbumIds = new Set(
      photocards.filter((c) => c.categoryId === catId).map((c) => c.albumId)
    );
    return albums.filter((a) => matchingAlbumIds.has(a.id));
  };

  const getFieldsForCategory = (catId, albumId = null) => {
    if (albumId && categoryInfoFields[`${catId}::${albumId}`]) {
      return categoryInfoFields[`${catId}::${albumId}`];
    }
    if (categoryInfoFields[catId]) {
      return categoryInfoFields[catId];
    }
    if (catId === 'fancon-tour') {
      if (albumId && albumId.startsWith('tour-')) {
        return [
          { key: 'event', label: 'Event', enabled: true },
          { key: 'type', label: 'Type', enabled: true },
          { key: 'version', label: 'Version', enabled: true },
          { key: 'merch', label: 'Merch', enabled: true }
        ];
      }
      return [
        { key: 'event', label: 'Event', enabled: true },
        { key: 'type', label: 'Type', enabled: true }
      ];
    }
    if (catId === 'merch-collabs' && albumId && albumId.startsWith('mc-sg-')) {
      return [
        { key: 'album', label: 'Category', enabled: true },
        { key: 'store', label: 'Store', enabled: true },
        { key: 'version', label: 'Version', enabled: true }
      ];
    }
    if (catId === 'merch-collabs' && albumId === 'mc-line-friends') {
      return [
        { key: 'album', label: 'Category', enabled: true },
        { key: 'type', label: 'Type', enabled: true }
      ];
    }
    if (catId === 'merch-collabs' && albumId === 'mc-blue-paradise-popup') {
      return [
        { key: 'album', label: 'Category', enabled: true },
        { key: 'type', label: 'Type', enabled: true },
        { key: 'version', label: 'Version', enabled: true }
      ];
    }
    if (catId === 'albums' || catId === 'solo-albums') {
      return [
        { key: 'album', label: 'Album', enabled: true },
        { key: 'store', label: 'Store', enabled: true },
        { key: 'version', label: 'Version', enabled: true }
      ];
    }
    return [
      { key: 'album', label: 'Album', enabled: true },
      { key: 'store', label: 'Store', enabled: true },
      { key: 'version', label: 'Version', enabled: true },
      { key: 'type', label: 'Type', enabled: true }
    ];
  };

  const getCardFieldValue = (card, key) => {
    switch (key) {
      case 'album':
      case 'event':
        return getAlbum(card.albumId)?.title || card.era || '—';
      case 'store':
        return card.store || '—';
      case 'version':
        return card.version || '—';
      case 'type':
        return card.notes || card.subcategory || '—';
      case 'merch':
        return card.merch || '—';
      case 'region':
        return card.region || '—';
      case 'date':
      case 'year':
        return card.date || card.year || '—';
      default:
        return card[key] || card.notes || '—';
    }
  };

  const versionOptions = useMemo(() => {
    const base = [
      'Photobook',
      'Digipack',
      'Set Benefit',
      'Showcase Benefit',
      'Pre-Order Benefit',
      'Gift Pack',
      'M Countdown Exclusive',
      'Comeback Premiere Gift',
      'Lottery Prize',
      'Day 1',
      'Day 2',
      'Day 3',
      'VIP Benefit',
      'Trading Card',
      'First Week',
      'Second Week'
    ];
    const hiddenVersions = new Set([
      'Standard Ver.',
      'Youth Ver.',
      'Shade Ver.',
      'Fairytale Ver.',
      'Mystery Ver.',
      'Loyalty Ver.',
      'Regular A',
      'Limited B',
      'Solo C',
      'Eclipse Ver.',
      'Sunshower Ver.',
      'Solar Ver.',
      'Romance Ver.',
      'SF Ver.',
      'Film Ver.',
      'Blue Ver.',
      'Paradise Ver.'
    ]);
    const fromCards = photocards
      .map((c) => c.version)
      .filter((v) => v && !hiddenVersions.has(v));
    return Array.from(new Set([...base, ...customVersions, ...fromCards]));
  }, [customVersions, photocards]);

  const typeOptions = useMemo(() => {
    const base = [
      // POBs & Store Benefits
      'Pre-Order Benefit',
      'Lucky Draw',
      'Fansign',
      'Video Call',
      'Benefit',
      'CGV',
      // Fancon & Tours
      'Zerose Zone',
      'Trading Card',
      'Stand Card',
      'Burst',
      // Broadcast & Special
      'Broadcast',
      'Special',
      'First Week',
      'Second Week',
      'Third Week',
      'Showcase',
      'Support Gift',
      // General & Merch
      'Merch',
      'Pop-Up',
      'Seasons Greetings',
      'Event',
      'Magazine',
      'Collab',
      'Fancon',
      'Tour'
    ];
    const hiddenTypes = new Set([
      'Selfie',
      'Game',
      'Cinema',
      'Music show recording gift.',
      'Round 2'
    ]);
    const fromNotes = photocards
      .map((c) => c.notes)
      .filter((n) => n && !hiddenTypes.has(n));
    const fromSubcategories = photocards
      .map((c) => c.subcategory)
      .filter((s) => s && !hiddenTypes.has(s));
    return Array.from(new Set([...base, ...customTypes, ...fromNotes, ...fromSubcategories]));
  }, [customTypes, photocards]);

  const handleAddCustomVersion = () => {
    const val = newVersionInput.trim();
    if (!val) return;
    if (!customVersions.includes(val)) {
      const next = [...customVersions, val];
      setCustomVersions(next);
      try {
        localStorage.setItem('kjt_custom_versions', JSON.stringify(next));
      } catch {}
      syncSettingsToCloud({ customVersions: next });
    }
    setNewCard((prev) => ({ ...prev, version: val }));
    setNewVersionInput('');
    setAddingVersion(false);
    showToast(`Added "${val}" to versions`);
  };

  const handleAddCustomType = () => {
    const val = newTypeInput.trim();
    if (!val) return;
    if (!customTypes.includes(val)) {
      const next = [...customTypes, val];
      setCustomTypes(next);
      try {
        localStorage.setItem('kjt_custom_types', JSON.stringify(next));
      } catch {}
      syncSettingsToCloud({ customTypes: next });
    }
    setNewCard((prev) => ({ ...prev, notes: val }));
    setNewTypeInput('');
    setAddingType(false);
    showToast(`Added "${val}" to types`);
  };

  const handleAddCustomStore = () => {
    const val = newStoreInput.trim();
    if (!val) return;
    if (!customStores.includes(val)) {
      const next = [...customStores, val];
      setCustomStores(next);
      try {
        localStorage.setItem('kjt_custom_stores', JSON.stringify(next));
      } catch {}
      syncSettingsToCloud({ customStores: next });
    }
    setNewCard((prev) => ({ ...prev, store: val }));
    setNewStoreInput('');
    setAddingStore(false);
    showToast(`Added "${val}" to stores`);
  };

  // Toast notifications
  const [toast, setToast] = useState(null);

  // Live clock
  const [currentTime, setCurrentTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const formattedDateTime = useMemo(() => {
    const datePart = currentTime.toLocaleDateString('en-US', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
    const timePart = currentTime.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
    return `${datePart} ${timePart}`;
  }, [currentTime]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2600);
  };

  const getAlbum = (id) => albums.find((a) => a.id === id);
  const getCategory = (id) => categories.find((c) => c.id === id);

  const uniqueStores = useMemo(() => {
    const storesFromCards = photocards
      .map((c) => c.store)
      .filter((s) => s && !INITIAL_STORES.includes(s) && s !== 'Album Inclusion' && s !== 'Mnet M Countdown');
    return [...INITIAL_STORES, ...Array.from(new Set([...customStores, ...storesFromCards])).sort()];
  }, [photocards, customStores]);

  const counts = useMemo(() => {
    let have = 0;
    let wish = 0;
    Object.values(userStatuses).forEach((s) => {
      if (s === 'HAVE') have++;
      if (s === 'WISHLIST') wish++;
    });
    return { have, wish };
  }, [userStatuses]);

  const resetFilters = () => {
    setSearchQuery('');
    setSortOrder('recent');
    setSelectedAlbumId('ALL');
    setSelectedStore('ALL');
  };

  // Load saved session & user's collection from Supabase on first render
  useEffect(() => {
    try {
      const saved = localStorage.getItem('kjt_session');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.token && parsed?.email) {
          setCurrentUser(parsed);
          setRole(parsed.isAdmin ? 'ADMIN' : 'USER');
          fetchUserCollection(parsed.id, parsed.token);
        }
      }
    } catch (err) {
      console.error('Error restoring session:', err);
    }
  }, []);

  // Fetch user's saved collection from Supabase
  const fetchUserCollection = async (userId, token) => {
    if (!userId || !token) return;
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/user_collection?user_id=eq.${userId}&select=card_id,status`,
        { headers: sbHeaders(token) }
      );
      if (!res.ok) return;
      const rows = await res.json();
      const map = {};
      if (Array.isArray(rows)) {
        rows.forEach((r) => {
          if (r.card_id && r.status) map[r.card_id] = r.status;
        });
      }
      setUserStatuses(map);
    } catch (err) {
      console.error('Error fetching user collection:', err);
    }
  };

  // Load catalog & global settings from Supabase on first render
  useEffect(() => {
    const fetchCatalogFromCloud = async () => {
      try {
        const [pcRes, albRes, catRes, setRes] = await Promise.all([
          fetch(`${SUPABASE_URL}/rest/v1/photocards?select=*`, { headers: sbHeaders() }),
          fetch(`${SUPABASE_URL}/rest/v1/albums?select=*`, { headers: sbHeaders() }),
          fetch(`${SUPABASE_URL}/rest/v1/categories?select=*`, { headers: sbHeaders() }),
          fetch(`${SUPABASE_URL}/rest/v1/app_settings?id=eq.global&select=data`, { headers: sbHeaders() })
        ]);

        if (setRes && setRes.ok) {
          const rows = await setRes.json();
          const s = rows?.[0]?.data;
          if (s) {
            if (Array.isArray(s.customVersions)) {
              setCustomVersions(s.customVersions);
              try { localStorage.setItem('kjt_custom_versions', JSON.stringify(s.customVersions)); } catch {}
            }
            if (Array.isArray(s.customTypes)) {
              setCustomTypes(s.customTypes);
              try { localStorage.setItem('kjt_custom_types', JSON.stringify(s.customTypes)); } catch {}
            }
            if (Array.isArray(s.customStores)) {
              setCustomStores(s.customStores);
              try { localStorage.setItem('kjt_custom_stores', JSON.stringify(s.customStores)); } catch {}
            }
            if (s.categoryInfoFields && Object.keys(s.categoryInfoFields).length > 0) {
              setCategoryInfoFields(s.categoryInfoFields);
              try { localStorage.setItem('kjt_info_fields', JSON.stringify(s.categoryInfoFields)); } catch {}
            }
            if (s.savedFieldValues && Object.keys(s.savedFieldValues).length > 0) {
              setSavedFieldValues(s.savedFieldValues);
              try { localStorage.setItem('kjt_saved_field_values', JSON.stringify(s.savedFieldValues)); } catch {}
            }
          }
        }

        if (albRes.ok) {
          const rows = await albRes.json();
          if (Array.isArray(rows) && rows.length > 0) {
            setAlbums((prev) => {
              const existingIds = new Set(prev.map((a) => a.id));
              const extra = rows
                .filter((r) => !existingIds.has(r.id))
                .map((r) => ({
                  id: r.id,
                  artistId: r.artist_id || 'zb1',
                  title: r.title,
                  era: r.era || 'Release',
                  releaseDate: r.release_date || '2026-12-01',
                  versions: r.versions || ['Standard Ver.']
                }));
              return [...extra, ...prev];
            });
          }
        }

        if (pcRes.ok) {
          const rows = await pcRes.json();
          if (Array.isArray(rows) && rows.length > 0) {
            setPhotocards((prev) => {
              const existingIds = new Set(prev.map((c) => c.id));
              const extra = rows
                .filter((r) => !existingIds.has(r.id))
                .map((r) => ({
                  id: r.id,
                  name: r.name,
                  artistId: r.artist_id || 'zb1',
                  memberId: r.member_id || 'jiwoong',
                  albumId: r.album_id,
                  era: r.era || '',
                  version: r.version || '',
                  categoryId: r.category_id,
                  subcategory: r.subcategory || 'Selfie',
                  store: r.store || '',
                  year: r.year || new Date().getFullYear(),
                  notes: r.notes || '',
                  merch: r.merch || '',
                  region: r.region || '',
                  frontImage: r.front_image,
                  backImage: r.back_image
                }));
              return [...extra, ...prev];
            });
          }
        }
      } catch (err) {
        console.error('Error loading catalog from Supabase:', err);
      }
    };
    fetchCatalogFromCloud();
  }, []);

  const SOLO_CATEGORIES = [
    { id: 'solo-albums', name: 'Albums', icon: 'albums' },
    { id: 'solo-pobs', name: 'Store Benefits and Lucky Draws', icon: 'pobs' },
    { id: 'solo-merch', name: 'Merch, Special and Others', icon: 'merch-collabs' }
  ];

  const categoryIcon = (id, isActive = false) => {
    const colorClass = isActive ? 'text-white' : 'text-[#007AFF]';
    switch (id) {
      case 'albums':
      case 'solo-albums':
        return <Disc3 className={`h-3.5 w-3.5 shrink-0 ${colorClass}`} />;
      case 'pobs':
      case 'solo-pobs':
        return <Store className={`h-3.5 w-3.5 shrink-0 ${colorClass}`} />;
      case 'special':
        return <Star className={`h-3.5 w-3.5 shrink-0 ${colorClass}`} />;
      case 'merch-collabs':
      case 'solo-merch':
        return <ShoppingBag className={`h-3.5 w-3.5 shrink-0 ${colorClass}`} />;
      case 'fancon-tour':
        return <Ticket className={`h-3.5 w-3.5 shrink-0 ${colorClass}`} />;
      default:
        return <Folder className={`h-3.5 w-3.5 shrink-0 ${colorClass}`} />;
    }
  };

  // Save/update a single card status in Supabase
  const syncCardStatusToCloud = async (cardId, status) => {
    if (!currentUser?.id || !currentUser?.token || currentUser.isAdmin) return;
    try {
      if (!status) {
        await fetch(
          `${SUPABASE_URL}/rest/v1/user_collection?user_id=eq.${currentUser.id}&card_id=eq.${cardId}`,
          { method: 'DELETE', headers: sbHeaders(currentUser.token) }
        );
      } else {
        await fetch(`${SUPABASE_URL}/rest/v1/user_collection`, {
          method: 'POST',
          headers: { ...sbHeaders(currentUser.token), Prefer: 'resolution=merge-duplicates' },
          body: JSON.stringify({
            user_id: currentUser.id,
            card_id: cardId,
            status
          })
        });
      }
    } catch (err) {
      console.error('Error syncing card status:', err);
    }
  };

  const setCardStatus = (cardId, status) => {
    const currentStatus = userStatuses[cardId];
    const nextStatus = currentStatus === status ? null : status;

    setUserStatuses((prev) => {
      const next = { ...prev };
      if (!nextStatus) delete next[cardId];
      else next[cardId] = nextStatus;
      return next;
    });
    syncCardStatusToCloud(cardId, nextStatus);
    if (nextStatus === 'HAVE') showToast('Added to Collection (Have)');
    else if (nextStatus === 'WISHLIST') showToast('Added to Wishlist (Want)');
    else showToast('Status removed');
  };

  const toggleSelectCard = (cardId) => {
    setSelectedCardIds((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  };

  const applyBatchStatus = (status) => {
    if (selectedCardIds.length === 0) return;
    setUserStatuses((prev) => {
      const next = { ...prev };
      selectedCardIds.forEach((id) => {
        if (!status) delete next[id];
        else next[id] = status;
      });
      return next;
    });
    selectedCardIds.forEach((id) => syncCardStatusToCloud(id, status));
    const label =
      status === 'HAVE'
        ? `${selectedCardIds.length} card(s) added to Collection (Have)`
        : status === 'WISHLIST'
        ? `${selectedCardIds.length} card(s) added to Wishlist (Want)`
        : `Cleared status for ${selectedCardIds.length} card(s)`;
    showToast(label);
    setSelectionMode(false);
    setSelectedCardIds([]);
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    const cleanEmail = authEmail.trim().toLowerCase();

    if (!cleanEmail || !authPassword.trim()) {
      setAuthError('Please enter your email and password.');
      return;
    }

    // Admin login check (local owner credentials)
    if (cleanEmail === ADMIN_EMAIL.toLowerCase()) {
      if (authMode === 'signup') {
        setAuthError('This email is reserved for the administrator.');
        return;
      }
      if (authPassword === ADMIN_PASSWORD) {
        const adminSession = { id: 'admin', email: cleanEmail, name: 'Admin', isAdmin: true, token: '' };
        setCurrentUser(adminSession);
        setRole('ADMIN');
        localStorage.setItem('kjt_session', JSON.stringify(adminSession));
        setShowAuthModal(false);
        setAuthEmail('');
        setAuthPassword('');
        setAuthError('');
        showToast('Welcome back, Admin!');
      } else {
        setAuthError('Incorrect password.');
      }
      return;
    }

    // Real Supabase Auth for collectors
    try {
      const endpoint =
        authMode === 'signup'
          ? `${SUPABASE_URL}/auth/v1/signup`
          : `${SUPABASE_URL}/auth/v1/token?grant_type=password`;

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: sbHeaders(),
        body: JSON.stringify({
          email: cleanEmail,
          password: authPassword,
          ...(authMode === 'signup' ? { data: { name: authName.trim() || cleanEmail.split('@')[0] } } : {})
        })
      });

      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error_description || data.msg || data.message || 'Authentication failed.');
        return;
      }

      if (authMode === 'signup' && !data.access_token) {
        setAuthMode('login');
        setAuthError('');
        showToast('Account created! Please check your email or log in.');
        return;
      }

      const session = {
        id: data.user?.id || '',
        email: data.user?.email || cleanEmail,
        name: data.user?.user_metadata?.name || authName.trim() || cleanEmail.split('@')[0],
        isAdmin: false,
        token: data.access_token
      };

      setCurrentUser(session);
      setRole('USER');
      localStorage.setItem('kjt_session', JSON.stringify(session));
      fetchUserCollection(session.id, session.token);
      setShowAuthModal(false);
      setAuthName('');
      setAuthEmail('');
      setAuthPassword('');
      setAuthError('');
      showToast(`Welcome, ${session.name}!`);
    } catch (err) {
      console.error('Auth error:', err);
      setAuthError('Network error. Please try again.');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setRole('USER');
    setUserStatuses({});
    localStorage.removeItem('kjt_session');
    if (activePage === 'admin') setActivePage('home');
    showToast('Logged out');
  };

  const handleImageUpload = (e, side) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setNewCard((prev) => ({
        ...prev,
        [side === 'front' ? 'frontPreview' : 'backPreview']: reader.result
      }));
    };
    reader.readAsDataURL(file);
  };

  const handlePublishCard = async (e) => {
    e.preventDefault();
    if (!newCard.name.trim()) return;
    const album = getAlbum(newCard.albumId);
    const created = {
      id: `pc-${Date.now()}`,
      name: newCard.name.trim(),
      artistId: newCard.artistId || 'zb1',
      memberId: 'jiwoong',
      albumId: newCard.albumId,
      era: album?.title?.toUpperCase() || 'RELEASE',
      version: newCard.version || '',
      categoryId: newCard.categoryId,
      subcategory: newCard.notes || 'Selfie',
      store: newCard.store.trim(),
      year: new Date().getFullYear(),
      notes: newCard.notes,
      merch: newCard.merch.trim(),
      region: newCard.region.trim(),
      frontImage:
        newCard.frontPreview ||
        createCardArt('Kim Jiwoong', album?.title?.toUpperCase() || 'NEW CARD', ['#DBEAFE', '#EFF6FF', '#1E3A8A']),
      backImage:
        newCard.backPreview ||
        createCardArt('Kim Jiwoong', album?.title?.toUpperCase() || 'NEW CARD', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], true)
    };

    // Save to Supabase so it persists across reloads and future deploys
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/photocards`, {
        method: 'POST',
        headers: { ...sbHeaders(currentUser?.token), Prefer: 'return=minimal' },
        body: JSON.stringify({
          id: created.id,
          name: created.name,
          artist_id: created.artistId,
          member_id: created.memberId,
          album_id: created.albumId,
          era: created.era,
          version: created.version,
          category_id: created.categoryId,
          subcategory: created.subcategory,
          store: created.store,
          year: created.year,
          notes: created.notes,
          merch: created.merch,
          region: created.region,
          front_image: created.frontImage,
          back_image: created.backImage
        })
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error('Supabase error saving photocard:', res.status, errText);
        showToast(`Erro (${res.status}): ${errText.slice(0, 80)}`);
        return;
      }
    } catch (err) {
      console.error('Error saving photocard to Supabase:', err);
      showToast('Erro de rede ao salvar no Supabase');
      return;
    }

    setPhotocards((prev) => [created, ...prev]);
    setNewCard({
      ...newCard,
      name: '',
      version: '',
      notes: '',
      merch: '',
      region: '',
      frontPreview: null,
      backPreview: null
    });
    showToast('Photocard saved to Supabase!');
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const id = newCatName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const created = { id, name: newCatName.trim(), description: newCatDesc.trim() };

    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/categories`, {
        method: 'POST',
        headers: { ...sbHeaders(currentUser?.token), Prefer: 'return=minimal' },
        body: JSON.stringify(created)
      });
      if (!res.ok) {
        const errText = await res.text();
        console.error('Supabase error saving category:', res.status, errText);
        showToast(`Erro categoria (${res.status}): ${errText.slice(0, 80)}`);
        return;
      }
    } catch (err) {
      console.error('Error saving category to Supabase:', err);
      showToast('Erro de rede ao salvar categoria');
      return;
    }

    setCategories((prev) => [...prev, created]);
    setNewCatName('');
    setNewCatDesc('');
    showToast('Category saved to Supabase!');
  };

  const handleAddAlbum = async (e) => {
    e.preventDefault();
    if (!newAlbumTitle.trim()) return;
    const id = newAlbumTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const created = {
      id,
      artistId: 'zb1',
      title: newAlbumTitle.trim(),
      era: newAlbumEra || 'Release',
      releaseDate: '2026-12-01',
      versions: ['Standard Ver.']
    };

    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/albums`, {
        method: 'POST',
        headers: { ...sbHeaders(currentUser?.token), Prefer: 'return=minimal' },
        body: JSON.stringify({
          id: created.id,
          artist_id: created.artistId,
          title: created.title,
          era: created.era,
          release_date: created.releaseDate,
          versions: created.versions
        })
      });
      if (!res.ok) {
        const errText = await res.text();
        console.error('Supabase error saving album:', res.status, errText);
        showToast(`Erro álbum (${res.status}): ${errText.slice(0, 80)}`);
        return;
      }
    } catch (err) {
      console.error('Error saving album to Supabase:', err);
      showToast('Erro de rede ao salvar álbum');
      return;
    }

    setAlbums((prev) => [created, ...prev]);
    setNewAlbumTitle('');
    setNewAlbumEra('');
    showToast('Album saved to Supabase!');
  };

  const handleDeleteCard = async (id) => {
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/photocards?id=eq.${id}`, {
        method: 'DELETE',
        headers: sbHeaders(currentUser?.token)
      });
    } catch (err) {
      console.error('Error deleting photocard from Supabase:', err);
    }
    setPhotocards((prev) => prev.filter((c) => c.id !== id));
    showToast('Photocard deleted');
  };

  const filteredCards = useMemo(() => {
    let list = [...photocards];

    if (activePage === 'collection') {
      list = list.filter((c) => userStatuses[c.id] === 'HAVE');
    } else if (activePage === 'wishlist') {
      list = list.filter((c) => userStatuses[c.id] === 'WISHLIST');
    } else if (
      categories.some((cat) => cat.id === activePage) ||
      SOLO_CATEGORIES.some((cat) => cat.id === activePage)
    ) {
      list = list.filter((c) => c.categoryId === activePage);
    }

    if (selectedAlbumId !== 'ALL') {
      list = list.filter((c) => c.albumId === selectedAlbumId);
    }
    if (selectedStore !== 'ALL') {
      list = list.filter((c) => c.store === selectedStore);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.era.toLowerCase().includes(q) ||
          c.store.toLowerCase().includes(q) ||
          (c.notes && c.notes.toLowerCase().includes(q))
      );
    }

    if (sortOrder === 'oldest') {
      list.reverse();
    }

    return list;
  }, [photocards, activePage, userStatuses, selectedAlbumId, selectedStore, searchQuery, sortOrder, categories]);

  const renderCardGridItem = (card) => {
    const status = userStatuses[card.id];
    const isSelected = selectedCardIds.includes(card.id);
    return (
      <div
        key={card.id}
        onClick={() => {
          if (selectionMode) {
            toggleSelectCard(card.id);
          } else {
            setActiveCard(card);
            setShowBack(false);
          }
        }}
        className="group relative flex flex-col items-center cursor-pointer select-none"
      >
        {/* Thumbnail wrapper (classic macOS Finder grey highlight when selected) */}
        <div
          className={`relative w-full p-2.5 rounded-md transition-colors ${
            isSelected ? 'bg-[#E5E5E7]' : 'hover:bg-[#F2F2F7]'
          }`}
        >
          <div
            className={`relative aspect-[5/7] w-full rounded-[3px] overflow-hidden bg-[#F5F5F7] transition-all ${
              isSelected
                ? 'ring-[3px] ring-white shadow-sm'
                : 'border border-[#E5E5EA] group-hover:border-[#C7C7CC] group-hover:shadow-sm'
            }`}
          >
            <img
              src={card.frontImage}
              alt={card.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />

            {status && (
              <div
                className={`absolute top-1.5 right-1.5 inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold shadow-sm ${
                  status === 'HAVE' ? 'bg-[#007AFF] text-white' : 'bg-[#FF3B30] text-white'
                }`}
              >
                {status === 'HAVE' ? <Check className="h-2.5 w-2.5" /> : <Heart className="h-2.5 w-2.5 fill-white" />}
                {status === 'HAVE' ? 'Have' : 'Want'}
              </div>
            )}

            {!selectionMode && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute inset-x-1.5 bottom-1.5 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <button
                  onClick={() => setCardStatus(card.id, 'HAVE')}
                  className={`flex-1 flex items-center justify-center gap-1 rounded py-1 text-[10px] font-medium border shadow-sm transition-colors ${
                    status === 'HAVE'
                      ? 'bg-[#007AFF] text-white border-[#0062CC]'
                      : 'bg-white/95 text-[#1D1D1F] border-[#C7C7CC] hover:bg-[#F2F2F7]'
                  }`}
                >
                  <Check className="h-2.5 w-2.5" /> Have
                </button>
                <button
                  onClick={() => setCardStatus(card.id, 'WISHLIST')}
                  className={`flex-1 flex items-center justify-center gap-1 rounded py-1 text-[10px] font-medium border shadow-sm transition-colors ${
                    status === 'WISHLIST'
                      ? 'bg-[#FF3B30] text-white border-[#D70015]'
                      : 'bg-white/95 text-[#1D1D1F] border-[#C7C7CC] hover:bg-[#F2F2F7]'
                  }`}
                >
                  <Heart className="h-2.5 w-2.5" /> Want
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Classic macOS Finder label */}
        <div className="mt-1 px-1 w-full flex flex-col items-center text-center leading-none">
          {card.categoryId === 'albums' || card.categoryId === 'solo-albums' ? (
            <div
              className={`inline-block max-w-full truncate rounded-[4px] px-2 py-0.5 text-[11px] font-medium leading-[1.2] transition-colors ${
                isSelected ? 'bg-[#0066E0] text-white' : 'text-[#1D1D1F]'
              }`}
            >
              {card.name}
            </div>
          ) : card.categoryId === 'fancon-tour' && card.subcategory === 'Fancon' ? (
            <div
              className={`inline-block max-w-full truncate rounded-[4px] px-2 py-0.5 text-[11px] font-medium leading-[1.2] transition-colors ${
                isSelected ? 'bg-[#0066E0] text-white' : 'text-[#1D1D1F]'
              }`}
            >
              Trading Card
            </div>
          ) : card.categoryId === 'pobs' || card.categoryId === 'solo-pobs' ? (
            <>
              <div
                className={`max-w-full truncate rounded-[4px] px-2 py-0 text-[11px] font-medium leading-[1.15] transition-colors ${
                  isSelected ? 'bg-[#0066E0] text-white' : 'text-[#1D1D1F]'
                }`}
              >
                {card.store}
              </div>
              <div className="max-w-full text-[10px] text-[#6E6E73] truncate leading-[1.15] mt-0">
                {card.notes || card.subcategory}
              </div>
            </>
          ) : card.categoryId === 'special' ? (
            <>
              <div
                className={`max-w-full truncate rounded-[4px] px-2 py-0 text-[11px] font-medium leading-[1.15] transition-colors ${
                  isSelected ? 'bg-[#0066E0] text-white' : 'text-[#1D1D1F]'
                }`}
              >
                {getAlbum(card.albumId)?.title || card.era}
              </div>
              <div className="max-w-full text-[10px] text-[#6E6E73] truncate leading-[1.15] mt-0">
                {card.notes || card.subcategory}
              </div>
            </>
          ) : (
            <>
              <div
                className={`max-w-full truncate rounded-[4px] px-2 py-0 text-[11px] font-medium leading-[1.15] transition-colors ${
                  isSelected ? 'bg-[#0066E0] text-white' : 'text-[#1D1D1F]'
                }`}
              >
                Kim Jiwoong
              </div>
              <div className="max-w-full text-[10px] text-[#6E6E73] truncate leading-[1.15] mt-0">{card.name}</div>
            </>
          )}
        </div>
      </div>
    );
  };

  const renderCardListItem = (card) => {
    const status = userStatuses[card.id];
    const isSelected = selectedCardIds.includes(card.id);
    return (
      <div
        key={card.id}
        onClick={() => {
          if (selectionMode) {
            toggleSelectCard(card.id);
          } else {
            setActiveCard(card);
            setShowBack(false);
          }
        }}
        className={`flex items-center gap-3 px-3 py-1.5 cursor-pointer transition-colors select-none ${
          isSelected
            ? 'bg-[#0066E0] text-white border-b border-[#0059C4]/40'
            : 'bg-white text-[#1D1D1F] even:bg-[#F5F5F7] hover:bg-[#ECECF0]'
        }`}
      >
        <img
          src={card.frontImage}
          alt={card.name}
          className={`h-8 w-6 rounded-[2px] object-cover shrink-0 ${
            isSelected ? 'ring-1 ring-white/60' : 'border border-[#D1D1D6]'
          }`}
        />
        <div className="min-w-0 flex-1 flex items-center gap-2">
          {card.categoryId === 'albums' || card.categoryId === 'solo-albums' ? (
            <>
              <span className={`text-[12px] font-medium truncate ${isSelected ? 'text-white' : 'text-[#1D1D1F]'}`}>
                {card.name}
              </span>
              <span className={`text-[11px] truncate hidden sm:inline ${isSelected ? 'text-white/80' : 'text-[#6E6E73]'}`}>
                • {getAlbum(card.albumId)?.title || card.era}
              </span>
            </>
          ) : card.categoryId === 'fancon-tour' && card.subcategory === 'Fancon' ? (
            <>
              <span className={`text-[12px] font-medium truncate ${isSelected ? 'text-white' : 'text-[#1D1D1F]'}`}>
                Trading Card
              </span>
              <span className={`text-[11px] truncate hidden sm:inline ${isSelected ? 'text-white/80' : 'text-[#6E6E73]'}`}>
                • {getAlbum(card.albumId)?.title || card.era}
              </span>
            </>
          ) : card.categoryId === 'pobs' || card.categoryId === 'solo-pobs' ? (
            <>
              <span className={`text-[12px] font-medium truncate ${isSelected ? 'text-white' : 'text-[#1D1D1F]'}`}>
                {card.store}
              </span>
              <span className={`text-[11px] truncate hidden sm:inline ${isSelected ? 'text-white/80' : 'text-[#6E6E73]'}`}>
                — {card.notes || card.subcategory} • {getAlbum(card.albumId)?.title || card.era}
              </span>
            </>
          ) : card.categoryId === 'special' ? (
            <>
              <span className={`text-[12px] font-medium truncate ${isSelected ? 'text-white' : 'text-[#1D1D1F]'}`}>
                {getAlbum(card.albumId)?.title || card.era}
              </span>
              <span className={`text-[11px] truncate hidden sm:inline ${isSelected ? 'text-white/80' : 'text-[#6E6E73]'}`}>
                — {card.notes || card.subcategory}
              </span>
            </>
          ) : (
            <>
              <span className={`text-[12px] font-medium truncate ${isSelected ? 'text-white' : 'text-[#1D1D1F]'}`}>
                Kim Jiwoong
              </span>
              <span className={`text-[11px] truncate hidden sm:inline ${isSelected ? 'text-white/80' : 'text-[#6E6E73]'}`}>
                — {card.name} • {getAlbum(card.albumId)?.title || card.era}
              </span>
            </>
          )}
        </div>
        {!selectionMode && (
          <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setCardStatus(card.id, 'HAVE')}
              className={`rounded px-2.5 py-0.5 text-[11px] font-medium border ${
                status === 'HAVE' ? 'bg-[#007AFF] text-white border-[#0062CC]' : 'bg-white border-[#C7C7CC] text-[#1D1D1F]'
              }`}
            >
              Have
            </button>
            <button
              onClick={() => setCardStatus(card.id, 'WISHLIST')}
              className={`rounded px-2.5 py-0.5 text-[11px] font-medium border ${
                status === 'WISHLIST' ? 'bg-[#FF3B30] text-white border-[#D70015]' : 'bg-white border-[#C7C7CC] text-[#1D1D1F]'
              }`}
            >
              Want
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className="min-h-screen w-full text-[#1D1D1F] selection:bg-[#007AFF] selection:text-white"
      style={{
        background: 'linear-gradient(135deg, #D8E2EC 0%, #BCCCDC 45%, #E4E9F2 100%)',
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, sans-serif'
      }}
    >
      {/* Top macOS Menu Bar */}
      <header className="fixed top-0 inset-x-0 z-40 h-7 px-4 flex items-center justify-between bg-white/75 backdrop-blur-md border-b border-black/10 text-[12px]">
        <div className="flex items-center gap-4">
          <button
            onClick={() => { setActivePage('home'); resetFilters(); }}
            className="font-semibold tracking-tight flex items-center gap-1.5"
          >
            <svg
              viewBox="0 0 24 22"
              className="h-3 w-3 shrink-0"
              fill="#000000"
              aria-hidden="true"
            >
              <path d="M12 6.2C9.4 6.2 7.2 6.9 5.5 8.1C4.5 5.4 3.4 2.8 4.4 2.3C5.4 1.8 8.3 4.2 9.6 5.9C10.4 5.7 11.2 5.6 12 5.6C12.8 5.6 13.6 5.7 14.4 5.9C15.7 4.2 18.6 1.8 19.6 2.3C20.6 2.8 19.5 5.4 18.5 8.1C20.2 9.3 21.2 11.6 21.2 14.1C21.2 18.2 17.1 21 12 21C6.9 21 2.8 18.2 2.8 14.1C2.8 11.6 3.8 9.3 5.5 8.1C7.2 6.9 9.4 6.2 12 6.2Z" />
            </svg>
            Kim Jiwoong Tracker
          </button>
          <div className="hidden sm:flex items-center gap-4 text-[#1D1D1F]/85">
            <button onClick={() => { setActivePage('home'); resetFilters(); }} className="hover:text-[#007AFF]">Home</button>
          </div>
        </div>

        <div className="flex items-center gap-3 text-[11px]">
          {currentUser ? (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-medium text-[#1D1D1F] bg-black/5">
                {currentUser.isAdmin ? (
                  <ShieldCheck className="h-3 w-3 text-[#007AFF]" />
                ) : (
                  <User className="h-3 w-3 text-[#6E6E73]" />
                )}
                {currentUser.name}
              </span>
              <button
                onClick={handleLogout}
                className="rounded px-2 py-0.5 font-medium text-[#6E6E73] hover:bg-black/5 hover:text-[#1D1D1F] transition-colors"
              >
                Log out
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setAuthError('');
                setAuthMode('login');
                setShowAuthModal(true);
              }}
              className="inline-flex items-center gap-1.5 rounded px-2 py-0.5 font-medium text-[#1D1D1F] hover:bg-black/10 active:bg-black/15 transition-colors"
            >
              <User className="h-3 w-3 text-[#6E6E73]" />
              Log in / Sign up
            </button>
          )}
          <span className="text-[#1D1D1F]/80 tabular-nums">{formattedDateTime}</span>
        </div>
      </header>

      {/* Main Desktop Window Area */}
      <main className="pt-11 pb-6 px-3 sm:px-6 flex justify-center">
        <div className="w-full max-w-6xl rounded-xl border border-[#B8B8BE] bg-white/95 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.22)] overflow-hidden flex flex-col min-h-[78vh]">
          {/* macOS Window Titlebar & Toolbar */}
          <div
            className="h-12 px-4 flex items-center justify-between border-b border-[#D1D1D6] shrink-0"
            style={{ background: 'linear-gradient(180deg, #F6F6F8 0%, #E7E7EB 100%)' }}
          >
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57] border border-[#E0443E]" />
              <span className="h-3 w-3 rounded-full bg-[#FEBC2E] border border-[#D89E24]" />
              <span className="h-3 w-3 rounded-full bg-[#28C840] border border-[#1AAB29]" />
            </div>

            <div className="text-[12px] font-semibold text-[#1D1D1F] truncate px-2">
              {activePage === 'home'
                ? 'Home'
                : activePage === 'admin'
                ? 'Admin Panel'
                : activePage === 'collection'
                ? 'My Collection'
                : activePage === 'wishlist'
                ? 'My Wishlist'
                : SOLO_CATEGORIES.find((s) => s.id === activePage)?.name ||
                  getCategory(activePage)?.name ||
                  'Kim Jiwoong Tracker'}
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex items-center rounded-md border border-[#C7C7CC] bg-white overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 ${viewMode === 'grid' ? 'bg-[#007AFF] text-white' : 'text-[#6E6E73] hover:bg-[#F2F2F7]'}`}
                  title="Grid view"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 ${viewMode === 'list' ? 'bg-[#007AFF] text-white' : 'text-[#6E6E73] hover:bg-[#F2F2F7]'}`}
                  title="List view"
                >
                  <List className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="relative">
                <Search className="h-3 w-3 text-[#8E8E93] absolute left-2 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-32 sm:w-44 rounded-md border border-[#C7C7CC] bg-white pl-6 pr-2 py-1 text-[11px] focus:outline-none focus:border-[#007AFF] shadow-inner"
                />
              </div>
            </div>
          </div>

          {/* Window Body: Sidebar + Content */}
          <div className="flex flex-1 min-h-0">
            {/* Sidebar */}
            <aside className="hidden md:flex w-56 shrink-0 flex-col border-r border-[#D1D1D6] bg-[#F2F2F7]/90 p-3 space-y-5 overflow-y-auto text-[12px]">
              {/* ZEROBASEONE section */}
              <div>
                <button
                  onClick={() => setZb1Expanded((prev) => !prev)}
                  className="w-full flex items-center gap-1 px-2 mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#6E6E73] hover:text-[#1D1D1F]"
                >
                  {zb1Expanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                  Zerobaseone
                </button>
                {zb1Expanded && (
                  <div className="space-y-0.5">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => { setActivePage(cat.id); resetFilters(); }}
                        className={`w-full flex items-center gap-2 rounded-md px-2 py-1.5 text-left ${
                          activePage === cat.id
                            ? 'bg-[#007AFF] text-white font-medium'
                            : 'text-[#1D1D1F] hover:bg-black/5'
                        }`}
                      >
                        {categoryIcon(cat.id, activePage === cat.id)}
                        <span className="truncate">{cat.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* SOLO CONTENT section */}
              <div>
                <button
                  onClick={() => setSoloExpanded((prev) => !prev)}
                  className="w-full flex items-center gap-1 px-2 mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#6E6E73] hover:text-[#1D1D1F]"
                >
                  {soloExpanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                  Solo Content
                </button>
                {soloExpanded && (
                  <div className="space-y-0.5">
                    {SOLO_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => { setActivePage(cat.id); resetFilters(); }}
                        className={`w-full flex items-center gap-2 rounded-md px-2 py-1.5 text-left ${
                          activePage === cat.id
                            ? 'bg-[#007AFF] text-white font-medium'
                            : 'text-[#1D1D1F] hover:bg-black/5'
                        }`}
                      >
                        {categoryIcon(cat.icon, activePage === cat.id)}
                        <span className="leading-snug">{cat.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Personal section */}
              <div>
                <button
                  onClick={() => setPersonalExpanded((prev) => !prev)}
                  className="w-full flex items-center gap-1 px-2 mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#6E6E73] hover:text-[#1D1D1F]"
                >
                  {personalExpanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                  Personal
                </button>
                {personalExpanded && (
                  <div className="space-y-0.5">
                    <button
                      onClick={() => { setActivePage('collection'); resetFilters(); }}
                      className={`w-full flex items-center justify-between rounded-md px-2 py-1.5 text-left ${
                        activePage === 'collection' ? 'bg-[#007AFF] text-white font-medium' : 'text-[#1D1D1F] hover:bg-black/5'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Check className={`h-3.5 w-3.5 shrink-0 ${activePage === 'collection' ? 'text-white' : 'text-[#34C759]'}`} />
                        My Collection
                      </span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${activePage === 'collection' ? 'bg-white/25' : 'bg-black/5 text-[#6E6E73]'}`}>
                        {counts.have}
                      </span>
                    </button>
                    <button
                      onClick={() => { setActivePage('wishlist'); resetFilters(); }}
                      className={`w-full flex items-center justify-between rounded-md px-2 py-1.5 text-left ${
                        activePage === 'wishlist' ? 'bg-[#007AFF] text-white font-medium' : 'text-[#1D1D1F] hover:bg-black/5'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Heart className={`h-3.5 w-3.5 shrink-0 ${activePage === 'wishlist' ? 'text-white' : 'text-[#FF3B30]'}`} />
                        My Wishlist
                      </span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${activePage === 'wishlist' ? 'bg-white/25' : 'bg-black/5 text-[#6E6E73]'}`}>
                        {counts.wish}
                      </span>
                    </button>
                  </div>
                )}
              </div>

              {/* Owner / Admin section (hidden for normal users) */}
              {role === 'ADMIN' && (
                <div>
                  <div className="px-2 mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#6E6E73]">
                    Owner
                  </div>
                  <button
                    onClick={() => setActivePage('admin')}
                    className={`w-full flex items-center gap-2 rounded-md px-2 py-1.5 text-left ${
                      activePage === 'admin' ? 'bg-[#007AFF] text-white font-medium' : 'text-[#1D1D1F] hover:bg-black/5'
                    }`}
                  >
                    <Layers className={`h-3.5 w-3.5 shrink-0 ${activePage === 'admin' ? 'text-white' : 'text-[#007AFF]'}`} />
                    Admin Panel
                  </button>
                </div>
              )}
            </aside>

            {/* Main Content Area */}
            <section className="flex-1 min-w-0 p-4 sm:p-6 overflow-y-auto bg-white">
              {/* HOME VIEW */}
              {activePage === 'home' && (
                <div className="space-y-6">
                  <div className="rounded-xl border border-[#D1D1D6] bg-[#F5F5F7] p-5">
                    <h1 className="text-xl font-semibold tracking-tight text-[#1D1D1F]">
                      Kim Jiwoong Tracker
                    </h1>
                    <p className="text-[12px] text-[#6E6E73] mt-1">
                      Your personal archive for tracking and organizing your collection, making everything even easier.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-[13px] font-semibold text-[#1D1D1F] mb-3">Recently Added</h2>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2.5">
                      {albums.map((album) => {
                        const albumCards = photocards.filter((c) => c.albumId === album.id);
                        if (albumCards.length === 0) return null;
                        const topCard = albumCards[0];
                        const backCard = albumCards[1] || albumCards[0];
                        return (
                          <button
                            key={album.id}
                            onClick={() => {
                              setActivePage('albums');
                              setSelectedAlbumId(album.id);
                            }}
                            className="group text-left focus:outline-none"
                          >
                            <div className="relative aspect-[5/7] w-full pt-2 pl-2">
                              {/* Stacked back card */}
                              <img
                                src={backCard.frontImage}
                                alt=""
                                aria-hidden="true"
                                className="absolute inset-0 top-2 left-0 w-[92%] h-[94%] rounded-xl object-cover border border-[#D1D1D6] shadow-sm -rotate-3 transition-transform duration-300 group-hover:-rotate-6"
                              />
                              {/* Front card */}
                              <img
                                src={topCard.frontImage}
                                alt={album.title}
                                className="relative z-10 w-[94%] h-[94%] ml-auto rounded-lg object-cover border border-[#D1D1D6] bg-white shadow-sm transition-transform duration-300 group-hover:-translate-y-1"
                              />
                            </div>
                            <div className="mt-1.5 text-center">
                              <div className="text-[11px] font-semibold text-[#1D1D1F] truncate">
                                {album.title}
                              </div>
                              <div className="text-[10px] text-[#6E6E73]">
                                {albumCards.length} {albumCards.length === 1 ? 'photocard' : 'photocards'}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* CATALOG / COLLECTION / WISHLIST VIEWS */}
              {activePage !== 'home' && activePage !== 'admin' && (
                <div className="space-y-4">
                  {/* Inline Filter Bar */}
                  <div className="flex flex-wrap lg:flex-nowrap items-center gap-2 pb-3 border-b border-[#E5E5EA]">
                    <select
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value)}
                      className="rounded-md border border-[#C7C7CC] bg-white px-2.5 py-1 text-[12px] text-[#1D1D1F] shrink-0"
                    >
                      <option value="recent">Recently Added</option>
                      <option value="oldest">Oldest First</option>
                    </select>
                    <select
                      value={selectedAlbumId}
                      onChange={(e) => setSelectedAlbumId(e.target.value)}
                      className="rounded-md border border-[#C7C7CC] bg-white px-2.5 py-1 text-[12px] text-[#1D1D1F] max-w-[280px] sm:max-w-[330px] truncate"
                    >
                      <option value="ALL">Category</option>
                      {albums
                        .filter((a) => {
                          if (activePage === 'solo-albums' || activePage === 'solo-pobs') return SOLO_ALBUM_IDS.includes(a.id);
                          if (activePage === 'solo-merch') return SOLO_MERCH_IDS.includes(a.id);
                          if (activePage === 'special') return BROADCAST_SPECIAL_ALBUM_IDS.includes(a.id);
                          if (activePage === 'fancon-tour') return FANCON_TOUR_ALBUM_IDS.includes(a.id);
                          if (activePage === 'merch-collabs') return MERCH_COLLABS_ALBUM_IDS.includes(a.id);
                          if (activePage === 'albums' || activePage === 'pobs') {
                            return (
                              a.id !== 'special' &&
                              !SOLO_ALBUM_IDS.includes(a.id) &&
                              !SOLO_MERCH_IDS.includes(a.id) &&
                              !FANCON_TOUR_ALBUM_IDS.includes(a.id) &&
                              !MERCH_COLLABS_ALBUM_IDS.includes(a.id)
                            );
                          }
                          return true;
                        })
                        .map((a) => (
                          <option key={a.id} value={a.id}>{a.title}</option>
                        ))}
                    </select>
                    {(activePage === 'pobs' || activePage === 'solo-pobs') && (
                      <select
                        value={selectedStore}
                        onChange={(e) => setSelectedStore(e.target.value)}
                        className="rounded-md border border-[#C7C7CC] bg-white px-2.5 py-1 text-[12px] text-[#1D1D1F] max-w-[170px] sm:max-w-[190px] truncate"
                      >
                        <option value="ALL">Stores</option>
                        {uniqueStores.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    )}

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={selectionMode ? 'select' : 'off'}
                        onChange={(e) => {
                          const val = e.target.value;
                          if (val === 'select') {
                            setSelectionMode(true);
                          } else if (val === 'off') {
                            setSelectionMode(false);
                            setSelectedCardIds([]);
                          } else if (val === 'HAVE' || val === 'WISHLIST' || val === 'CLEAR') {
                            applyBatchStatus(val === 'CLEAR' ? null : val);
                          }
                        }}
                        className="rounded-md border border-[#C7C7CC] bg-white px-2.5 py-1 text-[12px] text-[#1D1D1F]"
                      >
                        <option value="off">Select</option>
                        <option value="select">
                          {selectionMode ? `Selecting (${selectedCardIds.length})` : 'Select Multiple'}
                        </option>
                        {selectionMode && selectedCardIds.length > 0 && (
                          <>
                            <option value="HAVE">Add to Collection (Have)</option>
                            <option value="WISHLIST">Add to Wishlist (Want)</option>
                            <option value="CLEAR">Clear status</option>
                          </>
                        )}
                      </select>
                      {(sortOrder !== 'recent' || selectedAlbumId !== 'ALL' || selectedStore !== 'ALL' || searchQuery) && (
                        <button
                          onClick={resetFilters}
                          className="text-[11px] font-medium text-[#007AFF] hover:underline shrink-0"
                        >
                          Clear Filters
                        </button>
                      )}
                      <span className="text-[11px] text-[#8E8E93]">
                        {filteredCards.length} item(s)
                      </span>
                    </div>
                  </div>

                  {/* Batch Action Bar */}
                  {selectionMode && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#007AFF]/30 bg-[#F0F7FF] px-3 py-2 text-[12px]">
                      <span className="font-medium text-[#1D1D1F]">
                        {selectedCardIds.length === 0
                          ? 'Click cards to select them'
                          : `${selectedCardIds.length} card(s) selected`}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          disabled={selectedCardIds.length === 0}
                          onClick={() => applyBatchStatus('HAVE')}
                          className="inline-flex items-center gap-1 rounded-md bg-[#007AFF] px-2.5 py-1 text-[11px] font-medium text-white disabled:opacity-40"
                        >
                          <Check className="h-3 w-3" /> Have
                        </button>
                        <button
                          disabled={selectedCardIds.length === 0}
                          onClick={() => applyBatchStatus('WISHLIST')}
                          className="inline-flex items-center gap-1 rounded-md bg-[#FF3B30] px-2.5 py-1 text-[11px] font-medium text-white disabled:opacity-40"
                        >
                          <Heart className="h-3 w-3" /> Want
                        </button>
                        <button
                          disabled={selectedCardIds.length === 0}
                          onClick={() => applyBatchStatus(null)}
                          className="rounded-md border border-[#C7C7CC] bg-white px-2.5 py-1 text-[11px] font-medium text-[#1D1D1F] disabled:opacity-40"
                        >
                          Clear
                        </button>
                        <button
                          onClick={() => {
                            setSelectionMode(false);
                            setSelectedCardIds([]);
                          }}
                          className="rounded-md px-2 py-1 text-[11px] font-medium text-[#6E6E73] hover:text-[#1D1D1F]"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  {filteredCards.length === 0 && activePage !== 'albums' && activePage !== 'pobs' && activePage !== 'special' && activePage !== 'fancon-tour' ? (
                    <div className="py-16 text-center rounded-lg border border-dashed border-[#C7C7CC] bg-[#F9F9FB]">
                      <p className="text-[14px] font-medium text-[#1D1D1F]">No photocards found.</p>
                      <p className="text-[12px] text-[#6E6E73] mt-1">Try adjusting your filters or exploring another category.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <h2 className="text-xl font-semibold tracking-tight text-[#1D1D1F]">
                        {activePage === 'collection'
                          ? 'My Collection'
                          : activePage === 'wishlist'
                          ? 'My Wishlist'
                          : SOLO_CATEGORIES.find((s) => s.id === activePage)?.name ||
                            getCategory(activePage)?.name ||
                            'Albums'}
                      </h2>

                      {albums.map((album) => {
                        if ((activePage === 'solo-albums' || activePage === 'solo-pobs') && !SOLO_ALBUM_IDS.includes(album.id)) return null;
                        if (activePage !== 'solo-albums' && activePage !== 'solo-pobs' && SOLO_ALBUM_IDS.includes(album.id)) return null;
                        if (activePage === 'solo-merch' && !SOLO_MERCH_IDS.includes(album.id)) return null;
                        if (activePage !== 'solo-merch' && SOLO_MERCH_IDS.includes(album.id)) return null;
                        if (activePage === 'special' && !BROADCAST_SPECIAL_ALBUM_IDS.includes(album.id)) return null;
                        if (activePage !== 'special' && album.id === 'special') return null;
                        if (activePage === 'fancon-tour' && !FANCON_TOUR_ALBUM_IDS.includes(album.id)) return null;
                        if (activePage !== 'fancon-tour' && FANCON_TOUR_ALBUM_IDS.includes(album.id)) return null;
                        if (activePage === 'merch-collabs' && !MERCH_COLLABS_ALBUM_IDS.includes(album.id)) return null;
                        if (activePage !== 'merch-collabs' && MERCH_COLLABS_ALBUM_IDS.includes(album.id)) return null;
                        if (selectedAlbumId !== 'ALL' && selectedAlbumId !== album.id) return null;
                        const groupCards = filteredCards.filter((c) => c.albumId === album.id);
                        const hasActiveFilter = Boolean(searchQuery.trim()) || selectedStore !== 'ALL';
                        const alwaysShowAllEras =
                          !hasActiveFilter &&
                          (activePage === 'albums' ||
                            activePage === 'solo-albums' ||
                            activePage === 'pobs' ||
                            activePage === 'solo-pobs' ||
                            activePage === 'solo-merch' ||
                            activePage === 'special' ||
                            activePage === 'fancon-tour' ||
                            activePage === 'merch-collabs');
                        if (groupCards.length === 0 && !alwaysShowAllEras) return null;
                        const isCollapsed = !!collapsedAlbums[album.id];
                        return (
                          <div key={album.id} className="space-y-2">
                            <button
                              type="button"
                              onClick={() => toggleAlbumCollapse(album.id)}
                              className="w-full flex items-center justify-between rounded-md border border-[#E5E5EA] bg-[#F9F9FB] hover:bg-[#F2F2F7] px-3 py-1.5 transition-colors"
                            >
                              <span className="text-[11px] font-medium uppercase tracking-wider text-[#6E6E73]">
                                {album.title}
                              </span>
                              {isCollapsed ? (
                                <ChevronRight className="h-3.5 w-3.5 text-[#8E8E93]" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5 text-[#8E8E93]" />
                              )}
                            </button>

                            {!isCollapsed && (
                              groupCards.length === 0 ? (
                                <div className="px-3 py-2 text-[11px] text-[#8E8E93] italic">
                                  No photocards added yet.
                                </div>
                              ) : viewMode === 'grid' ? (
                                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2.5">
                                  {groupCards.map(renderCardGridItem)}
                                </div>
                              ) : (
                                <div className="rounded-lg border border-[#E5E5EA] overflow-hidden">
                                  {groupCards.map(renderCardListItem)}
                                </div>
                              )
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* ADMIN PANEL */}
              {activePage === 'admin' && role === 'ADMIN' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5E5EA]">
                    <div>
                      <h2 className="text-[16px] font-semibold text-[#1D1D1F]">Admin Panel</h2>
                      <p className="text-[12px] text-[#6E6E73]">Manage photocards, categories, and albums.</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {['cards', 'categories', 'albums', 'info'].map((t) => (
                        <button
                          key={t}
                          onClick={() => setAdminTab(t)}
                          className={`rounded-md px-3 py-1.5 text-[12px] font-medium border ${
                            adminTab === t ? 'bg-[#007AFF] text-white border-[#0062CC]' : 'bg-white border-[#C7C7CC] text-[#1D1D1F]'
                          }`}
                        >
                          {t === 'cards' ? 'Photocards' : t === 'categories' ? 'Categories' : t === 'albums' ? 'Albums' : 'Info Fields'}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={handleExportBackup}
                        className="rounded-md px-2.5 py-1.5 text-[12px] font-medium border border-[#C7C7CC] bg-white text-[#1D1D1F] hover:bg-[#F2F2F7]"
                        title="Download a .json backup of all data and settings"
                      >
                        Export Backup
                      </button>
                      <label className="rounded-md px-2.5 py-1.5 text-[12px] font-medium border border-[#C7C7CC] bg-white text-[#1D1D1F] hover:bg-[#F2F2F7] cursor-pointer">
                        Import Backup
                        <input
                          type="file"
                          accept=".json,application/json"
                          className="hidden"
                          onChange={handleImportBackup}
                        />
                      </label>
                    </div>
                  </div>

                  {adminTab === 'cards' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                      <form onSubmit={handlePublishCard} className="lg:col-span-5 rounded-lg border border-[#D1D1D6] bg-[#F5F5F7] p-4 space-y-3 h-fit">
                        <h3 className="text-[13px] font-semibold">Add Photocard</h3>

                        <div className="space-y-1">
                          <label className="block text-[11px] font-medium text-[#6E6E73]">Section</label>
                          <select
                            value={newCard.artistId}
                            onChange={(e) => {
                              const nextArtist = e.target.value;
                              const nextCat =
                                nextArtist === 'solo'
                                  ? SOLO_CATEGORIES[0].id
                                  : categories[0]?.id || 'albums';
                              setNewCard({ ...newCard, artistId: nextArtist, categoryId: nextCat });
                            }}
                            className="w-full rounded-md border border-[#C7C7CC] bg-white px-2 py-1.5 text-[12px]"
                          >
                            <option value="zb1">Zerobaseone</option>
                            <option value="solo">Solo Content</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[11px] font-medium text-[#6E6E73]">Name</label>
                          <input
                            type="text"
                            required
                            value={newCard.name}
                            onChange={(e) => setNewCard({ ...newCard, name: e.target.value })}
                            placeholder="Name / Identification"
                            className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[11px] font-medium text-[#6E6E73]">Album</label>
                          <select
                            value={newCard.albumId}
                            onChange={(e) => setNewCard({ ...newCard, albumId: e.target.value })}
                            className="w-full rounded-md border border-[#C7C7CC] bg-white px-2 py-1.5 text-[12px]"
                          >
                            {albums.map((a) => (
                              <option key={a.id} value={a.id}>
                                {a.title}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[11px] font-medium text-[#6E6E73]">Category</label>
                          <select
                            value={newCard.categoryId}
                            onChange={(e) => {
                              const nextCat = e.target.value;
                              const subs = getSubcategoriesForCategory(nextCat);
                              const nextAlbumId = subs.length > 0 ? subs[0].id : newCard.albumId;
                              setNewCard({ ...newCard, categoryId: nextCat, albumId: nextAlbumId });
                            }}
                            className="w-full rounded-md border border-[#C7C7CC] bg-white px-2 py-1.5 text-[12px]"
                          >
                            {(newCard.artistId === 'solo' ? SOLO_CATEGORIES : categories).map((cat) => (
                              <option key={cat.id} value={cat.id}>
                                {cat.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        {(newCard.artistId === 'solo' || getSubcategoriesForCategory(newCard.categoryId).length > 0) && (
                          <div className="space-y-1">
                            <label className="block text-[11px] font-medium text-[#6E6E73]">Subcategory</label>
                            <select
                              value={
                                getSubcategoriesForCategory(newCard.categoryId).some((s) => s.id === newCard.albumId)
                                  ? newCard.albumId
                                  : ''
                              }
                              onChange={(e) => setNewCard({ ...newCard, albumId: e.target.value })}
                              className="w-full rounded-md border border-[#C7C7CC] bg-white px-2 py-1.5 text-[12px]"
                            >
                              {getSubcategoriesForCategory(newCard.categoryId).length === 0 ? (
                                <option value="">(None)</option>
                              ) : (
                                getSubcategoriesForCategory(newCard.categoryId).map((sub) => (
                                  <option key={sub.id} value={sub.id}>
                                    {sub.title}
                                  </option>
                                ))
                              )}
                            </select>
                          </div>
                        )}

                        <div className="space-y-1">
                          <label className="block text-[11px] font-medium text-[#6E6E73]">Store</label>
                          <select
                            value={newCard.store}
                            onChange={(e) => {
                              if (e.target.value === '__ADD_NEW__') {
                                setAddingStore(true);
                              } else {
                                setAddingStore(false);
                                setNewCard({ ...newCard, store: e.target.value });
                              }
                            }}
                            className="w-full rounded-md border border-[#C7C7CC] bg-white px-2 py-1.5 text-[12px]"
                          >
                            <option value="">(Optional)</option>
                            {uniqueStores.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                            <option value="__ADD_NEW__">+ Add new store...</option>
                          </select>
                          {addingStore && (
                            <div className="flex items-center gap-1.5 pt-1">
                              <input
                                type="text"
                                autoFocus
                                value={newStoreInput}
                                onChange={(e) => setNewStoreInput(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleAddCustomStore();
                                  }
                                }}
                                placeholder="New store / event name..."
                                className="flex-1 rounded-md border border-[#007AFF] bg-white px-2.5 py-1 text-[12px] focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={handleAddCustomStore}
                                className="rounded-md bg-[#007AFF] px-2.5 py-1 text-[11px] font-medium text-white hover:bg-[#0062CC]"
                              >
                                Add
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setAddingStore(false);
                                  setNewStoreInput('');
                                }}
                                className="rounded-md border border-[#C7C7CC] bg-white px-2 py-1 text-[11px] text-[#6E6E73] hover:bg-[#F2F2F7]"
                              >
                                Cancel
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[11px] font-medium text-[#6E6E73]">Version</label>
                          <select
                            value={newCard.version}
                            onChange={(e) => {
                              if (e.target.value === '__ADD_NEW__') {
                                setAddingVersion(true);
                              } else {
                                setAddingVersion(false);
                                setNewCard({ ...newCard, version: e.target.value });
                              }
                            }}
                            className="w-full rounded-md border border-[#C7C7CC] bg-white px-2 py-1.5 text-[12px]"
                          >
                            <option value="">(Optional)</option>
                            {versionOptions.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                            <option value="__ADD_NEW__">+ Add new version...</option>
                          </select>
                          {addingVersion && (
                            <div className="flex items-center gap-1.5 pt-1">
                              <input
                                type="text"
                                autoFocus
                                value={newVersionInput}
                                onChange={(e) => setNewVersionInput(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleAddCustomVersion();
                                  }
                                }}
                                placeholder="New version name..."
                                className="flex-1 rounded-md border border-[#007AFF] bg-white px-2.5 py-1 text-[12px] focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={handleAddCustomVersion}
                                className="rounded-md bg-[#007AFF] px-2.5 py-1 text-[11px] font-medium text-white hover:bg-[#0062CC]"
                              >
                                Add
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setAddingVersion(false);
                                  setNewVersionInput('');
                                }}
                                className="rounded-md border border-[#C7C7CC] bg-white px-2 py-1 text-[11px] text-[#6E6E73] hover:bg-[#F2F2F7]"
                              >
                                Cancel
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[11px] font-medium text-[#6E6E73]">
                            {newCard.categoryId === 'special' ? 'Week / Type' : 'Type'}
                          </label>
                          <select
                            value={newCard.notes}
                            onChange={(e) => {
                              if (e.target.value === '__ADD_NEW__') {
                                setAddingType(true);
                              } else {
                                setAddingType(false);
                                setNewCard({ ...newCard, notes: e.target.value });
                              }
                            }}
                            className="w-full rounded-md border border-[#C7C7CC] bg-white px-2 py-1.5 text-[12px]"
                          >
                            <option value="">(Optional)</option>
                            {typeOptions.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                            <option value="__ADD_NEW__">+ Add new type...</option>
                          </select>
                          {addingType && (
                            <div className="flex items-center gap-1.5 pt-1">
                              <input
                                type="text"
                                autoFocus
                                value={newTypeInput}
                                onChange={(e) => setNewTypeInput(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleAddCustomType();
                                  }
                                }}
                                placeholder="New type / benefit..."
                                className="flex-1 rounded-md border border-[#007AFF] bg-white px-2.5 py-1 text-[12px] focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={handleAddCustomType}
                                className="rounded-md bg-[#007AFF] px-2.5 py-1 text-[11px] font-medium text-white hover:bg-[#0062CC]"
                              >
                                Add
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setAddingType(false);
                                  setNewTypeInput('');
                                }}
                                className="rounded-md border border-[#C7C7CC] bg-white px-2 py-1 text-[11px] text-[#6E6E73] hover:bg-[#F2F2F7]"
                              >
                                Cancel
                              </button>
                            </div>
                          )}
                        </div>

                        {newCard.categoryId === 'fancon-tour' && (
                          <>
                            <div className="space-y-1">
                              <label className="block text-[11px] font-medium text-[#6E6E73]">Merch</label>
                              <input
                                type="text"
                                value={newCard.merch}
                                onChange={(e) => setNewCard({ ...newCard, merch: e.target.value })}
                                placeholder="Optional (e.g., Candle, Necklace)"
                                className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="block text-[11px] font-medium text-[#6E6E73]">Region</label>
                              <input
                                type="text"
                                value={newCard.region}
                                onChange={(e) => setNewCard({ ...newCard, region: e.target.value })}
                                placeholder="Optional (e.g., Seoul, Japan, Global)"
                                className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]"
                              />
                            </div>
                          </>
                        )}

                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <label className="flex flex-col items-center justify-center rounded-md border border-dashed border-[#C7C7CC] bg-white p-2.5 text-[11px] text-[#6E6E73] cursor-pointer hover:bg-[#F2F2F7] overflow-hidden h-20">
                            {newCard.frontPreview ? (
                              <img src={newCard.frontPreview} alt="Front preview" className="h-full w-auto object-cover rounded" />
                            ) : (
                              <>
                                <Upload className="h-4 w-4 mb-1" />
                                Front
                              </>
                            )}
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleImageUpload(e, 'front')}
                            />
                          </label>
                          <label className="flex flex-col items-center justify-center rounded-md border border-dashed border-[#C7C7CC] bg-white p-2.5 text-[11px] text-[#6E6E73] cursor-pointer hover:bg-[#F2F2F7] overflow-hidden h-20">
                            {newCard.backPreview ? (
                              <img src={newCard.backPreview} alt="Back preview" className="h-full w-auto object-cover rounded" />
                            ) : (
                              <>
                                <ImageIcon className="h-4 w-4 mb-1" />
                                Back
                              </>
                            )}
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleImageUpload(e, 'back')}
                            />
                          </label>
                        </div>

                        <button
                          type="submit"
                          className="w-full rounded-md bg-[#007AFF] py-1.5 text-[12px] font-medium text-white shadow-sm hover:bg-[#0062CC]"
                        >
                          Publish Photocard
                        </button>
                      </form>

                      <div className="lg:col-span-7 space-y-2 max-h-[620px] overflow-y-auto pr-1">
                        {photocards.map((card) => (
                          <div
                            key={card.id}
                            className="flex items-center justify-between gap-3 rounded-lg border border-[#E5E5EA] bg-white px-3 py-2"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={card.frontImage}
                                alt={card.name}
                                className="h-10 w-8 rounded object-cover border border-[#D1D1D6] shrink-0"
                              />
                              <div className="min-w-0">
                                <div className="text-[12px] font-semibold truncate">{card.name}</div>
                                <div className="text-[11px] text-[#6E6E73] truncate">
                                  {getAlbum(card.albumId)?.title || card.era}
                                  {card.store ? ` • ${card.store}` : ''}
                                  {card.version ? ` • ${card.version}` : ''}
                                </div>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeleteCard(card.id)}
                              className="p-1.5 text-[#FF3B30] hover:bg-[#FF3B30]/10 rounded shrink-0"
                              title="Delete photocard"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {adminTab === 'categories' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                      <form onSubmit={handleAddCategory} className="lg:col-span-5 rounded-lg border border-[#D1D1D6] bg-[#F5F5F7] p-4 space-y-3 h-fit">
                        <h3 className="text-[13px] font-semibold">New Category</h3>
                        <input type="text" required value={newCatName} onChange={(e) => setNewCatName(e.target.value)} placeholder="Category name" className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]" />
                        <textarea value={newCatDesc} onChange={(e) => setNewCatDesc(e.target.value)} placeholder="Description" rows={2} className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]" />
                        <button type="submit" className="w-full rounded-md bg-[#007AFF] py-1.5 text-[12px] font-medium text-white">Add Category</button>
                      </form>
                      <div className="lg:col-span-7 space-y-2">
                        {categories.map((cat) => (
                          <div key={cat.id} className="rounded-lg border border-[#E5E5EA] bg-white px-3.5 py-2.5">
                            <div className="text-[12px] font-semibold">{cat.name}</div>
                            <div className="text-[11px] text-[#6E6E73]">{cat.description}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {adminTab === 'albums' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                      <form onSubmit={handleAddAlbum} className="lg:col-span-5 rounded-lg border border-[#D1D1D6] bg-[#F5F5F7] p-4 space-y-3 h-fit">
                        <h3 className="text-[13px] font-semibold">New Album</h3>
                        <input type="text" required value={newAlbumTitle} onChange={(e) => setNewAlbumTitle(e.target.value)} placeholder="Album title" className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]" />
                        <input type="text" value={newAlbumEra} onChange={(e) => setNewAlbumEra(e.target.value)} placeholder="Era (e.g., 3rd Mini Album)" className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]" />
                        <button type="submit" className="w-full rounded-md bg-[#007AFF] py-1.5 text-[12px] font-medium text-white">Create Album</button>
                      </form>
                      <div className="lg:col-span-7 space-y-2">
                        {albums.map((alb) => (
                          <div key={alb.id} className="rounded-lg border border-[#E5E5EA] bg-white px-3.5 py-2.5 flex items-center justify-between">
                            <div>
                              <div className="text-[12px] font-semibold">{alb.title}</div>
                              <div className="text-[11px] text-[#6E6E73]">{alb.era}</div>
                            </div>
                            <span className="text-[11px] text-[#8E8E93]">{alb.releaseDate}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {adminTab === 'info' && (
                    <div className="rounded-lg border border-[#D1D1D6] bg-[#F5F5F7] p-4 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h3 className="text-[13px] font-semibold">Edit Card Preview Info Fields</h3>
                          <p className="text-[11px] text-[#6E6E73]">
                            Choose a category (and optional subcategory/album) to rename, show/hide, or add labels shown in the photocard detail window.
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            value={editingInfoCatId}
                            onChange={(e) => {
                              setEditingInfoCatId(e.target.value);
                              setEditingInfoSubId('ALL');
                            }}
                            className="rounded-md border border-[#C7C7CC] bg-white px-2.5 py-1.5 text-[12px]"
                          >
                            {categories.map((cat) => (
                              <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                          </select>
                          <select
                            value={editingInfoSubId}
                            onChange={(e) => setEditingInfoSubId(e.target.value)}
                            className="rounded-md border border-[#C7C7CC] bg-white px-2.5 py-1.5 text-[12px]"
                          >
                            <option value="ALL">All subcategories (default)</option>
                            {getSubcategoriesForCategory(editingInfoCatId).map((sub) => (
                              <option key={sub.id} value={sub.id}>{sub.title}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {(() => {
                        const activeKey = getInfoConfigKey(editingInfoCatId, editingInfoSubId);
                        const currentFields = getFieldsForCategory(
                          editingInfoCatId,
                          editingInfoSubId !== 'ALL' ? editingInfoSubId : null
                        );
                        return (
                          <>
                            <div className="space-y-2">
                              {currentFields.map((field, idx) => (
                                <div key={field.key} className="rounded-md border border-[#E5E5EA] bg-white px-3 py-2 space-y-1.5">
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="checkbox"
                                      checked={field.enabled}
                                      onChange={(e) => {
                                        const list = [...currentFields];
                                        list[idx] = { ...list[idx], enabled: e.target.checked };
                                        saveCategoryInfoFields({ ...categoryInfoFields, [activeKey]: list });
                                      }}
                                      className="h-3.5 w-3.5 accent-[#007AFF]"
                                    />
                                    <input
                                      type="text"
                                      value={field.label}
                                      onChange={(e) => {
                                        const list = [...currentFields];
                                        list[idx] = { ...list[idx], label: e.target.value };
                                        saveCategoryInfoFields({ ...categoryInfoFields, [activeKey]: list });
                                      }}
                                      className="flex-1 rounded border border-[#C7C7CC] px-2 py-1 text-[12px] focus:outline-none focus:border-[#007AFF]"
                                    />
                                    <span className="text-[10px] text-[#8E8E93] font-mono hidden sm:inline">
                                      {field.key}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const list = currentFields.filter((_, i) => i !== idx);
                                        saveCategoryInfoFields({ ...categoryInfoFields, [activeKey]: list });
                                      }}
                                      className="p-1 text-[#FF3B30] hover:bg-[#FF3B30]/10 rounded"
                                      title="Remove field"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                  {getSuggestionsForField(field.key).length > 0 && (
                                    <div className="flex flex-wrap items-center gap-1 pl-5">
                                      <span className="text-[10px] text-[#8E8E93] mr-0.5">Saved values:</span>
                                      {getSuggestionsForField(field.key).slice(0, 12).map((val) => (
                                        <span
                                          key={val}
                                          className="rounded-full bg-[#F2F2F7] border border-[#E5E5EA] px-2 py-0.5 text-[10px] text-[#1D1D1F]"
                                        >
                                          {val}
                                        </span>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>

                            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E5E5EA]">
                              <select
                                value={newInfoFieldKey}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setNewInfoFieldKey(val);
                                  if (val !== 'custom' && !newInfoFieldLabel.trim()) {
                                    const labels = {
                                      album: 'Album',
                                      event: 'Event',
                                      store: 'Store',
                                      version: 'Version',
                                      type: 'Type',
                                      merch: 'Merch',
                                      region: 'Region',
                                      date: 'Date'
                                    };
                                    setNewInfoFieldLabel(labels[val] || '');
                                  }
                                }}
                                className="rounded-md border border-[#C7C7CC] bg-white px-2.5 py-1.5 text-[12px]"
                              >
                                <option value="custom">Custom field</option>
                                <option value="album">Album</option>
                                <option value="event">Event</option>
                                <option value="store">Store</option>
                                <option value="version">Version</option>
                                <option value="type">Type</option>
                                <option value="merch">Merch</option>
                                <option value="region">Region</option>
                                <option value="date">Date / Year</option>
                              </select>
                              <input
                                type="text"
                                value={newInfoFieldLabel}
                                onChange={(e) => setNewInfoFieldLabel(e.target.value)}
                                placeholder="Field label (e.g., Date, Region, Merch)..."
                                className="flex-1 min-w-[180px] rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const label = newInfoFieldLabel.trim();
                                  if (!label) return;
                                  const key =
                                    newInfoFieldKey === 'custom'
                                      ? label.toLowerCase().replace(/[^a-z0-9]+/g, '_')
                                      : newInfoFieldKey;
                                  const list = [...currentFields, { key, label, enabled: true }];
                                  saveCategoryInfoFields({ ...categoryInfoFields, [activeKey]: list });
                                  setNewInfoFieldLabel('');
                                  setNewInfoFieldKey('custom');
                                  showToast(`Added "${label}" (${key}) field`);
                                }}
                                className="inline-flex items-center gap-1 rounded-md bg-[#007AFF] px-3 py-1.5 text-[12px] font-medium text-white hover:bg-[#0062CC]"
                              >
                                <Plus className="h-3.5 w-3.5" /> Add Field
                              </button>
                            </div>
                          </>
                        );
                      })()}
                    </div>
                  )}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      {/* Card Preview Modal */}
      {activeCard && (
        <div
          onClick={() => {
            setActiveCard(null);
            setIsEditingModalCard(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-[2px] p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-xl bg-white border border-[#B8B8BE] shadow-[0_28px_70px_-15px_rgba(0,0,0,0.35)] overflow-hidden"
          >
            <div
              className="h-10 px-3.5 flex items-center justify-between border-b border-[#D1D1D6]"
              style={{ background: 'linear-gradient(180deg, #F6F6F8 0%, #E7E7EB 100%)' }}
            >
              <button
                onClick={() => {
                  setActiveCard(null);
                  setIsEditingModalCard(false);
                }}
                className="flex items-center gap-1.5"
                title="Close window"
              >
                <span className="h-3 w-3 rounded-full bg-[#FF5F57] border border-[#E0443E]" />
                <span className="h-3 w-3 rounded-full bg-[#FEBC2E] border border-[#D89E24]" />
                <span className="h-3 w-3 rounded-full bg-[#28C840] border border-[#1AAB29]" />
              </button>
              <span className="text-[12px] font-semibold text-[#1D1D1F] truncate px-2">IMG.png</span>
              <button
                onClick={() => {
                  setActiveCard(null);
                  setIsEditingModalCard(false);
                }}
                className="text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="flex flex-col items-center gap-3">
                <img
                  src={activeCard.frontImage}
                  alt={activeCard.name}
                  className="w-56 aspect-[5/7] rounded-xl object-cover border border-[#E5E5EA] shadow-sm"
                />
              </div>

              <div className="flex flex-col justify-between h-full">
                <div>
                  <div className="pb-3 border-b border-[#E5E5EA] flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-[16px] font-semibold text-[#1D1D1F]">Kim Jiwoong</h3>
                      <p className="text-[12px] text-[#6E6E73]">Information</p>
                    </div>
                    {role === 'ADMIN' && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            if (isEditingModalCard && activeCard) {
                              const fields = getFieldsForCategory(activeCard.categoryId, activeCard.albumId);
                              fields.forEach((f) => {
                                const val =
                                  f.key === 'album'
                                    ? activeCard.era || getAlbum(activeCard.albumId)?.title || ''
                                    : f.key === 'type'
                                    ? activeCard.notes || ''
                                    : activeCard[f.key] || '';
                                rememberFieldValue(f.key, val);
                              });
                              saveCardEditsToSupabase(activeCard);
                            }
                            setIsEditingModalCard((prev) => !prev);
                          }}
                          className={`rounded-md px-2.5 py-1 text-[11px] font-medium border transition-colors ${
                            isEditingModalCard
                              ? 'bg-[#007AFF] text-white border-[#0062CC]'
                              : 'bg-white text-[#1D1D1F] border-[#C7C7CC] hover:bg-[#F2F2F7]'
                          }`}
                        >
                          {isEditingModalCard ? 'Done' : 'Edit'}
                        </button>
                        {isEditingModalCard && (
                          <button
                            type="button"
                            onClick={() => {
                              handleDeleteCard(activeCard.id);
                              setActiveCard(null);
                              setIsEditingModalCard(false);
                            }}
                            className="p-1 text-[#FF3B30] hover:bg-[#FF3B30]/10 rounded border border-[#FF3B30]/30"
                            title="Delete photocard"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {!isEditingModalCard ? (
                    <dl className="mt-4 space-y-2.5 text-[12px]">
                      {getFieldsForCategory(activeCard.categoryId, activeCard.albumId)
                        .filter((f) => f.enabled)
                        .map((field) => (
                          <div key={field.key} className="flex justify-between gap-4">
                            <dt className="text-[#6E6E73] shrink-0">{field.label}</dt>
                            <dd className="font-medium text-[#1D1D1F] text-right">
                              {getCardFieldValue(activeCard, field.key)}
                            </dd>
                          </div>
                        ))}
                    </dl>
                  ) : (
                    (() => {
                      const configKey = getInfoConfigKey(activeCard.categoryId, activeCard.albumId);
                      const fields = getFieldsForCategory(activeCard.categoryId, activeCard.albumId);
                      const updateCardField = (key, val) => {
                        setPhotocards((prev) =>
                          prev.map((c) => (c.id === activeCard.id ? { ...c, [key]: val } : c))
                        );
                        setActiveCard((prev) => (prev ? { ...prev, [key]: val } : prev));
                      };
                      return (
                        <div className="mt-3 space-y-2 text-[12px]">
                          {fields.map((field, idx) => (
                            <div key={field.key} className="flex items-center gap-1.5">
                              <input
                                type="checkbox"
                                checked={field.enabled}
                                onChange={(e) => {
                                  const next = [...fields];
                                  next[idx] = { ...next[idx], enabled: e.target.checked };
                                  saveCategoryInfoFields({ ...categoryInfoFields, [configKey]: next });
                                }}
                                className="h-3.5 w-3.5 accent-[#007AFF] shrink-0"
                                title="Show or hide this field"
                              />
                              <input
                                type="text"
                                value={field.label}
                                onChange={(e) => {
                                  const next = [...fields];
                                  next[idx] = { ...next[idx], label: e.target.value };
                                  saveCategoryInfoFields({ ...categoryInfoFields, [configKey]: next });
                                }}
                                placeholder="Label"
                                className="w-24 shrink-0 rounded border border-[#D1D1D6] bg-[#F5F5F7] px-1.5 py-0.5 text-[11px] font-medium text-[#6E6E73] focus:outline-none focus:border-[#007AFF] focus:bg-white focus:text-[#1D1D1F]"
                              />
                              <input
                                type="text"
                                list={`kjt-list-${field.key}`}
                                value={
                                  field.key === 'album'
                                    ? activeCard.era || getAlbum(activeCard.albumId)?.title || ''
                                    : field.key === 'type'
                                    ? activeCard.notes || ''
                                    : activeCard[field.key] || ''
                                }
                                onChange={(e) => {
                                  const targetKey =
                                    field.key === 'album'
                                      ? 'era'
                                      : field.key === 'type'
                                      ? 'notes'
                                      : field.key;
                                  updateCardField(targetKey, e.target.value);
                                }}
                                onBlur={(e) => rememberFieldValue(field.key, e.target.value)}
                                placeholder={`${field.label}...`}
                                className="flex-1 min-w-0 rounded border border-[#C7C7CC] px-1.5 py-0.5 text-[11px] font-medium text-[#1D1D1F] focus:outline-none focus:border-[#007AFF]"
                              />
                              <datalist id={`kjt-list-${field.key}`}>
                                {getSuggestionsForField(field.key).map((opt) => (
                                  <option key={opt} value={opt} />
                                ))}
                              </datalist>
                              <button
                                type="button"
                                onClick={() => {
                                  const next = fields.filter((_, i) => i !== idx);
                                  saveCategoryInfoFields({ ...categoryInfoFields, [configKey]: next });
                                }}
                                className="p-0.5 text-[#FF3B30] hover:bg-[#FF3B30]/10 rounded shrink-0"
                                title="Remove field"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            </div>
                          ))}
                          <div className="flex items-center gap-1.5 pt-2 border-t border-[#E5E5EA]">
                            <input
                              type="text"
                              value={modalNewFieldLabel}
                              onChange={(e) => setModalNewFieldLabel(e.target.value)}
                              placeholder="New field label..."
                              className="flex-1 rounded border border-[#C7C7CC] px-2 py-1 text-[11px] focus:outline-none focus:border-[#007AFF]"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const label = modalNewFieldLabel.trim();
                                if (!label) return;
                                const key = label.toLowerCase().replace(/[^a-z0-9]+/g, '_');
                                const next = [...fields, { key, label, enabled: true }];
                                saveCategoryInfoFields({ ...categoryInfoFields, [configKey]: next });
                                setModalNewFieldLabel('');
                              }}
                              className="inline-flex items-center gap-1 rounded bg-[#007AFF] px-2 py-1 text-[11px] font-medium text-white hover:bg-[#0062CC]"
                            >
                              <Plus className="h-3 w-3" /> Add
                            </button>
                          </div>
                        </div>
                      );
                    })()
                  )}
                </div>

                {/* Have / Want actions in preview modal */}
                <div className="mt-5 pt-4 border-t border-[#E5E5EA] flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCardStatus(activeCard.id, 'HAVE')}
                    className={`flex-1 flex items-center justify-center gap-1.5 rounded-md py-1.5 text-[12px] font-medium border shadow-sm transition-colors ${
                      userStatuses[activeCard.id] === 'HAVE'
                        ? 'bg-[#007AFF] text-white border-[#0062CC]'
                        : 'bg-white text-[#1D1D1F] border-[#C7C7CC] hover:bg-[#F2F2F7]'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                    {userStatuses[activeCard.id] === 'HAVE' ? 'Have (Selected)' : 'Have'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCardStatus(activeCard.id, 'WISHLIST')}
                    className={`flex-1 flex items-center justify-center gap-1.5 rounded-md py-1.5 text-[12px] font-medium border shadow-sm transition-colors ${
                      userStatuses[activeCard.id] === 'WISHLIST'
                        ? 'bg-[#FF3B30] text-white border-[#D70015]'
                        : 'bg-white text-[#1D1D1F] border-[#C7C7CC] hover:bg-[#F2F2F7]'
                    }`}
                  >
                    <Heart className={`h-3.5 w-3.5 ${userStatuses[activeCard.id] === 'WISHLIST' ? 'fill-white' : ''}`} />
                    {userStatuses[activeCard.id] === 'WISHLIST' ? 'Want (Selected)' : 'Want'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Auth Modal (Log in / Sign up) */}
      {showAuthModal && (
        <div
          onClick={() => setShowAuthModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[2px] p-4"
        >
          <form
            onSubmit={handleAuthSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-xl bg-white border border-[#B8B8BE] shadow-[0_28px_70px_-15px_rgba(0,0,0,0.35)] overflow-hidden"
          >
            <div
              className="h-10 px-3.5 flex items-center justify-between border-b border-[#D1D1D6]"
              style={{ background: 'linear-gradient(180deg, #F6F6F8 0%, #E7E7EB 100%)' }}
            >
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowAuthModal(false)}
                  className="h-3 w-3 rounded-full bg-[#FF5F57] border border-[#E0443E]"
                  title="Close"
                />
                <span className="h-3 w-3 rounded-full bg-[#FEBC2E] border border-[#D89E24]" />
                <span className="h-3 w-3 rounded-full bg-[#28C840] border border-[#1AAB29]" />
              </div>
              <span className="text-[12px] font-semibold text-[#1D1D1F]">
                {authMode === 'login' ? 'Log in to Account' : 'Create Account'}
              </span>
              <button
                type="button"
                onClick={() => setShowAuthModal(false)}
                className="text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 space-y-3">
              <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#F2F2F7] p-1">
                <button
                  type="button"
                  onClick={() => { setAuthMode('login'); setAuthError(''); }}
                  className={`rounded-md py-1 text-[11px] font-medium transition-colors ${
                    authMode === 'login' ? 'bg-white text-[#1D1D1F] shadow-sm' : 'text-[#6E6E73]'
                  }`}
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => { setAuthMode('signup'); setAuthError(''); }}
                  className={`rounded-md py-1 text-[11px] font-medium transition-colors ${
                    authMode === 'signup' ? 'bg-white text-[#1D1D1F] shadow-sm' : 'text-[#6E6E73]'
                  }`}
                >
                  Sign up
                </button>
              </div>

              {authMode === 'signup' && (
                <input
                  type="text"
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                  placeholder="Your name or nickname"
                  className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-2 text-[12px] focus:outline-none focus:border-[#007AFF]"
                />
              )}
              <input
                type="email"
                autoFocus
                required
                value={authEmail}
                onChange={(e) => {
                  setAuthEmail(e.target.value);
                  setAuthError('');
                }}
                placeholder="Your email"
                className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-2 text-[12px] focus:outline-none focus:border-[#007AFF]"
              />
              <input
                type="password"
                required
                value={authPassword}
                onChange={(e) => {
                  setAuthPassword(e.target.value);
                  setAuthError('');
                }}
                placeholder="Your password"
                className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-2 text-[12px] focus:outline-none focus:border-[#007AFF]"
              />
              {authError && (
                <p className="text-[11px] font-medium text-[#FF3B30]">{authError}</p>
              )}
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAuthModal(false)}
                  className="rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px] font-medium text-[#1D1D1F] hover:bg-[#F2F2F7]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-[#007AFF] px-4 py-1.5 text-[12px] font-medium text-white shadow-sm hover:bg-[#0062CC]"
                >
                  {authMode === 'login' ? 'Log in' : 'Sign up'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-lg bg-[#1D1D1F]/90 text-white px-4 py-2 text-[12px] font-medium shadow-lg backdrop-blur-sm">
          {toast}
        </div>
      )}
    </div>
  );
}
