import React, { useState, useMemo, useEffect } from 'react';
import {
  Disc3,
  Store,
  Star,
  ShoppingBag,
  Ticket,
  Folder,
  Check,
  Heart,
  Search,
  LayoutGrid,
  List,
  ChevronDown,
  ChevronRight,
  Layers,
  Upload,
  Image as ImageIcon,
  Trash2,
  Plus,
  X,
  User,
  ShieldCheck
} from 'lucide-react';

const createCardArt = (artist, label, colors, isBack = false) => {
  // Generate inline SVG photocard placeholder art (clean build)
  const [c1, c2, text] = colors || ['#E2E8F0', '#F8FAFC', '#334155'];
  const escapeXml = (str) =>
    String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  const safeArtist = escapeXml(artist);
  const safeLabel = escapeXml(label);
  const svg = isBack
    ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 350">
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c2}"/><stop offset="100%" stop-color="${c1}"/></linearGradient></defs>
        <rect width="250" height="350" fill="url(#g)"/>
        <rect x="14" y="14" width="222" height="322" rx="10" fill="none" stroke="${text}" stroke-opacity="0.2" stroke-width="1.5"/>
        <text x="125" y="170" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="${text}" letter-spacing="2">${safeLabel}</text>
        <text x="125" y="192" text-anchor="middle" font-family="sans-serif" font-size="10" fill="${text}" opacity="0.6">${safeArtist}</text>
      </svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 350">
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
        <rect width="250" height="350" fill="url(#g)"/>
        <circle cx="125" cy="145" r="52" fill="${text}" fill-opacity="0.08"/>
        <text x="125" y="150" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="600" fill="${text}" opacity="0.75">${safeArtist}</text>
        <text x="125" y="295" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="${text}" letter-spacing="1.5">${safeLabel}</text>
      </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

const INITIAL_CATEGORIES = [
  { id: 'albums', name: 'Albums', description: 'Official album inclusion photocards.' },
  { id: 'pobs', name: 'Store Benefits and Lucky Draws', description: 'Pre-order benefits and lucky draw photocards.' },
  { id: 'special', name: 'Broadcast and Special', description: 'Music show broadcast and special event cards.' },
  { id: 'fancon-tour', name: 'Fancon and Tours', description: 'Fancon, world tour, and cinema trading cards.' },
  { id: 'merch-collabs', name: "Merch, Collab's and Others", description: 'Pop-ups, Seasons Greetings, merch, and collaborations.' }
];

// QQ Music cards that show a star rating
const isStarlight = (id, store, version, subcategory) =>
  store === 'QQ Music' &&
  subcategory === 'Pre-Order Benefit' &&
  version !== 'Gift Pack' &&
  version !== 'Group' &&
  !['pc-pob-ascend-23', 'pc-pob-ascend-24', 'pc-pob-ascend-25'].includes(id);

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
  'HMV',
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
  // Youth In The Shade (5 cards)
  ...[
    ['Youth Version', 'YOUTH VER.', 'Photobook', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['Youth Version', 'YOUTH VER.', 'Photobook', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['Shade Version', 'SHADE VER.', 'Photobook', ['#E2E8F0', '#F8FAFC', '#334155']],
    ['Shade Version', 'SHADE VER.', 'Photobook', ['#E2E8F0', '#F8FAFC', '#334155']],
    ['Digipack', 'DIGIPACK VER.', 'Digipack', ['#FDE68A', '#FFFBEB', '#78350F']]
  ].map(([name, label, version, colors], i) => ({
    id: `pc-yits-${i + 1}`,
    name,
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'youth-in-the-shade',
    era: 'YOUTH IN THE SHADE',
    version,
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', label, colors),
    backImage: createCardArt('Kim Jiwoong', 'YOUTH IN THE SHADE', colors, true)
  })),
  // Melting Point (9 cards)
  ...[
    ['pc-001', 'Fairytale Version', 'MELTING POINT • FAIRYTALE', 'Photobook', ['#DBEAFE', '#F8FAFC', '#1E3A8A']],
    ['pc-mp-2', 'Fairytale Version', 'FAIRYTALE VER.', 'Photobook', ['#DBEAFE', '#F8FAFC', '#1E3A8A']],
    ['pc-mp-3', 'Loyalty Version', 'LOYALTY VER.', 'Photobook', ['#F1F5F9', '#FFFFFF', '#0F172A']],
    ['pc-mp-4', 'Loyalty Version', 'LOYALTY VER.', 'Photobook', ['#F1F5F9', '#FFFFFF', '#0F172A']],
    ['pc-mp-5', 'Mystery Version', 'MYSTERY VER.', 'Photobook', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-mp-6', 'Mystery Version', 'MYSTERY VER.', 'Photobook', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-mp-7', 'Digipack', 'DIGIPACK', 'Digipack', ['#DBEAFE', '#F8FAFC', '#1E3A8A']],
    ['pc-mp-8', 'Digipack', 'DIGIPACK', 'Digipack', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-mp-9', 'Lenticular', 'LENTICULAR', 'Lenticular', ['#F1F5F9', '#FFFFFF', '#0F172A']]
  ].map(([id, name, label, version, colors]) => ({
    id,
    name,
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version,
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', label, colors),
    backImage: createCardArt('Kim Jiwoong', 'MELTING POINT', colors, true)
  })),
  // Yura Yura (5 cards)
  ...[
    ['Limited A', 'YURA YURA • A', ['#FCE7F3', '#FFF1F2', '#BE185D']],
    ['Limited B', 'YURA YURA • B', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['Standard Unit', 'STANDARD UNIT', ['#FFE4E6', '#FFF1F2', '#9F1239']],
    ['Standard Unit', 'STANDARD UNIT', ['#FCE7F3', '#FFF1F2', '#BE185D']],
    ['Solo Jacket', 'SOLO JACKET', ['#FBCFE8', '#FDF2F8', '#9D174D']]
  ].map(([name, label, colors], i) => ({
    id: `pc-yy-${i + 1}`,
    name,
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'yura-yura',
    era: 'YURA YURA',
    version: name,
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', label, colors),
    backImage: createCardArt('Kim Jiwoong', 'YURA YURA', colors, true)
  })),
  // You Had Me At Hello (12 cards)
  ...[
    ['Solar Version', 'SOLAR VER.', ['#FED7AA', '#FFF7ED', '#9A3412']],
    ['Solar ID', 'SOLAR ID', ['#FED7AA', '#FFF7ED', '#9A3412']],
    ['Eclipse Version', 'ECLIPSE VER.', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['Eclipse Version', 'ECLIPSE VER.', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['Sunshower Version', 'SUNSHOWER VER.', ['#BAE6FD', '#F0F9FF', '#075985']],
    ['Digipack', 'DIGIPACK', ['#CBD5E1', '#F8FAFC', '#0F172A']],
    ...Array(6).fill(['Zerose Version', 'ZEROSE VER.', ['#DBEAFE', '#EFF6FF', '#1E3A8A']])
  ].map(([name, label, colors], i) => ({
    id: `pc-yhmah-${i + 1}`,
    name,
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'you-had-me-at-hello',
    era: 'YOU HAD ME AT HELLO',
    version: name,
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', label, colors),
    backImage: createCardArt('Kim Jiwoong', 'YOU HAD ME AT HELLO', colors, true)
  })),
  // Cinema Paradise (9 cards)
  ...[
    ['Romance Version', 'ROMANCE VER.', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['Sci-fi Version', 'SCI-FI VER.', ['#CBD5E1', '#F8FAFC', '#0F172A']],
    ['Digipack', 'DIGIPACK', ['#E5E7EB', '#F9FAFB', '#374151']],
    ['Digipack', 'DIGIPACK', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['Zerose Version', 'ZEROSE VER.', ['#CBD5E1', '#F8FAFC', '#0F172A']],
    ['Zerose Version Unit', 'ZEROSE UNIT', ['#E5E7EB', '#F9FAFB', '#374151']],
    ['Zerose Version Unit', 'ZEROSE UNIT', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['Film Version', 'FILM VER.', ['#CBD5E1', '#F8FAFC', '#0F172A']],
    ['Film Clean Version', 'FILM CLEAN', ['#E5E7EB', '#F9FAFB', '#374151']]
  ].map(([name, label, colors], i) => ({
    id: `pc-cp-${i + 1}`,
    name,
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'cinema-paradise',
    era: 'CINEMA PARADISE',
    version: name,
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', label, colors),
    backImage: createCardArt('Kim Jiwoong', 'CINEMA PARADISE', colors, true)
  })),
  // Prezent (7 cards)
  ...[
    ['Limited A', 'LIMITED A', ['#FECACA', '#FEF2F2', '#991B1B']],
    ['Limited B', 'LIMITED B', ['#BBF7D0', '#F0FDF4', '#166534']],
    ['Anime Version', 'ANIME VER.', ['#FDE68A', '#FFFBEB', '#92400E']],
    ['Anime Version', 'ANIME VER.', ['#FECACA', '#FEF2F2', '#991B1B']],
    ['Standard Welcome Back', 'WELCOME BACK', ['#BBF7D0', '#F0FDF4', '#166534']],
    ['Standard Twrowing Kiss', 'THROWING KISS', ['#FDE68A', '#FFFBEB', '#92400E']],
    ['Gift Box', 'GIFT BOX', ['#FECACA', '#FEF2F2', '#991B1B']]
  ].map(([name, label, colors], i) => ({
    id: `pc-pz-${i + 1}`,
    name,
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'prezent',
    era: 'PREZENT',
    version: name,
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', label, colors),
    backImage: createCardArt('Kim Jiwoong', 'PREZENT', colors, true)
  })),
  // Blue Paradise (9 cards)
  ...[
    ['Hide Version', 'HIDE VER.', ['#BFDBFE', '#EFF6FF', '#1D4ED8']],
    ['Hide Unit Version', 'HIDE UNIT VER.', ['#99F6E4', '#F0FDFA', '#115E59']],
    ['Seek Version', 'SEEK VER.', ['#BAE6FD', '#F0F9FF', '#0369A1']],
    ['Digipack', 'DIGIPACK', ['#BFDBFE', '#EFF6FF', '#1D4ED8']],
    ['Digipack', 'DIGIPACK', ['#99F6E4', '#F0FDFA', '#115E59']],
    ['Zerose Version', 'ZEROSE VER.', ['#BAE6FD', '#F0F9FF', '#0369A1']],
    ['Key Cap Version', 'KEY CAP VER.', ['#BFDBFE', '#EFF6FF', '#1D4ED8']],
    ['Key Cap Hands Version', 'KEY CAP HANDS', ['#99F6E4', '#F0FDFA', '#115E59']],
    ['Key Cap Concept Version', 'KEY CAP CONCEPT', ['#BAE6FD', '#F0F9FF', '#0369A1']]
  ].map(([name, label, colors], i) => ({
    id: `pc-bp-${i + 1}`,
    name,
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'blue-paradise',
    era: 'BLUE PARADISE',
    version: name,
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', label, colors),
    backImage: createCardArt('Kim Jiwoong', 'BLUE PARADISE', colors, true)
  })),
  // Never Say Never
  ...[
    ...Array(4).fill(['Icon Version', 'ICON VER.', ['#FECDD3', '#FFF1F2', '#9F1239']]),
    ...Array(4).fill(['Ordinary Version', 'ORDINARY VER.', ['#E2E8F0', '#F8FAFC', '#1E293B']]),
    ...Array(4).fill(['Slum Dunk Version', 'SLUM DUNK VER.', ['#FDE68A', '#FFFBEB', '#92400E']]),
    ...Array(2).fill(['Scents', 'SCENTS', ['#DDD6FE', '#F5F3FF', '#5B21B6']]),
    ...Array(2).fill(['Keyring Version', 'KEYRING VER.', ['#BFDBFE', '#EFF6FF', '#1D4ED8']]),
    ['Digipack', 'DIGIPACK', ['#CBD5E1', '#F8FAFC', '#0F172A']],
    ['Digipack Group Version', 'DIGIPACK GROUP', ['#A7F3D0', '#ECFDF5', '#065F46']]
  ].map(([name, label, colors], i) => ({
    id: `pc-nsn-${i + 1}`,
    name,
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'never-say-never',
    era: 'NEVER SAY NEVER',
    version: name,
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', label, colors),
    backImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER', colors, true)
  })),
  // Iconik (6 cards)
  ...[
    ['Standart', 'STANDART', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['Standart', 'STANDART', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['Standart', 'STANDART', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['Solo Jacket', 'SOLO JACKET', ['#C7D2FE', '#EEF2FF', '#3730A3']],
    ['Solo Jacket', 'SOLO JACKET', ['#C7D2FE', '#EEF2FF', '#3730A3']],
    ['Solo Jacket', 'SOLO JACKET', ['#C7D2FE', '#EEF2FF', '#3730A3']]
  ].map(([name, label, colors], i) => ({
    id: `pc-ico-${i + 1}`,
    name,
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'iconik',
    era: 'ICONIK',
    version: name,
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', label, colors),
    backImage: createCardArt('Kim Jiwoong', 'ICONIK', colors, true)
  })),
  // Compacted albums: Re-Flow, Ascend, Kaikilove, Fine Control
  ...[
    ['pc-ref-1', 'Photocard', 're-flow', 'RE-FLOW', 'Photocard', 'PHOTOCARD', 2026, ['#A7F3D0', '#ECFDF5', '#065F46']],
    ['pc-ref-2', 'Warranty Card', 're-flow', 'RE-FLOW', 'Warranty Card', 'WARRANTY CARD', 2026, ['#99F6E4', '#F0FDFA', '#115E59']],
    ...Array(2).fill(['1 Version', 'ascend', 'ASCEND', '1 Version', '1 VER.', 2026, ['#FED7AA', '#FFF7ED', '#9A3412']]).map((item, i) => [`pc-asc-${i + 1}`, ...item]),
    ...Array(2).fill(['10 Version', 'ascend', 'ASCEND', '10 Version', '10 VER.', 2026, ['#FEF08A', '#FEFCE8', '#854D0E']]).map((item, i) => [`pc-asc-${i + 3}`, ...item]),
    ...Array(2).fill(['11 Version', 'ascend', 'ASCEND', '11 Version', '11 VER.', 2026, ['#FDE68A', '#FFFBEB', '#78350F']]).map((item, i) => [`pc-asc-${i + 5}`, ...item]),
    ...Array(2).fill(['LP Version', 'ascend', 'ASCEND', 'LP Version', 'LP VER.', 2026, ['#FBCFE8', '#FDF2F8', '#9D174D']]).map((item, i) => [`pc-asc-${i + 7}`, ...item]),
    ...Array(2).fill(['Keyring Version', 'ascend', 'ASCEND', 'Keyring Version', 'KEYRING VER.', 2026, ['#BFDBFE', '#EFF6FF', '#1D4ED8']]).map((item, i) => [`pc-asc-${i + 9}`, ...item]),
    ...Array(2).fill(['Limited Edition', 'kaikilove', 'KAIKILOVE', 'Limited Edition', 'LIMITED ED.', 2026, ['#FBCFE8', '#FDF2F8', '#9D174D']]).map((item, i) => [`pc-kai-${i + 1}`, ...item]),
    ...Array(3).fill(['Standart', 'kaikilove', 'KAIKILOVE', 'Standart', 'STANDART', 2026, ['#FFE4E6', '#FFF1F2', '#BE123C']]).map((item, i) => [`pc-kai-${i + 3}`, ...item]),
    ...Array(3).fill(['Solo Jacket', 'kaikilove', 'KAIKILOVE', 'Solo Jacket', 'SOLO JACKET', 2026, ['#FCE7F3', '#FFF1F2', '#831843']]).map((item, i) => [`pc-kai-${i + 6}`, ...item]),
    ...Array(4).fill(['Tension Version', 'fine-control', 'FINE CONTROL', 'Tension Version', 'TENSION VER.', 2026, ['#CBD5E1', '#F8FAFC', '#0F172A']]).map((item, i) => [`pc-fc-${i + 1}`, ...item]),
    ...Array(3).fill(['Tempo Version', 'fine-control', 'FINE CONTROL', 'Tempo Version', 'TEMPO VER.', 2026, ['#E5E7EB', '#F9FAFB', '#1F2937']]).map((item, i) => [`pc-fc-${i + 5}`, ...item]),
    ['pc-fc-8', 'LP Version', 'fine-control', 'FINE CONTROL', 'LP Version', 'LP VER.', 2026, ['#DBEAFE', '#EFF6FF', '#1E40AF']]
  ].map(([id, name, albumId, era, version, label, year, colors]) => ({
    id,
    name,
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId,
    era,
    version,
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', label, colors),
    backImage: createCardArt('Kim Jiwoong', era, colors, true)
  })),
  // Compacted Store Benefits and Lucky Draws (3 cards per era)
  ...[
    ['pc-pob-yits-1', 'Ktown4u Pre-Order Benefit', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Pre-Order Benefit', 'Ktown4u', 2023, 'KTOWN4U • POB', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-pob-yits-2', 'Ktown4u China Pre-Order Benefit', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Pre-Order Benefit', 'Ktown4u China', 2023, 'KTOWN4U CN • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-yits-3', 'Ktown4u Pop-Up Store', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Pop-Up Store', 'Ktown4u', 2023, 'KTOWN4U • POP-UP', ['#E2E8F0', '#F8FAFC', '#334155']],
    ['pc-pob-yits-4', 'Ktown4u Lucky Draw', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Lucky Draw', 'Ktown4u', 2023, 'KTOWN4U • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-yits-5', 'Ktown4u Lucky Draw', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Digipack', 'Lucky Draw', 'Ktown4u', 2023, 'KTOWN4U • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-yits-6', 'Withmuu Pre-Order Benefit', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Pre-Order Benefit', 'Withmuu', 2023, 'WITHMUU • POB', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-pob-yits-7', 'Withmuu Lucky Draw', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Lucky Draw', 'Withmuu', 2023, 'WITHMUU • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-yits-8', 'Withmuu Lucky Draw', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Digipack', 'Lucky Draw', 'Withmuu', 2023, 'WITHMUU • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-yits-9', 'Soundwave Pre-Order Benefit', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Pre-Order Benefit', 'Soundwave', 2023, 'SOUNDWAVE • POB', ['#FCE7F3', '#FFF1F2', '#9D174D']],
    ['pc-pob-yits-10', 'Soundwave Lucky Draw', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Lucky Draw', 'Soundwave', 2023, 'SOUNDWAVE • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-yits-11', 'Soundwave Lucky Draw', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Digipack', 'Lucky Draw', 'Soundwave', 2023, 'SOUNDWAVE • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-yits-12', 'Jump Up Pre-Order Benefit', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Pre-Order Benefit', 'Jump Up', 2023, 'JUMP UP • POB', ['#FED7AA', '#FFF7ED', '#9A3412']],
    ['pc-pob-yits-13', 'Jump Up Lucky Draw', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Lucky Draw', 'Jump Up', 2023, 'JUMP UP • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-yits-14', 'Jump Up Lucky Draw', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Digipack', 'Lucky Draw', 'Jump Up', 2023, 'JUMP UP • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-yits-15', 'Everline Pre-Order Benefit', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Pre-Order Benefit', 'Everline', 2023, 'EVERLINE • POB', ['#E2E8F0', '#F8FAFC', '#334155']],
    ['pc-pob-yits-16', 'Everline Lucky Draw', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Lucky Draw', 'Everline', 2023, 'EVERLINE • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-yits-17', 'Everline Lucky Draw', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Digipack', 'Lucky Draw', 'Everline', 2023, 'EVERLINE • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-yits-18', 'Makestar Pre-Order Benefit', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Pre-Order Benefit', 'Makestar', 2023, 'MAKESTAR • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-yits-19', 'Makestar Videocall', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Videocall', 'Makestar', 2023, 'MAKESTAR • VC', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-yits-20', 'Mwave Pre-Order Benefit', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Pre-Order Benefit', 'Mwave', 2023, 'MWAVE • POB', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['pc-pob-yits-21', 'Mwave Pre-Order Benefit', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Pre-Order Benefit', 'Mwave', 2023, 'MWAVE • POB 2.0', ['#C7D2FE', '#EEF2FF', '#3730A3'], '2.0'],
    ['pc-pob-yits-22', 'Tower Records Pre-Order Benefit', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Pre-Order Benefit', 'Tower Records', 2023, 'TOWER • POB', ['#FECACA', '#FEF2F2', '#991B1B']],
    ['pc-pob-yits-23', 'Tower Records Pre-Order Benefit', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Pre-Order Benefit', 'Tower Records', 2023, 'TOWER • POB', ['#FECACA', '#FEF2F2', '#991B1B']],
    ['pc-pob-yits-24', 'Apple Music Pre-Order Benefit', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Pre-Order Benefit', 'Apple Music', 2023, 'APPLE MUSIC • POB', ['#BBF7D0', '#F0FDF4', '#166534']],
    ['pc-pob-yits-25', 'Namil Pre-Order Benefit', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Pre-Order Benefit', 'Namil', 2023, 'NAMIL • POB', ['#BAE6FD', '#F0F9FF', '#0369A1']],
    ['pc-pob-yits-26', 'Olive Young Pre-Order Benefit', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Pre-Order Benefit', 'Olive Young', 2023, 'OLIVE YOUNG • POB', ['#A7F3D0', '#ECFDF5', '#065F46']],
    ['pc-pob-mp-1', 'Makestar Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Makestar', 2023, 'MAKESTAR • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-mp-2', 'Makestar Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Makestar', 2023, 'MAKESTAR • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-mp-3', 'Makestar Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Makestar', 2023, 'MAKESTAR • POB 2.0', ['#FEF08A', '#FEFCE8', '#854D0E'], '2.0'],
    ['pc-pob-mp-4', 'Makestar Videocall', 'melting-point', 'MELTING POINT', 'Photobook', 'Videocall', 'Makestar', 2023, 'MAKESTAR • VC', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-mp-5', 'Makestar Lucky Draw', 'melting-point', 'MELTING POINT', 'Photobook', 'Lucky Draw', 'Makestar', 2023, 'MAKESTAR • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], '1.0'],
    ['pc-pob-mp-6', 'Makestar Lucky Draw', 'melting-point', 'MELTING POINT', 'Digipack', 'Lucky Draw', 'Makestar', 2023, 'MAKESTAR • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3'], '1.0'],
    ['pc-pob-mp-7', 'Makestar Lucky Draw', 'melting-point', 'MELTING POINT', 'Set Version', 'Lucky Draw', 'Makestar', 2023, 'MAKESTAR • LD SET', ['#DDD6FE', '#F5F3FF', '#5B21B6'], '1.0'],
    ['pc-pob-mp-8', 'Makestar Lucky Draw', 'melting-point', 'MELTING POINT', 'Photobook', 'Lucky Draw', 'Makestar', 2023, 'MAKESTAR • LD 2.0', ['#C7D2FE', '#EEF2FF', '#3730A3'], '2.0'],
    ['pc-pob-mp-9', 'Makestar Lucky Draw', 'melting-point', 'MELTING POINT', 'Photobook', 'Lucky Draw', 'Makestar', 2023, 'MAKESTAR • LD 2.0', ['#C7D2FE', '#EEF2FF', '#3730A3'], '2.0'],
    ['pc-pob-mp-10', 'Ktown4u Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Ktown4u', 2023, 'KTOWN4U • POB', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-pob-mp-11', 'Ktown4u Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Ktown4u', 2023, 'KTOWN4U • POB', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-pob-mp-12', 'Ktown4u China Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Ktown4u China', 2023, 'KTOWN4U CN • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-mp-13', 'Ktown4u Videocall', 'melting-point', 'MELTING POINT', 'Photobook', 'Videocall', 'Ktown4u', 2023, 'KTOWN4U • VC', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-mp-14', 'Ktown4u Pop-Up Store', 'melting-point', 'MELTING POINT', 'Photobook', 'Pop-Up Store', 'Ktown4u', 2023, 'KTOWN4U • POP-UP', ['#E2E8F0', '#F8FAFC', '#334155']],
    ['pc-pob-mp-15', 'Ktown4u Pop-Up Store', 'melting-point', 'MELTING POINT', 'Photobook', 'Pop-Up Store', 'Ktown4u', 2023, 'KTOWN4U • POP-UP', ['#E2E8F0', '#F8FAFC', '#334155']],
    ['pc-pob-mp-16', 'Ktown4u Lucky Draw', 'melting-point', 'MELTING POINT', 'Photobook', 'Lucky Draw', 'Ktown4u', 2023, 'KTOWN4U • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-mp-17', 'Ktown4u Lucky Draw', 'melting-point', 'MELTING POINT', 'Digipack', 'Lucky Draw', 'Ktown4u', 2023, 'KTOWN4U • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-mp-18', 'Ktown4u Lucky Draw', 'melting-point', 'MELTING POINT', 'Set Version', 'Lucky Draw', 'Ktown4u', 2023, 'KTOWN4U • LD SET', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['pc-pob-mp-19', 'Everline Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Everline', 2023, 'EVERLINE • POB', ['#E2E8F0', '#F8FAFC', '#334155']],
    ['pc-pob-mp-20', 'Everline Lucky Draw', 'melting-point', 'MELTING POINT', 'Photobook', 'Lucky Draw', 'Everline', 2023, 'EVERLINE • LD PB 1.0', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], '1.0'],
    ['pc-pob-mp-21', 'Everline Lucky Draw', 'melting-point', 'MELTING POINT', 'Digipack', 'Lucky Draw', 'Everline', 2023, 'EVERLINE • LD DIGI 1.0', ['#E0E7FF', '#EEF2FF', '#3730A3'], '1.0'],
    ['pc-pob-mp-22', 'Everline Lucky Draw', 'melting-point', 'MELTING POINT', 'Set Version', 'Lucky Draw', 'Everline', 2023, 'EVERLINE • LD SET 1.0', ['#DDD6FE', '#F5F3FF', '#5B21B6'], '1.0'],
    ['pc-pob-mp-23', 'Everline Lucky Draw', 'melting-point', 'MELTING POINT', 'Photobook', 'Lucky Draw', 'Everline', 2023, 'EVERLINE • LD PB 2.0', ['#BFDBFE', '#EFF6FF', '#1D4ED8'], '2.0'],
    ['pc-pob-mp-24', 'Everline Lucky Draw', 'melting-point', 'MELTING POINT', 'Digipack', 'Lucky Draw', 'Everline', 2023, 'EVERLINE • LD DIGI 2.0', ['#C7D2FE', '#EEF2FF', '#3730A3'], '2.0'],
    ['pc-pob-mp-25', 'Everline Lucky Draw', 'melting-point', 'MELTING POINT', 'Set Version', 'Lucky Draw', 'Everline', 2023, 'EVERLINE • LD SET 2.0', ['#DDD6FE', '#F5F3FF', '#5B21B6'], '2.0'],
    ['pc-pob-mp-26', 'Withmuu Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Withmuu', 2023, 'WITHMUU • POB', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-pob-mp-27', 'Withmuu Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Withmuu', 2023, 'WITHMUU • POB', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-pob-mp-28', 'Withmuu Lucky Draw', 'melting-point', 'MELTING POINT', 'Photobook', 'Lucky Draw', 'Withmuu', 2023, 'WITHMUU • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-mp-29', 'Withmuu Lucky Draw', 'melting-point', 'MELTING POINT', 'Digipack', 'Lucky Draw', 'Withmuu', 2023, 'WITHMUU • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-mp-30', 'Withmuu Lucky Draw', 'melting-point', 'MELTING POINT', 'Set Version', 'Lucky Draw', 'Withmuu', 2023, 'WITHMUU • LD SET', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['pc-pob-mp-31', 'Apple Music Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Apple Music', 2023, 'APPLE MUSIC • POB', ['#BBF7D0', '#F0FDF4', '#166534']],
    ['pc-pob-mp-32', 'Apple Music Lucky Draw', 'melting-point', 'MELTING POINT', 'Photobook', 'Lucky Draw', 'Apple Music', 2023, 'APPLE MUSIC • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-mp-33', 'Apple Music Lucky Draw', 'melting-point', 'MELTING POINT', 'Digipack', 'Lucky Draw', 'Apple Music', 2023, 'APPLE MUSIC • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-mp-34', 'Apple Music Lucky Draw', 'melting-point', 'MELTING POINT', 'Set Version', 'Lucky Draw', 'Apple Music', 2023, 'APPLE MUSIC • LD SET', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['pc-pob-mp-35', 'Beatroad Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Beatroad', 2023, 'BEATROAD • POB', ['#FCE7F3', '#FFF1F2', '#9D174D']],
    ['pc-pob-mp-36', 'Beatroad Lucky Draw', 'melting-point', 'MELTING POINT', 'Photobook', 'Lucky Draw', 'Beatroad', 2023, 'BEATROAD • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-mp-37', 'Beatroad Lucky Draw', 'melting-point', 'MELTING POINT', 'Digipack', 'Lucky Draw', 'Beatroad', 2023, 'BEATROAD • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-mp-38', 'Beatroad Lucky Draw', 'melting-point', 'MELTING POINT', 'Set Version', 'Lucky Draw', 'Beatroad', 2023, 'BEATROAD • LD SET', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['pc-pob-mp-39', 'Jump Up Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Jump Up', 2023, 'JUMP UP • POB', ['#FED7AA', '#FFF7ED', '#9A3412']],
    ['pc-pob-mp-40', 'Jump Up Lucky Draw', 'melting-point', 'MELTING POINT', 'Photobook', 'Lucky Draw', 'Jump Up', 2023, 'JUMP UP • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-mp-41', 'Jump Up Lucky Draw', 'melting-point', 'MELTING POINT', 'Digipack', 'Lucky Draw', 'Jump Up', 2023, 'JUMP UP • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-mp-42', 'Jump Up Lucky Draw', 'melting-point', 'MELTING POINT', 'Set Version', 'Lucky Draw', 'Jump Up', 2023, 'JUMP UP • LD SET', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['pc-pob-mp-43', 'Olive Young Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Olive Young', 2023, 'OLIVE YOUNG • POB', ['#A7F3D0', '#ECFDF5', '#065F46']],
    ['pc-pob-mp-44', 'Olive Young Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Olive Young', 2023, 'OLIVE YOUNG • POB', ['#A7F3D0', '#ECFDF5', '#065F46']],
    ['pc-pob-mp-45', 'Music Plant Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Music Plant', 2023, 'MUSIC PLANT • POB', ['#BFDBFE', '#EFF6FF', '#1D4ED8']],
    ['pc-pob-mp-46', 'Music Plant Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Music Plant', 2023, 'MUSIC PLANT • POB', ['#BFDBFE', '#EFF6FF', '#1D4ED8']],
    ['pc-pob-mp-47', 'Tower Records Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Tower Records', 2023, 'TOWER • POB', ['#FECACA', '#FEF2F2', '#991B1B']],
    ['pc-pob-mp-48', 'Tower Records Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Tower Records', 2023, 'TOWER • POB', ['#FECACA', '#FEF2F2', '#991B1B']],
    ['pc-pob-mp-49', 'Counting Stars Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Counting Stars', 2023, 'COUNTING STARS • POB', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['pc-pob-mp-50', 'Mwave Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Mwave', 2023, 'MWAVE • POB', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['pc-pob-mp-51', 'Starriver Pre-Order Benefit', 'melting-point', 'MELTING POINT', 'Photobook', 'Pre-Order Benefit', 'Starriver', 2023, 'STARRIVER • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-mp-52', 'Music Korea Videocall', 'melting-point', 'MELTING POINT', 'Photobook', 'Videocall', 'Music Korea', 2023, 'MUSIC KOREA • VC', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-mp-53', 'M2U Videocall', 'melting-point', 'MELTING POINT', 'Photobook', 'Videocall', 'M2U', 2023, 'M2U • VC', ['#FCE7F3', '#FFF1F2', '#9D174D']],
    ['pc-pob-yy-1', 'Tower Records Pre-Order Benefit', 'yura-yura', 'YURA YURA', 'Photobook', 'Pre-Order Benefit', 'Tower Records', 2024, 'TOWER • POB', ['#FCE7F3', '#FFF1F2', '#BE185D']],
    ['pc-pob-yy-2', 'Tower Records Lucky Draw', 'yura-yura', 'YURA YURA', 'Photobook', 'Lucky Draw', 'Tower Records', 2024, 'TOWER • LD', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-yy-3', 'Tower Records Lucky Draw', 'yura-yura', 'YURA YURA', 'Photobook', 'Lucky Draw', 'Tower Records', 2024, 'TOWER • LD', ['#FFE4E6', '#FFF1F2', '#9F1239']],
    ['pc-pob-yy-4', 'HMV Pre-Order Benefit', 'yura-yura', 'YURA YURA', 'Photobook', 'Pre-Order Benefit', 'HMV', 2024, 'HMV • POB', ['#FCE7F3', '#FFF1F2', '#BE185D']],
    ['pc-pob-yy-5', 'HMV Lucky Draw', 'yura-yura', 'YURA YURA', 'Photobook', 'Lucky Draw', 'HMV', 2024, 'HMV • LD', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-yy-6', 'Japan Fanclub', 'yura-yura', 'YURA YURA', 'Photobook', 'Lottery', 'Japan Fanclub', 2024, 'JP FANCLUB', ['#FCE7F3', '#FFF1F2', '#BE185D']],
    ['pc-pob-yy-7', 'Japan Fanclub', 'yura-yura', 'YURA YURA', 'Photobook', 'Lottery', 'Japan Fanclub', 2024, 'JP FANCLUB', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-yhmah-1', 'Makestar Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Makestar', 2024, 'MAKESTAR • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-yhmah-2', 'Makestar Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Makestar', 2024, 'MAKESTAR • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-yhmah-3', 'Makestar Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Makestar', 2024, 'MAKESTAR • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-yhmah-4', 'Makestar Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Makestar', 2024, 'MAKESTAR • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-yhmah-5', 'Makestar Videocall', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Videocall', 'Makestar', 2024, 'MAKESTAR • VC 1.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '1.0'],
    ['pc-pob-yhmah-6', 'Makestar Videocall', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Videocall', 'Makestar', 2024, 'MAKESTAR • VC 2.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '2.0'],
    ['pc-pob-yhmah-7', 'Makestar Videocall', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Videocall', 'Makestar', 2024, 'MAKESTAR • VC 3.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '3.0'],
    ['pc-pob-yhmah-8', 'Makestar Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Lucky Draw', 'Makestar', 2024, 'MAKESTAR • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-yhmah-9', 'Makestar Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Digipack', 'Lucky Draw', 'Makestar', 2024, 'MAKESTAR • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-yhmah-10', 'Makestar Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Zerose', 'Lucky Draw', 'Makestar', 2024, 'MAKESTAR • LD ZEROSE', ['#BAE6FD', '#F0F9FF', '#075985']],
    ['pc-pob-yhmah-11', 'Makestar China Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Zerose', 'Lucky Draw', 'Makestar China', 2024, 'MAKESTAR CN • LD 2.0', ['#BAE6FD', '#F0F9FF', '#075985'], '2.0'],
    ['pc-pob-yhmah-12', 'Makestar China Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Zerose', 'Lucky Draw', 'Makestar China', 2024, 'MAKESTAR CN • LD 2.0', ['#BAE6FD', '#F0F9FF', '#075985'], '2.0'],
    ['pc-pob-yhmah-13', 'Makestar China Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Zerose', 'Lucky Draw', 'Makestar China', 2024, 'MAKESTAR CN • LD 2.0', ['#BAE6FD', '#F0F9FF', '#075985'], '2.0'],
    ['pc-pob-yhmah-14', 'Makestar China Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Special Gift', 'Lucky Draw', 'Makestar China', 2024, 'MAKESTAR CN • GIFT 2.0', ['#FEF08A', '#FEFCE8', '#854D0E'], '2.0'],
    ['pc-pob-yhmah-15', 'Ktown4u Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Ktown4u', 2024, 'KTOWN4U • POB', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-pob-yhmah-16', 'Ktown4u Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Ktown4u', 2024, 'KTOWN4U • POB', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-pob-yhmah-17', 'Ktown4u Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Lucky Draw', 'Ktown4u', 2024, 'KTOWN4U • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-yhmah-18', 'Ktown4u Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Digipack', 'Lucky Draw', 'Ktown4u', 2024, 'KTOWN4U • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-yhmah-19', 'Ktown4u Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Set Version', 'Lucky Draw', 'Ktown4u', 2024, 'KTOWN4U • LD SET', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['pc-pob-yhmah-20', 'Ktown4u Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Zerose Version', 'Lucky Draw', 'Ktown4u', 2024, 'KTOWN4U • LD ZEROSE', ['#BAE6FD', '#F0F9FF', '#075985']],
    ['pc-pob-yhmah-21', 'Apple Music Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Apple Music', 2024, 'APPLE MUSIC • POB', ['#BBF7D0', '#F0FDF4', '#166534']],
    ['pc-pob-yhmah-22', 'Apple Music Videocall', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Videocall', 'Apple Music', 2024, 'APPLE MUSIC • VC 1.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '1.0'],
    ['pc-pob-yhmah-23', 'Apple Music Videocall', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Videocall', 'Apple Music', 2024, 'APPLE MUSIC • VC 2.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '2.0'],
    ['pc-pob-yhmah-24', 'Apple Music Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Lucky Draw', 'Apple Music', 2024, 'APPLE MUSIC • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-yhmah-25', 'Apple Music Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Digipack', 'Lucky Draw', 'Apple Music', 2024, 'APPLE MUSIC • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-yhmah-26', 'Apple Music Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Set Version', 'Lucky Draw', 'Apple Music', 2024, 'APPLE MUSIC • LD SET', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['pc-pob-yhmah-27', 'Apple Music Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Zerose Version', 'Lucky Draw', 'Apple Music', 2024, 'APPLE MUSIC • LD ZEROSE', ['#BAE6FD', '#F0F9FF', '#075985']],
    ['pc-pob-yhmah-28', 'Music Plant Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Music Plant', 2024, 'MUSIC PLANT • POB', ['#BFDBFE', '#EFF6FF', '#1D4ED8']],
    ['pc-pob-yhmah-29', 'Music Plant Videocall', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Videocall', 'Music Plant', 2024, 'MUSIC PLANT • VC', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-yhmah-30', 'Music Plant Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Lucky Draw', 'Music Plant', 2024, 'MUSIC PLANT • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-yhmah-31', 'Music Plant Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Digipack', 'Lucky Draw', 'Music Plant', 2024, 'MUSIC PLANT • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-yhmah-32', 'Music Plant Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Set Version', 'Lucky Draw', 'Music Plant', 2024, 'MUSIC PLANT • LD SET', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['pc-pob-yhmah-33', 'Music Plant Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Zerose Version', 'Lucky Draw', 'Music Plant', 2024, 'MUSIC PLANT • LD ZEROSE', ['#BAE6FD', '#F0F9FF', '#075985']],
    ['pc-pob-yhmah-34', 'Withmuu Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Withmuu', 2024, 'WITHMUU • POB', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-pob-yhmah-35', 'Withmuu Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Lucky Draw', 'Withmuu', 2024, 'WITHMUU • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-yhmah-36', 'Withmuu Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Digipack', 'Lucky Draw', 'Withmuu', 2024, 'WITHMUU • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-yhmah-37', 'Withmuu Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Zerose Version', 'Lucky Draw', 'Withmuu', 2024, 'WITHMUU • LD ZEROSE', ['#BAE6FD', '#F0F9FF', '#075985']],
    ['pc-pob-yhmah-38', 'Counting Stars Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Counting Stars', 2024, 'COUNTING STARS • POB', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['pc-pob-yhmah-39', 'Counting Stars Videocall', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Videocall', 'Counting Stars', 2024, 'COUNTING STARS • VC 1.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '1.0'],
    ['pc-pob-yhmah-40', 'Counting Stars Videocall', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Videocall', 'Counting Stars', 2024, 'COUNTING STARS • VC 2.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '2.0'],
    ['pc-pob-yhmah-41', 'Counting Stars Fansign Winner', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Fansign', 'Counting Stars China', 2024, 'COUNTING STARS CN • FS', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-yhmah-42', 'QQ Music', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', '2 Stars', 'Pre-Order Benefit', 'QQ Music', 2024, 'QQ MUSIC • 2 STARS', ['#BBF7D0', '#F0FDF4', '#166534']],
    ['pc-pob-yhmah-43', 'QQ Music', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', '3 Stars', 'Pre-Order Benefit', 'QQ Music', 2024, 'QQ MUSIC • 3 STARS', ['#A7F3D0', '#ECFDF5', '#065F46']],
    ['pc-pob-yhmah-44', 'QQ Music', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', '4 Stars', 'Pre-Order Benefit', 'QQ Music', 2024, 'QQ MUSIC • 4 STARS', ['#99F6E4', '#F0FDFA', '#115E59']],
    ['pc-pob-yhmah-45', 'QQ Music', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', '5 Stars', 'Pre-Order Benefit', 'QQ Music', 2024, 'QQ MUSIC • 5 STARS', ['#6EE7B7', '#ECFDF5', '#065F46']],
    ['pc-pob-yhmah-46', 'Japan Venue Limited', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Offline Event', 'Japan Venue Limited', 2024, 'JP VENUE • OFFLINE', ['#FCE7F3', '#FFF1F2', '#BE185D']],
    ['pc-pob-yhmah-47', 'Japan Venue Limited', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Offline Event', 'Japan Venue Limited', 2024, 'JP VENUE • OFFLINE', ['#FCE7F3', '#FFF1F2', '#BE185D']],
    ['pc-pob-yhmah-48', 'Japan Venue Limited', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Offline Event', 'Japan Venue Limited', 2024, 'JP VENUE • OFFLINE', ['#FCE7F3', '#FFF1F2', '#BE185D']],
    ['pc-pob-yhmah-49', 'Japan Venue Limited', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Offline Event', 'Japan Venue Limited', 2024, 'JP VENUE • OFFLINE', ['#FCE7F3', '#FFF1F2', '#BE185D']],
    ['pc-pob-yhmah-50', 'Jump Up Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Lucky Draw', 'Jump Up', 2024, 'JUMP UP • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-yhmah-51', 'Jump Up Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Digipack', 'Lucky Draw', 'Jump Up', 2024, 'JUMP UP • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-yhmah-52', 'Jump Up Lucky Draw', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Zerose Version', 'Lucky Draw', 'Jump Up', 2024, 'JUMP UP • LD ZEROSE', ['#BAE6FD', '#F0F9FF', '#075985']],
    ['pc-pob-yhmah-53', 'Tower Records Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Tower Records', 2024, 'TOWER • POB', ['#FECACA', '#FEF2F2', '#991B1B']],
    ['pc-pob-yhmah-54', 'Tower Records Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Tower Records', 2024, 'TOWER • POB', ['#FECACA', '#FEF2F2', '#991B1B']],
    ['pc-pob-yhmah-55', 'Starriver Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Starriver', 2024, 'STARRIVER • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-yhmah-56', 'Starriver Videocall', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Videocall', 'Starriver', 2024, 'STARRIVER • VC', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-yhmah-57', 'Whosfan Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Whosfan', 2024, 'WHOSFAN • POB', ['#E2E8F0', '#F8FAFC', '#334155']],
    ['pc-pob-yhmah-58', 'MMT Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'MMT', 2024, 'MMT • POB', ['#FDE68A', '#FFFBEB', '#92400E']],
    ['pc-pob-yhmah-59', 'Plus Chat Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Plus Chat', 2024, 'PLUS CHAT • POB', ['#BFDBFE', '#EFF6FF', '#1D4ED8']],
    ['pc-pob-yhmah-60', 'Yes24 Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Yes24', 2024, 'YES24 • POB', ['#A7F3D0', '#ECFDF5', '#065F46']],
    ['pc-pob-yhmah-61', 'Aladdin Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Aladdin', 2024, 'ALADDIN • POB', ['#BBF7D0', '#F0FDF4', '#166534']],
    ['pc-pob-yhmah-62', 'Music & Drama Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Music & Drama', 2024, 'MUSIC & DRAMA • POB', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['pc-pob-yhmah-63', 'Kakao Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Kakao', 2024, 'KAKAO • POB', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['pc-pob-yhmah-64', 'Everline Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Everline', 2024, 'EVERLINE • POB', ['#E2E8F0', '#F8FAFC', '#334155']],
    ['pc-pob-yhmah-65', 'Blue Dream Media Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Blue Dream Media', 2024, 'BDM • POB', ['#BAE6FD', '#F0F9FF', '#0369A1']],
    ['pc-pob-yhmah-66', 'Music Art Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Music Art', 2024, 'MUSIC ART • POB', ['#C7D2FE', '#EEF2FF', '#3730A3']],
    ['pc-pob-yhmah-67', 'Soundwave Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Soundwave', 2024, 'SOUNDWAVE • POB', ['#FCE7F3', '#FFF1F2', '#9D174D']],
    ['pc-pob-yhmah-68', 'Hello82 Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'Hello82', 2024, 'HELLO82 • POB', ['#FECDD3', '#FFF1F2', '#9F1239']],
    ['pc-pob-yhmah-69', 'GS25 Pre-Order Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Photobook', 'Pre-Order Benefit', 'GS25', 2024, 'GS25 • POB', ['#99F6E4', '#F0FDFA', '#115E59']],
    ['pc-pob-cp-1', 'Apple Music Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Apple Music', 2024, 'APPLE MUSIC • POB', ['#BBF7D0', '#F0FDF4', '#166534']],
    ['pc-pob-cp-2', 'Apple Music Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Apple Music', 2024, 'APPLE MUSIC • POB', ['#BBF7D0', '#F0FDF4', '#166534']],
    ['pc-pob-cp-3', 'Apple Music Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Apple Music', 2024, 'APPLE MUSIC • POB', ['#BBF7D0', '#F0FDF4', '#166534']],
    ['pc-pob-cp-4', 'Apple Music Videocall', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Videocall', 'Apple Music', 2024, 'APPLE MUSIC • VC 1.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '1.0'],
    ['pc-pob-cp-5', 'Apple Music Videocall', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Videocall', 'Apple Music', 2024, 'APPLE MUSIC • VC 2.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '2.0'],
    ['pc-pob-cp-6', 'Apple Music Videocall', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Videocall', 'Apple Music', 2024, 'APPLE MUSIC • VC 3.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '3.0'],
    ['pc-pob-cp-7', 'Apple Music Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Lucky Draw', 'Apple Music', 2024, 'APPLE MUSIC • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-cp-8', 'Apple Music Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Digipack', 'Lucky Draw', 'Apple Music', 2024, 'APPLE MUSIC • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-cp-9', 'Apple Music Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Set Version', 'Lucky Draw', 'Apple Music', 2024, 'APPLE MUSIC • LD SET', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['pc-pob-cp-10', 'Ktown4u Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Ktown4u', 2024, 'KTOWN4U • POB', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-pob-cp-11', 'Ktown4u Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Ktown4u', 2024, 'KTOWN4U • POB', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-pob-cp-12', 'Ktown4u China Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Ktown4u China', 2024, 'KTOWN4U CN • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-cp-13', 'Ktown4u Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Lucky Draw', 'Ktown4u', 2024, 'KTOWN4U • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-cp-14', 'Ktown4u Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Digipack', 'Lucky Draw', 'Ktown4u', 2024, 'KTOWN4U • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-cp-15', 'Ktown4u Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Zerose Version', 'Lucky Draw', 'Ktown4u', 2024, 'KTOWN4U • LD ZEROSE', ['#BAE6FD', '#F0F9FF', '#075985']],
    ['pc-pob-cp-16', 'Ktown4u Pop-Up Store', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pop-Up Store', 'Ktown4u', 2024, 'KTOWN4U • POP-UP', ['#E2E8F0', '#F8FAFC', '#334155']],
    ['pc-pob-cp-17', 'Soundwave Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Soundwave', 2024, 'SOUNDWAVE • POB', ['#FCE7F3', '#FFF1F2', '#9D174D']],
    ['pc-pob-cp-18', 'Soundwave Videocall', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Videocall', 'Soundwave', 2024, 'SOUNDWAVE • VC', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-cp-19', 'Soundwave Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Lucky Draw', 'Soundwave', 2024, 'SOUNDWAVE • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-cp-20', 'Soundwave Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Digipack', 'Lucky Draw', 'Soundwave', 2024, 'SOUNDWAVE • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-cp-21', 'Soundwave Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Zerose Version', 'Lucky Draw', 'Soundwave', 2024, 'SOUNDWAVE • LD ZEROSE', ['#BAE6FD', '#F0F9FF', '#075985']],
    ['pc-pob-cp-22', 'Soundwave Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Lucky Draw', 'Soundwave', 2024, 'SOUNDWAVE • LD PB 2.0', ['#BFDBFE', '#EFF6FF', '#1D4ED8'], '2.0'],
    ['pc-pob-cp-23', 'Soundwave Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Digipack', 'Lucky Draw', 'Soundwave', 2024, 'SOUNDWAVE • LD DIGI 2.0', ['#C7D2FE', '#EEF2FF', '#3730A3'], '2.0'],
    ['pc-pob-cp-24', 'Soundwave Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Zerose Version', 'Lucky Draw', 'Soundwave', 2024, 'SOUNDWAVE • LD ZEROSE 2.0', ['#93C5FD', '#EFF6FF', '#1E40AF'], '2.0'],
    ['pc-pob-cp-25', 'Withmuu Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Withmuu', 2024, 'WITHMUU • POB', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-pob-cp-26', 'Withmuu Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Withmuu', 2024, 'WITHMUU • POB', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-pob-cp-27', 'Withmuu Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Withmuu', 2024, 'WITHMUU • POB', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-pob-cp-28', 'Withmuu Videocall', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Videocall', 'Withmuu', 2024, 'WITHMUU • VC', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-cp-29', 'Withmuu Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Lucky Draw', 'Withmuu', 2024, 'WITHMUU • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-cp-30', 'Withmuu Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Digipack', 'Lucky Draw', 'Withmuu', 2024, 'WITHMUU • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-cp-31', 'Withmuu Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Zerose Version', 'Lucky Draw', 'Withmuu', 2024, 'WITHMUU • LD ZEROSE', ['#BAE6FD', '#F0F9FF', '#075985']],
    ['pc-pob-cp-32', 'Everline Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Everline', 2024, 'EVERLINE • POB', ['#E2E8F0', '#F8FAFC', '#334155']],
    ['pc-pob-cp-33', 'Everline Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Lucky Draw', 'Everline', 2024, 'EVERLINE • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-cp-34', 'Everline Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Digipack', 'Lucky Draw', 'Everline', 2024, 'EVERLINE • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-cp-35', 'Everline Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Zerose Version', 'Lucky Draw', 'Everline', 2024, 'EVERLINE • LD ZEROSE', ['#BAE6FD', '#F0F9FF', '#075985']],
    ['pc-pob-cp-36', 'Makestar Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Makestar', 2024, 'MAKESTAR • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-cp-37', 'Makestar Videocall', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Videocall', 'Makestar', 2024, 'MAKESTAR • VC', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-cp-38', 'Makestar Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Lucky Draw', 'Makestar', 2024, 'MAKESTAR • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-cp-39', 'Makestar Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Digipack', 'Lucky Draw', 'Makestar', 2024, 'MAKESTAR • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-cp-40', 'Makestar Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Zerose Version', 'Lucky Draw', 'Makestar', 2024, 'MAKESTAR • LD ZEROSE', ['#BAE6FD', '#F0F9FF', '#075985']],
    ['pc-pob-cp-41', 'Tower Records Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Tower Records', 2024, 'TOWER • POB', ['#FECACA', '#FEF2F2', '#991B1B']],
    ['pc-pob-cp-42', 'Music Plant Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Music Plant', 2024, 'MUSIC PLANT • POB', ['#BFDBFE', '#EFF6FF', '#1D4ED8']],
    ['pc-pob-cp-43', 'Jump Up Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Jump Up', 2024, 'JUMP UP • POB', ['#FED7AA', '#FFF7ED', '#9A3412']],
    ['pc-pob-cp-44', 'Starriver Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Starriver', 2024, 'STARRIVER • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-cp-46', 'Music Art Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Music Art', 2024, 'MUSIC ART • POB', ['#C7D2FE', '#EEF2FF', '#3730A3']],
    ['pc-pob-cp-47', 'Music Art Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Lucky Draw', 'Music Art', 2024, 'MUSIC ART • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-cp-48', 'Music Art Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Digipack', 'Lucky Draw', 'Music Art', 2024, 'MUSIC ART • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-cp-49', 'Music Art Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Zerose Version', 'Lucky Draw', 'Music Art', 2024, 'MUSIC ART • LD ZEROSE', ['#BAE6FD', '#F0F9FF', '#075985']],
    ['pc-pob-cp-50', 'Music Plant Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Music Plant', 2024, 'MUSIC PLANT • POB', ['#BFDBFE', '#EFF6FF', '#1D4ED8']],
    ['pc-pob-cp-51', 'Music Plant Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Lucky Draw', 'Music Plant', 2024, 'MUSIC PLANT • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-cp-52', 'Music Plant Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Digipack', 'Lucky Draw', 'Music Plant', 2024, 'MUSIC PLANT • LD DIGI', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-pob-cp-53', 'Music Plant Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Zerose Version', 'Lucky Draw', 'Music Plant', 2024, 'MUSIC PLANT • LD ZEROSE', ['#BAE6FD', '#F0F9FF', '#075985']],
    ['pc-pob-cp-54', 'QQ Music', 'cinema-paradise', 'CINEMA PARADISE', '2 Stars', 'Pre-Order Benefit', 'QQ Music', 2024, 'QQ MUSIC • 2 STARS', ['#BBF7D0', '#F0FDF4', '#166534']],
    ['pc-pob-cp-55', 'QQ Music', 'cinema-paradise', 'CINEMA PARADISE', '3 Stars', 'Pre-Order Benefit', 'QQ Music', 2024, 'QQ MUSIC • 3 STARS', ['#A7F3D0', '#ECFDF5', '#065F46']],
    ['pc-pob-cp-56', 'QQ Music', 'cinema-paradise', 'CINEMA PARADISE', '4 Stars', 'Pre-Order Benefit', 'QQ Music', 2024, 'QQ MUSIC • 4 STARS', ['#99F6E4', '#F0FDFA', '#115E59']],
    ['pc-pob-cp-57', 'QQ Music', 'cinema-paradise', 'CINEMA PARADISE', '5 Stars', 'Pre-Order Benefit', 'QQ Music', 2024, 'QQ MUSIC • 5 STARS', ['#6EE7B7', '#ECFDF5', '#065F46']],
    ['pc-pob-cp-58', 'Starriver Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Starriver', 2024, 'STARRIVER • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-cp-59', 'Starriver Videocall', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Videocall', 'Starriver', 2024, 'STARRIVER • VC 1.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '1.0'],
    ['pc-pob-cp-60', 'Starriver Videocall', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Videocall', 'Starriver', 2024, 'STARRIVER • VC 2.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '2.0'],
    ['pc-pob-cp-61', 'House Of Kpop Fansign', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Fansign', 'House Of Kpop', 2024, 'HOUSE OF KPOP • FS', ['#E0E7FF', '#EEF2FF', '#3730A3'], undefined, 'Singapure'],
    ['pc-pob-cp-62', 'House Of Kpop Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Lucky Draw', 'House Of Kpop', 2024, 'HOUSE OF KPOP • LD', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Singapure'],
    ['pc-pob-cp-63', 'House Of Kpop Lucky Draw', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Lucky Draw', 'House Of Kpop', 2024, 'HOUSE OF KPOP • LD', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Singapure'],
    ['pc-pob-cp-64', 'Japan Retail Stores', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Japan Retail Stores', 2024, 'JP RETAIL • POB', ['#FCE7F3', '#FFF1F2', '#BE185D'], undefined, 'Japan'],
    ['pc-pob-cp-65', 'Japan Retail Stores', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Japan Retail Stores', 2024, 'JP RETAIL • POB', ['#FCE7F3', '#FFF1F2', '#BE185D'], undefined, 'Japan'],
    ['pc-pob-cp-66', 'Yes24 Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Yes24', 2024, 'YES24 • POB', ['#A7F3D0', '#ECFDF5', '#065F46']],
    ['pc-pob-cp-67', 'Yes24 Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Yes24', 2024, 'YES24 • POB', ['#A7F3D0', '#ECFDF5', '#065F46']],
    ['pc-pob-cp-68', 'Music & Drama Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Music & Drama', 2024, 'MUSIC & DRAMA • POB', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['pc-pob-cp-69', 'Music & Drama Videocall', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Videocall', 'Music & Drama', 2024, 'MUSIC & DRAMA • VC', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-cp-70', 'Yizhiyu Videocall', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Videocall', 'Yizhiyu', 2024, 'YIZHIYU • VC 1.0', ['#FDE68A', '#FFFBEB', '#78350F'], '1.0', 'China'],
    ['pc-pob-cp-71', 'Yizhiyu Videocall', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Videocall', 'Yizhiyu', 2024, 'YIZHIYU • VC 2.0', ['#FDE68A', '#FFFBEB', '#78350F'], '2.0', 'China'],
    ['pc-pob-cp-71a', 'Japan Venue Limited', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Offline Event', 'Japan Venue Limited', 2024, 'JP VENUE • OFFLINE', ['#FCE7F3', '#FFF1F2', '#BE185D'], undefined, 'Japan'],
    ['pc-pob-cp-71b', 'Japan Venue Limited', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Offline Event', 'Japan Venue Limited', 2024, 'JP VENUE • OFFLINE', ['#FCE7F3', '#FFF1F2', '#BE185D'], undefined, 'Japan'],
    ['pc-pob-cp-72', 'Tower Records Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Tower Records', 2024, 'TOWER • POB', ['#FECACA', '#FEF2F2', '#991B1B']],
    ['pc-pob-cp-73', 'Blue Dream Media Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Blue Dream Media', 2024, 'BDM • POB', ['#BAE6FD', '#F0F9FF', '#0369A1']],
    ['pc-pob-cp-74', 'Plus Chat Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Plus Chat', 2024, 'PLUS CHAT • POB', ['#BFDBFE', '#EFF6FF', '#1D4ED8']],
    ['pc-pob-cp-75', 'Aladdin Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Aladdin', 2024, 'ALADDIN • POB', ['#BBF7D0', '#F0FDF4', '#166534']],
    ['pc-pob-cp-76', 'Everline Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Everline', 2024, 'EVERLINE • POB', ['#E2E8F0', '#F8FAFC', '#334155']],
    ['pc-pob-cp-77', 'MMT Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'MMT', 2024, 'MMT • POB', ['#FDE68A', '#FFFBEB', '#92400E']],
    ['pc-pob-cp-78', 'Olive Young Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Olive Young', 2024, 'OLIVE YOUNG • POB', ['#A7F3D0', '#ECFDF5', '#065F46']],
    ['pc-pob-cp-79', 'GS25 Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'GS25', 2024, 'GS25 • POB', ['#99F6E4', '#F0FDFA', '#115E59']],
    ['pc-pob-cp-80', 'Yetimall Pre-Order Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Pre-Order Benefit', 'Yetimall', 2024, 'YETIMALL • POB', ['#DBEAFE', '#EFF6FF', '#1E40AF'], undefined, 'China'],
    ['pc-pob-cp-81', '4Nologue Fansign', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Fansign', '4Nologue', 2024, '4NOLOGUE • FS', ['#FED7AA', '#FFF7ED', '#9A3412'], undefined, 'Bangkok'],
    ['pc-pob-cp-82', 'K-Monstar Fansign', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Fansign', 'K-Monstar', 2024, 'K-MONSTAR • FS', ['#FDE68A', '#FFFBEB', '#92400E'], undefined, 'Jakarta'],
    ['pc-pob-cp-serial', 'Japan Serial Prize', 'cinema-paradise', 'CINEMA PARADISE', 'Photobook', 'Lottery Signed Prize', 'Japan Serial Prize', 2024, 'JP SERIAL PRIZE', ['#FFE4E6', '#FFF1F2', '#9F1239'], undefined, 'Japan'],
    ['pc-pob-pz-1', 'Tower Records Pre-Order Benefit', 'prezent', 'PREZENT', 'Photobook', 'Pre-Order Benefit', 'Tower Records', 2025, 'TOWER • POB', ['#FECACA', '#FEF2F2', '#991B1B']],
    ['pc-pob-pz-2', 'Tower Records Lucky Draw', 'prezent', 'PREZENT', 'Photobook', 'Lucky Draw', 'Tower Records', 2025, 'TOWER • LD', ['#FECACA', '#FEF2F2', '#991B1B']],
    ['pc-pob-pz-3', 'Tower Records Lucky Draw', 'prezent', 'PREZENT', 'Photobook', 'Lucky Draw', 'Tower Records', 2025, 'TOWER • LD', ['#FECACA', '#FEF2F2', '#991B1B']],
    ['pc-pob-pz-4', 'HMV Pre-Order Benefit', 'prezent', 'PREZENT', 'Photobook', 'Pre-Order Benefit', 'HMV', 2025, 'HMV • POB', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-pz-5', 'HMV Lucky Draw', 'prezent', 'PREZENT', 'Photobook', 'Lucky Draw', 'HMV', 2025, 'HMV • LD', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-pz-6', 'Japan Retail Stores Lucky Draw', 'prezent', 'PREZENT', 'Photobook', 'Lucky Draw', 'Japan Retail Stores', 2025, 'JP RETAIL • LD', ['#FCE7F3', '#FFF1F2', '#BE185D'], undefined, 'Japan'],
    ['pc-pob-pz-7', 'Japan Retail Stores Lucky Draw', 'prezent', 'PREZENT', 'Photobook', 'Lucky Draw', 'Japan Retail Stores', 2025, 'JP RETAIL • LD', ['#FCE7F3', '#FFF1F2', '#BE185D'], undefined, 'Japan'],
    ['pc-pob-pz-8', 'Japan Retail Stores Lucky Draw', 'prezent', 'PREZENT', 'Photobook', 'Lucky Draw', 'Japan Retail Stores', 2025, 'JP RETAIL • LD', ['#FCE7F3', '#FFF1F2', '#BE185D'], undefined, 'Japan'],
    ['pc-pob-pz-9', 'Japan Venue Limited', 'prezent', 'PREZENT', 'Photobook', 'Offline Event', 'Japan Venue Limited', 2025, 'JP VENUE • OFFLINE', ['#FFE4E6', '#FFF1F2', '#9F1239'], undefined, 'Japan'],
    ['pc-pob-pz-10', 'Japan Venue Limited', 'prezent', 'PREZENT', 'Photobook', 'Offline Event', 'Japan Venue Limited', 2025, 'JP VENUE • OFFLINE', ['#FFE4E6', '#FFF1F2', '#9F1239'], undefined, 'Japan'],
    ['pc-pob-pz-11', 'Japan Venue Limited', 'prezent', 'PREZENT', 'Photobook', 'Offline Event', 'Japan Venue Limited', 2025, 'JP VENUE • OFFLINE', ['#FFE4E6', '#FFF1F2', '#9F1239'], undefined, 'Japan'],
    ['pc-pob-pz-12', 'Japan Fanclub', 'prezent', 'PREZENT', 'Photobook', 'Lottery', 'Japan Fanclub', 2025, 'JP FANCLUB', ['#FCE7F3', '#FFF1F2', '#BE185D'], undefined, 'Japan'],
    ['pc-pob-pz-13', 'Japan Fanclub', 'prezent', 'PREZENT', 'Photobook', 'Lottery', 'Japan Fanclub', 2025, 'JP FANCLUB', ['#FBCFE8', '#FDF2F8', '#9D174D'], undefined, 'Japan'],
    ['pc-pob-pz-14', 'Japan Serial Prize', 'prezent', 'PREZENT', 'Photobook', 'Lottery Signed Prize', 'Japan Serial Prize', 2025, 'JP SERIAL PRIZE', ['#FFE4E6', '#FFF1F2', '#9F1239'], undefined, 'Japan'],
    ['pc-pob-bp2-1', 'Apple Music Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Apple Music', 2025, 'APPLE MUSIC • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-bp2-2', 'Apple Music Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Apple Music', 2025, 'APPLE MUSIC • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-bp2-3', 'Apple Music Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Apple Music', 2025, 'APPLE MUSIC • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-bp2-4', 'Apple Music Videocall', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Videocall', 'Apple Music', 2025, 'APPLE MUSIC • VC 1.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '1.0'],
    ['pc-pob-bp2-5', 'Apple Music Videocall', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Videocall', 'Apple Music', 2025, 'APPLE MUSIC • VC 2.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '2.0'],
    ['pc-pob-bp2-6', 'Apple Music Videocall', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Videocall', 'Apple Music', 2025, 'APPLE MUSIC • VC 3.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '3.0'],
    ['pc-pob-bp2-7', 'Apple Music Videocall', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Videocall', 'Apple Music', 2025, 'APPLE MUSIC • VC 4.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '4.0'],
    ['pc-pob-bp2-8', 'Apple Music Lucky Draw', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Lucky Draw', 'Apple Music', 2025, 'APPLE MUSIC • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-bp2-9', 'Apple Music Lucky Draw', 'blue-paradise', 'BLUE PARADISE', 'Digipack', 'Lucky Draw', 'Apple Music', 2025, 'APPLE MUSIC • LD DIGI', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-bp2-10', 'Apple Music Lucky Draw', 'blue-paradise', 'BLUE PARADISE', 'Zerose Version', 'Lucky Draw', 'Apple Music', 2025, 'APPLE MUSIC • LD ZEROSE', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-bp2-11', 'Apple Music Lucky Draw', 'blue-paradise', 'BLUE PARADISE', 'Key Cap Version', 'Lucky Draw', 'Apple Music', 2025, 'APPLE MUSIC • LD KEYCAP', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-bp2-12', 'Makestar Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Makestar', 2025, 'MAKESTAR • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-bp2-13', 'Makestar Videocall', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Videocall', 'Makestar', 2025, 'MAKESTAR • VC 1.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '1.0'],
    ['pc-pob-bp2-14', 'Makestar Videocall', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Videocall', 'Makestar', 2025, 'MAKESTAR • VC 2.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '2.0'],
    ['pc-pob-bp2-15', 'Makestar Lucky Draw', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Lucky Draw', 'Makestar', 2025, 'MAKESTAR • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-bp2-16', 'Makestar Lucky Draw', 'blue-paradise', 'BLUE PARADISE', 'Zerose Version', 'Lucky Draw', 'Makestar', 2025, 'MAKESTAR • LD ZEROSE', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-bp2-17', 'Makestar Lucky Draw', 'blue-paradise', 'BLUE PARADISE', 'Special Gift', 'Lucky Draw', 'Makestar', 2025, 'MAKESTAR • LD GIFT', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-bp2-18', 'Starriver Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Starriver', 2025, 'STARRIVER • POB', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'China'],
    ['pc-pob-bp2-19', 'Starriver Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Starriver', 2025, 'STARRIVER • POB', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'China'],
    ['pc-pob-bp2-20', 'Starriver Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Starriver', 2025, 'STARRIVER • POB', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'China'],
    ['pc-pob-bp2-21', 'Starriver Videocall', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Videocall', 'Starriver', 2025, 'STARRIVER • VC 1.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '1.0', 'China'],
    ['pc-pob-bp2-22', 'Starriver Videocall', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Videocall', 'Starriver', 2025, 'STARRIVER • VC 2.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '2.0', 'China'],
    ['pc-pob-bp2-23', 'Starriver Videocall', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Videocall', 'Starriver', 2025, 'STARRIVER • VC 3.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '3.0', 'China'],
    ['pc-pob-bp2-24', 'Starriver Videocall', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Videocall', 'Starriver', 2025, 'STARRIVER • VC 4.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '4.0', 'China'],
    ['pc-pob-bp2-25', 'Withmuu Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Withmuu', 2025, 'WITHMUU • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-bp2-26', 'Withmuu Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Withmuu', 2025, 'WITHMUU • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-bp2-27', 'Withmuu Videocall', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Videocall', 'Withmuu', 2025, 'WITHMUU • VC 1.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '1.0'],
    ['pc-pob-bp2-28', 'Withmuu Videocall', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Videocall', 'Withmuu', 2025, 'WITHMUU • VC 2.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '2.0'],
    ['pc-pob-bp2-29', 'Withmuu Lucky Draw', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Lucky Draw', 'Withmuu', 2025, 'WITHMUU • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-bp2-30', 'Withmuu Lucky Draw', 'blue-paradise', 'BLUE PARADISE', 'Digipack', 'Lucky Draw', 'Withmuu', 2025, 'WITHMUU • LD DIGI', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-bp2-31', 'Yizhiyu Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Yizhiyu', 2025, 'YIZHIYU • POB', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'China'],
    ['pc-pob-bp2-32', 'Yizhiyu Videocall', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Videocall', 'Yizhiyu', 2025, 'YIZHIYU • VC 1.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '1.0', 'China'],
    ['pc-pob-bp2-33', 'Yizhiyu Videocall', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Videocall', 'Yizhiyu', 2025, 'YIZHIYU • VC 2.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '2.0', 'China'],
    ['pc-pob-bp2-34', 'Yizhiyu Fansign', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Fansign', 'Yizhiyu', 2025, 'YIZHIYU • FS', ['#DDD6FE', '#F5F3FF', '#5B21B6'], undefined, 'Shanghai'],
    ['pc-pob-bp2-35', 'Yizhiyu Fansign Winner', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Winner', 'Yizhiyu', 2025, 'YIZHIYU • WINNER', ['#DDD6FE', '#F5F3FF', '#5B21B6'], undefined, 'Shanghai'],
    ['pc-pob-bp2-36', 'Yizhiyu Fansign', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Photo Event', 'Yizhiyu', 2025, 'YIZHIYU • PHOTO', ['#DDD6FE', '#F5F3FF', '#5B21B6'], undefined, 'Shanghai'],
    ['pc-pob-bp2-37', 'QQ Music Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', '2 Stars', 'Pre-Order Benefit', 'QQ Music', 2025, 'QQ MUSIC • 2 STARS', ['#BBF7D0', '#F0FDF4', '#166534'], undefined, 'China'],
    ['pc-pob-bp2-38', 'QQ Music Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', '3 Stars', 'Pre-Order Benefit', 'QQ Music', 2025, 'QQ MUSIC • 3 STARS', ['#BBF7D0', '#F0FDF4', '#166534'], undefined, 'China'],
    ['pc-pob-bp2-39', 'QQ Music Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', '4 Stars', 'Pre-Order Benefit', 'QQ Music', 2025, 'QQ MUSIC • 4 STARS', ['#BBF7D0', '#F0FDF4', '#166534'], undefined, 'China'],
    ['pc-pob-bp2-40', 'QQ Music Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', '5 Stars', 'Pre-Order Benefit', 'QQ Music', 2025, 'QQ MUSIC • 5 STARS', ['#BBF7D0', '#F0FDF4', '#166534'], undefined, 'China'],
    ['pc-pob-bp2-41', 'QQ Music Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Group', 'Pre-Order Benefit', 'QQ Music', 2025, 'QQ MUSIC • GROUP', ['#BBF7D0', '#F0FDF4', '#166534'], undefined, 'China'],
    ['pc-pob-bp2-42', 'Soundwave Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Soundwave', 2025, 'SOUNDWAVE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-bp2-43', 'Soundwave Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Soundwave', 2025, 'SOUNDWAVE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-bp2-44', 'Soundwave Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Soundwave', 2025, 'SOUNDWAVE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-bp2-45', 'Soundwave Videocall', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Videocall', 'Soundwave', 2025, 'SOUNDWAVE • VC', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-bp2-46', 'Tower Records Lucky Draw', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Lucky Draw', 'Tower Records', 2025, 'TOWER RECORDS • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-bp2-47', 'Tower Records Lucky Draw', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Lucky Draw', 'Tower Records', 2025, 'TOWER RECORDS • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-bp2-48', 'Japan Retail Stores Lucky Draw', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Lucky Draw', 'Japan Retail Stores', 2025, 'JAPAN RETAIL STORES • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-bp2-49', 'Japan Retail Stores Lucky Draw', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Lucky Draw', 'Japan Retail Stores', 2025, 'JAPAN RETAIL STORES • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-bp2-50', 'Ktown4u Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Ktown4u', 2025, 'KTOWN4U • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-bp2-51', 'Ktown4u Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Ktown4u', 2025, 'KTOWN4U • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-bp2-52', 'Plus Chat Lucky Draw', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Lucky Draw', 'Plus Chat', 2025, 'PLUS CHAT • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-bp2-53', 'Yes24 Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Yes24', 2025, 'YES24 • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-bp2-54', 'Music Art Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Music Art', 2025, 'MUSIC ART • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-bp2-55', 'Music Korea Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Music Korea', 2025, 'MUSIC KOREA • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-bp2-56', 'Music Plant Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Music Plant', 2025, 'MUSIC PLANT • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-bp2-57', 'Target Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Target', 2025, 'TARGET • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-bp2-58', 'Barnes & Noble Pre-Order Benefit', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Pre-Order Benefit', 'Barnes & Noble', 2025, 'BARNES & NOBLE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-bp2-59', 'Japan Serial Prize', 'blue-paradise', 'BLUE PARADISE', 'Photobook', 'Lottery Signed Prize', 'Japan Serial Prize', 2025, 'JP SERIAL PRIZE', ['#FFE4E6', '#FFF1F2', '#9F1239'], undefined, 'Japan'],
    ['pc-pob-never-1', 'Makestar Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Makestar', 2025, 'MAKESTAR • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-2', 'Makestar Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Makestar', 2025, 'MAKESTAR • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-3', 'Makestar Videocall', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Videocall', 'Makestar', 2025, 'MAKESTAR • VC 1.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '1.0'],
    ['pc-pob-never-4', 'Makestar Videocall', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Videocall', 'Makestar', 2025, 'MAKESTAR • VC 2.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '2.0'],
    ['pc-pob-never-5', 'Makestar Lucky Draw', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Lucky Draw', 'Makestar', 2025, 'MAKESTAR • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-never-6', 'Makestar Lucky Draw', 'never-say-never', 'NEVER SAY NEVER', 'Digipack', 'Lucky Draw', 'Makestar', 2025, 'MAKESTAR • LD DIGI', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-never-7', 'Makestar Lucky Draw', 'never-say-never', 'NEVER SAY NEVER', 'Set Version', 'Lucky Draw', 'Makestar', 2025, 'MAKESTAR • LD SET', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-never-8', 'Makestar Fansign', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Fansign', 'Makestar', 2025, 'MAKESTAR • FS', ['#DDD6FE', '#F5F3FF', '#5B21B6'], undefined, 'Shanghai'],
    ['pc-pob-never-9', 'Makestar Fansign Winner', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Winner', 'Makestar', 2025, 'MAKESTAR • WINNER', ['#FEF08A', '#FEFCE8', '#854D0E'], undefined, 'Shanghai'],
    ['pc-pob-never-10', 'Muuve Fansign', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Fansign', 'Muuve', 2025, 'MUUVE • FS', ['#DDD6FE', '#F5F3FF', '#5B21B6'], undefined, 'Bangkok'],
    ['pc-pob-never-11', 'Muuve Fansign Winner', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Winner', 'Muuve', 2025, 'MUUVE • WINNER', ['#FEF08A', '#FEFCE8', '#854D0E'], undefined, 'Bangkok'],
    ['pc-pob-never-12', 'Muuve Fansign', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Fansign', 'Muuve', 2025, 'MUUVE • FS', ['#DDD6FE', '#F5F3FF', '#5B21B6'], undefined, 'Kuala Lumpur'],
    ['pc-pob-never-13', 'Muuve Fansign Winner', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Winner', 'Muuve', 2025, 'MUUVE • WINNER', ['#FEF08A', '#FEFCE8', '#854D0E'], undefined, 'Kuala Lumpur'],
    ['pc-pob-never-14', 'Muuve Fansign', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Fansign', 'Muuve', 2025, 'MUUVE • FS', ['#DDD6FE', '#F5F3FF', '#5B21B6'], undefined, 'Singapore'],
    ['pc-pob-never-15', 'Muuve Fansign Winner', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Winner', 'Muuve', 2025, 'MUUVE • WINNER', ['#FEF08A', '#FEFCE8', '#854D0E'], undefined, 'Singapore'],
    ['pc-pob-never-16', 'Muuve Fansign', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Fansign', 'Muuve', 2025, 'MUUVE • FS', ['#DDD6FE', '#F5F3FF', '#5B21B6'], undefined, 'Hong Kong'],
    ['pc-pob-never-17', 'Muuve Fansign Winner', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Winner', 'Muuve', 2025, 'MUUVE • WINNER', ['#FEF08A', '#FEFCE8', '#854D0E'], undefined, 'Hong Kong'],
    ['pc-pob-never-18', 'Apple Music Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Apple Music', 2025, 'APPLE MUSIC • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-19', 'Apple Music Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Apple Music', 2025, 'APPLE MUSIC • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-20', 'Apple Music Videocall', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Videocall', 'Apple Music', 2025, 'APPLE MUSIC • VC 1.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '1.0'],
    ['pc-pob-never-21', 'Apple Music Videocall', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Videocall', 'Apple Music', 2025, 'APPLE MUSIC • VC 2.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '2.0'],
    ['pc-pob-never-22', 'Apple Music Lucky Draw', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Lucky Draw', 'Apple Music', 2025, 'APPLE MUSIC • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-never-23', 'Apple Music Lucky Draw', 'never-say-never', 'NEVER SAY NEVER', 'Digipack', 'Lucky Draw', 'Apple Music', 2025, 'APPLE MUSIC • LD DIGI', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-never-24', 'Apple Music Lucky Draw', 'never-say-never', 'NEVER SAY NEVER', 'Set Version', 'Lucky Draw', 'Apple Music', 2025, 'APPLE MUSIC • LD SET', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-never-25', 'Starriver Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Starriver', 2025, 'STARRIVER • POB', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'China'],
    ['pc-pob-never-26', 'Starriver Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Starriver', 2025, 'STARRIVER • POB', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'China'],
    ['pc-pob-never-27', 'Starriver Videocall', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Videocall', 'Starriver', 2025, 'STARRIVER • VC 1.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '1.0', 'China'],
    ['pc-pob-never-28', 'Starriver Videocall', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Videocall', 'Starriver', 2025, 'STARRIVER • VC 2.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '2.0', 'China'],
    ['pc-pob-never-29', 'Starriver Videocall', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Videocall', 'Starriver', 2025, 'STARRIVER • VC 3.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '3.0', 'China'],
    ['pc-pob-never-30', 'Starriver Fansign', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Fansign', 'Starriver', 2025, 'STARRIVER • FS', ['#DDD6FE', '#F5F3FF', '#5B21B6'], undefined, 'Shanghai'],
    ['pc-pob-never-31', 'Starriver Fansign Winner', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Winner', 'Starriver', 2025, 'STARRIVER • WINNER', ['#FEF08A', '#FEFCE8', '#854D0E'], undefined, 'Shanghai'],
    ['pc-pob-never-32', 'Withmuu Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Withmuu', 2025, 'WITHMUU • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-33', 'Withmuu Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Withmuu', 2025, 'WITHMUU • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-34', 'Withmuu Videocall', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Videocall', 'Withmuu', 2025, 'WITHMUU • VC 1.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '1.0'],
    ['pc-pob-never-35', 'Withmuu Videocall', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Videocall', 'Withmuu', 2025, 'WITHMUU • VC 2.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '2.0'],
    ['pc-pob-never-36', 'Withmuu Lucky Draw', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Lucky Draw', 'Withmuu', 2025, 'WITHMUU • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-never-37', 'Withmuu Lucky Draw', 'never-say-never', 'NEVER SAY NEVER', 'Digipack', 'Lucky Draw', 'Withmuu', 2025, 'WITHMUU • LD DIGI', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-never-38', 'Withmuu Lucky Draw', 'never-say-never', 'NEVER SAY NEVER', 'Set Version', 'Lucky Draw', 'Withmuu', 2025, 'WITHMUU • LD SET', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-never-39', 'Music Plant Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Music Plant', 2025, 'MUSIC PLANT • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-40', 'Music Plant Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Music Plant', 2025, 'MUSIC PLANT • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-41', 'Music Plant Videocall', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Videocall', 'Music Plant', 2025, 'MUSIC PLANT • VC 1.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '1.0'],
    ['pc-pob-never-42', 'Music Plant Videocall', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Videocall', 'Music Plant', 2025, 'MUSIC PLANT • VC 2.0', ['#FBCFE8', '#FDF2F8', '#9D174D'], '2.0'],
    ['pc-pob-never-43', 'QQ Music Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', '2 Stars', 'Pre-Order Benefit', 'QQ Music', 2025, 'QQ MUSIC • 2 STARS', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'China'],
    ['pc-pob-never-44', 'QQ Music Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', '3 Stars', 'Pre-Order Benefit', 'QQ Music', 2025, 'QQ MUSIC • 3 STARS', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'China'],
    ['pc-pob-never-45', 'QQ Music Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', '4 Stars', 'Pre-Order Benefit', 'QQ Music', 2025, 'QQ MUSIC • 4 STARS', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'China'],
    ['pc-pob-never-46', 'QQ Music Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', '5 Stars', 'Pre-Order Benefit', 'QQ Music', 2025, 'QQ MUSIC • 5 STARS', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'China'],
    ['pc-pob-never-47', 'Plus Chat Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Plus Chat', 2025, 'PLUS CHAT • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-48', 'Plus Chat Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Plus Chat', 2025, 'PLUS CHAT • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-49', 'Plus Chat Videocall', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Videocall', 'Plus Chat', 2025, 'PLUS CHAT • VC', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-never-50', 'Plus Chat Lucky Draw', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Lucky Draw', 'Plus Chat', 2025, 'PLUS CHAT • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-never-51', 'Soundwave Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Soundwave', 2025, 'SOUNDWAVE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-52', 'Soundwave Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Soundwave', 2025, 'SOUNDWAVE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-53', 'Soundwave Videocall', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Videocall', 'Soundwave', 2025, 'SOUNDWAVE • VC', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-never-54', 'Mnet Plus Merch Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Mnet Plus Merch', 2025, 'MNET PLUS MERCH • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-55', 'Mnet Plus Merch Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Mnet Plus Merch', 2025, 'MNET PLUS MERCH • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-56', 'Mnet Plus Merch Lucky Draw', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Lucky Draw', 'Mnet Plus Merch', 2025, 'MNET PLUS MERCH • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-never-57', 'Ktown4u Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Ktown4u', 2025, 'KTOWN4U • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-58', 'Ktown4u Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Ktown4u', 2025, 'KTOWN4U • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-59', 'Music Art Videocall', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Videocall', 'Music Art', 2025, 'MUSIC ART • VC', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-never-60', 'Music Art Lucky Draw', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Lucky Draw', 'Music Art', 2025, 'MUSIC ART • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-never-61', 'Tower Records Lucky Draw', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Lucky Draw', 'Tower Records', 2025, 'TOWER RECORDS • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-never-62', 'Tower Records Lucky Draw', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Lucky Draw', 'Tower Records', 2025, 'TOWER RECORDS • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-never-63', 'Japan Retail Stores Lucky Draw', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Lucky Draw', 'Japan Retail Stores', 2025, 'JAPAN RETAIL STORES • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-never-64', 'Japan Retail Stores Lucky Draw', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Lucky Draw', 'Japan Retail Stores', 2025, 'JAPAN RETAIL STORES • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-never-65', 'Yizhiyu Fansign', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Fansign', 'Yizhiyu', 2025, 'YIZHIYU • FS', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['pc-pob-never-66', 'Yizhiyu Fansign Winner', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Winner', 'Yizhiyu', 2025, 'YIZHIYU • WINNER', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['pc-pob-never-67', 'Fanme Fansign', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Fansign', 'Fanme', 2025, 'FANME • FS', ['#DDD6FE', '#F5F3FF', '#5B21B6'], undefined, 'Taipei'],
    ['pc-pob-never-68', 'Fanme Fansign Winner', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Winner', 'Fanme', 2025, 'FANME • WINNER', ['#FEF08A', '#FEFCE8', '#854D0E'], undefined, 'Taipei'],
    ['pc-pob-never-69', 'Music Korea Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Music Korea', 2025, 'MUSIC KOREA • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-70', 'Amazon Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Amazon', 2025, 'AMAZON • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-71', 'Target Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Target', 2025, 'TARGET • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-72', 'Barnes & Noble Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Barnes & Noble', 2025, 'BARNES & NOBLE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-73', 'Kpop Nara Pre-Order Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Pre-Order Benefit', 'Kpop Nara', 2025, 'KPOP NARA • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-never-74', 'Early Purchase Support Store', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Special', 'Early Purchase Support Store', 2025, 'EARLY PURCHASE', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['pc-pob-never-75', 'Japan Serial Prize', 'never-say-never', 'NEVER SAY NEVER', 'Photobook', 'Lottery Prize', 'Japan Serial Prize', 2025, 'JP SERIAL PRIZE', ['#FFE4E6', '#FFF1F2', '#9F1239'], undefined, 'Japan'],
    ['pc-pob-iconik-1', 'Tower Records Pre-Order Benefit', 'iconik', 'ICONIK', 'Photobook', 'Pre-Order Benefit', 'Tower Records', 2025, 'TOWER • POB', ['#FECACA', '#FEF2F2', '#991B1B'], undefined, 'Japan'],
    ['pc-pob-iconik-2', 'Tower Records Lucky Draw', 'iconik', 'ICONIK', 'Photobook', 'Lucky Draw', 'Tower Records', 2025, 'TOWER • LD', ['#FECACA', '#FEF2F2', '#991B1B'], undefined, 'Japan'],
    ['pc-pob-iconik-3', 'Tower Records Lucky Draw', 'iconik', 'ICONIK', 'Photobook', 'Lucky Draw', 'Tower Records', 2025, 'TOWER • LD', ['#FECACA', '#FEF2F2', '#991B1B'], undefined, 'Japan'],
    ['pc-pob-iconik-4', 'Tower Records Lucky Draw', 'iconik', 'ICONIK', 'Photobook', 'Lucky Draw', 'Tower Records', 2025, 'TOWER • LD', ['#FECACA', '#FEF2F2', '#991B1B'], undefined, 'Japan'],
    ['pc-pob-iconik-5', 'Japan Retail Stores', 'iconik', 'ICONIK', 'Photobook', 'Pre-Order Benefit', 'Japan Retail Stores', 2025, 'JP RETAIL • POB', ['#FCE7F3', '#FFF1F2', '#BE185D'], undefined, 'Japan'],
    ['pc-pob-iconik-6', 'Japan Retail Stores', 'iconik', 'ICONIK', 'Photobook', 'Pre-Order Benefit', 'Japan Retail Stores', 2025, 'JP RETAIL • POB', ['#FCE7F3', '#FFF1F2', '#BE185D'], undefined, 'Japan'],
    ['pc-pob-iconik-7', 'Japan Venue Limited', 'iconik', 'ICONIK', 'Photobook', 'Offline Event', 'Japan Venue Limited', 2025, 'JP VENUE • OFFLINE', ['#FFE4E6', '#FFF1F2', '#9F1239'], undefined, 'Japan'],
    ['pc-pob-iconik-8', 'Japan Venue Limited', 'iconik', 'ICONIK', 'Photobook', 'Offline Event', 'Japan Venue Limited', 2025, 'JP VENUE • OFFLINE', ['#FFE4E6', '#FFF1F2', '#9F1239'], undefined, 'Japan'],
    ['pc-pob-iconik-9', 'HMV Pre-Order Benefit', 'iconik', 'ICONIK', 'Photobook', 'Pre-Order Benefit', 'HMV', 2025, 'HMV • POB', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-pob-iconik-10', 'Sony Music Lucky Draw', 'iconik', 'ICONIK', 'Photobook', 'Lucky Draw', 'Sony Music', 2025, 'SONY MUSIC • LD', ['#FCE7F3', '#FFF1F2', '#BE185D']],
    ['pc-pob-iconik-11', 'Japan Fanclub', 'iconik', 'ICONIK', 'Photobook', 'Lottery', 'Japan Fanclub', 2025, 'JP FANCLUB', ['#FCE7F3', '#FFF1F2', '#BE185D'], undefined, 'Japan'],
    ['pc-pob-iconik-12', 'Japan Fanclub', 'iconik', 'ICONIK', 'Photobook', 'Lottery', 'Japan Fanclub', 2025, 'JP FANCLUB', ['#FCE7F3', '#FFF1F2', '#BE185D'], undefined, 'Japan'],
    ['pc-pob-iconik-13', 'Japan Serial Prize', 'iconik', 'ICONIK', 'Photobook', 'Lottery Prize', 'Japan Serial Prize', 2025, 'JP SERIAL PRIZE', ['#FFE4E6', '#FFF1F2', '#9F1239'], undefined, 'Japan'],
    ['pc-pob-reflow-1', 'Apple Music Pre-Order Benefit', 're-flow', 'RE-FLOW', 'Photobook', 'Pre-Order Benefit', 'Apple Music', 2026, 'APPLE MUSIC • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-reflow-2', 'Makestar Pre-Order Benefit', 're-flow', 'RE-FLOW', 'Photobook', 'Pre-Order Benefit', 'Makestar', 2026, 'MAKESTAR • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-reflow-3', 'Mnet Plus Merch Pre-Order Benefit', 're-flow', 'RE-FLOW', 'Photobook', 'Pre-Order Benefit', 'Mnet Plus Merch', 2026, 'MNET PLUS MERCH • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-reflow-4', 'Music & Drama Pre-Order Benefit', 're-flow', 'RE-FLOW', 'Photobook', 'Pre-Order Benefit', 'Music & Drama', 2026, 'MUSIC & DRAMA • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-reflow-5', 'Music Plant Pre-Order Benefit', 're-flow', 'RE-FLOW', 'Photobook', 'Pre-Order Benefit', 'Music Plant', 2026, 'MUSIC PLANT • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-reflow-6', 'Plus Chat Pre-Order Benefit', 're-flow', 'RE-FLOW', 'Photobook', 'Pre-Order Benefit', 'Plus Chat', 2026, 'PLUS CHAT • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-reflow-7', 'Soundwave Pre-Order Benefit', 're-flow', 'RE-FLOW', 'Photobook', 'Pre-Order Benefit', 'Soundwave', 2026, 'SOUNDWAVE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-reflow-8', 'Starriver Pre-Order Benefit', 're-flow', 'RE-FLOW', 'Photobook', 'Pre-Order Benefit', 'Starriver', 2026, 'STARRIVER • POB', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'China'],
    ['pc-pob-reflow-9', 'QQ Music Pre-Order Benefit', 're-flow', 'RE-FLOW', 'Gift Pack', 'Pre-Order Benefit', 'QQ Music', 2026, 'QQ MUSIC • GIFT PACK', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'China'],
    ['pc-pob-reflow-10', 'Tower Records Lucky Draw', 're-flow', 'RE-FLOW', 'Photobook', 'Lucky Draw', 'Tower Records', 2026, 'TOWER • LD', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-reflow-11', 'Japan Retail Stores Lucky Draw', 're-flow', 'RE-FLOW', 'Photobook', 'Lucky Draw', 'Japan Retail Stores', 2026, 'JP RETAIL • LD', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-reflow-12', 'Japan Retail Stores Lucky Draw', 're-flow', 'RE-FLOW', 'Photobook', 'Lucky Draw', 'Japan Retail Stores', 2026, 'JP RETAIL • LD', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-reflow-13', 'Japan Serial Prize', 're-flow', 'RE-FLOW', 'Photobook', 'Lottery Prize', 'Japan Serial Prize', 2026, 'JP SERIAL PRIZE', ['#FFE4E6', '#FFF1F2', '#9F1239'], undefined, 'Japan'],
    ['pc-pob-ascend-1', 'Makestar Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Makestar', 2026, 'MAKESTAR • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-2', 'Makestar Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Makestar', 2026, 'MAKESTAR • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-3', 'Makestar Lucky Draw', 'ascend', 'ASCEND', 'Photobook', 'Lucky Draw', 'Makestar', 2026, 'MAKESTAR • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-ascend-4', 'Makestar Lucky Draw', 'ascend', 'ASCEND', 'Digipack', 'Lucky Draw', 'Makestar', 2026, 'MAKESTAR • LD DIGI', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-ascend-5', 'Makestar Fansign', 'ascend', 'ASCEND', 'Photobook', 'Fansign', 'Makestar', 2026, 'MAKESTAR • FS 1.0', ['#DDD6FE', '#F5F3FF', '#5B21B6'], '1.0', 'Shanghai'],
    ['pc-pob-ascend-6', 'Makestar Fansign Winner', 'ascend', 'ASCEND', 'Photobook', 'Winner', 'Makestar', 2026, 'MAKESTAR • WINNER 1.0', ['#FEF08A', '#FEFCE8', '#854D0E'], '1.0', 'Shanghai'],
    ['pc-pob-ascend-7', 'Makestar Fansign', 'ascend', 'ASCEND', 'Photobook', 'Fansign', 'Makestar', 2026, 'MAKESTAR • FS 2.0', ['#DDD6FE', '#F5F3FF', '#5B21B6'], '2.0', 'Shanghai'],
    ['pc-pob-ascend-8', 'Makestar Fansign Winner', 'ascend', 'ASCEND', 'Photobook', 'Winner', 'Makestar', 2026, 'MAKESTAR • WINNER 2.0', ['#FEF08A', '#FEFCE8', '#854D0E'], '2.0', 'Shanghai'],
    ['pc-pob-ascend-9', 'Makestar Fansign', 'ascend', 'ASCEND', 'Photobook', 'Fansign', 'Makestar', 2026, 'MAKESTAR • FS 1.0', ['#DDD6FE', '#F5F3FF', '#5B21B6'], '1.0', 'Guangzhou'],
    ['pc-pob-ascend-10', 'Makestar Fansign Winner', 'ascend', 'ASCEND', 'Photobook', 'Winner', 'Makestar', 2026, 'MAKESTAR • WINNER 1.0', ['#FEF08A', '#FEFCE8', '#854D0E'], '1.0', 'Guangzhou'],
    ['pc-pob-ascend-11', 'Makestar Fansign', 'ascend', 'ASCEND', 'Photobook', 'Fansign', 'Makestar', 2026, 'MAKESTAR • FS 2.0', ['#DDD6FE', '#F5F3FF', '#5B21B6'], '2.0', 'Guangzhou'],
    ['pc-pob-ascend-12', 'Makestar Fansign Winner', 'ascend', 'ASCEND', 'Photobook', 'Winner', 'Makestar', 2026, 'MAKESTAR • WINNER 2.0', ['#FEF08A', '#FEFCE8', '#854D0E'], '2.0', 'Guangzhou'],
    ['pc-pob-ascend-13', 'Mnet Plus Merch Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Mnet Plus Merch', 2026, 'MNET PLUS • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-14', 'Mnet Plus Merch Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Mnet Plus Merch', 2026, 'MNET PLUS • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-15', 'Mnet Plus Merch Lucky Draw', 'ascend', 'ASCEND', 'Photobook', 'Lucky Draw', 'Mnet Plus Merch', 2026, 'MNET PLUS • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-ascend-16', 'Mnet Plus Merch Lucky Draw', 'ascend', 'ASCEND', 'Digipack', 'Lucky Draw', 'Mnet Plus Merch', 2026, 'MNET PLUS • LD DIGI', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-ascend-17', 'Mnet Plus Merch Special Gift', 'ascend', 'ASCEND', 'Photobook', 'Comeback Premiere', 'Mnet Plus Merch', 2026, 'MNET PLUS • SPECIAL GIFT', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['pc-pob-ascend-18', 'Mnet Plus Merch Special Gift', 'ascend', 'ASCEND', 'Photobook', 'Comeback Premiere', 'Mnet Plus Merch', 2026, 'MNET PLUS • SPECIAL GIFT', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['pc-pob-ascend-19', 'Mnet Plus Merch M Countdown', 'ascend', 'ASCEND', 'Photobook', 'M Countdown', 'Mnet Plus Merch', 2026, 'MNET PLUS • M COUNTDOWN', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-ascend-20', 'Mnet Plus Merch M Countdown', 'ascend', 'ASCEND', 'Photobook', 'M Countdown', 'Mnet Plus Merch', 2026, 'MNET PLUS • M COUNTDOWN', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-ascend-21', 'Mnet Plus Merch Studio Choom', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Mnet Plus Merch', 2026, 'MNET PLUS • STUDIO CHOOM', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-22', 'Mnet Plus Merch', 'ascend', 'ASCEND', 'Photobook', 'Comeback Premiere', 'Mnet Plus Merch', 2026, 'MNET PLUS • PREMIERE', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['pc-pob-ascend-23', 'QQ Music Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'QQ Music', 2026, 'QQ MUSIC • POB', ['#BBF7D0', '#F0FDF4', '#166534'], undefined, 'China'],
    ['pc-pob-ascend-24', 'QQ Music Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'QQ Music', 2026, 'QQ MUSIC • POB', ['#BBF7D0', '#F0FDF4', '#166534'], undefined, 'China'],
    ['pc-pob-ascend-25', 'QQ Music Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'QQ Music', 2026, 'QQ MUSIC • POB', ['#BBF7D0', '#F0FDF4', '#166534'], undefined, 'China'],
    ['pc-pob-ascend-26', 'QQ Music Pre-Order Benefit', 'ascend', 'ASCEND', '1 Star', 'Pre-Order Benefit', 'QQ Music', 2026, 'QQ MUSIC • 1 STAR', ['#BBF7D0', '#F0FDF4', '#166534'], undefined, 'China'],
    ['pc-pob-ascend-27', 'QQ Music Pre-Order Benefit', 'ascend', 'ASCEND', '2 Stars', 'Pre-Order Benefit', 'QQ Music', 2026, 'QQ MUSIC • 2 STARS', ['#BBF7D0', '#F0FDF4', '#166534'], undefined, 'China'],
    ['pc-pob-ascend-28', 'QQ Music Pre-Order Benefit', 'ascend', 'ASCEND', '3 Stars', 'Pre-Order Benefit', 'QQ Music', 2026, 'QQ MUSIC • 3 STARS', ['#BBF7D0', '#F0FDF4', '#166534'], undefined, 'China'],
    ['pc-pob-ascend-29', 'QQ Music Pre-Order Benefit', 'ascend', 'ASCEND', '4 Stars', 'Pre-Order Benefit', 'QQ Music', 2026, 'QQ MUSIC • 4 STARS', ['#BBF7D0', '#F0FDF4', '#166534'], undefined, 'China'],
    ['pc-pob-ascend-30', 'QQ Music Pre-Order Benefit', 'ascend', 'ASCEND', '5 Stars', 'Pre-Order Benefit', 'QQ Music', 2026, 'QQ MUSIC • 5 STARS', ['#BBF7D0', '#F0FDF4', '#166534'], undefined, 'China'],
    ['pc-pob-ascend-31', 'QQ Music Offline Benefit', 'ascend', 'ASCEND', 'Photobook', 'Special', 'QQ Music', 2026, 'QQ MUSIC • OFFLINE', ['#BBF7D0', '#F0FDF4', '#166534'], undefined, 'China'],
    ['pc-pob-ascend-32', 'Apple Music Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Apple Music', 2026, 'APPLE MUSIC • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-33', 'Apple Music Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Apple Music', 2026, 'APPLE MUSIC • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-34', 'Apple Music Lucky Draw', 'ascend', 'ASCEND', 'Photobook', 'Lucky Draw', 'Apple Music', 2026, 'APPLE MUSIC • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-ascend-35', 'Apple Music Lucky Draw', 'ascend', 'ASCEND', 'Digipack', 'Lucky Draw', 'Apple Music', 2026, 'APPLE MUSIC • LD DIGI', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-ascend-36', 'Apple Music Lucky Draw', 'ascend', 'ASCEND', 'Set Version', 'Lucky Draw', 'Apple Music', 2026, 'APPLE MUSIC • LD SET', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-ascend-37', 'Everline Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Everline', 2026, 'EVERLINE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-38', 'Everline Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Everline', 2026, 'EVERLINE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-39', 'Everline Lucky Draw', 'ascend', 'ASCEND', 'Photobook', 'Lucky Draw', 'Everline', 2026, 'EVERLINE • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-ascend-40', 'Everline Lucky Draw', 'ascend', 'ASCEND', 'Digipack', 'Lucky Draw', 'Everline', 2026, 'EVERLINE • LD DIGI', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-ascend-41', 'Everline Lucky Draw', 'ascend', 'ASCEND', 'Set Version', 'Lucky Draw', 'Everline', 2026, 'EVERLINE • LD SET', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-ascend-42', 'Plus Chat Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Plus Chat', 2026, 'PLUS CHAT • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-43', 'Plus Chat Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Plus Chat', 2026, 'PLUS CHAT • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-44', 'Plus Chat Lucky Draw', 'ascend', 'ASCEND', 'Photobook', 'Lucky Draw', 'Plus Chat', 2026, 'PLUS CHAT • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-ascend-45', 'Plus Chat Lucky Draw', 'ascend', 'ASCEND', 'Digipack', 'Lucky Draw', 'Plus Chat', 2026, 'PLUS CHAT • LD DIGI', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-ascend-46', 'Soundwave Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Soundwave', 2026, 'SOUNDWAVE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-47', 'Soundwave Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Soundwave', 2026, 'SOUNDWAVE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-48', 'Soundwave Lucky Draw', 'ascend', 'ASCEND', 'Photobook', 'Lucky Draw', 'Soundwave', 2026, 'SOUNDWAVE • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-ascend-49', 'Soundwave Lucky Draw', 'ascend', 'ASCEND', 'Digipack', 'Lucky Draw', 'Soundwave', 2026, 'SOUNDWAVE • LD DIGI', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-ascend-50', 'Japan Retail Stores Lucky Draw', 'ascend', 'ASCEND', 'Photobook', 'Lucky Draw', 'Japan Retail Stores', 2026, 'JAPAN RETAIL STORES • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-ascend-51', 'Japan Retail Stores Lucky Draw', 'ascend', 'ASCEND', 'Photobook', 'Lucky Draw', 'Japan Retail Stores', 2026, 'JAPAN RETAIL STORES • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-ascend-52', 'Japan Retail Stores Lucky Draw', 'ascend', 'ASCEND', 'Photobook', 'Lucky Draw', 'Japan Retail Stores', 2026, 'JAPAN RETAIL STORES • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-ascend-53', 'Japan Retail Stores Lucky Draw', 'ascend', 'ASCEND', 'Photobook', 'Lucky Draw', 'Japan Retail Stores', 2026, 'JAPAN RETAIL STORES • LD PB', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-ascend-54', 'Music Plant Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Music Plant', 2026, 'MUSIC PLANT • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-55', 'Music Plant Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Music Plant', 2026, 'MUSIC PLANT • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-56', 'Hellolive Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Hellolive', 2026, 'HELLOLIVE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-57', 'Hellolive Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Hellolive', 2026, 'HELLOLIVE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-58', 'Kpop Nara Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Kpop Nara', 2026, 'KPOP NARA • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-59', 'Kpop Nara Fansign', 'ascend', 'ASCEND', 'Photobook', 'Fansign', 'Kpop Nara', 2026, 'KPOP NARA • FS', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['pc-pob-ascend-60', 'Japan Venue Limited', 'ascend', 'ASCEND', 'Photobook', 'Offline Event', 'Japan Venue Limited', 2026, 'JP VENUE • OFFLINE', ['#FCE7F3', '#FFF1F2', '#BE185D'], undefined, 'Japan'],
    ['pc-pob-ascend-61', 'Japan Venue Limited', 'ascend', 'ASCEND', 'Photobook', 'Offline Event', 'Japan Venue Limited', 2026, 'JP VENUE • OFFLINE', ['#FCE7F3', '#FFF1F2', '#BE185D'], undefined, 'Japan'],
    ['pc-pob-ascend-62', 'Japan Serial Prize', 'ascend', 'ASCEND', 'Photobook', 'Lottery Prize', 'Japan Serial Prize', 2026, 'JP SERIAL PRIZE', ['#FCE7F3', '#FFF1F2', '#BE185D'], undefined, 'Japan'],
    ['pc-pob-ascend-63', 'Japan Serial Prize', 'ascend', 'ASCEND', 'Photobook', 'Lottery Prize', 'Japan Serial Prize', 2026, 'JP SERIAL PRIZE', ['#FCE7F3', '#FFF1F2', '#BE185D'], undefined, 'Japan'],
    ['pc-pob-ascend-64', 'Yes24 Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Yes24', 2026, 'YES24 • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-ascend-65', 'Tous Les Jours', 'ascend', 'ASCEND', 'Photobook', 'Event', 'Tous Les Jours', 2026, 'TOUS LES JOURS', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['pc-pob-ascend-66', 'Walmart Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Walmart', 2026, 'WALMART • POB', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'USA'],
    ['pc-pob-ascend-67', 'Hello82 Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Hello82', 2026, 'HELLO82 • POB', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'USA'],
    ['pc-pob-ascend-68', 'Target Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Target', 2026, 'TARGET • POB', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'USA'],
    ['pc-pob-ascend-69', 'Barnes & Noble Pre-Order Benefit', 'ascend', 'ASCEND', 'Photobook', 'Pre-Order Benefit', 'Barnes & Noble', 2026, 'BARNES & NOBLE • POB', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'USA'],
    ['pc-pob-ascend-70', 'Tous Les Jours Pick-Up Event', 'ascend', 'ASCEND', 'Photobook', 'Pick-Up Event', 'Tous Les Jours', 2026, 'TOUS LES JOURS • PICK-UP', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['pc-pob-kaiki-1', 'Tower Records Pre-Order Benefit', 'kaikilove', 'KAIKILOVE', 'Photobook', 'Pre-Order Benefit', 'Tower Records', 2026, 'TOWER RECORDS • POB', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'Japan'],
    ['pc-pob-kaiki-2', 'Tower Records Lucky Draw', 'kaikilove', 'KAIKILOVE', 'Photobook', 'Lucky Draw', 'Tower Records', 2026, 'TOWER RECORDS • LD', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-kaiki-3', 'Tower Records Lucky Draw', 'kaikilove', 'KAIKILOVE', 'Photobook', 'Lucky Draw', 'Tower Records', 2026, 'TOWER RECORDS • LD', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-kaiki-4', 'HMV Pre-Order Benefit', 'kaikilove', 'KAIKILOVE', 'Photobook', 'Pre-Order Benefit', 'HMV', 2026, 'HMV • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-kaiki-5', 'HMV Lucky Draw', 'kaikilove', 'KAIKILOVE', 'Photobook', 'Lucky Draw', 'HMV', 2026, 'HMV • LD', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-pob-kaiki-6', 'Japan Retail Stores Lucky Draw', 'kaikilove', 'KAIKILOVE', 'Photobook', 'Lucky Draw', 'Japan Retail Stores', 2026, 'JAPAN RETAIL STORES • LD', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-kaiki-7', 'Japan Retail Stores Lucky Draw', 'kaikilove', 'KAIKILOVE', 'Photobook', 'Lucky Draw', 'Japan Retail Stores', 2026, 'JAPAN RETAIL STORES • LD', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-kaiki-8', 'Japan Retail Stores Lucky Draw', 'kaikilove', 'KAIKILOVE', 'Photobook', 'Lucky Draw', 'Japan Retail Stores', 2026, 'JAPAN RETAIL STORES • LD', ['#DBEAFE', '#EFF6FF', '#1E3A8A'], undefined, 'Japan'],
    ['pc-pob-kaiki-9', 'Sony Music Lottery', 'kaikilove', 'KAIKILOVE', 'Photobook', 'Lottery', 'Sony Music', 2026, 'SONY MUSIC • POB', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['pc-pob-kaiki-10', 'Sony Music Lottery', 'kaikilove', 'KAIKILOVE', 'Photobook', 'Lottery', 'Sony Music', 2026, 'SONY MUSIC • POB', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['pc-pob-fine-1', 'Apple Music Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Apple Music', 2026, 'APPLE MUSIC • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-2', 'Apple Music Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Apple Music', 2026, 'APPLE MUSIC • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-3', 'Makestar Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Makestar', 2026, 'MAKESTAR • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-4', 'Makestar Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Makestar', 2026, 'MAKESTAR • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-5', 'Soundwave Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Soundwave', 2026, 'SOUNDWAVE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-6', 'Soundwave Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Soundwave', 2026, 'SOUNDWAVE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-7', 'Everline Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Everline', 2026, 'EVERLINE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-8', 'Everline Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Everline', 2026, 'EVERLINE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-9', 'Mnet Plus Merch Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Mnet Plus Merch', 2026, 'MNET PLUS MERCH • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-10', 'Mnet Plus Merch Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Mnet Plus Merch', 2026, 'MNET PLUS MERCH • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-11', 'Hellolive Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Hellolive', 2026, 'HELLOLIVE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-12', 'Hellolive Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Hellolive', 2026, 'HELLOLIVE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-13', 'Plus Chat Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Plus Chat', 2026, 'PLUS CHAT • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-14', 'Plus Chat Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Plus Chat', 2026, 'PLUS CHAT • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-15', 'Music Plant Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Music Plant', 2026, 'MUSIC PLANT • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-16', 'Music Plant Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Music Plant', 2026, 'MUSIC PLANT • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-17', 'Starriver Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Starriver', 2026, 'STARRIVER • POB', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'China'],
    ['pc-pob-fine-18', 'Starriver Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Starriver', 2026, 'STARRIVER • POB', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'China'],
    ['pc-pob-fine-19', 'Line Friends Square Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Line Friends Square', 2026, 'LINE FRIENDS SQUARE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-20', 'Line Friends Square Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Line Friends Square', 2026, 'LINE FRIENDS SQUARE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-21', 'Kpop Nara Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Kpop Nara', 2026, 'KPOP NARA • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-22', 'Kpop Nara Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Kpop Nara', 2026, 'KPOP NARA • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-23', 'Hello82 Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Hello82', 2026, 'HELLO82 • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-24', 'Hello82 Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Hello82', 2026, 'HELLO82 • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-25', 'Barnes & Noble Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Barnes & Noble', 2026, 'BARNES & NOBLE • POB', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-pob-fine-26', 'Tower Records Pre-Order Benefit', 'fine-control', 'FINE CONTROL', 'Photobook', 'Pre-Order Benefit', 'Tower Records', 2026, 'TOWER RECORDS • POB', ['#FDE68A', '#FFFBEB', '#78350F'], undefined, 'Japan'],
  ].map(([id, name, albumId, era, version, subcategory, store, year, label, colors, round, region]) => ({
    id,
    name,
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId,
    era,
    version,
    categoryId: 'pobs',
    ...(['pc-pob-ascend-19', 'pc-pob-ascend-20'].includes(id) ? { typeLabel: 'Lucky Draw' } : {}),
    ...(id === 'pc-pob-ascend-59' ? { typeLabel: 'Winner' } : {}),
    ...(['pc-pob-kaiki-9', 'pc-pob-kaiki-10'].includes(id) ? { eventName: 'Summer Festival', typeLabel: 'Winner' } : {}),
    ...(id === 'pc-pob-fine-26' ? { eventName: 'Fine Full Course Cafe' } : {}),
    ...(store === 'Yizhiyu' && subcategory === 'Photo Event' ? { typeLabel: 'Special' } : {}),
    ...(id === 'pc-pob-ascend-22' ? { eventName: 'Invitation Event' } : {}),
    subcategory: /fansign winner/i.test(name) ? 'Winner' : isStarlight(id, store, version, subcategory) ? 'Starlight Card' : subcategory,
    store,
    ...(round ? { round } : {}),
    ...(['Kpop Nara', 'Hello82', 'Barnes & Noble', 'Amazon', 'Target'].includes(store)
      ? { region: 'USA' }
      : region || store === 'HMV' || store === 'Sony Music' ? { region: region || 'Japan' } : {}),
    year,
    notes: /fansign winner/i.test(name) ? 'Winner' : isStarlight(id, store, version, subcategory) ? 'Starlight Card' : subcategory,
    frontImage: createCardArt('Kim Jiwoong', label, colors),
    backImage: createCardArt('Kim Jiwoong', era, colors, true)
  })),
  // Broadcast and Special (compacted)
  ...[
    ['pc-sp-yits-inbloom-1', 'In Bloom', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Broadcast', 'In Bloom', 2023, '1st Week', 'IN BLOOM • 1ST WEEK', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-sp-yits-inbloom-2', 'In Bloom', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Broadcast', 'In Bloom', 2023, '2nd Week', 'IN BLOOM • 2ND WEEK', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-sp-yits-inbloom-3', 'In Bloom', 'youth-in-the-shade', 'YOUTH IN THE SHADE', 'Photobook', 'Broadcast', 'In Bloom', 2023, '3rd Week', 'IN BLOOM • 3RD WEEK', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-sp-mp-crush-1', 'Crush', 'melting-point', 'MELTING POINT', 'Photobook', 'Broadcast', 'Crush', 2023, '1st Week', 'CRUSH • 1ST WEEK', ['#DBEAFE', '#F8FAFC', '#1E3A8A']],
    ['pc-sp-mp-crush-2', 'Crush', 'melting-point', 'MELTING POINT', 'Unit', 'Broadcast', 'Crush', 2023, '1st Week', 'CRUSH • 1ST WEEK', ['#DBEAFE', '#F8FAFC', '#1E3A8A']],
    ['pc-sp-mp-crush-3', 'Crush', 'melting-point', 'MELTING POINT', 'Unit', 'Broadcast', 'Crush', 2023, '1st Week', 'CRUSH • 1ST WEEK', ['#DBEAFE', '#F8FAFC', '#1E3A8A']],
    ['pc-sp-mp-crush-4', 'Crush', 'melting-point', 'MELTING POINT', 'Photobook', 'Broadcast', 'Crush', 2023, '2nd Week', 'CRUSH • 2ND WEEK', ['#DBEAFE', '#F8FAFC', '#1E3A8A']],
    ['pc-sp-mp-crush-5', 'Crush', 'melting-point', 'MELTING POINT', 'Photobook', 'Broadcast', 'Crush', 2023, '3rd Week', 'CRUSH • 3RD WEEK', ['#DBEAFE', '#F8FAFC', '#1E3A8A']],
    ['pc-sp-yhmah-1', 'M Countdown Broadcast', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'M Countdown Exclusive', 'Broadcast', 'Mnet M Countdown', 2024, 'Broadcast', 'BROADCAST • YHMAH', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['pc-sp-yhmah-2', 'Inkigayo Broadcast', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Comeback Premiere Gift', 'Broadcast', 'SBS Inkigayo', 2024, 'Broadcast', 'INKIGAYO • YHMAH', ['#BAE6FD', '#F0F9FF', '#075985']],
    ['pc-sp-yhmah-3', 'Showcase Benefit', 'you-had-me-at-hello', 'YOU HAD ME AT HELLO', 'Showcase Benefit', 'Special', 'Comeback Showcase', 2024, 'Showcase', 'SHOWCASE • YHMAH', ['#FED7AA', '#FFF7ED', '#9A3412']],
    ['pc-sp-cp-1', 'M Countdown Broadcast', 'cinema-paradise', 'CINEMA PARADISE', 'M Countdown Exclusive', 'Broadcast', 'Mnet M Countdown', 2024, 'Broadcast', 'BROADCAST • CP', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['pc-sp-cp-2', 'Music Core Broadcast', 'cinema-paradise', 'CINEMA PARADISE', 'Comeback Premiere Gift', 'Broadcast', 'MBC Music Core', 2024, 'Broadcast', 'MUSIC CORE • CP', ['#CBD5E1', '#F8FAFC', '#0F172A']],
    ['pc-sp-cp-3', 'Showcase Benefit', 'cinema-paradise', 'CINEMA PARADISE', 'Showcase Benefit', 'Special', 'Comeback Showcase', 2024, 'Showcase', 'SHOWCASE • CP', ['#E5E7EB', '#F9FAFB', '#374151']],
    ['pc-sp-bp-1', 'M Countdown Broadcast', 'blue-paradise', 'BLUE PARADISE', 'M Countdown Exclusive', 'Broadcast', 'Mnet M Countdown', 2025, 'Broadcast', 'BROADCAST • BP', ['#BFDBFE', '#EFF6FF', '#1D4ED8']],
    ['pc-sp-bp-2', 'Inkigayo Broadcast', 'blue-paradise', 'BLUE PARADISE', 'Comeback Premiere Gift', 'Broadcast', 'SBS Inkigayo', 2025, 'Broadcast', 'INKIGAYO • BP', ['#99F6E4', '#F0FDFA', '#115E59']],
    ['pc-sp-bp-3', 'Showcase Benefit', 'blue-paradise', 'BLUE PARADISE', 'Showcase Benefit', 'Special', 'Comeback Showcase', 2025, 'Showcase', 'SHOWCASE • BP', ['#BAE6FD', '#F0F9FF', '#0369A1']],
    ['pc-sp-nsn-1', 'M Countdown Broadcast', 'never-say-never', 'NEVER SAY NEVER', 'M Countdown Exclusive', 'Broadcast', 'Mnet M Countdown', 2025, 'Broadcast', 'BROADCAST • NSN', ['#FECDD3', '#FFF1F2', '#9F1239']],
    ['pc-sp-nsn-2', 'Music Bank Broadcast', 'never-say-never', 'NEVER SAY NEVER', 'Comeback Premiere Gift', 'Broadcast', 'KBS Music Bank', 2025, 'Broadcast', 'MUSIC BANK • NSN', ['#E2E8F0', '#F8FAFC', '#1E293B']],
    ['pc-sp-nsn-3', 'Showcase Benefit', 'never-say-never', 'NEVER SAY NEVER', 'Showcase Benefit', 'Special', 'Comeback Showcase', 2025, 'Showcase', 'SHOWCASE • NSN', ['#FDE68A', '#FFFBEB', '#92400E']],
    ['pc-sp-asc-1', 'M Countdown Broadcast', 'ascend', 'ASCEND', 'M Countdown Exclusive', 'Broadcast', 'Mnet M Countdown', 2026, 'Broadcast', 'BROADCAST • ASC', ['#FED7AA', '#FFF7ED', '#9A3412']],
    ['pc-sp-asc-2', 'Inkigayo Broadcast', 'ascend', 'ASCEND', 'Comeback Premiere Gift', 'Broadcast', 'SBS Inkigayo', 2026, 'Broadcast', 'INKIGAYO • ASC', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['pc-sp-asc-3', 'Showcase Benefit', 'ascend', 'ASCEND', 'Showcase Benefit', 'Special', 'Comeback Showcase', 2026, 'Showcase', 'SHOWCASE • ASC', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-sp-special-1', 'Anniversary Special', 'special', 'SPECIAL', 'Gift Pack', 'Special', 'Special Event', 2026, 'Special', 'ANNIVERSARY', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-sp-special-2', 'Year-End Award Gift', 'special', 'SPECIAL', 'Lottery Prize', 'Special', 'Award Show', 2026, 'Special', 'AWARD SPECIAL', ['#CBD5E1', '#F8FAFC', '#0F172A']],
    ['pc-sp-special-3', 'Holiday Special Edition', 'special', 'SPECIAL', 'Set Benefit', 'Special', 'Official Event', 2026, 'Special', 'HOLIDAY SPECIAL', ['#A7F3D0', '#ECFDF5', '#065F46']]
  ].map(([id, name, albumId, era, version, subcategory, store, year, notes, label, colors]) => ({
    id,
    name,
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId,
    era,
    version,
    categoryId: 'special',
    subcategory,
    store,
    year,
    notes,
    frontImage: createCardArt('Kim Jiwoong', label, colors),
    backImage: createCardArt('Kim Jiwoong', era, colors, true)
  })),
  // Fancon and Tours (compacted)
  ...[
    ['pc-ft-fc23-1', 'Trading Card 1', 'fc-2023-zb1', '2023 ZEROBASEONE FANCON', 'Photobook', 'Fancon', '2023 ZEROBASEONE FANCON', 2023, '2023 FANCON • 1', '2023 FANCON', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-ft-fc23-2', 'Trading Card 2', 'fc-2023-zb1', '2023 ZEROBASEONE FANCON', 'Photobook', 'Fancon', '2023 ZEROBASEONE FANCON', 2023, '2023 FANCON • 2', '2023 FANCON', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-ft-fc23-3', 'Trading Card 3', 'fc-2023-zb1', '2023 ZEROBASEONE FANCON', 'Photobook', 'Fancon', '2023 ZEROBASEONE FANCON', 2023, '2023 FANCON • 3', '2023 FANCON', ['#BAE6FD', '#F0F9FF', '#075985']],
    ['pc-ft-fc24jp-1', 'Trading Card 1', 'fc-2024-jp', '2024 ZEROBASEONE FANCON: IN JAPAN', 'Photobook', 'Fancon', '2024 FANCON: IN JAPAN', 2024, 'FANCON JP • 1', 'FANCON JP', ['#FCE7F3', '#FFF1F2', '#BE185D']],
    ['pc-ft-fc24jp-2', 'Trading Card 2', 'fc-2024-jp', '2024 ZEROBASEONE FANCON: IN JAPAN', 'Photobook', 'Fancon', '2024 FANCON: IN JAPAN', 2024, 'FANCON JP • 2', 'FANCON JP', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-ft-fc24jp-3', 'Trading Card 3', 'fc-2024-jp', '2024 ZEROBASEONE FANCON: IN JAPAN', 'Photobook', 'Fancon', '2024 FANCON: IN JAPAN', 2024, 'FANCON JP • 3', 'FANCON JP', ['#FFE4E6', '#FFF1F2', '#9F1239']],
    ['pc-ft-tw24-1', 'Timeless World Card 1', 'tour-2024-timeless', '2024 ZEROBASEONE FIRST TOUR: TIMELESS WORLD', 'Day 1', 'Tour', 'TIMELESS WORLD', 2024, 'TIMELESS • 1', 'TIMELESS WORLD', ['#DDD6FE', '#F5F3FF', '#5B21B6'], 'Umbrella'],
    ['pc-ft-tw24-2', 'Timeless World Card 2', 'tour-2024-timeless', '2024 ZEROBASEONE FIRST TOUR: TIMELESS WORLD', 'Day 2', 'Tour', 'TIMELESS WORLD', 2024, 'TIMELESS • 2', 'TIMELESS WORLD', ['#CBD5E1', '#F8FAFC', '#0F172A']],
    ['pc-ft-tw24-3', 'Timeless World Card 3', 'tour-2024-timeless', '2024 ZEROBASEONE FIRST TOUR: TIMELESS WORLD', 'Day 3', 'Tour', 'TIMELESS WORLD', 2024, 'TIMELESS • 3', 'TIMELESS WORLD', ['#E5E7EB', '#F9FAFB', '#374151']],
    ['pc-ft-tw24jp-1', 'Timeless World JP Card 1', 'tour-2024-timeless-jp', '2024 ZEROBASEONE FIRST TOUR: TIMELESS WORLD IN JAPAN', 'Day 1', 'Tour', 'TIMELESS WORLD IN JAPAN', 2024, 'TIMELESS JP • 1', 'TIMELESS JP', ['#C7D2FE', '#EEF2FF', '#3730A3']],
    ['pc-ft-tw24jp-2', 'Timeless World JP Card 2', 'tour-2024-timeless-jp', '2024 ZEROBASEONE FIRST TOUR: TIMELESS WORLD IN JAPAN', 'Day 2', 'Tour', 'TIMELESS WORLD IN JAPAN', 2024, 'TIMELESS JP • 2', 'TIMELESS JP', ['#E0E7FF', '#EEF2FF', '#1E3A8A']],
    ['pc-ft-tw24jp-3', 'Timeless World JP Card 3', 'tour-2024-timeless-jp', '2024 ZEROBASEONE FIRST TOUR: TIMELESS WORLD IN JAPAN', 'Day 3', 'Tour', 'TIMELESS WORLD IN JAPAN', 2024, 'TIMELESS JP • 3', 'TIMELESS JP', ['#DBEAFE', '#EFF6FF', '#1D4ED8']],
    ['pc-ft-twc-1', 'Timeless Cinema Card 1', 'tour-timeless-cinema', 'TIMELESS WORLD IN CINEMA', 'Photobook', 'Cinema', 'TIMELESS WORLD IN CINEMA', 2025, 'CINEMA • 1', 'IN CINEMA', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['pc-ft-twc-2', 'Timeless Cinema Card 2', 'tour-timeless-cinema', 'TIMELESS WORLD IN CINEMA', 'Photobook', 'Cinema', 'TIMELESS WORLD IN CINEMA', 2025, 'CINEMA • 2', 'IN CINEMA', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-ft-twc-3', 'Timeless Cinema Card 3', 'tour-timeless-cinema', 'TIMELESS WORLD IN CINEMA', 'Photobook', 'Cinema', 'TIMELESS WORLD IN CINEMA', 2025, 'CINEMA • 3', 'IN CINEMA', ['#FED7AA', '#FFF7ED', '#9A3412']],
    ['pc-ft-bm25-1', 'Trading Card 1', 'fc-2025-blue-mansion', '2025 ZEROBASEONE FANCON: BLUE MANSION', 'Photobook', 'Fancon', 'BLUE MANSION', 2025, 'BLUE MANSION • 1', 'BLUE MANSION', ['#BFDBFE', '#EFF6FF', '#1D4ED8']],
    ['pc-ft-bm25-2', 'Trading Card 2', 'fc-2025-blue-mansion', '2025 ZEROBASEONE FANCON: BLUE MANSION', 'Photobook', 'Fancon', 'BLUE MANSION', 2025, 'BLUE MANSION • 2', 'BLUE MANSION', ['#99F6E4', '#F0FDFA', '#115E59']],
    ['pc-ft-bm25-3', 'Trading Card 3', 'fc-2025-blue-mansion', '2025 ZEROBASEONE FANCON: BLUE MANSION', 'Photobook', 'Fancon', 'BLUE MANSION', 2025, 'BLUE MANSION • 3', 'BLUE MANSION', ['#BAE6FD', '#F0F9FF', '#0369A1']],
    ['pc-ft-hn25-1', 'Here & Now Card 1', 'tour-2025-here-now', '2025 ZEROBASEONE WORLD TOUR: HERE & NOW', 'Day 1', 'Tour', 'HERE & NOW', 2025, 'HERE & NOW • 1', 'HERE & NOW', ['#A7F3D0', '#ECFDF5', '#065F46']],
    ['pc-ft-hn25-2', 'Here & Now Card 2', 'tour-2025-here-now', '2025 ZEROBASEONE WORLD TOUR: HERE & NOW', 'Day 2', 'Tour', 'HERE & NOW', 2025, 'HERE & NOW • 2', 'HERE & NOW', ['#BBF7D0', '#F0FDF4', '#166534']],
    ['pc-ft-hn25-3', 'Here & Now Card 3', 'tour-2025-here-now', '2025 ZEROBASEONE WORLD TOUR: HERE & NOW', 'Day 3', 'Tour', 'HERE & NOW', 2025, 'HERE & NOW • 3', 'HERE & NOW', ['#99F6E4', '#F0FDFA', '#115E59']],
    ['pc-ft-hn25jp-1', 'Here & Now JP Card 1', 'tour-2025-here-now-jp', '2025 ZEROBASEONE WORLD TOUR: HERE & NOW IN JAPAN', 'Day 1', 'Tour', 'HERE & NOW IN JAPAN', 2025, 'HERE & NOW JP • 1', 'HERE & NOW JP', ['#FECDD3', '#FFF1F2', '#9F1239']],
    ['pc-ft-hn25jp-2', 'Here & Now JP Card 2', 'tour-2025-here-now-jp', '2025 ZEROBASEONE WORLD TOUR: HERE & NOW IN JAPAN', 'Day 2', 'Tour', 'HERE & NOW IN JAPAN', 2025, 'HERE & NOW JP • 2', 'HERE & NOW JP', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-ft-hn25jp-3', 'Here & Now JP Card 3', 'tour-2025-here-now-jp', '2025 ZEROBASEONE WORLD TOUR: HERE & NOW IN JAPAN', 'Day 3', 'Tour', 'HERE & NOW IN JAPAN', 2025, 'HERE & NOW JP • 3', 'HERE & NOW JP', ['#FFE4E6', '#FFF1F2', '#BE123C']],
    ['pc-ft-hn26enc-1', 'Here & Now Encore Card 1', 'tour-2026-here-now-encore', '2026 ZEROBASEONE WORLD TOUR: HERE & NOW ENCORE', 'Day 1', 'Tour', 'HERE & NOW ENCORE', 2026, 'ENCORE • 1', 'ENCORE', ['#E2E8F0', '#F8FAFC', '#1E293B']],
    ['pc-ft-hn26enc-2', 'Here & Now Encore Card 2', 'tour-2026-here-now-encore', '2026 ZEROBASEONE WORLD TOUR: HERE & NOW ENCORE', 'Day 2', 'Tour', 'HERE & NOW ENCORE', 2026, 'ENCORE • 2', 'ENCORE', ['#CBD5E1', '#F8FAFC', '#0F172A']],
    ['pc-ft-hn26enc-3', 'Here & Now Encore Card 3', 'tour-2026-here-now-encore', '2026 ZEROBASEONE WORLD TOUR: HERE & NOW ENCORE', 'Day 3', 'Tour', 'HERE & NOW ENCORE', 2026, 'ENCORE • 3', 'ENCORE', ['#F1F5F9', '#FFFFFF', '#334155']]
  ].map(([id, name, albumId, era, version, subcategory, store, year, label, backLabel, colors, merch]) => ({
    id,
    name,
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId,
    era,
    version,
    categoryId: 'fancon-tour',
    subcategory,
    store,
    ...(merch ? { merch } : {}),
    year,
    notes: '',
    frontImage: createCardArt('Kim Jiwoong', label, colors),
    backImage: createCardArt('Kim Jiwoong', backLabel, colors, true)
  })),
  // Merch, Collab's and Others (compacted)
  ...[
    ['pc-mc-dicon-1', 'Dicon Card 1', 'mc-dicon-beach-boy', 'Dicon: The Beach Boy', 'Standard Ver.', 'Merch', 'Dicon: The Beach Boy', 2023, '', 'DICON • 1', 'THE BEACH BOY', ['#BAE6FD', '#F0F9FF', '#0369A1']],
    ['pc-mc-dicon-2', 'Dicon Card 2', 'mc-dicon-beach-boy', 'Dicon: The Beach Boy', 'Standard Ver.', 'Merch', 'Dicon: The Beach Boy', 2023, '', 'DICON • 2', 'THE BEACH BOY', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-mc-dicon-3', 'Dicon Card 3', 'mc-dicon-beach-boy', 'Dicon: The Beach Boy', 'Standard Ver.', 'Merch', 'Dicon: The Beach Boy', 2023, '', 'DICON • 3', 'THE BEACH BOY', ['#E0F2FE', '#F8FAFC', '#0C4A6E']],
    ['pc-mc-ms-1', 'The Moving Seoul Card 1', 'mc-moving-seoul', 'The Moving Seoul: Pop-Up Store', 'Standard Ver.', 'Pop-Up', 'The Moving Seoul', 2023, '', 'MOVING SEOUL • 1', 'POP-UP STORE', ['#E2E8F0', '#F8FAFC', '#334155']],
    ['pc-mc-ms-2', 'The Moving Seoul Card 2', 'mc-moving-seoul', 'The Moving Seoul: Pop-Up Store', 'Standard Ver.', 'Pop-Up', 'The Moving Seoul', 2023, '', 'MOVING SEOUL • 2', 'POP-UP STORE', ['#CBD5E1', '#F8FAFC', '#0F172A']],
    ['pc-mc-ms-3', 'The Moving Seoul Card 3', 'mc-moving-seoul', 'The Moving Seoul: Pop-Up Store', 'Standard Ver.', 'Pop-Up', 'The Moving Seoul', 2023, '', 'MOVING SEOUL • 3', 'POP-UP STORE', ['#F1F5F9', '#FFFFFF', '#1E293B']],
    ['pc-mc-sg24-1', '2024 SG Card 1', 'mc-sg-2024', '2024 Seasons Greetings', 'Pre-Order Benefit', 'Seasons Greetings', 'Apple Music', 2024, '', '2024 SG • 1', 'SEASONS GREETINGS', ['#FCE7F3', '#FFF1F2', '#9D174D']],
    ['pc-mc-sg24-2', '2024 SG Card 2', 'mc-sg-2024', '2024 Seasons Greetings', 'Pre-Order Benefit', 'Seasons Greetings', 'Apple Music', 2024, '', '2024 SG • 2', 'SEASONS GREETINGS', ['#FBCFE8', '#FDF2F8', '#831843']],
    ['pc-mc-sg24-3', '2024 SG Card 3', 'mc-sg-2024', '2024 Seasons Greetings', 'Pre-Order Benefit', 'Seasons Greetings', 'Apple Music', 2024, '', '2024 SG • 3', 'SEASONS GREETINGS', ['#FFE4E6', '#FFF1F2', '#9F1239']],
    ['pc-mc-s109-1', 'Shibuya109 Card 1', 'mc-shibuya109', 'Shibuya109 Summer: Pop-Up Store', 'Standard Ver.', 'Pop-Up', 'Shibuya109 Summer', 2024, '', 'SHIBUYA109 • 1', 'POP-UP STORE', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['pc-mc-s109-2', 'Shibuya109 Card 2', 'mc-shibuya109', 'Shibuya109 Summer: Pop-Up Store', 'Standard Ver.', 'Pop-Up', 'Shibuya109 Summer', 2024, '', 'SHIBUYA109 • 2', 'POP-UP STORE', ['#FED7AA', '#FFF7ED', '#9A3412']],
    ['pc-mc-s109-3', 'Shibuya109 Card 3', 'mc-shibuya109', 'Shibuya109 Summer: Pop-Up Store', 'Standard Ver.', 'Pop-Up', 'Shibuya109 Summer', 2024, '', 'SHIBUYA109 • 3', 'POP-UP STORE', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-mc-lf-1', 'Line Friends Card 1', 'mc-line-friends', 'Line Friends: Pop-Up Store', 'Standard Ver.', 'Pop-Up', 'Line Friends', 2024, 'Trading Card', 'LINE FRIENDS • 1', 'POP-UP STORE', ['#BBF7D0', '#F0FDF4', '#166534']],
    ['pc-mc-lf-2', 'Line Friends Card 2', 'mc-line-friends', 'Line Friends: Pop-Up Store', 'Standard Ver.', 'Pop-Up', 'Line Friends', 2024, 'Trading Card', 'LINE FRIENDS • 2', 'POP-UP STORE', ['#A7F3D0', '#ECFDF5', '#065F46']],
    ['pc-mc-lf-3', 'Line Friends Card 3', 'mc-line-friends', 'Line Friends: Pop-Up Store', 'Standard Ver.', 'Pop-Up', 'Line Friends', 2024, 'Trading Card', 'LINE FRIENDS • 3', 'POP-UP STORE', ['#99F6E4', '#F0FDFA', '#115E59']],
    ['pc-mc-sg25-1', '2025 SG Card 1', 'mc-sg-2025', '2025 Seasons Greetings', 'Pre-Order Benefit', 'Seasons Greetings', 'Apple Music', 2025, '', '2025 SG • 1', 'SEASONS GREETINGS', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['pc-mc-sg25-2', '2025 SG Card 2', 'mc-sg-2025', '2025 Seasons Greetings', 'Pre-Order Benefit', 'Seasons Greetings', 'Apple Music', 2025, '', '2025 SG • 2', 'SEASONS GREETINGS', ['#C7D2FE', '#EEF2FF', '#3730A3']],
    ['pc-mc-sg25-3', '2025 SG Card 3', 'mc-sg-2025', '2025 Seasons Greetings', 'Pre-Order Benefit', 'Seasons Greetings', 'Apple Music', 2025, '', '2025 SG • 3', 'SEASONS GREETINGS', ['#E0E7FF', '#EEF2FF', '#1E3A8A']],
    ['pc-mc-bp-1', 'Blue Paradise Pop-Up Card 1', 'mc-blue-paradise-popup', 'Blue Paradise: Pop-Up Store', 'First Week', 'Pop-Up', 'Blue Paradise Pop-Up', 2025, 'Trading Card', 'BP POP-UP • 1', 'POP-UP STORE', ['#BFDBFE', '#EFF6FF', '#1D4ED8']],
    ['pc-mc-bp-2', 'Blue Paradise Pop-Up Card 2', 'mc-blue-paradise-popup', 'Blue Paradise: Pop-Up Store', 'First Week', 'Pop-Up', 'Blue Paradise Pop-Up', 2025, 'Trading Card', 'BP POP-UP • 2', 'POP-UP STORE', ['#BAE6FD', '#F0F9FF', '#075985']],
    ['pc-mc-bp-3', 'Blue Paradise Pop-Up Card 3', 'mc-blue-paradise-popup', 'Blue Paradise: Pop-Up Store', 'First Week', 'Pop-Up', 'Blue Paradise Pop-Up', 2025, 'Trading Card', 'BP POP-UP • 3', 'POP-UP STORE', ['#DBEAFE', '#EFF6FF', '#1E40AF']],
    ['pc-mc-obb-1', 'Our Blue Bakery Card 1', 'mc-our-blue-bakery', 'Our Blue Bakery: Pop-Up Store', 'Standard Ver.', 'Pop-Up', 'Our Blue Bakery', 2025, '', 'BLUE BAKERY • 1', 'POP-UP STORE', ['#E0F2FE', '#F0F9FF', '#0369A1']],
    ['pc-mc-obb-2', 'Our Blue Bakery Card 2', 'mc-our-blue-bakery', 'Our Blue Bakery: Pop-Up Store', 'Standard Ver.', 'Pop-Up', 'Our Blue Bakery', 2025, '', 'BLUE BAKERY • 2', 'POP-UP STORE', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-mc-obb-3', 'Our Blue Bakery Card 3', 'mc-our-blue-bakery', 'Our Blue Bakery: Pop-Up Store', 'Standard Ver.', 'Pop-Up', 'Our Blue Bakery', 2025, '', 'BLUE BAKERY • 3', 'POP-UP STORE', ['#BFDBFE', '#EFF6FF', '#1E3A8A']],
    ['pc-mc-sg26-1', '2026 SG Card 1', 'mc-sg-2026', '2026 Seasons Greetings', 'Pre-Order Benefit', 'Seasons Greetings', 'Apple Music', 2026, '', '2026 SG • 1', 'SEASONS GREETINGS', ['#F1F5F9', '#FFFFFF', '#0F172A']],
    ['pc-mc-sg26-2', '2026 SG Card 2', 'mc-sg-2026', '2026 Seasons Greetings', 'Pre-Order Benefit', 'Seasons Greetings', 'Apple Music', 2026, '', '2026 SG • 2', 'SEASONS GREETINGS', ['#E2E8F0', '#F8FAFC', '#334155']],
    ['pc-mc-sg26-3', '2026 SG Card 3', 'mc-sg-2026', '2026 Seasons Greetings', 'Pre-Order Benefit', 'Seasons Greetings', 'Apple Music', 2026, '', '2026 SG • 3', 'SEASONS GREETINGS', ['#CBD5E1', '#F8FAFC', '#1E293B']],
    ['pc-mc-nsn-1', 'NSN Merch Card 1', 'mc-nsn-merch', 'Never Say Never Merch', 'Standard Ver.', 'Merch', 'Never Say Never Merch', 2025, '', 'NSN MERCH • 1', 'MERCH', ['#FECDD3', '#FFF1F2', '#9F1239']],
    ['pc-mc-nsn-2', 'NSN Merch Card 2', 'mc-nsn-merch', 'Never Say Never Merch', 'Standard Ver.', 'Merch', 'Never Say Never Merch', 2025, '', 'NSN MERCH • 2', 'MERCH', ['#FFE4E6', '#FFF1F2', '#BE123C']],
    ['pc-mc-nsn-3', 'NSN Merch Card 3', 'mc-nsn-merch', 'Never Say Never Merch', 'Standard Ver.', 'Merch', 'Never Say Never Merch', 2025, '', 'NSN MERCH • 3', 'MERCH', ['#FECACA', '#FEF2F2', '#991B1B']],
    ['pc-mc-kcon-1', 'Kcon Card 1', 'mc-kcon', 'Kcon', 'Standard Ver.', 'Event', 'Kcon', 2024, '', 'KCON • 1', 'KCON', ['#FDE68A', '#FFFBEB', '#92400E']],
    ['pc-mc-kcon-2', 'Kcon Card 2', 'mc-kcon', 'Kcon', 'Standard Ver.', 'Event', 'Kcon', 2024, '', 'KCON • 2', 'KCON', ['#FEF08A', '#FEFCE8', '#854D0E']],
    ['pc-mc-kcon-3', 'Kcon Card 3', 'mc-kcon', 'Kcon', 'Standard Ver.', 'Event', 'Kcon', 2024, '', 'KCON • 3', 'KCON', ['#FED7AA', '#FFF7ED', '#9A3412']],
    ['pc-mc-asc-1', 'Ascend Merch Card 1', 'mc-ascend-merch', 'Ascend Merch', 'Standard Ver.', 'Merch', 'Ascend Merch', 2026, '', 'ASCEND MERCH • 1', 'MERCH', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['pc-mc-asc-2', 'Ascend Merch Card 2', 'mc-ascend-merch', 'Ascend Merch', 'Standard Ver.', 'Merch', 'Ascend Merch', 2026, '', 'ASCEND MERCH • 2', 'MERCH', ['#C7D2FE', '#EEF2FF', '#3730A3']],
    ['pc-mc-asc-3', 'Ascend Merch Card 3', 'mc-ascend-merch', 'Ascend Merch', 'Standard Ver.', 'Merch', 'Ascend Merch', 2026, '', 'ASCEND MERCH • 3', 'MERCH', ['#E0E7FF', '#EEF2FF', '#1E3A8A']],
    ['pc-mc-sg27-1', '2027 SG Card 1', 'mc-sg-2027', '2027 Seasons Greetings', 'Pre-Order Benefit', 'Seasons Greetings', 'Apple Music', 2026, '', '2027 SG • 1', 'SEASONS GREETINGS', ['#99F6E4', '#F0FDFA', '#115E59']],
    ['pc-mc-sg27-2', '2027 SG Card 2', 'mc-sg-2027', '2027 Seasons Greetings', 'Pre-Order Benefit', 'Seasons Greetings', 'Apple Music', 2026, '', '2027 SG • 2', 'SEASONS GREETINGS', ['#A7F3D0', '#ECFDF5', '#065F46']],
    ['pc-mc-sg27-3', '2027 SG Card 3', 'mc-sg-2027', '2027 Seasons Greetings', 'Pre-Order Benefit', 'Seasons Greetings', 'Apple Music', 2026, '', '2027 SG • 3', 'SEASONS GREETINGS', ['#BBF7D0', '#F0FDF4', '#166534']],
    ['pc-mc-sswo-1', 'Superstar Wakeone Card 1', 'mc-superstar-wakeone', 'Superstar Wakeone', 'Standard Ver.', 'Game', 'Superstar Wakeone', 2025, '', 'SSWO • 1', 'SUPERSTAR', ['#FBCFE8', '#FDF2F8', '#9D174D']],
    ['pc-mc-sswo-2', 'Superstar Wakeone Card 2', 'mc-superstar-wakeone', 'Superstar Wakeone', 'Standard Ver.', 'Game', 'Superstar Wakeone', 2025, '', 'SSWO • 2', 'SUPERSTAR', ['#FCE7F3', '#FFF1F2', '#BE185D']],
    ['pc-mc-sswo-3', 'Superstar Wakeone Card 3', 'mc-superstar-wakeone', 'Superstar Wakeone', 'Standard Ver.', 'Game', 'Superstar Wakeone', 2025, '', 'SSWO • 3', 'SUPERSTAR', ['#FFE4E6', '#FFF1F2', '#9F1239']],
    ['pc-mc-om-1', 'Official Merch Card 1', 'mc-official-merch', 'Official Merch', 'Standard Ver.', 'Merch', 'Official Merch', 2025, '', 'OFFICIAL • 1', 'OFFICIAL MERCH', ['#E5E7EB', '#F9FAFB', '#374151']],
    ['pc-mc-om-2', 'Official Merch Card 2', 'mc-official-merch', 'Official Merch', 'Standard Ver.', 'Merch', 'Official Merch', 2025, '', 'OFFICIAL • 2', 'OFFICIAL MERCH', ['#CBD5E1', '#F8FAFC', '#0F172A']],
    ['pc-mc-om-3', 'Official Merch Card 3', 'mc-official-merch', 'Official Merch', 'Standard Ver.', 'Merch', 'Official Merch', 2025, '', 'OFFICIAL • 3', 'OFFICIAL MERCH', ['#F1F5F9', '#FFFFFF', '#1E293B']],
    ['pc-mc-mag-1', 'Magazine Card 1', 'mc-magazines', 'Magazines', 'Standard Ver.', 'Magazine', 'Magazines', 2024, '', 'MAGAZINE • 1', 'MAGAZINE', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-mc-mag-2', 'Magazine Card 2', 'mc-magazines', 'Magazines', 'Standard Ver.', 'Magazine', 'Magazines', 2024, '', 'MAGAZINE • 2', 'MAGAZINE', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-mc-mag-3', 'Magazine Card 3', 'mc-magazines', 'Magazines', 'Standard Ver.', 'Magazine', 'Magazines', 2024, '', 'MAGAZINE • 3', 'MAGAZINE', ['#FED7AA', '#FFF7ED', '#9A3412']],
    ['pc-mc-col-1', 'Collaboration Card 1', 'mc-collaborations', 'Collaborations', 'Standard Ver.', 'Collab', 'Collaborations', 2024, '', 'COLLAB • 1', 'COLLABORATION', ['#DBEAFE', '#EFF6FF', '#1D4ED8']],
    ['pc-mc-col-2', 'Collaboration Card 2', 'mc-collaborations', 'Collaborations', 'Standard Ver.', 'Collab', 'Collaborations', 2024, '', 'COLLAB • 2', 'COLLABORATION', ['#BFDBFE', '#EFF6FF', '#1E3A8A']],
    ['pc-mc-col-3', 'Collaboration Card 3', 'mc-collaborations', 'Collaborations', 'Standard Ver.', 'Collab', 'Collaborations', 2024, '', 'COLLAB • 3', 'COLLABORATION', ['#BAE6FD', '#F0F9FF', '#075985']]
  ].map(([id, name, albumId, era, version, subcategory, store, year, notes, label, backLabel, colors]) => ({
    id,
    name,
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId,
    era,
    version,
    categoryId: 'merch-collabs',
    subcategory,
    store,
    year,
    notes,
    frontImage: createCardArt('Kim Jiwoong', label, colors),
    backImage: createCardArt('Kim Jiwoong', backLabel, colors, true)
  })),
  // Solo Content (compacted)
  ...[
    ['pc-solo-nib-1', 'Noise In Blue Ver. A', 'solo-noise-in-blue', 'Noise In Blue', 'Photobook', 'solo-albums', 'Selfie', 'Album Inclusion', 2026, '', 'NOISE IN BLUE • A', 'NOISE IN BLUE', ['#BFDBFE', '#EFF6FF', '#1E3A8A']],
    ['pc-solo-nib-2', 'Noise In Blue Ver. B', 'solo-noise-in-blue', 'Noise In Blue', 'Photobook', 'solo-albums', 'Selfie', 'Album Inclusion', 2026, '', 'NOISE IN BLUE • B', 'NOISE IN BLUE', ['#BAE6FD', '#F0F9FF', '#0369A1']],
    ['pc-solo-nib-3', 'Noise In Blue Ver. C', 'solo-noise-in-blue', 'Noise In Blue', 'Digipack', 'solo-albums', 'Selfie', 'Album Inclusion', 2026, '', 'NOISE IN BLUE • C', 'NOISE IN BLUE', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-solo-pob-nib-1', 'Soundwave POB', 'solo-noise-in-blue', 'Noise In Blue', 'Photobook', 'solo-pobs', 'Pre-Order Benefit', 'Soundwave', 2026, 'Pre-Order Benefit', 'SOUNDWAVE • POB', 'NOISE IN BLUE', ['#BFDBFE', '#EFF6FF', '#1E3A8A']],
    ['pc-solo-pob-nib-2', 'Withmuu Lucky Draw', 'solo-noise-in-blue', 'Noise In Blue', 'Photobook', 'solo-pobs', 'Lucky Draw', 'Withmuu', 2026, 'Lucky Draw', 'WITHMUU • LD', 'NOISE IN BLUE', ['#BAE6FD', '#F0F9FF', '#0369A1']],
    ['pc-solo-pob-nib-3', 'Ktown4u POB', 'solo-noise-in-blue', 'Noise In Blue', 'Digipack', 'solo-pobs', 'Pre-Order Benefit', 'Ktown4u', 2026, 'Pre-Order Benefit', 'KTOWN4U • POB', 'NOISE IN BLUE', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-solo-sol-1', 'Online Live Card 1', 'solo-mc-special-online-lives', 'Special Online Lives', 'Standard Ver.', 'solo-merch', 'Special', 'Special Online Lives', 2022, '', 'ONLINE LIVE • 1', 'ONLINE LIVES', ['#E0E7FF', '#EEF2FF', '#3730A3']],
    ['pc-solo-sol-2', 'Online Live Card 2', 'solo-mc-special-online-lives', 'Special Online Lives', 'Standard Ver.', 'solo-merch', 'Special', 'Special Online Lives', 2022, '', 'ONLINE LIVE • 2', 'ONLINE LIVES', ['#DBEAFE', '#EFF6FF', '#1E3A8A']],
    ['pc-solo-sol-3', 'Online Live Card 3', 'solo-mc-special-online-lives', 'Special Online Lives', 'Standard Ver.', 'solo-merch', 'Special', 'Special Online Lives', 2022, '', 'ONLINE LIVE • 3', 'ONLINE LIVES', ['#C7D2FE', '#EEF2FF', '#312E81']],
    ['pc-solo-pt-1', 'Pro Teen Card 1', 'solo-mc-pro-teen', 'Pro Teen', 'Standard Ver.', 'solo-merch', 'Merch', 'Pro Teen', 2022, '', 'PRO TEEN • 1', 'PRO TEEN', ['#FCE7F3', '#FFF1F2', '#9D174D']],
    ['pc-solo-pt-2', 'Pro Teen Card 2', 'solo-mc-pro-teen', 'Pro Teen', 'Standard Ver.', 'solo-merch', 'Merch', 'Pro Teen', 2022, '', 'PRO TEEN • 2', 'PRO TEEN', ['#FBCFE8', '#FDF2F8', '#831843']],
    ['pc-solo-pt-3', 'Pro Teen Card 3', 'solo-mc-pro-teen', 'Pro Teen', 'Standard Ver.', 'solo-merch', 'Merch', 'Pro Teen', 2022, '', 'PRO TEEN • 3', 'PRO TEEN', ['#FFE4E6', '#FFF1F2', '#9F1239']],
    ['pc-solo-kl-1', 'Kissable Lips Card 1', 'solo-mc-kissable-lips', 'Kissable Lips', 'Standard Ver.', 'solo-merch', 'Special', 'Kissable Lips', 2022, '', 'KISSABLE LIPS • 1', 'KISSABLE LIPS', ['#FECDD3', '#FFF1F2', '#9F1239']],
    ['pc-solo-kl-2', 'Kissable Lips Card 2', 'solo-mc-kissable-lips', 'Kissable Lips', 'Standard Ver.', 'solo-merch', 'Special', 'Kissable Lips', 2022, '', 'KISSABLE LIPS • 2', 'KISSABLE LIPS', ['#FECACA', '#FEF2F2', '#991B1B']],
    ['pc-solo-kl-3', 'Kissable Lips Card 3', 'solo-mc-kissable-lips', 'Kissable Lips', 'Standard Ver.', 'solo-merch', 'Special', 'Kissable Lips', 2022, '', 'KISSABLE LIPS • 3', 'KISSABLE LIPS', ['#E2E8F0', '#F8FAFC', '#1E293B']],
    ['pc-solo-rop-1', 'Poongduck 304 Card 1', 'solo-mc-roommates-poongduck', 'Roommates Of Poongduck 304', 'Standard Ver.', 'solo-merch', 'Special', 'Roommates Of Poongduck 304', 2022, '', 'POONGDUCK 304 • 1', 'POONGDUCK 304', ['#FEF3C7', '#FFFBEB', '#92400E']],
    ['pc-solo-rop-2', 'Poongduck 304 Card 2', 'solo-mc-roommates-poongduck', 'Roommates Of Poongduck 304', 'Standard Ver.', 'solo-merch', 'Special', 'Roommates Of Poongduck 304', 2022, '', 'POONGDUCK 304 • 2', 'POONGDUCK 304', ['#FDE68A', '#FFFBEB', '#78350F']],
    ['pc-solo-rop-3', 'Poongduck 304 Card 3', 'solo-mc-roommates-poongduck', 'Roommates Of Poongduck 304', 'Standard Ver.', 'solo-merch', 'Special', 'Roommates Of Poongduck 304', 2022, '', 'POONGDUCK 304 • 3', 'POONGDUCK 304', ['#FED7AA', '#FFF7ED', '#9A3412']],
    ['pc-solo-mem-1', 'Membership Card 1', 'solo-mc-membership', 'Membership', 'Standard Ver.', 'solo-merch', 'Merch', 'Membership', 2025, '', 'MEMBERSHIP • 1', 'MEMBERSHIP', ['#CBD5E1', '#F8FAFC', '#0F172A']],
    ['pc-solo-mem-2', 'Membership Card 2', 'solo-mc-membership', 'Membership', 'Standard Ver.', 'solo-merch', 'Merch', 'Membership', 2025, '', 'MEMBERSHIP • 2', 'MEMBERSHIP', ['#E2E8F0', '#F8FAFC', '#334155']],
    ['pc-solo-mem-3', 'Membership Card 3', 'solo-mc-membership', 'Membership', 'Standard Ver.', 'solo-merch', 'Merch', 'Membership', 2025, '', 'MEMBERSHIP • 3', 'MEMBERSHIP', ['#F1F5F9', '#FFFFFF', '#1E293B']],
    ['pc-solo-fm26-1', 'Unique Story Card 1', 'solo-mc-fanmeeting-2026', '2026 Fanmeeting Take 1: Unique Story', 'Standard Ver.', 'solo-merch', 'Event', '2026 Fanmeeting Take 1: Unique Story', 2026, '', 'UNIQUE STORY • 1', 'UNIQUE STORY', ['#DDD6FE', '#F5F3FF', '#5B21B6']],
    ['pc-solo-fm26-2', 'Unique Story Card 2', 'solo-mc-fanmeeting-2026', '2026 Fanmeeting Take 1: Unique Story', 'Standard Ver.', 'solo-merch', 'Event', '2026 Fanmeeting Take 1: Unique Story', 2026, '', 'UNIQUE STORY • 2', 'UNIQUE STORY', ['#C7D2FE', '#EEF2FF', '#3730A3']],
    ['pc-solo-fm26-3', 'Unique Story Card 3', 'solo-mc-fanmeeting-2026', '2026 Fanmeeting Take 1: Unique Story', 'Standard Ver.', 'solo-merch', 'Event', '2026 Fanmeeting Take 1: Unique Story', 2026, '', 'UNIQUE STORY • 3', 'UNIQUE STORY', ['#E0E7FF', '#EEF2FF', '#1E3A8A']],
    ['pc-solo-cafe-1', 'Jiwoong Cafe Card 1', 'solo-mc-jiwoong-cafe', 'Jiwoong Cafe - Fan Event', 'Standard Ver.', 'solo-merch', 'Event', 'Jiwoong Cafe - Fan Event', 2026, '', 'JIWOONG CAFE • 1', 'JIWOONG CAFE', ['#A7F3D0', '#ECFDF5', '#065F46']],
    ['pc-solo-cafe-2', 'Jiwoong Cafe Card 2', 'solo-mc-jiwoong-cafe', 'Jiwoong Cafe - Fan Event', 'Standard Ver.', 'solo-merch', 'Event', 'Jiwoong Cafe - Fan Event', 2026, '', 'JIWOONG CAFE • 2', 'JIWOONG CAFE', ['#BBF7D0', '#F0FDF4', '#166534']],
    ['pc-solo-cafe-3', 'Jiwoong Cafe Card 3', 'solo-mc-jiwoong-cafe', 'Jiwoong Cafe - Fan Event', 'Standard Ver.', 'solo-merch', 'Event', 'Jiwoong Cafe - Fan Event', 2026, '', 'JIWOONG CAFE • 3', 'JIWOONG CAFE', ['#99F6E4', '#F0FDFA', '#115E59']],
    ['pc-solo-bday-1', 'Birthday Wishlist Card 1', 'solo-mc-birthday-wishlist', 'Birthday Party - Wishlist', 'Standard Ver.', 'solo-merch', 'Event', 'Birthday Party - Wishlist', 2026, '', 'BIRTHDAY • 1', 'WISHLIST', ['#BAE6FD', '#F0F9FF', '#0369A1']],
    ['pc-solo-bday-2', 'Birthday Wishlist Card 2', 'solo-mc-birthday-wishlist', 'Birthday Party - Wishlist', 'Standard Ver.', 'solo-merch', 'Event', 'Birthday Party - Wishlist', 2026, '', 'BIRTHDAY • 2', 'WISHLIST', ['#BFDBFE', '#EFF6FF', '#1D4ED8']],
    ['pc-solo-bday-3', 'Birthday Wishlist Card 3', 'solo-mc-birthday-wishlist', 'Birthday Party - Wishlist', 'Standard Ver.', 'solo-merch', 'Event', 'Birthday Party - Wishlist', 2026, '', 'BIRTHDAY • 3', 'WISHLIST', ['#E0F2FE', '#F8FAFC', '#0C4A6E']]
  ].map(([id, name, albumId, era, version, categoryId, subcategory, store, year, notes, label, backLabel, colors]) => ({
    id,
    name,
    artistId: 'solo',
    memberId: 'jiwoong',
    albumId,
    era,
    version,
    categoryId,
    subcategory,
    store,
    year,
    notes,
    frontImage: createCardArt('Kim Jiwoong', label, colors),
    backImage: createCardArt('Kim Jiwoong', backLabel, colors, true)
  }))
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
      const JP_ALBUM_IDS = ['yura-yura', 'prezent', 'iconik', 'kaikilove'];
      if (albumId && JP_ALBUM_IDS.includes(albumId)) {
        return [
          { key: 'album', label: 'Album', enabled: true },
          { key: 'store', label: 'Store', enabled: true },
          { key: 'version', label: 'Version', enabled: true },
          { key: 'region', label: 'Region', enabled: true }
        ];
      }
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

  const isQQMusicCard = (card) => {
    if (!card) return false;
    const text = `${card.name || ''} ${card.store || ''}`.toLowerCase();
    return text.includes('qq music');
  };

  const isJapanSerialPrizeCard = (card) => {
    if (!card) return false;
    const text = `${card.name || ''} ${card.store || ''} ${card.notes || ''}`.toLowerCase();
    return text.includes('japan serial prize') || text.includes('japan serial') || text.includes('serial prize');
  };

  const getQQMusicStarVersion = (card) => {
    const STAR_ORDER = ['2 Stars', '3 Stars', '4 Stars', '5 Stars'];
    const raw = String(card?.version || '').trim();
    if (STAR_ORDER.includes(raw) || raw === 'Gift Pack' || raw === '1 Star' || raw === 'Group') return raw;
    const match = String(card?.id || '').match(/(\d+)$/);
    if (match) {
      const num = parseInt(match[1], 10);
      if (num >= 1) return STAR_ORDER[(num - 1) % STAR_ORDER.length];
    }
    return STAR_ORDER[0];
  };

  const getCardFieldValue = (card, key) => {
    if (key === 'version' && isQQMusicCard(card)) {
      return getQQMusicStarVersion(card);
    }
    switch (key) {
      case 'album':
      case 'event':
        return getAlbum(card.albumId)?.title || card.era || '—';
      case 'store':
        return card.store ? card.store.replace(/\s+(China|Japan|Korea|USA|US|Global|Taiwan|Thailand)$/i, '').trim() : '—';
      case 'version':
        return card.version || '—';
      case 'type':
        if (isJapanSerialPrizeCard(card)) return card.subcategory === 'Lottery Prize' ? 'Lottery Prize' : 'Lottery Signed Prize';
        return card.typeLabel || card.notes || card.subcategory || '—';
      case 'merch':
        return card.merch || '—';
      case 'round':
        return card.round || '—';
      case 'region': {
        const JP_ALBUM_IDS = ['yura-yura', 'prezent', 'iconik', 'kaikilove'];
        if (isJapanSerialPrizeCard(card)) return 'Japan';
        if (card.region) return card.region;
        const storeRegionMatch = card.store?.match(/\s+(China|Japan|Korea|USA|US|Global|Taiwan|Thailand)$/i);
        if (storeRegionMatch) return storeRegionMatch[1];
        if (JP_ALBUM_IDS.includes(card.albumId)) return 'Japan';
        if (card.store && card.store.toLowerCase().includes('tower records')) return 'Japan';
        if (
          (card.name && card.name.toLowerCase().includes('japan fanclub')) ||
          (card.store && card.store.toLowerCase().includes('japan fanclub'))
        ) {
          return 'Japan';
        }
        if (
          (card.name && card.name.toLowerCase().includes('japan venue limited')) ||
          (card.store && card.store.toLowerCase().includes('japan venue limited'))
        ) {
          return 'Japan';
        }
        if (
          (card.name && card.name.toLowerCase().includes('qq music')) ||
          (card.store && card.store.toLowerCase().includes('qq music')) ||
          (card.name && card.name.toLowerCase().includes('starriver')) ||
          (card.store && card.store.toLowerCase().includes('starriver'))
        ) {
          return 'China';
        }
        if (
          (card.name && card.name.toLowerCase().includes('hello82')) ||
          (card.store && card.store.toLowerCase().includes('hello82'))
        ) {
          return 'USA';
        }
        return '—';
      }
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
                {isJapanSerialPrizeCard(card) ? 'Japan Serial Prize' : card.store}
              </div>
              <div className="max-w-full text-[10px] text-[#6E6E73] truncate leading-[1.15] mt-0">
                {isJapanSerialPrizeCard(card) ? 'Lottery' : (card.notes || card.subcategory)}
              </div>
            </>
          ) : card.categoryId === 'special' ? (
            <>
              <div
                className={`max-w-full truncate rounded-[4px] px-2 py-0 text-[11px] font-medium leading-[1.15] transition-colors ${
                  isSelected ? 'bg-[#0066E0] text-white' : 'text-[#1D1D1F]'
                }`}
              >
                {['youth-in-the-shade', 'melting-point'].includes(card.albumId) ? card.store : getAlbum(card.albumId)?.title || card.era}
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
                {isJapanSerialPrizeCard(card) ? 'Japan Serial Prize' : card.store}
              </span>
              <span className={`text-[11px] truncate hidden sm:inline ${isSelected ? 'text-white/80' : 'text-[#6E6E73]'}`}>
                — {isJapanSerialPrizeCard(card) ? 'Lottery' : (card.notes || card.subcategory)} • {getAlbum(card.albumId)?.title || card.era}
              </span>
            </>
          ) : card.categoryId === 'special' ? (
            <>
              <span className={`text-[12px] font-medium truncate ${isSelected ? 'text-white' : 'text-[#1D1D1F]'}`}>
                {['youth-in-the-shade', 'melting-point'].includes(card.albumId) ? card.store : getAlbum(card.albumId)?.title || card.era}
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
                        {Array.from(new Set(photocards
                          .filter((c) => c.categoryId === activePage && c.store && !['Japan Serial Prize', 'Early Purchase Support Store'].includes(c.store))
                          .map((c) => c.store))).sort().map((s) => (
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
                          <div className="space-y-1">
                            <label className="block text-[11px] font-medium text-[#6E6E73]">Merch</label>
                            <input
                              type="text"
                              value={newCard.merch}
                              onChange={(e) => setNewCard({ ...newCard, merch: e.target.value })}
                              placeholder="e.g., Umbrella, Lightstick..."
                              className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]"
                            />
                          </div>
                        )}

                        {(newCard.categoryId === 'albums' || newCard.categoryId === 'solo-albums') && (
                          <div className="space-y-1">
                            <label className="block text-[11px] font-medium text-[#6E6E73]">Region</label>
                            <input
                              type="text"
                              value={newCard.region}
                              onChange={(e) => setNewCard({ ...newCard, region: e.target.value })}
                              placeholder="e.g., Korea, Japan, China, USA..."
                              className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]"
                            />
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-2">
                          <label className="flex flex-col items-center justify-center rounded-md border border-dashed border-[#C7C7CC] bg-white p-3 cursor-pointer hover:border-[#007AFF]">
                            {newCard.frontPreview ? (
                              <img src={newCard.frontPreview} alt="Front" className="h-16 w-12 object-cover rounded" />
                            ) : (
                              <>
                                <Upload className="h-4 w-4 text-[#6E6E73]" />
                                <span className="text-[11px] text-[#6E6E73] mt-1">Front Image</span>
                              </>
                            )}
                            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'front')} />
                          </label>
                          <label className="flex flex-col items-center justify-center rounded-md border border-dashed border-[#C7C7CC] bg-white p-3 cursor-pointer hover:border-[#007AFF]">
                            {newCard.backPreview ? (
                              <img src={newCard.backPreview} alt="Back" className="h-16 w-12 object-cover rounded" />
                            ) : (
                              <>
                                <ImageIcon className="h-4 w-4 text-[#6E6E73]" />
                                <span className="text-[11px] text-[#6E6E73] mt-1">Back Image</span>
                              </>
                            )}
                            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'back')} />
                          </label>
                        </div>

                        <button
                          type="submit"
                          className="w-full flex items-center justify-center gap-1.5 rounded-md bg-[#007AFF] py-2 text-[12px] font-medium text-white hover:bg-[#0062CC]"
                        >
                          <Plus className="h-3.5 w-3.5" /> Publish Photocard
                        </button>
                      </form>

                      <div className="lg:col-span-7 rounded-lg border border-[#D1D1D6] overflow-hidden">
                        <div className="px-3 py-2 bg-[#F5F5F7] border-b border-[#D1D1D6] text-[12px] font-semibold">
                          Catalog ({photocards.length})
                        </div>
                        <div className="max-h-[480px] overflow-y-auto divide-y divide-[#E5E5EA]">
                          {photocards.map((card) => (
                            <div key={card.id} className="flex items-center justify-between px-3 py-2 text-[12px]">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <img src={card.frontImage} alt={card.name} className="h-9 w-7 rounded object-cover border border-[#D1D1D6]" />
                                <div className="min-w-0">
                                  <div className="font-medium truncate">{card.name}</div>
                                  <div className="text-[11px] text-[#6E6E73] truncate">{card.era} • {card.store}</div>
                                </div>
                              </div>
                              <button
                                onClick={() => handleDeleteCard(card.id)}
                                className="p-1.5 text-[#FF3B30] hover:bg-[#FF3B30]/10 rounded"
                                title="Delete"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {adminTab === 'categories' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <form onSubmit={handleAddCategory} className="rounded-lg border border-[#D1D1D6] bg-[#F5F5F7] p-4 space-y-3 h-fit">
                        <h3 className="text-[13px] font-semibold">Create Category</h3>
                        <input
                          type="text"
                          required
                          value={newCatName}
                          onChange={(e) => setNewCatName(e.target.value)}
                          placeholder="Category name"
                          className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]"
                        />
                        <input
                          type="text"
                          value={newCatDesc}
                          onChange={(e) => setNewCatDesc(e.target.value)}
                          placeholder="Description (optional)"
                          className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]"
                        />
                        <button type="submit" className="w-full rounded-md bg-[#007AFF] py-2 text-[12px] font-medium text-white">
                          Add Category
                        </button>
                      </form>
                      <div className="rounded-lg border border-[#D1D1D6] divide-y divide-[#E5E5EA]">
                        {categories.map((cat) => (
                          <div key={cat.id} className="px-4 py-2.5 text-[12px]">
                            <div className="font-medium">{cat.name}</div>
                            <div className="text-[11px] text-[#6E6E73]">{cat.description}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {adminTab === 'albums' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <form onSubmit={handleAddAlbum} className="rounded-lg border border-[#D1D1D6] bg-[#F5F5F7] p-4 space-y-3 h-fit">
                        <h3 className="text-[13px] font-semibold">Create Album</h3>
                        <input
                          type="text"
                          required
                          value={newAlbumTitle}
                          onChange={(e) => setNewAlbumTitle(e.target.value)}
                          placeholder="Album title"
                          className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]"
                        />
                        <input
                          type="text"
                          value={newAlbumEra}
                          onChange={(e) => setNewAlbumEra(e.target.value)}
                          placeholder="Era (e.g., 6th Mini Album)"
                          className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]"
                        />
                        <button type="submit" className="w-full rounded-md bg-[#007AFF] py-2 text-[12px] font-medium text-white">
                          Add Album
                        </button>
                      </form>
                      <div className="rounded-lg border border-[#D1D1D6] divide-y divide-[#E5E5EA] max-h-[360px] overflow-y-auto">
                        {albums.map((alb) => (
                          <div key={alb.id} className="px-4 py-2.5 text-[12px] flex items-center justify-between">
                            <div>
                              <div className="font-medium">{alb.title}</div>
                              <div className="text-[11px] text-[#6E6E73]">{alb.era}</div>
                            </div>
                            <span className="text-[11px] text-[#8E8E93]">{alb.releaseDate}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {adminTab === 'info' && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                      <div className="md:col-span-5 rounded-lg border border-[#D1D1D6] bg-[#F5F5F7] p-4 space-y-3 h-fit">
                        <h3 className="text-[13px] font-semibold">Add Info Field</h3>
                        <p className="text-[11px] text-[#6E6E73]">
                          Choose which details appear inside the photocard modal for each category (and optionally a specific subcategory).
                        </p>
                        <div className="space-y-1">
                          <label className="block text-[11px] font-medium text-[#6E6E73]">Category</label>
                          <select
                            value={editingInfoCatId}
                            onChange={(e) => {
                              setEditingInfoCatId(e.target.value);
                              setEditingInfoSubId('ALL');
                            }}
                            className="w-full rounded-md border border-[#C7C7CC] bg-white px-2.5 py-1.5 text-[12px]"
                          >
                            {[...categories, ...SOLO_CATEGORIES].map((cat) => (
                              <option key={cat.id} value={cat.id}>
                                {cat.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[11px] font-medium text-[#6E6E73]">Subcategory (optional)</label>
                          <select
                            value={editingInfoSubId}
                            onChange={(e) => setEditingInfoSubId(e.target.value)}
                            className="w-full rounded-md border border-[#C7C7CC] bg-white px-2.5 py-1.5 text-[12px]"
                          >
                            <option value="ALL">All subcategories in this category</option>
                            {getSubcategoriesForCategory(editingInfoCatId).map((sub) => (
                              <option key={sub.id} value={sub.id}>
                                {sub.title}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[11px] font-medium text-[#6E6E73]">Field Type</label>
                          <select
                            value={newInfoFieldKey}
                            onChange={(e) => setNewInfoFieldKey(e.target.value)}
                            className="w-full rounded-md border border-[#C7C7CC] bg-white px-2.5 py-1.5 text-[12px]"
                          >
                            <option value="custom">Custom Field</option>
                            <option value="album">Album / Era</option>
                            <option value="store">Store</option>
                            <option value="version">Version</option>
                            <option value="type">Type</option>
                            <option value="merch">Merch</option>
                            <option value="region">Region</option>
                            <option value="date">Release Date</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[11px] font-medium text-[#6E6E73]">Field Label</label>
                          <input
                            type="text"
                            value={newInfoFieldLabel}
                            onChange={(e) => setNewInfoFieldLabel(e.target.value)}
                            placeholder="e.g., Region, Round, Release Date..."
                            className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const label = newInfoFieldLabel.trim();
                            if (!label) return;
                            const configKey = getInfoConfigKey(editingInfoCatId, editingInfoSubId);
                            const current = getFieldsForCategory(
                              editingInfoCatId,
                              editingInfoSubId === 'ALL' ? null : editingInfoSubId
                            );
                            const key =
                              newInfoFieldKey === 'custom'
                                ? label.toLowerCase().replace(/[^a-z0-9]+/g, '_') || `field_${Date.now()}`
                                : newInfoFieldKey;
                            const next = {
                              ...categoryInfoFields,
                              [configKey]: [...current, { key, label, enabled: true }]
                            };
                            saveCategoryInfoFields(next);
                            setNewInfoFieldLabel('');
                            showToast(`Added "${label}" field`);
                          }}
                          className="w-full rounded-md bg-[#007AFF] py-2 text-[12px] font-medium text-white hover:bg-[#0062CC]"
                        >
                          Add Field
                        </button>
                      </div>

                      <div className="md:col-span-7 rounded-lg border border-[#D1D1D6] overflow-hidden">
                        <div className="px-4 py-2.5 bg-[#F5F5F7] border-b border-[#D1D1D6] flex items-center justify-between">
                          <span className="text-[12px] font-semibold">
                            Fields for{' '}
                            {[...categories, ...SOLO_CATEGORIES].find((c) => c.id === editingInfoCatId)?.name}
                            {editingInfoSubId !== 'ALL' && (
                              <span className="text-[#007AFF]">
                                {' '}
                                • {getAlbum(editingInfoSubId)?.title}
                              </span>
                            )}
                          </span>
                          {categoryInfoFields[getInfoConfigKey(editingInfoCatId, editingInfoSubId)] && (
                            <button
                              type="button"
                              onClick={() => {
                                const configKey = getInfoConfigKey(editingInfoCatId, editingInfoSubId);
                                const next = { ...categoryInfoFields };
                                delete next[configKey];
                                saveCategoryInfoFields(next);
                                showToast('Reset to default fields');
                              }}
                              className="text-[11px] text-[#007AFF] hover:underline"
                            >
                              Reset Default
                            </button>
                          )}
                        </div>
                        <div className="divide-y divide-[#E5E5EA]">
                          {getFieldsForCategory(
                            editingInfoCatId,
                            editingInfoSubId === 'ALL' ? null : editingInfoSubId
                          ).map((field, idx) => (
                            <div
                              key={`${field.key}-${idx}`}
                              className="px-4 py-2.5 flex items-center justify-between text-[12px]"
                            >
                              <div className="flex items-center gap-2.5">
                                <input
                                  type="checkbox"
                                  checked={field.enabled !== false}
                                  onChange={() => {
                                    const configKey = getInfoConfigKey(editingInfoCatId, editingInfoSubId);
                                    const current = getFieldsForCategory(
                                      editingInfoCatId,
                                      editingInfoSubId === 'ALL' ? null : editingInfoSubId
                                    );
                                    const updated = current.map((f, i) =>
                                      i === idx ? { ...f, enabled: f.enabled === false ? true : false } : f
                                    );
                                    saveCategoryInfoFields({ ...categoryInfoFields, [configKey]: updated });
                                  }}
                                  className="rounded border-[#C7C7CC]"
                                />
                                <span className={field.enabled === false ? 'text-[#8E8E93] line-through' : 'font-medium'}>
                                  {field.label}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  const configKey = getInfoConfigKey(editingInfoCatId, editingInfoSubId);
                                  const current = getFieldsForCategory(
                                    editingInfoCatId,
                                    editingInfoSubId === 'ALL' ? null : editingInfoSubId
                                  );
                                  const updated = current.filter((_, i) => i !== idx);
                                  saveCategoryInfoFields({ ...categoryInfoFields, [configKey]: updated });
                                  showToast(`Removed "${field.label}"`);
                                }}
                                className="p-1 text-[#FF3B30] hover:bg-[#FF3B30]/10 rounded"
                                title="Remove field"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      {/* Photocard Detail Modal (macOS Quick Look Style) */}
      {activeCard && (
        <div
          onClick={() => { setActiveCard(null); setIsEditingModalCard(false); setModalNewFieldLabel(''); }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-[2px] p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[680px] rounded-xl bg-white border border-[#B8B8BE] shadow-2xl overflow-hidden"
          >
            {/* Titlebar */}
            <div className="h-10 px-3.5 grid grid-cols-3 items-center border-b border-[#D1D1D6] bg-[#F2F2F7]">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#FF5F57] border border-[#E0443E]" />
                <span className="h-3 w-3 rounded-full bg-[#FEBC2E] border border-[#D89E24]" />
                <span className="h-3 w-3 rounded-full bg-[#28C840] border border-[#1AAB29]" />
              </div>
              <div className="text-[12px] font-semibold text-center text-[#1D1D1F] truncate">
                IMG.png
              </div>
              <div className="flex justify-end">
                <button
                  onClick={() => { setActiveCard(null); setIsEditingModalCard(false); setModalNewFieldLabel(''); }}
                  className="text-[#6E6E73] hover:text-[#1D1D1F]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-8 items-stretch">
              <div className="flex items-center justify-center">
                <img
                  src={showBack ? activeCard.backImage : activeCard.frontImage}
                  alt={activeCard.name}
                  onClick={() => setShowBack((p) => !p)}
                  title="Click to flip card"
                  className="w-full max-w-[260px] aspect-[5/7] rounded-xl object-cover border border-[#E5E5EA] shadow-sm cursor-pointer"
                />
              </div>

              <div className="flex flex-col justify-between py-1">
                <div>
                  <div className="pb-3 border-b border-[#E5E5EA]">
                    <h3 className="text-[18px] font-semibold text-[#1D1D1F] leading-tight">
                      Kim Jiwoong
                    </h3>
                    <p className="text-[12px] text-[#6E6E73] mt-0.5">Information</p>
                  </div>

                  {role === 'ADMIN' && isEditingModalCard ? (
                    <div className="space-y-2.5 text-[12px] pt-4">
                      {getFieldsForCategory(activeCard.categoryId, activeCard.albumId)
                        .filter((f) => f.enabled !== false)
                        .map((field, idx) => {
                          const listId = `suggest-${activeCard.id}-${field.key}-${idx}`;
                          const suggestions = getSuggestionsForField(field.key);
                          const currentVal =
                            field.key === 'album' || field.key === 'event'
                              ? getAlbum(activeCard.albumId)?.title || activeCard.era || ''
                              : field.key === 'type'
                              ? activeCard.notes || ''
                              : field.key === 'version' && isQQMusicCard(activeCard)
                              ? getQQMusicStarVersion(activeCard)
                              : activeCard[field.key] || '';
                          return (
                            <div key={`${field.key}-${idx}`} className="flex items-center justify-between gap-2">
                              <span className="text-[#6E6E73] shrink-0">{field.label}</span>
                              <input
                                type="text"
                                list={listId}
                                value={currentVal}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  const updated =
                                    field.key === 'album' || field.key === 'event'
                                      ? { ...activeCard, era: val }
                                      : field.key === 'type'
                                      ? { ...activeCard, notes: val }
                                      : { ...activeCard, [field.key]: val };
                                  setActiveCard(updated);
                                  setPhotocards((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
                                }}
                                onBlur={(e) => rememberFieldValue(field.key, e.target.value)}
                                className="w-40 rounded-md border border-[#C7C7CC] bg-white px-2 py-0.5 text-[12px] font-medium text-right focus:outline-none focus:border-[#007AFF]"
                              />
                              <datalist id={listId}>
                                {suggestions.map((opt) => (
                                  <option key={opt} value={opt} />
                                ))}
                              </datalist>
                            </div>
                          );
                        })}
                      <div className="flex items-center gap-1.5 pt-1">
                        <input
                          type="text"
                          value={modalNewFieldLabel}
                          onChange={(e) => setModalNewFieldLabel(e.target.value)}
                          placeholder="+ Add info field (e.g. Region)..."
                          className="flex-1 rounded-md border border-[#C7C7CC] bg-white px-2 py-1 text-[11px] focus:outline-none focus:border-[#007AFF]"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const label = modalNewFieldLabel.trim();
                            if (!label) return;
                            const key = label.toLowerCase().replace(/[^a-z0-9]+/g, '_') || `field_${Date.now()}`;
                            const configKey = getInfoConfigKey(activeCard.categoryId, activeCard.albumId);
                            const current = getFieldsForCategory(activeCard.categoryId, activeCard.albumId);
                            const next = {
                              ...categoryInfoFields,
                              [configKey]: [...current, { key, label, enabled: true }]
                            };
                            saveCategoryInfoFields(next);
                            setModalNewFieldLabel('');
                            showToast(`Added "${label}"`);
                          }}
                          className="rounded-md border border-[#C7C7CC] bg-[#F2F2F7] px-2.5 py-1 text-[11px] font-medium hover:bg-[#E5E5EA]"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  ) : (
                    <dl className="space-y-3 text-[12px] pt-4">
                      {(() => {
                        const baseFields = getFieldsForCategory(activeCard.categoryId, activeCard.albumId).filter(
                          (f) => f.enabled !== false
                        );
                        const hasVersion = baseFields.some((f) => f.key === 'version');
                        const hasType = baseFields.some((f) => f.key === 'type');
                        const hasRegion = baseFields.some((f) => f.key === 'region');
                        const hasRound = baseFields.some((f) => f.key === 'round');
                        const JP_ALBUM_IDS = ['yura-yura', 'prezent', 'iconik', 'kaikilove'];
                        let fields = baseFields;
                        if (isJapanSerialPrizeCard(activeCard)) {
                          fields = fields.filter((f) => f.key !== 'store');
                          if (!hasType) {
                            fields = [...fields, { key: 'type', label: 'Type', enabled: true }];
                          }
                        }
                        if (activeCard.round && !hasRound) {
                          fields = [...fields, { key: 'round', label: 'Round', enabled: true }];
                        }
                        if (
                          (activeCard.region ||
                            isJapanSerialPrizeCard(activeCard) ||
                            `${activeCard.name || ''} ${activeCard.store || ''}`.toLowerCase().includes('starriver') ||
                            isQQMusicCard(activeCard)) &&
                          !hasRegion
                        ) {
                          fields = [...fields, { key: 'region', label: 'Region', enabled: true }];
                        }
                        if (activeCard.subcategory === 'Videocall') {
                          fields = fields.filter((f) => f.key !== 'version');
                        }
                        if (activeCard.store === 'Early Purchase Support Store') {
                          fields = fields.filter((f) => f.key !== 'store');
                        }
                        if (['pc-pob-ascend-17', 'pc-pob-ascend-18', 'pc-pob-ascend-19', 'pc-pob-ascend-20', 'pc-pob-ascend-22', 'pc-pob-ascend-23', 'pc-pob-ascend-24', 'pc-pob-ascend-25', 'pc-pob-ascend-31', 'pc-pob-ascend-65'].includes(activeCard.id)) {
                          fields = fields.filter((f) => f.key !== 'version');
                        }
                        if (activeCard.eventName) {
                          const typeAt = fields.findIndex((f) => f.key === 'type');
                          fields = [...fields];
                          fields.splice(typeAt < 0 ? fields.length : typeAt, 0, { key: 'eventName', label: 'Event', enabled: true });
                        }
                        // In these eras the broadcast cards are organised by track
                        if (activeCard.categoryId === 'special' && ['youth-in-the-shade', 'melting-point'].includes(activeCard.albumId)) {
                          fields = fields.map((f) => (f.key === 'store' ? { ...f, label: 'Track' } : f));
                        }
                        // Broadcast cards only show a version when it is Unit or Group
                        if (activeCard.categoryId === 'special' && activeCard.subcategory === 'Broadcast' && !/unit|group/i.test(activeCard.version || '')) {
                          fields = fields.filter((f) => f.key !== 'version');
                        }
                        return fields.map((field, idx) => (
                          <div key={`${field.key}-${idx}`} className="flex justify-between gap-2">
                            <dt className="text-[#6E6E73]">{field.label}</dt>
                            <dd className="font-semibold text-[#1D1D1F] text-right">{getCardFieldValue(activeCard, field.key)}</dd>
                          </div>
                        ));
                      })()}
                    </dl>
                  )}
                </div>

                <div className="flex gap-2.5 pt-4 mt-6 border-t border-[#E5E5EA]">
                  <button
                    onClick={() => setCardStatus(activeCard.id, 'HAVE')}
                    className={`flex-1 flex items-center justify-center gap-1.5 rounded-md py-2 text-[12px] font-medium border transition-colors ${
                      userStatuses[activeCard.id] === 'HAVE'
                        ? 'bg-[#007AFF] text-white border-[#0062CC]'
                        : 'bg-white border-[#C7C7CC] text-[#1D1D1F] hover:bg-[#F2F2F7]'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" /> Have
                  </button>
                  <button
                    onClick={() => setCardStatus(activeCard.id, 'WISHLIST')}
                    className={`flex-1 flex items-center justify-center gap-1.5 rounded-md py-2 text-[12px] font-medium border transition-colors ${
                      userStatuses[activeCard.id] === 'WISHLIST'
                        ? 'bg-[#FF3B30] text-white border-[#D70015]'
                        : 'bg-white border-[#C7C7CC] text-[#1D1D1F] hover:bg-[#F2F2F7]'
                    }`}
                  >
                    <Heart className="h-3.5 w-3.5" /> Want
                  </button>
                  {role === 'ADMIN' && (
                    <button
                      type="button"
                      onClick={() => {
                        if (isEditingModalCard) {
                          saveCardEditsToSupabase(activeCard);
                          setIsEditingModalCard(false);
                        } else {
                          setIsEditingModalCard(true);
                        }
                      }}
                      className={`rounded-md px-3 py-2 text-[12px] font-medium border ${
                        isEditingModalCard
                          ? 'bg-[#34C759] text-white border-[#248A3D]'
                          : 'bg-white border-[#C7C7CC] text-[#1D1D1F] hover:bg-[#F2F2F7]'
                      }`}
                    >
                      {isEditingModalCard ? 'Save' : 'Edit'}
                    </button>
                  )}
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
            className="w-full max-w-sm rounded-xl bg-white border border-[#B8B8BE] shadow-2xl overflow-hidden"
          >
            <div className="h-10 px-4 flex items-center justify-between border-b border-[#D1D1D6] bg-[#F2F2F7]">
              <span className="text-[12px] font-semibold">
                {authMode === 'login' ? 'Log in' : 'Create Account'}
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
                <div className="space-y-1">
                  <label className="block text-[11px] font-medium text-[#6E6E73]">Name</label>
                  <input
                    type="text"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-2 text-[12px] focus:outline-none focus:border-[#007AFF]"
                  />
                </div>
              )}

              <div className="space-y-1">
                <label className="block text-[11px] font-medium text-[#6E6E73]">Email</label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-2 text-[12px] focus:outline-none focus:border-[#007AFF]"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-medium text-[#6E6E73]">Password</label>
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-2 text-[12px] focus:outline-none focus:border-[#007AFF]"
                />
              </div>

              {authError && (
                <p className="text-[11px] text-[#FF3B30] font-medium">{authError}</p>
              )}

              <button
                type="submit"
                className="w-full rounded-md bg-[#007AFF] py-2 text-[12px] font-medium text-white hover:bg-[#0062CC] transition-colors"
              >
                {authMode === 'login' ? 'Log in' : 'Sign up'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-lg bg-[#1D1D1F]/90 text-white px-4 py-2 text-[12px] font-medium shadow-lg backdrop-blur-md">
          {toast}
        </div>
      )}
    </div>
  );
}
