import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Heart,
  Check,
  Disc3,
  Folder,
  FolderOpen,
  Sparkles,
  Gift,
  Star,
  User,
  ShieldCheck,
  Plus,
  Trash2,
  X,
  Upload,
  RotateCw,
  Image as ImageIcon,
  Layers,
  ChevronRight,
  ChevronDown,
  Home,
  SlidersHorizontal,
  CheckCircle2,
  LayoutGrid,
  List,
  Battery,
  Wifi
} from 'lucide-react';

// ==========================================
// SEED DATA & AESTHETIC PLACEHOLDER ARTWORK
// ==========================================

const INITIAL_ARTISTS = [
  { id: 'zb1', name: 'ZEROBASEONE', shortName: 'ZB1' }
];

const INITIAL_MEMBERS = [
  { id: 'jiwoong', artistId: 'zb1', name: 'Kim Jiwoong' }
];

const INITIAL_CATEGORIES = [
  { id: 'albums', name: 'Albums', description: 'Photocards oficiais incluídos nas versões físicas dos álbuns.' },
  { id: 'pobs', name: 'Store Benefits and Lucky Draws', description: 'Benefícios de pré-venda e eventos Lucky Draw organizados por loja, álbum ou rodada.' },
  { id: 'special', name: 'Broadcast and Special', description: 'Broadcast, Fansign, Japan Exclusive e outras edições especiais.' },
  { id: 'merch-collabs', name: "Merch, Collab's and Others", description: 'Merch oficial, colaborações, revistas e outros lançamentos.' },
  { id: 'fancon-tour', name: 'Fancon and Tours', description: 'Photocards exclusivos de Fan Cons, shows e turnês.' }
];

const STORE_OPTIONS = [
  'Album Inclusion',
  'Mnet M Countdown',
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
  {
    id: 'youth-in-the-shade',
    artistId: 'zb1',
    title: 'Youth In The Shade',
    era: '1st Mini Album',
    releaseDate: '2023-07-10',
    versions: ['Youth Ver.', 'Shade Ver.']
  },
  {
    id: 'melting-point',
    artistId: 'zb1',
    title: 'Melting Point',
    era: '2nd Mini Album',
    releaseDate: '2023-11-06',
    versions: ['Fairytale Ver.', 'Mystery Ver.', 'Loyalty Ver.']
  },
  {
    id: 'yura-yura',
    artistId: 'zb1',
    title: 'Yura Yura',
    era: 'Japan 1st Single',
    releaseDate: '2024-03-20',
    versions: ['Regular Ver.', 'Limited Ver.']
  },
  {
    id: 'you-had-me-at-hello',
    artistId: 'zb1',
    title: 'You Had Me At Hello',
    era: '3rd Mini Album',
    releaseDate: '2024-05-13',
    versions: ['Eclipse Ver.', 'Sunshower Ver.']
  },
  {
    id: 'cinema-paradise',
    artistId: 'zb1',
    title: 'Cinema Paradise',
    era: '4th Mini Album',
    releaseDate: '2024-08-26',
    versions: ['Romance Ver.', 'SF Ver.']
  },
  {
    id: 'prezent',
    artistId: 'zb1',
    title: 'Prezent',
    era: 'Japan 1st EP',
    releaseDate: '2025-01-29',
    versions: ['Regular Ver.', 'Limited Ver.']
  },
  {
    id: 'blue-paradise',
    artistId: 'zb1',
    title: 'Blue Paradise',
    era: '5th Mini Album',
    releaseDate: '2025-02-24',
    versions: ['Blue Ver.', 'Paradise Ver.']
  },
  {
    id: 'never-say-never',
    artistId: 'zb1',
    title: 'Never Say Never',
    era: 'Special Release',
    releaseDate: '2025-06-01',
    versions: ['Standard Ver.']
  },
  {
    id: 'iconik',
    artistId: 'zb1',
    title: 'Iconik',
    era: 'Release',
    releaseDate: '2025-09-01',
    versions: ['Standard Ver.']
  },
  {
    id: 're-flow',
    artistId: 'zb1',
    title: 'Re-Flow',
    era: 'Release',
    releaseDate: '2025-11-01',
    versions: ['Standard Ver.']
  },
  {
    id: 'ascend',
    artistId: 'zb1',
    title: 'Ascend',
    era: 'Release',
    releaseDate: '2026-02-01',
    versions: ['Standard Ver.']
  },
  {
    id: 'kaiki-love',
    artistId: 'zb1',
    title: 'Kaiki Love',
    era: 'Release',
    releaseDate: '2026-05-01',
    versions: ['Standard Ver.']
  }
];

const createCardArt = (title, subtitle, palette = ['#E8EEF5', '#F7F9FC', '#334155'], back = false) => {
  const [c1, c2, text] = palette;
  const svg = back
    ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 510">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${c2}"/>
            <stop offset="100%" stop-color="${c1}"/>
          </linearGradient>
        </defs>
        <rect width="330" height="510" rx="18" fill="url(#g)"/>
        <rect x="20" y="20" width="290" height="470" rx="12" fill="none" stroke="${text}" stroke-opacity="0.18" stroke-width="1.5" stroke-dasharray="6 6"/>
        <circle cx="165" cy="210" r="44" fill="none" stroke="${text}" stroke-opacity="0.22" stroke-width="1.5"/>
        <text x="165" y="216" font-family="-apple-system, sans-serif" font-size="13" letter-spacing="4" text-anchor="middle" fill="${text}" opacity="0.7">PREVIEW</text>
        <text x="165" y="300" font-family="-apple-system, sans-serif" font-size="11" letter-spacing="2" text-anchor="middle" fill="${text}" opacity="0.6">${title.toUpperCase()}</text>
        <text x="165" y="322" font-family="-apple-system, sans-serif" font-size="9" letter-spacing="1.5" text-anchor="middle" fill="${text}" opacity="0.45">OFFICIAL PHOTOCARD BACK</text>
      </svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 510">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stop-color="${c1}"/>
            <stop offset="100%" stop-color="${c2}"/>
          </linearGradient>
        </defs>
        <rect width="330" height="510" rx="18" fill="url(#bg)"/>
        <circle cx="165" cy="182" r="54" fill="${text}" fill-opacity="0.09"/>
        <path d="M88 430 C88 308, 242 308, 242 430 Z" fill="${text}" fill-opacity="0.08"/>
        <text x="24" y="40" font-family="-apple-system, sans-serif" font-size="10" font-weight="600" letter-spacing="1.8" fill="${text}" opacity="0.55">${subtitle.toUpperCase()}</text>
        <text x="165" y="454" font-family="-apple-system, sans-serif" font-size="18" font-weight="600" text-anchor="middle" fill="${text}" opacity="0.85">${title}</text>
        <rect x="24" y="472" width="282" height="1" fill="${text}" opacity="0.12"/>
        <text x="165" y="490" font-family="-apple-system, sans-serif" font-size="9" letter-spacing="1.8" text-anchor="middle" fill="${text}" opacity="0.45">55 × 85 MM</text>
      </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const INITIAL_PHOTOCARDS = [
  // Youth In The Shade (3 album cards)
  {
    id: 'pc-yits-1',
    name: 'Kim Jiwoong — Youth Ver. A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'youth-in-the-shade',
    era: 'YOUTH IN THE SHADE',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: 'Card de debut com tom quente.',
    frontImage: createCardArt('Kim Jiwoong', 'YOUTH VER.', ['#FEF3C7', '#FFFBEB', '#92400E']),
    backImage: createCardArt('Kim Jiwoong', 'YOUTH IN THE SHADE', ['#FEF3C7', '#FFFBEB', '#92400E'], true)
  },
  {
    id: 'pc-yits-2',
    name: 'Kim Jiwoong — Shade Ver. B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'youth-in-the-shade',
    era: 'YOUTH IN THE SHADE',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: 'Versão Shade oficial.',
    frontImage: createCardArt('Kim Jiwoong', 'SHADE VER.', ['#E2E8F0', '#F8FAFC', '#334155']),
    backImage: createCardArt('Kim Jiwoong', 'YOUTH IN THE SHADE', ['#E2E8F0', '#F8FAFC', '#334155'], true)
  },
  {
    id: 'pc-yits-3',
    name: 'Kim Jiwoong — Youth Ver. C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'youth-in-the-shade',
    era: 'YOUTH IN THE SHADE',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: 'Card da versão digipack.',
    frontImage: createCardArt('Kim Jiwoong', 'DIGIPACK VER.', ['#FDE68A', '#FFFBEB', '#78350F']),
    backImage: createCardArt('Kim Jiwoong', 'YOUTH IN THE SHADE', ['#FDE68A', '#FFFBEB', '#78350F'], true)
  },

  // Melting Point (3 album cards + POB/Broadcast)
  {
    id: 'pc-001',
    name: 'Kim Jiwoong — Fairytale Ver. A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: 'Selfie oficial com jaqueta branca.',
    frontImage: createCardArt('Kim Jiwoong', 'MELTING POINT • FAIRYTALE', ['#DBEAFE', '#F8FAFC', '#1E3A8A']),
    backImage: createCardArt('Kim Jiwoong', 'MELTING POINT', ['#DBEAFE', '#F8FAFC', '#1E3A8A'], true)
  },
  {
    id: 'pc-mp-2',
    name: 'Kim Jiwoong — Mystery Ver. B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: 'Versão Mystery oficial.',
    frontImage: createCardArt('Kim Jiwoong', 'MYSTERY VER.', ['#E0E7FF', '#EEF2FF', '#3730A3']),
    backImage: createCardArt('Kim Jiwoong', 'MELTING POINT', ['#E0E7FF', '#EEF2FF', '#3730A3'], true)
  },
  {
    id: 'pc-mp-3',
    name: 'Kim Jiwoong — Loyalty Ver. C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2023,
    notes: 'Versão Loyalty oficial.',
    frontImage: createCardArt('Kim Jiwoong', 'LOYALTY VER.', ['#F1F5F9', '#FFFFFF', '#0F172A']),
    backImage: createCardArt('Kim Jiwoong', 'MELTING POINT', ['#F1F5F9', '#FFFFFF', '#0F172A'], true)
  },
  {
    id: 'pc-002',
    name: 'Kim Jiwoong — Soundwave R2',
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
    name: 'Kim Jiwoong — M Countdown Broadcast',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    era: 'MELTING POINT',
    version: 'Photobook',
    categoryId: 'special',
    subcategory: 'Broadcast',
    store: 'Mnet M Countdown',
    year: 2023,
    notes: 'Brinde de gravação em music show.',
    frontImage: createCardArt('Kim Jiwoong', 'BROADCAST', ['#E7E5E4', '#F5F5F4', '#44403C']),
    backImage: createCardArt('Kim Jiwoong', 'BROADCAST', ['#E7E5E4', '#F5F5F4', '#44403C'], true)
  },

  // Yura Yura (3 album cards)
  {
    id: 'pc-yy-1',
    name: 'Kim Jiwoong — Yura Yura Regular A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'yura-yura',
    era: 'YURA YURA',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: 'Single japonês oficial.',
    frontImage: createCardArt('Kim Jiwoong', 'YURA YURA • A', ['#FCE7F3', '#FFF1F2', '#BE185D']),
    backImage: createCardArt('Kim Jiwoong', 'YURA YURA', ['#FCE7F3', '#FFF1F2', '#BE185D'], true)
  },
  {
    id: 'pc-yy-2',
    name: 'Kim Jiwoong — Yura Yura Limited B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'yura-yura',
    era: 'YURA YURA',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: 'Edição limitada japonesa.',
    frontImage: createCardArt('Kim Jiwoong', 'YURA YURA • B', ['#FBCFE8', '#FDF2F8', '#9D174D']),
    backImage: createCardArt('Kim Jiwoong', 'YURA YURA', ['#FBCFE8', '#FDF2F8', '#9D174D'], true)
  },
  {
    id: 'pc-yy-3',
    name: 'Kim Jiwoong — Yura Yura Solo C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'yura-yura',
    era: 'YURA YURA',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: 'Capa individual japonesa.',
    frontImage: createCardArt('Kim Jiwoong', 'YURA YURA • C', ['#FFE4E6', '#FFF1F2', '#9F1239']),
    backImage: createCardArt('Kim Jiwoong', 'YURA YURA', ['#FFE4E6', '#FFF1F2', '#9F1239'], true)
  },

  // You Had Me At Hello (3 album cards)
  {
    id: 'pc-yhmah-1',
    name: 'Kim Jiwoong — Eclipse Ver. A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'you-had-me-at-hello',
    era: 'YOU HAD ME AT HELLO',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: 'Conceito Eclipse.',
    frontImage: createCardArt('Kim Jiwoong', 'ECLIPSE VER.', ['#FEF08A', '#FEFCE8', '#854D0E']),
    backImage: createCardArt('Kim Jiwoong', 'YOU HAD ME AT HELLO', ['#FEF08A', '#FEFCE8', '#854D0E'], true)
  },
  {
    id: 'pc-yhmah-2',
    name: 'Kim Jiwoong — Sunshower Ver. B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'you-had-me-at-hello',
    era: 'YOU HAD ME AT HELLO',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: 'Conceito Sunshower.',
    frontImage: createCardArt('Kim Jiwoong', 'SUNSHOWER VER.', ['#BAE6FD', '#F0F9FF', '#075985']),
    backImage: createCardArt('Kim Jiwoong', 'YOU HAD ME AT HELLO', ['#BAE6FD', '#F0F9FF', '#075985'], true)
  },
  {
    id: 'pc-yhmah-3',
    name: 'Kim Jiwoong — Solar Ver. C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'you-had-me-at-hello',
    era: 'YOU HAD ME AT HELLO',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: 'Edição Solar.',
    frontImage: createCardArt('Kim Jiwoong', 'SOLAR VER.', ['#FED7AA', '#FFF7ED', '#9A3412']),
    backImage: createCardArt('Kim Jiwoong', 'YOU HAD ME AT HELLO', ['#FED7AA', '#FFF7ED', '#9A3412'], true)
  },

  // Cinema Paradise (3 album cards)
  {
    id: 'pc-cp-1',
    name: 'Kim Jiwoong — Romance Ver. A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'cinema-paradise',
    era: 'CINEMA PARADISE',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: 'Versão Romance.',
    frontImage: createCardArt('Kim Jiwoong', 'ROMANCE VER.', ['#DDD6FE', '#F5F3FF', '#5B21B6']),
    backImage: createCardArt('Kim Jiwoong', 'CINEMA PARADISE', ['#DDD6FE', '#F5F3FF', '#5B21B6'], true)
  },
  {
    id: 'pc-cp-2',
    name: 'Kim Jiwoong — SF Ver. B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'cinema-paradise',
    era: 'CINEMA PARADISE',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: 'Versão SF.',
    frontImage: createCardArt('Kim Jiwoong', 'SF VER.', ['#CBD5E1', '#F8FAFC', '#0F172A']),
    backImage: createCardArt('Kim Jiwoong', 'CINEMA PARADISE', ['#CBD5E1', '#F8FAFC', '#0F172A'], true)
  },
  {
    id: 'pc-cp-3',
    name: 'Kim Jiwoong — Film Ver. C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'cinema-paradise',
    era: 'CINEMA PARADISE',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2024,
    notes: 'Edição Film.',
    frontImage: createCardArt('Kim Jiwoong', 'FILM VER.', ['#E5E7EB', '#F9FAFB', '#374151']),
    backImage: createCardArt('Kim Jiwoong', 'CINEMA PARADISE', ['#E5E7EB', '#F9FAFB', '#374151'], true)
  },

  // Prezent (3 album cards)
  {
    id: 'pc-pz-1',
    name: 'Kim Jiwoong — Prezent A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'prezent',
    era: 'PREZENT',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: 'EP japonês Prezent.',
    frontImage: createCardArt('Kim Jiwoong', 'PREZENT • A', ['#FECACA', '#FEF2F2', '#991B1B']),
    backImage: createCardArt('Kim Jiwoong', 'PREZENT', ['#FECACA', '#FEF2F2', '#991B1B'], true)
  },
  {
    id: 'pc-pz-2',
    name: 'Kim Jiwoong — Prezent B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'prezent',
    era: 'PREZENT',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: 'Edição limitada Prezent.',
    frontImage: createCardArt('Kim Jiwoong', 'PREZENT • B', ['#BBF7D0', '#F0FDF4', '#166534']),
    backImage: createCardArt('Kim Jiwoong', 'PREZENT', ['#BBF7D0', '#F0FDF4', '#166534'], true)
  },
  {
    id: 'pc-pz-3',
    name: 'Kim Jiwoong — Prezent C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'prezent',
    era: 'PREZENT',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: 'Edição solo Prezent.',
    frontImage: createCardArt('Kim Jiwoong', 'PREZENT • C', ['#FDE68A', '#FFFBEB', '#92400E']),
    backImage: createCardArt('Kim Jiwoong', 'PREZENT', ['#FDE68A', '#FFFBEB', '#92400E'], true)
  },

  // Blue Paradise (3 album cards)
  {
    id: 'pc-bp-1',
    name: 'Kim Jiwoong — Blue Ver. A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'blue-paradise',
    era: 'BLUE PARADISE',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: 'Versão Blue.',
    frontImage: createCardArt('Kim Jiwoong', 'BLUE VER.', ['#BFDBFE', '#EFF6FF', '#1D4ED8']),
    backImage: createCardArt('Kim Jiwoong', 'BLUE PARADISE', ['#BFDBFE', '#EFF6FF', '#1D4ED8'], true)
  },
  {
    id: 'pc-bp-2',
    name: 'Kim Jiwoong — Paradise Ver. B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'blue-paradise',
    era: 'BLUE PARADISE',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: 'Versão Paradise.',
    frontImage: createCardArt('Kim Jiwoong', 'PARADISE VER.', ['#99F6E4', '#F0FDFA', '#115E59']),
    backImage: createCardArt('Kim Jiwoong', 'BLUE PARADISE', ['#99F6E4', '#F0FDFA', '#115E59'], true)
  },
  {
    id: 'pc-bp-3',
    name: 'Kim Jiwoong — Blue Digipack C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'blue-paradise',
    era: 'BLUE PARADISE',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: 'Digipack Blue Paradise.',
    frontImage: createCardArt('Kim Jiwoong', 'DIGIPACK VER.', ['#BAE6FD', '#F0F9FF', '#0369A1']),
    backImage: createCardArt('Kim Jiwoong', 'BLUE PARADISE', ['#BAE6FD', '#F0F9FF', '#0369A1'], true)
  },

  // Never Say Never (3 album cards)
  {
    id: 'pc-nsn-1',
    name: 'Kim Jiwoong — NSN Ver. A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'never-say-never',
    era: 'NEVER SAY NEVER',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: 'Never Say Never Ver. A.',
    frontImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER • A', ['#D6D3D1', '#F5F5F4', '#292524']),
    backImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER', ['#D6D3D1', '#F5F5F4', '#292524'], true)
  },
  {
    id: 'pc-nsn-2',
    name: 'Kim Jiwoong — NSN Ver. B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'never-say-never',
    era: 'NEVER SAY NEVER',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: 'Never Say Never Ver. B.',
    frontImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER • B', ['#E5E5EA', '#F9F9FB', '#1C1C1E']),
    backImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER', ['#E5E5EA', '#F9F9FB', '#1C1C1E'], true)
  },
  {
    id: 'pc-nsn-3',
    name: 'Kim Jiwoong — NSN Ver. C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'never-say-never',
    era: 'NEVER SAY NEVER',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: 'Never Say Never Ver. C.',
    frontImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER • C', ['#CBD5E1', '#F1F5F9', '#334155']),
    backImage: createCardArt('Kim Jiwoong', 'NEVER SAY NEVER', ['#CBD5E1', '#F1F5F9', '#334155'], true)
  },

  // Iconik (3 album cards)
  {
    id: 'pc-ik-1',
    name: 'Kim Jiwoong — Iconik A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'iconik',
    era: 'ICONIK',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: 'Iconik Ver. A.',
    frontImage: createCardArt('Kim Jiwoong', 'ICONIK • A', ['#F5D0FE', '#FDF4FF', '#86198F']),
    backImage: createCardArt('Kim Jiwoong', 'ICONIK', ['#F5D0FE', '#FDF4FF', '#86198F'], true)
  },
  {
    id: 'pc-ik-2',
    name: 'Kim Jiwoong — Iconik B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'iconik',
    era: 'ICONIK',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: 'Iconik Ver. B.',
    frontImage: createCardArt('Kim Jiwoong', 'ICONIK • B', ['#E9D5FF', '#FAF5FF', '#6B21A8']),
    backImage: createCardArt('Kim Jiwoong', 'ICONIK', ['#E9D5FF', '#FAF5FF', '#6B21A8'], true)
  },
  {
    id: 'pc-ik-3',
    name: 'Kim Jiwoong — Iconik C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'iconik',
    era: 'ICONIK',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: 'Iconik Ver. C.',
    frontImage: createCardArt('Kim Jiwoong', 'ICONIK • C', ['#FBCFE8', '#FDF2F8', '#9D174D']),
    backImage: createCardArt('Kim Jiwoong', 'ICONIK', ['#FBCFE8', '#FDF2F8', '#9D174D'], true)
  },

  // Re-Flow (3 album cards)
  {
    id: 'pc-rf-1',
    name: 'Kim Jiwoong — Re-Flow A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 're-flow',
    era: 'RE-FLOW',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: 'Re-Flow Ver. A.',
    frontImage: createCardArt('Kim Jiwoong', 'RE-FLOW • A', ['#A5F3FC', '#ECFEFF', '#155E75']),
    backImage: createCardArt('Kim Jiwoong', 'RE-FLOW', ['#A5F3FC', '#ECFEFF', '#155E75'], true)
  },
  {
    id: 'pc-rf-2',
    name: 'Kim Jiwoong — Re-Flow B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 're-flow',
    era: 'RE-FLOW',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: 'Re-Flow Ver. B.',
    frontImage: createCardArt('Kim Jiwoong', 'RE-FLOW • B', ['#BAE6FD', '#F0F9FF', '#0C4A6E']),
    backImage: createCardArt('Kim Jiwoong', 'RE-FLOW', ['#BAE6FD', '#F0F9FF', '#0C4A6E'], true)
  },
  {
    id: 'pc-rf-3',
    name: 'Kim Jiwoong — Re-Flow C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 're-flow',
    era: 'RE-FLOW',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2025,
    notes: 'Re-Flow Ver. C.',
    frontImage: createCardArt('Kim Jiwoong', 'RE-FLOW • C', ['#99F6E4', '#F0FDFA', '#0F766E']),
    backImage: createCardArt('Kim Jiwoong', 'RE-FLOW', ['#99F6E4', '#F0FDFA', '#0F766E'], true)
  },

  // Ascend (3 album cards)
  {
    id: 'pc-as-1',
    name: 'Kim Jiwoong — Ascend A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'ascend',
    era: 'ASCEND',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: 'Ascend Ver. A.',
    frontImage: createCardArt('Kim Jiwoong', 'ASCEND • A', ['#DCFCE7', '#F0FDF4', '#166534']),
    backImage: createCardArt('Kim Jiwoong', 'ASCEND', ['#DCFCE7', '#F0FDF4', '#166534'], true)
  },
  {
    id: 'pc-as-2',
    name: 'Kim Jiwoong — Ascend B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'ascend',
    era: 'ASCEND',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: 'Ascend Ver. B.',
    frontImage: createCardArt('Kim Jiwoong', 'ASCEND • B', ['#D9F99D', '#F7FEE7', '#3F6212']),
    backImage: createCardArt('Kim Jiwoong', 'ASCEND', ['#D9F99D', '#F7FEE7', '#3F6212'], true)
  },
  {
    id: 'pc-as-3',
    name: 'Kim Jiwoong — Ascend C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'ascend',
    era: 'ASCEND',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: 'Ascend Ver. C.',
    frontImage: createCardArt('Kim Jiwoong', 'ASCEND • C', ['#BBF7D0', '#F0FDF4', '#14532D']),
    backImage: createCardArt('Kim Jiwoong', 'ASCEND', ['#BBF7D0', '#F0FDF4', '#14532D'], true)
  },

  // Kaiki Love (3 album cards)
  {
    id: 'pc-kl-1',
    name: 'Kim Jiwoong — Kaiki Love A',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'kaiki-love',
    era: 'KAIKI LOVE',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: 'Kaiki Love Ver. A.',
    frontImage: createCardArt('Kim Jiwoong', 'KAIKI LOVE • A', ['#FECDD3', '#FFF1F2', '#9F1239']),
    backImage: createCardArt('Kim Jiwoong', 'KAIKI LOVE', ['#FECDD3', '#FFF1F2', '#9F1239'], true)
  },
  {
    id: 'pc-kl-2',
    name: 'Kim Jiwoong — Kaiki Love B',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'kaiki-love',
    era: 'KAIKI LOVE',
    version: 'Photobook',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: 'Kaiki Love Ver. B.',
    frontImage: createCardArt('Kim Jiwoong', 'KAIKI LOVE • B', ['#FCE7F3', '#FDF2F8', '#831843']),
    backImage: createCardArt('Kim Jiwoong', 'KAIKI LOVE', ['#FCE7F3', '#FDF2F8', '#831843'], true)
  },
  {
    id: 'pc-kl-3',
    name: 'Kim Jiwoong — Kaiki Love C',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'kaiki-love',
    era: 'KAIKI LOVE',
    version: 'Digipack',
    categoryId: 'albums',
    subcategory: 'Selfie',
    store: 'Album Inclusion',
    year: 2026,
    notes: 'Kaiki Love Ver. C.',
    frontImage: createCardArt('Kim Jiwoong', 'KAIKI LOVE • C', ['#FFE4E6', '#FFF1F2', '#BE123C']),
    backImage: createCardArt('Kim Jiwoong', 'KAIKI LOVE', ['#FFE4E6', '#FFF1F2', '#BE123C'], true)
  }
];

// Only two active states per PRD: HAVE (Tenho) and WISHLIST (Quero)
const INITIAL_USER_STATUSES = {
  'pc-yits-1': 'HAVE',
  'pc-001': 'HAVE',
  'pc-002': 'WISHLIST',
  'pc-011': 'WISHLIST'
};

// ==========================================
// MAIN COMPONENT (Classic macOS Preview UI)
// ==========================================

export default function App() {
  const [activePage, setActivePage] = useState('home'); // home | albums | pobs | special | merch-collabs | fancon-tour | solo-albums | solo-pobs | solo-special | collection | wishlist | admin
  const [role, setRole] = useState('USER'); // USER | ADMIN
  const [viewMode, setViewMode] = useState('grid'); // grid | list
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [catalogExpanded, setCatalogExpanded] = useState(true);
  const [soloExpanded, setSoloExpanded] = useState(true);
  const [personalExpanded, setPersonalExpanded] = useState(true);

  const [artists] = useState(INITIAL_ARTISTS);
  const [members] = useState(INITIAL_MEMBERS);
  const [albums, setAlbums] = useState(INITIAL_ALBUMS);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [photocards, setPhotocards] = useState(INITIAL_PHOTOCARDS);
  const [userStatuses, setUserStatuses] = useState(INITIAL_USER_STATUSES);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('recent'); // recent | oldest
  const [selectedAlbumId, setSelectedAlbumId] = useState('ALL');
  const [selectedStore, setSelectedStore] = useState('ALL');

  // Batch selection mode
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedCardIds, setSelectedCardIds] = useState([]);

  // Floating Preview Window (Modal)
  const [activeCard, setActiveCard] = useState(null);
  const [showBack, setShowBack] = useState(false);
  const [toast, setToast] = useState(null);

  // Live macOS menu bar date & time
  const [currentTime, setCurrentTime] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDateTime = useMemo(() => {
    const datePart = currentTime.toLocaleDateString('pt-BR', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
    const timePart = currentTime.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
    return `${datePart} ${timePart}`;
  }, [currentTime]);

  // Admin state
  const [adminTab, setAdminTab] = useState('cards'); // cards | categories | albums
  const [newCard, setNewCard] = useState({
    name: '',
    artistId: 'zb1',
    memberId: 'jiwoong',
    albumId: 'melting-point',
    categoryId: 'albums',
    version: 'Photobook',
    store: 'Album Inclusion',
    year: 2024,
    notes: '',
    frontPreview: null,
    backPreview: null
  });
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [newAlbumTitle, setNewAlbumTitle] = useState('');
  const [newAlbumEra, setNewAlbumEra] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  const getArtist = (id) => artists.find((a) => a.id === id);
  const getMember = (id) => members.find((m) => m.id === id);
  const getAlbum = (id) => albums.find((a) => a.id === id);
  const getCategory = (id) => categories.find((c) => c.id === id);

  const uniqueStores = useMemo(
    () => [...new Set([...STORE_OPTIONS, ...photocards.map((p) => p.store).filter(Boolean)])],
    [photocards]
  );

  // Toggle HAVE / WISHLIST (single active state per user & card)
  const setCardStatus = (cardId, status) => {
    setUserStatuses((prev) => {
      const next = { ...prev };
      if (!status || prev[cardId] === status) {
        delete next[cardId];
        showToast('Marcação removida');
      } else {
        next[cardId] = status;
        showToast(status === 'HAVE' ? 'Adicionado à Minha Coleção (Tenho)' : 'Adicionado à Wishlist (Quero)');
      }
      return next;
    });
  };

  const counts = useMemo(() => {
    let have = 0;
    let wish = 0;
    Object.values(userStatuses).forEach((s) => {
      if (s === 'HAVE') have++;
      if (s === 'WISHLIST') wish++;
    });
    return { have, wish, total: photocards.length };
  }, [userStatuses, photocards]);

  const filteredCards = useMemo(() => {
    const filtered = photocards.filter((card) => {
      // Page category filter
      if (activePage === 'albums' && card.categoryId !== 'albums') return false;
      if (activePage === 'pobs' && card.categoryId !== 'pobs') return false;
      if (activePage === 'special' && card.categoryId !== 'special') return false;
      if (activePage === 'merch-collabs' && card.categoryId !== 'merch-collabs') return false;
      if (activePage === 'fancon-tour' && card.categoryId !== 'fancon-tour') return false;
      if (activePage === 'solo-albums' && (card.categoryId !== 'albums' || card.memberId !== 'jiwoong')) return false;
      if (activePage === 'solo-pobs' && (card.categoryId !== 'pobs' || card.memberId !== 'jiwoong')) return false;
      if (activePage === 'solo-special' && (card.categoryId !== 'special' || card.memberId !== 'jiwoong')) return false;
      if (activePage === 'collection' && userStatuses[card.id] !== 'HAVE') return false;
      if (activePage === 'wishlist' && userStatuses[card.id] !== 'WISHLIST') return false;

      // Secondary filters
      if (selectedAlbumId !== 'ALL' && card.albumId !== selectedAlbumId) return false;
      if (selectedStore !== 'ALL' && card.store !== selectedStore) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const m = getMember(card.memberId)?.name?.toLowerCase() || '';
        const a = getAlbum(card.albumId)?.title?.toLowerCase() || '';
        return (
          card.name.toLowerCase().includes(q) ||
          m.includes(q) ||
          a.includes(q) ||
          card.store.toLowerCase().includes(q) ||
          card.version.toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (sortOrder === 'oldest') {
      return [...filtered].reverse();
    }
    return filtered;
  }, [photocards, activePage, userStatuses, sortOrder, selectedAlbumId, selectedStore, searchQuery]);

  const resetFilters = () => {
    setSearchQuery('');
    setSortOrder('recent');
    setSelectedAlbumId('ALL');
    setSelectedStore('ALL');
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
    const label =
      status === 'HAVE'
        ? `${selectedCardIds.length} card(s) adicionado(s) à Coleção (Tenho)`
        : status === 'WISHLIST'
        ? `${selectedCardIds.length} card(s) adicionado(s) à Wishlist (Quero)`
        : `Marcação removida de ${selectedCardIds.length} card(s)`;
    showToast(label);
    setSelectedCardIds([]);
    setSelectionMode(false);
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

  const handlePublishCard = (e) => {
    e.preventDefault();
    if (!newCard.name.trim()) return;
    const memberObj = getMember(newCard.memberId);
    const albumObj = getAlbum(newCard.albumId);
    const created = {
      id: `pc-${Date.now()}`,
      name: newCard.name.trim(),
      artistId: newCard.artistId,
      memberId: newCard.memberId,
      albumId: newCard.albumId,
      era: albumObj?.era || 'Special',
      version: newCard.version || 'Photobook',
      categoryId: newCard.categoryId,
      subcategory: '',
      store: newCard.store || 'Official',
      year: Number(newCard.year) || 2024,
      notes: newCard.notes,
      frontImage: newCard.frontPreview || createCardArt(memberObj?.name || 'Card', albumObj?.title || 'ARCHIVE', ['#E5E7EB', '#F9FAFB', '#1F2937']),
      backImage: newCard.backPreview || createCardArt(memberObj?.name || 'Card', albumObj?.title || 'ARCHIVE', ['#E5E7EB', '#F9FAFB', '#1F2937'], true)
    };
    setPhotocards((prev) => [created, ...prev]);
    setNewCard({ ...newCard, name: '', version: 'Photobook', notes: '', frontPreview: null, backPreview: null });
    showToast('Photocard publicado no catálogo');
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const id = newCatName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    setCategories((prev) => [...prev, { id, name: newCatName.trim(), description: newCatDesc.trim() }]);
    setNewCatName('');
    setNewCatDesc('');
    showToast('Categoria criada');
  };

  const handleAddAlbum = (e) => {
    e.preventDefault();
    if (!newAlbumTitle.trim()) return;
    const id = newAlbumTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    setAlbums((prev) => [{ id, artistId: 'zb1', title: newAlbumTitle.trim(), era: newAlbumEra || 'Release', releaseDate: '2026-12-01', versions: ['Standard Ver.'] }, ...prev]);
    setNewAlbumTitle('');
    setNewAlbumEra('');
    showToast('Álbum criado');
  };

  // Window Title label
  const windowTitles = {
    home: 'Home',
    albums: 'ZEROBASEONE — Albums',
    pobs: 'ZEROBASEONE — Store Benefits and Lucky Draws',
    special: 'ZEROBASEONE — Broadcast and Special',
    'merch-collabs': "ZEROBASEONE — Merch, Collab's and Others",
    'fancon-tour': 'ZEROBASEONE — Fancon and Tours',
    'solo-albums': 'Solo Content — Albums',
    'solo-pobs': 'Solo Content — Store Benefits and Lucky Draws',
    'solo-special': 'Solo Content — Merch, Special and Others',
    collection: `My Collection (${counts.have})`,
    wishlist: `My Wishlist (${counts.wish})`,
    admin: 'Admin Studio — Catalog Manager'
  };

  // Reusable Traffic Lights
  const TrafficLights = () => (
    <div className="flex items-center gap-1.5">
      <span className="h-3 w-3 rounded-full bg-[#FF5F57] border border-[#E0443E]" />
      <span className="h-3 w-3 rounded-full bg-[#FEBC2E] border border-[#D89E24]" />
      <span className="h-3 w-3 rounded-full bg-[#28C840] border border-[#1AAB29]" />
    </div>
  );

  // Reusable Photocard Tile (macOS Thumbnail style)
  const CardTile = ({ card }) => {
    const status = userStatuses[card.id];
    const member = getMember(card.memberId);
    const album = getAlbum(card.albumId);
    const isSelected = selectedCardIds.includes(card.id);

    return (
      <div className="group flex flex-col items-center">
        <div
          onClick={() => {
            if (selectionMode) {
              toggleSelectCard(card.id);
              return;
            }
            setActiveCard(card);
            setShowBack(false);
          }}
          className={`w-full rounded-lg transition-colors duration-150 cursor-pointer ${
            isSelected ? 'bg-[#E5E5EA] p-2' : 'p-0'
          }`}
        >
          <div
            className={`relative aspect-[55/85] w-full overflow-hidden rounded-lg bg-white border transition-all duration-200 ${
              isSelected
                ? 'border-white ring-2 ring-white shadow-md'
                : status === 'HAVE'
                ? 'border-[#007AFF]/60 ring-2 ring-[#007AFF]/15 shadow-sm'
                : status === 'WISHLIST'
                ? 'border-[#FF3B30]/50 ring-2 ring-[#FF3B30]/10 shadow-sm'
                : 'border-[#D1D1D6] hover:border-[#8E8E93] shadow-[0_1px_3px_rgba(0,0,0,0.06)]'
            }`}
          >
            <img
              src={card.frontImage}
              alt={card.name}
              className="h-full w-full object-cover"
            />

            {/* Compact Status Badge */}
            {status && (
              <div
                className={`absolute top-1.5 right-1.5 inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold shadow-sm ${
                  status === 'HAVE'
                    ? 'bg-[#007AFF] text-white'
                    : 'bg-[#FF3B30] text-white'
                }`}
              >
                {status === 'HAVE' ? <Check className="h-2.5 w-2.5" /> : <Heart className="h-2.5 w-2.5 fill-white" />}
                {status === 'HAVE' ? 'Tenho' : 'Quero'}
              </div>
            )}

            {/* Quick Hover Actions */}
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
                  <Check className="h-2.5 w-2.5" /> Tenho
                </button>
                <button
                  onClick={() => setCardStatus(card.id, 'WISHLIST')}
                  className={`flex-1 flex items-center justify-center gap-1 rounded py-1 text-[10px] font-medium border shadow-sm transition-colors ${
                    status === 'WISHLIST'
                      ? 'bg-[#FF3B30] text-white border-[#D70015]'
                      : 'bg-white/95 text-[#1D1D1F] border-[#C7C7CC] hover:bg-[#F2F2F7]'
                  }`}
                >
                  <Heart className="h-2.5 w-2.5" /> Quero
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-1 px-0.5 text-center w-full leading-tight">
          <div
            className={`text-[11px] font-medium truncate inline-block max-w-full px-1.5 rounded ${
              isSelected
                ? 'bg-[#007AFF] text-white py-0.5'
                : 'text-[#1D1D1F] py-0'
            }`}
          >
            {member?.name}
          </div>
          {!isSelected && (
            <div className="text-[10px] text-[#6E6E73] truncate -mt-0.5">{album?.title}</div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col text-[#1D1D1F]"
      style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Arial, sans-serif',
        background: 'linear-gradient(135deg, #DDE3EA 0%, #ECEFF3 50%, #D9DFE7 100%)'
      }}
    >
      {/* Classic macOS Top Menu Bar */}
      <div className="sticky top-0 z-30 h-7 w-full bg-[#F5F5F7]/90 backdrop-blur-md border-b border-[#C7C7CC]/80 px-4 flex items-center justify-between text-[12px] select-none shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div className="flex items-center gap-5">
          <span className="font-bold tracking-tight flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#1D1D1F]" />
            Kim Jiwoong Tracker
          </span>
          <div className="hidden sm:flex items-center gap-4 text-[#1D1D1F]/85">
            <button onClick={() => { setActivePage('home'); resetFilters(); }} className="hover:text-[#007AFF]">Início</button>
            <button onClick={() => { setActivePage('albums'); resetFilters(); }} className="hover:text-[#007AFF]">Albums</button>
          </div>
        </div>

        <div className="flex items-center gap-3 text-[11px]">
          <button
            onClick={() => {
              const next = role === 'USER' ? 'ADMIN' : 'USER';
              setRole(next);
              if (next === 'USER' && activePage === 'admin') setActivePage('home');
              showToast(`Modo: ${next === 'ADMIN' ? 'Administrador' : 'Colecionador'}`);
            }}
            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-medium transition-colors ${
              role === 'ADMIN'
                ? 'bg-[#007AFF] text-white'
                : 'hover:bg-black/5 text-[#1D1D1F]'
            }`}
          >
            <ShieldCheck className="h-3 w-3" />
            {role === 'ADMIN' ? 'Admin' : 'Collector'}
          </button>

          <div className="hidden sm:flex items-center gap-2.5 text-[#1D1D1F]/80 pl-1">
            <Battery className="h-3.5 w-3.5" />
            <Wifi className="h-3.5 w-3.5" />
            <span className="font-medium text-[#1D1D1F] tracking-tight ml-0.5 capitalize">
              {formattedDateTime}
            </span>
          </div>
        </div>
      </div>

      {/* Main Floating Desktop Window */}
      <div className="flex-1 p-2 sm:p-5 lg:p-7 flex justify-center">
        <div className="w-full max-w-[1320px] min-h-[calc(100vh-76px)] rounded-xl bg-white border border-[#B8B8BE] shadow-[0_22px_55px_-18px_rgba(0,0,0,0.22),0_0_0_0.5px_rgba(0,0,0,0.08)] flex flex-col overflow-hidden">
          {/* Window Titlebar & Toolbar */}
          <div
            className="h-12 px-4 flex items-center justify-between border-b border-[#D1D1D6] shrink-0"
            style={{ background: 'linear-gradient(180deg, #F6F6F8 0%, #E7E7EB 100%)' }}
          >
            <div className="flex items-center gap-4">
              <TrafficLights />
            </div>

            <div className="text-[13px] font-semibold text-[#1D1D1F] truncate px-2">
              {windowTitles[activePage]}
            </div>

            <div className="flex items-center gap-2">
              {/* View Mode Switcher */}
              <div className="hidden sm:flex items-center rounded-md border border-[#C7C7CC] bg-white overflow-hidden shadow-sm">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 ${viewMode === 'grid' ? 'bg-[#007AFF] text-white' : 'text-[#6E6E73] hover:bg-[#F2F2F7]'}`}
                  title="Visualização em grade"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 ${viewMode === 'list' ? 'bg-[#007AFF] text-white' : 'text-[#6E6E73] hover:bg-[#F2F2F7]'}`}
                  title="Visualização em lista"
                >
                  <List className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Search Bar */}
              <div className="relative">
                <Search className="h-3 w-3 text-[#8E8E93] absolute left-2 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar..."
                  className="w-32 sm:w-44 rounded-md border border-[#C7C7CC] bg-white pl-6 pr-2 py-1 text-[11px] focus:outline-none focus:border-[#007AFF] shadow-inner"
                />
              </div>
            </div>
          </div>

          {/* Window Body */}
          <div className="flex-1 flex flex-col md:flex-row min-h-0">
            {/* Finder-style Sidebar */}
            {sidebarOpen && (
              <aside className="w-full md:w-56 shrink-0 bg-[#F3F3F6] border-b md:border-b-0 md:border-r border-[#D1D1D6] p-3 overflow-y-auto text-[12px] select-none">
                <div className="space-y-4">
                  {/* ZEROBASEONE */}
                  <div>
                    <button
                      onClick={() => setCatalogExpanded((e) => !e)}
                      className="w-full flex items-center gap-1 px-2 mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#6E6E73] hover:text-[#1D1D1F]"
                    >
                      {catalogExpanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                      ZEROBASEONE
                    </button>
                    {catalogExpanded && (
                      <nav className="space-y-0.5">
                        {[
                          { id: 'albums', label: 'Albums', icon: Disc3 },
                          { id: 'pobs', label: 'Store Benefits and Lucky Draws', icon: Gift },
                          { id: 'special', label: 'Broadcast and Special', icon: Star },
                          { id: 'merch-collabs', label: "Merch, Collab's and Others", icon: Folder },
                          { id: 'fancon-tour', label: 'Fancon and Tours', icon: Sparkles }
                        ].map((item) => {
                          const Icon = item.icon;
                          const active = activePage === item.id;
                          return (
                            <button
                              key={item.id}
                              onClick={() => { setActivePage(item.id); setSelectedAlbumId('ALL'); }}
                              className={`w-full flex items-center gap-2 rounded-md px-2 py-1.5 text-left transition-colors ${
                                active ? 'bg-[#007AFF] text-white font-medium' : 'text-[#1D1D1F] hover:bg-black/5'
                              }`}
                            >
                              <Icon className={`h-3.5 w-3.5 ${active ? 'text-white' : 'text-[#007AFF]'}`} />
                              {item.label}
                            </button>
                          );
                        })}
                      </nav>
                    )}
                  </div>

                  {/* Solo Content */}
                  <div>
                    <button
                      onClick={() => setSoloExpanded((e) => !e)}
                      className="w-full flex items-center gap-1 px-2 mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#6E6E73] hover:text-[#1D1D1F]"
                    >
                      {soloExpanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                      Solo Content
                    </button>
                    {soloExpanded && (
                      <nav className="space-y-0.5">
                        {[
                          { id: 'solo-albums', label: 'Albums', icon: Disc3 },
                          { id: 'solo-pobs', label: 'Store Benefits and Lucky Draws', icon: Gift },
                          { id: 'solo-special', label: 'Merch, Special and Others', icon: Star }
                        ].map((item) => {
                          const Icon = item.icon;
                          const active = activePage === item.id;
                          return (
                            <button
                              key={item.id}
                              onClick={() => { setActivePage(item.id); setSelectedAlbumId('ALL'); }}
                              className={`w-full flex items-center gap-2 rounded-md px-2 py-1.5 text-left transition-colors ${
                                active ? 'bg-[#007AFF] text-white font-medium' : 'text-[#1D1D1F] hover:bg-black/5'
                              }`}
                            >
                              <Icon className={`h-3.5 w-3.5 ${active ? 'text-white' : 'text-[#007AFF]'}`} />
                              {item.label}
                            </button>
                          );
                        })}
                      </nav>
                    )}
                  </div>

                  {/* Minha Conta */}
                  <div>
                    <button
                      onClick={() => setPersonalExpanded((e) => !e)}
                      className="w-full flex items-center gap-1 px-2 mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#6E6E73] hover:text-[#1D1D1F]"
                    >
                      {personalExpanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                      Pessoal
                    </button>
                    {personalExpanded && (
                      <nav className="space-y-0.5">
                        <button
                          onClick={() => { setActivePage('collection'); resetFilters(); }}
                          className={`w-full flex items-center justify-between rounded-md px-2 py-1.5 text-left ${
                            activePage === 'collection' ? 'bg-[#007AFF] text-white font-medium' : 'text-[#1D1D1F] hover:bg-black/5'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Check className={`h-3.5 w-3.5 ${activePage === 'collection' ? 'text-white' : 'text-[#28C840]'}`} />
                            My Collection
                          </span>
                          <span className={`text-[10px] px-1.5 rounded ${activePage === 'collection' ? 'bg-white/25 text-white' : 'bg-[#E5E5EA] text-[#6E6E73]'}`}>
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
                            <Heart className={`h-3.5 w-3.5 ${activePage === 'wishlist' ? 'text-white' : 'text-[#FF3B30]'}`} />
                            My Wishlist
                          </span>
                          <span className={`text-[10px] px-1.5 rounded ${activePage === 'wishlist' ? 'bg-white/25 text-white' : 'bg-[#E5E5EA] text-[#6E6E73]'}`}>
                            {counts.wish}
                          </span>
                        </button>
                      </nav>
                    )}
                  </div>

                  {/* Admin */}
                  {role === 'ADMIN' && (
                    <div>
                      <div className="px-2 mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#6E6E73]">
                        Proprietário
                      </div>
                      <button
                        onClick={() => setActivePage('admin')}
                        className={`w-full flex items-center gap-2 rounded-md px-2 py-1.5 text-left ${
                          activePage === 'admin' ? 'bg-[#007AFF] text-white font-medium' : 'text-[#1D1D1F] hover:bg-black/5'
                        }`}
                      >
                        <Layers className="h-3.5 w-3.5" />
                        Admin Panel
                      </button>
                    </div>
                  )}
                </div>
              </aside>
            )}

            {/* Main Content Area */}
            <section className="flex-1 bg-white p-5 sm:p-6 overflow-y-auto">
              {/* HOME VIEW */}
              {activePage === 'home' && (
                <div className="space-y-7">
                  <div className="rounded-xl border border-[#D1D1D6] bg-[#F5F5F7] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <div className="max-w-xl">
                      <h1 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
                        Bem-vindo ao Kim Jiwoong Tracker
                      </h1>
                      <p className="mt-1.5 text-[13px] text-[#6E6E73] leading-relaxed">
                        Organize sua coleção como um arquivo desktop do macOS. Navegue por Albums, POBs, Lucky Draws e Special, e marque rapidamente os cards que você <strong>Tenho</strong> ou <strong>Quero</strong>.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <button
                          onClick={() => setActivePage('albums')}
                          className="rounded-md bg-[#007AFF] px-4 py-1.5 text-[12px] font-medium text-white shadow-sm hover:bg-[#0062CC]"
                        >
                          Explorar Albums
                        </button>
                        <button
                          onClick={() => setActivePage('wishlist')}
                          className="rounded-md border border-[#C7C7CC] bg-white px-4 py-1.5 text-[12px] font-medium text-[#1D1D1F] shadow-sm hover:bg-[#F2F2F7]"
                        >
                          Abrir Wishlist ({counts.wish})
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 shrink-0">
                      <div className="rounded-lg border border-[#D1D1D6] bg-white px-4 py-3 text-center">
                        <div className="text-2xl font-semibold text-[#007AFF]">{counts.have}</div>
                        <div className="text-[11px] text-[#6E6E73]">Tenho</div>
                      </div>
                      <div className="rounded-lg border border-[#D1D1D6] bg-white px-4 py-3 text-center">
                        <div className="text-2xl font-semibold text-[#FF3B30]">{counts.wish}</div>
                        <div className="text-[11px] text-[#6E6E73]">Quero</div>
                      </div>
                    </div>
                  </div>

                  {/* Recent Photocards */}
                  <div>
                    <h2 className="text-[13px] font-semibold text-[#1D1D1F] mb-3">Adicionados Recentemente</h2>
                    {(() => {
                      const recentCards = photocards.slice(0, 6);
                      const groupedRecent = [];
                      const groupMap = {};

                      recentCards.forEach((card) => {
                        const key = card.albumId;
                        if (!groupMap[key]) {
                          groupMap[key] = {
                            albumId: key,
                            album: getAlbum(key),
                            cards: []
                          };
                          groupedRecent.push(groupMap[key]);
                        }
                        groupMap[key].cards.push(card);
                      });

                      if (viewMode === 'grid') {
                        return (
                          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            {groupedRecent.map((group) => {
                              if (group.cards.length === 1) {
                                return <CardTile key={group.cards[0].id} card={group.cards[0]} />;
                              }
                              const topCard = group.cards[0];
                              const backCard = group.cards[1];
                              return (
                                <div
                                  key={group.albumId}
                                  onClick={() => {
                                    setActivePage('albums');
                                    setSelectedAlbumId(group.albumId);
                                  }}
                                  className="group flex flex-col cursor-pointer"
                                >
                                  <div className="relative aspect-[55/85] w-full">
                                    {/* Stacked back card */}
                                    <div className="absolute inset-0 rounded-lg bg-white border border-[#D1D1D6] shadow-sm -rotate-3 -translate-x-1 translate-y-0.5 overflow-hidden transition-transform duration-200 group-hover:-rotate-6 group-hover:-translate-x-2">
                                      <img
                                        src={backCard.frontImage}
                                        alt={backCard.name}
                                        className="h-full w-full object-cover opacity-85"
                                      />
                                    </div>
                                    {/* Top card */}
                                    <div className="relative h-full w-full overflow-hidden rounded-lg bg-white border border-[#D1D1D6] shadow-[0_2px_6px_rgba(0,0,0,0.08)] transition-transform duration-200 group-hover:-translate-y-0.5">
                                      <img
                                        src={topCard.frontImage}
                                        alt={topCard.name}
                                        className="h-full w-full object-cover"
                                      />
                                    </div>
                                  </div>
                                  <div className="mt-1.5 px-0.5 text-center">
                                    <div className="text-[11px] font-semibold text-[#1D1D1F] truncate">
                                      {group.album?.title}
                                    </div>
                                    <div className="text-[10px] text-[#6E6E73]">
                                      {group.cards.length} photocards
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        );
                      }

                      return (
                        <div className="border border-[#D1D1D6] rounded-lg overflow-hidden divide-y divide-[#E5E5EA]">
                          {recentCards.map((card) => {
                            const status = userStatuses[card.id];
                            return (
                              <div
                                key={card.id}
                                onClick={() => { setActiveCard(card); setShowBack(false); }}
                                className="flex items-center justify-between gap-4 px-3 py-2 hover:bg-[#F5F5F7] cursor-pointer text-[12px]"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <img src={card.frontImage} alt={card.name} className="h-10 w-7 rounded object-cover border border-[#D1D1D6]" />
                                  <div className="min-w-0">
                                    <div className="font-medium text-[#1D1D1F] truncate">{card.name}</div>
                                    <div className="text-[11px] text-[#6E6E73] truncate">{getAlbum(card.albumId)?.title} · {card.store}</div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                                  <button
                                    onClick={() => setCardStatus(card.id, 'HAVE')}
                                    className={`rounded px-2.5 py-1 text-[11px] font-medium border ${
                                      status === 'HAVE' ? 'bg-[#007AFF] text-white border-[#0062CC]' : 'bg-white border-[#C7C7CC] text-[#1D1D1F]'
                                    }`}
                                  >
                                    Tenho
                                  </button>
                                  <button
                                    onClick={() => setCardStatus(card.id, 'WISHLIST')}
                                    className={`rounded px-2.5 py-1 text-[11px] font-medium border ${
                                      status === 'WISHLIST' ? 'bg-[#FF3B30] text-white border-[#D70015]' : 'bg-white border-[#C7C7CC] text-[#1D1D1F]'
                                    }`}
                                  >
                                    Quero
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              )}

              {/* CATALOG / COLLECTION / WISHLIST VIEWS */}
              {activePage !== 'home' && activePage !== 'admin' && (
                <div className="space-y-4">
                  {/* Inline Filter Bar */}
                  <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-[#E5E5EA]">
                    <select
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value)}
                      className="rounded-md border border-[#C7C7CC] bg-white px-2.5 py-1 text-[12px] text-[#1D1D1F]"
                    >
                      <option value="recent">Adicionados Recentes</option>
                      <option value="oldest">Mais Antigos</option>
                    </select>
                    <select
                      value={selectedAlbumId}
                      onChange={(e) => setSelectedAlbumId(e.target.value)}
                      className="rounded-md border border-[#C7C7CC] bg-white px-2.5 py-1 text-[12px] text-[#1D1D1F]"
                    >
                      <option value="ALL">Todos os Álbuns</option>
                      {albums.map((a) => <option key={a.id} value={a.id}>{a.title}</option>)}
                    </select>
                    <select
                      value={selectedStore}
                      onChange={(e) => setSelectedStore(e.target.value)}
                      className="rounded-md border border-[#C7C7CC] bg-white px-2.5 py-1 text-[12px] text-[#1D1D1F]"
                    >
                      <option value="ALL">Todas as Lojas</option>
                      {uniqueStores
                        .filter((s) =>
                          activePage === 'albums' || activePage === 'solo-albums'
                            ? true
                            : s !== 'Album Inclusion'
                        )
                        .map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                    </select>
                    {(sortOrder !== 'recent' || selectedAlbumId !== 'ALL' || selectedStore !== 'ALL' || searchQuery) && (
                      <button
                        onClick={resetFilters}
                        className="text-[11px] font-medium text-[#007AFF] hover:underline ml-1"
                      >
                        Limpar filtros
                      </button>
                    )}

                    <div className="ml-auto flex items-center gap-2">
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
                        <option value="off">Marcar cards</option>
                        <option value="select">
                          {selectionMode ? `Selecionando (${selectedCardIds.length})` : 'Selecionar cards...'}
                        </option>
                        {selectionMode && selectedCardIds.length > 0 && (
                          <>
                            <option value="HAVE">Adicionar à Coleção (Tenho)</option>
                            <option value="WISHLIST">Adicionar à Wishlist (Quero)</option>
                            <option value="CLEAR">Limpar marcação</option>
                          </>
                        )}
                      </select>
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
                          ? 'Clique nos cards para selecioná-los'
                          : `${selectedCardIds.length} card(s) selecionado(s)`}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          disabled={selectedCardIds.length === 0}
                          onClick={() => applyBatchStatus('HAVE')}
                          className="inline-flex items-center gap-1 rounded-md bg-[#007AFF] px-2.5 py-1 text-[11px] font-medium text-white disabled:opacity-40"
                        >
                          <Check className="h-3 w-3" /> Tenho
                        </button>
                        <button
                          disabled={selectedCardIds.length === 0}
                          onClick={() => applyBatchStatus('WISHLIST')}
                          className="inline-flex items-center gap-1 rounded-md bg-[#FF3B30] px-2.5 py-1 text-[11px] font-medium text-white disabled:opacity-40"
                        >
                          <Heart className="h-3 w-3" /> Quero
                        </button>
                        <button
                          disabled={selectedCardIds.length === 0}
                          onClick={() => applyBatchStatus(null)}
                          className="rounded-md border border-[#C7C7CC] bg-white px-2.5 py-1 text-[11px] font-medium text-[#1D1D1F] disabled:opacity-40"
                        >
                          Limpar
                        </button>
                        <button
                          onClick={() => {
                            setSelectionMode(false);
                            setSelectedCardIds([]);
                          }}
                          className="rounded-md px-2 py-1 text-[11px] font-medium text-[#6E6E73] hover:text-[#1D1D1F]"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  )}

                  {filteredCards.length === 0 && activePage !== 'fancon-tour' && activePage !== 'merch-collabs' ? (
                    <div className="py-16 text-center rounded-lg border border-dashed border-[#C7C7CC] bg-[#F9F9FB]">
                      <p className="text-[14px] font-medium text-[#1D1D1F]">Nenhum photocard encontrado.</p>
                      <p className="text-[12px] text-[#6E6E73] mt-1">Tente ajustar os filtros ou explorar outra categoria.</p>
                    </div>
                  ) : ['albums', 'solo-albums', 'pobs', 'solo-pobs', 'special', 'solo-special', 'fancon-tour', 'merch-collabs'].includes(activePage) ? (
                    <div className="space-y-6">
                      <div className="space-y-3">
                        <h1 className="text-2xl font-semibold tracking-tight text-[#1D1D1F] leading-none">
                          {activePage === 'pobs' || activePage === 'solo-pobs'
                            ? 'Store Benefits and Lucky Draws'
                            : activePage === 'special' || activePage === 'solo-special'
                            ? 'Broadcast and Special'
                            : activePage === 'fancon-tour'
                            ? 'Fancon and Tours'
                            : activePage === 'merch-collabs'
                            ? "Merch, Collab's and Others"
                            : 'Albums'}
                        </h1>
                        {(() => {
                          const isBroadcastPage = activePage === 'special' || activePage === 'solo-special';
                          const isFanconTourPage = activePage === 'fancon-tour';
                          const isMerchCollabsPage = activePage === 'merch-collabs';
                          const broadcastAllowedIds = [
                            'youth-in-the-shade',
                            'melting-point',
                            'you-had-me-at-hello',
                            'cinema-paradise',
                            'blue-paradise',
                            'never-say-never',
                            'ascend'
                          ];

                          const fanconTourSections = [
                            { id: '2023-zb1-fancon', title: '2023 ZEROBASEONE FANCON' },
                            { id: '2024-zb1-fancon-japan', title: '2024 ZEROBASEONE FANCON: IN JAPAN' },
                            { id: '2024-zb1-first-tour-timeless-world', title: '2024 ZEROBASEONE FIRTS TOUR: TIMELESS WORLD' },
                            { id: '2024-zb1-first-tour-timeless-world-japan', title: '2024 ZEROBASEONE FIRTS TOUR: TIMELESS WORLD: IN JAPAN' },
                            { id: 'timeless-world-in-cinema', title: 'TIMELESS WORLD IN CINEMA' },
                            { id: '2025-zb1-fancon-blue-mansion', title: '2025 ZEROBASEONE FANCON: BLUE MASION' },
                            { id: '2025-zb1-world-tour-here-now', title: '2025 ZEROBASEONE WORLD TOUR: HERE & NOW' },
                            { id: '2025-zb1-world-tour-here-now-japan', title: '2025 ZEROBASEONE WORLD TOUR: HERE & NOW: IN JAPAN' },
                            { id: '2026-zb1-world-tour-here-now-encore', title: '2026 ZEROBASEONE WORLD TOUR: HERE & NOW: ENCORE' }
                          ];

                          const merchCollabsSections = [
                            { id: 'dicon-the-beach-boy', title: 'DICON: THE BEACH BOY' },
                            { id: 'the-moving-seoul-pop-up-store', title: 'THE MOVING SEOUL: POP-UP STORE' },
                            { id: '2024-seasons-greetings', title: '2024 SEASONS GREETINGS' },
                            { id: 'shibuya109-summer-pop-up-store', title: 'SHIBUYA109 SUMMER: POP-UP STORE' },
                            { id: 'line-friends-pop-up-store', title: 'LINE FRIENDS: POP-UP STORE' },
                            { id: '2025-seasons-greetings', title: '2025 SEASONS GREETINGS' },
                            { id: 'blue-paradise-pop-up-store', title: 'BLUE PARADISE: POP-UP STORE' },
                            { id: 'our-blue-bakery-pop-up-store', title: 'OUR BLUE BAKERY: POP-UP STORE' },
                            { id: '2026-seasons-greetings', title: '2026 SEASONS GREETINGS' },
                            { id: 'magazines', title: 'MAGAZINES' },
                            { id: 'never-say-never-merch', title: 'NEVER SAY NEVER MERCH' },
                            { id: 'official-merch', title: 'OFFICIAL MERCH' },
                            { id: 'superstar-wakeone', title: 'SUPERSTAR WAKEONE' },
                            { id: 'ascend-merch', title: 'ASCEND MERCH' },
                            { id: 'kcon', title: 'KCON' },
                            { id: '2027-seasons-greetings', title: '2027 SEASONS GREETINGS' },
                            { id: 'collaborations', title: 'COLLABORATIONS' }
                          ];

                          const baseSections = isMerchCollabsPage
                            ? merchCollabsSections
                            : isFanconTourPage
                            ? fanconTourSections
                            : isBroadcastPage
                            ? [
                                ...albums.filter((alb) => broadcastAllowedIds.includes(alb.id)),
                                { id: 'broadcast-special-extra', title: 'Special' }
                              ]
                            : albums;

                          const albumsToDisplay =
                            selectedAlbumId !== 'ALL' && !isFanconTourPage && !isMerchCollabsPage
                              ? baseSections.filter((alb) => alb.id === selectedAlbumId)
                              : baseSections;

                          return (
                            <div className="space-y-7">
                              {albumsToDisplay.map((alb) => {
                                const albumCards =
                                  alb.id === 'broadcast-special-extra'
                                    ? filteredCards.filter((c) => !broadcastAllowedIds.includes(c.albumId))
                                    : isFanconTourPage || isMerchCollabsPage
                                    ? filteredCards.filter((c) => c.albumId === alb.id || c.subcategory === alb.title)
                                    : filteredCards.filter((c) => c.albumId === alb.id);
                                return (
                                  <div key={alb.id} className="space-y-3">
                                    <div className="w-full flex items-center justify-between rounded-md border border-[#C7C7CC] bg-white px-2.5 py-1.5 text-[11px] font-normal text-[#8E8E93] shadow-inner leading-none">
                                      <span className="leading-none uppercase">{alb.title}</span>
                                      <ChevronRight className="h-3.5 w-3.5 text-[#8E8E93] shrink-0" />
                                    </div>

                                    {albumCards.length === 0 ? (
                                      <div className="rounded-lg border border-dashed border-[#E5E5EA] px-3 py-3 text-[11px] text-[#8E8E93]">
                                        Nenhum photocard cadastrado nesta era ainda.
                                      </div>
                                    ) : viewMode === 'grid' ? (
                                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                                        {albumCards.map((card) => (
                                          <CardTile key={card.id} card={card} />
                                        ))}
                                      </div>
                                    ) : (
                                      <div className="border border-[#D1D1D6] rounded-lg overflow-hidden divide-y divide-[#E5E5EA]">
                                        {albumCards.map((card) => {
                                          const status = userStatuses[card.id];
                                          const isSelected = selectedCardIds.includes(card.id);
                                          return (
                                            <div
                                              key={card.id}
                                              onClick={() => {
                                                if (selectionMode) {
                                                  toggleSelectCard(card.id);
                                                  return;
                                                }
                                                setActiveCard(card);
                                                setShowBack(false);
                                              }}
                                              className={`flex items-center justify-between gap-4 px-3 py-2 cursor-pointer text-[12px] transition-colors ${
                                                isSelected
                                                  ? 'bg-[#007AFF] text-white'
                                                  : 'odd:bg-white even:bg-[#F7F7FA] hover:bg-[#ECEEF2] text-[#1D1D1F]'
                                              }`}
                                            >
                                              <div className="flex items-center gap-3 min-w-0">
                                                <img
                                                  src={card.frontImage}
                                                  alt={card.name}
                                                  className={`h-10 w-7 rounded object-cover border ${
                                                    isSelected ? 'border-white/50' : 'border-[#D1D1D6]'
                                                  }`}
                                                />
                                                <div className="min-w-0">
                                                  <div className={`font-medium truncate ${isSelected ? 'text-white' : 'text-[#1D1D1F]'}`}>
                                                    {card.name}
                                                  </div>
                                                  <div className={`text-[11px] truncate ${isSelected ? 'text-white/80' : 'text-[#6E6E73]'}`}>
                                                    {card.version} · {card.store}
                                                  </div>
                                                </div>
                                              </div>
                                              {!selectionMode && (
                                                <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                                                  <button
                                                    onClick={() => setCardStatus(card.id, 'HAVE')}
                                                    className={`rounded px-2.5 py-1 text-[11px] font-medium border ${
                                                      status === 'HAVE' ? 'bg-[#007AFF] text-white border-[#0062CC]' : 'bg-white border-[#C7C7CC] text-[#1D1D1F]'
                                                    }`}
                                                  >
                                                    Tenho
                                                  </button>
                                                  <button
                                                    onClick={() => setCardStatus(card.id, 'WISHLIST')}
                                                    className={`rounded px-2.5 py-1 text-[11px] font-medium border ${
                                                      status === 'WISHLIST' ? 'bg-[#FF3B30] text-white border-[#D70015]' : 'bg-white border-[#C7C7CC] text-[#1D1D1F]'
                                                    }`}
                                                  >
                                                    Quero
                                                  </button>
                                                </div>
                                              )}
                                            </div>
                                          );
                                        })}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          );
                        })()}
                      </div>
                    </div>
                  ) : viewMode === 'grid' ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                      {filteredCards.map((card) => (
                        <CardTile key={card.id} card={card} />
                      ))}
                    </div>
                  ) : (
                    <div className="border border-[#D1D1D6] rounded-lg overflow-hidden divide-y divide-[#E5E5EA]">
                      {filteredCards.map((card) => {
                        const status = userStatuses[card.id];
                        const isSelected = selectedCardIds.includes(card.id);
                        return (
                          <div
                            key={card.id}
                            onClick={() => {
                              if (selectionMode) {
                                toggleSelectCard(card.id);
                                return;
                              }
                              setActiveCard(card);
                              setShowBack(false);
                            }}
                            className={`flex items-center justify-between gap-4 px-3 py-2 cursor-pointer text-[12px] transition-colors ${
                              isSelected
                                ? 'bg-[#007AFF] text-white'
                                : 'odd:bg-white even:bg-[#F7F7FA] hover:bg-[#ECEEF2] text-[#1D1D1F]'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={card.frontImage}
                                alt={card.name}
                                className={`h-10 w-7 rounded object-cover border ${
                                  isSelected ? 'border-white/50' : 'border-[#D1D1D6]'
                                }`}
                              />
                              <div className="min-w-0">
                                <div className={`font-medium truncate ${isSelected ? 'text-white' : 'text-[#1D1D1F]'}`}>
                                  {card.name}
                                </div>
                                <div className={`text-[11px] truncate ${isSelected ? 'text-white/80' : 'text-[#6E6E73]'}`}>
                                  {getAlbum(card.albumId)?.title} · {card.store}
                                </div>
                              </div>
                            </div>
                            {!selectionMode && (
                              <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                                <button
                                  onClick={() => setCardStatus(card.id, 'HAVE')}
                                  className={`rounded px-2.5 py-1 text-[11px] font-medium border ${
                                    status === 'HAVE' ? 'bg-[#007AFF] text-white border-[#0062CC]' : 'bg-white border-[#C7C7CC] text-[#1D1D1F]'
                                  }`}
                                >
                                  Tenho
                                </button>
                                <button
                                  onClick={() => setCardStatus(card.id, 'WISHLIST')}
                                  className={`rounded px-2.5 py-1 text-[11px] font-medium border ${
                                    status === 'WISHLIST' ? 'bg-[#FF3B30] text-white border-[#D70015]' : 'bg-white border-[#C7C7CC] text-[#1D1D1F]'
                                  }`}
                                >
                                  Quero
                                </button>
                              </div>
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
                  <div className="flex items-center justify-between border-b border-[#E5E5EA] pb-3">
                    <div className="flex items-center gap-2">
                      {['cards', 'categories', 'albums'].map((t) => (
                        <button
                          key={t}
                          onClick={() => setAdminTab(t)}
                          className={`rounded-md px-3 py-1.5 text-[12px] font-medium border ${
                            adminTab === t ? 'bg-[#007AFF] text-white border-[#0062CC]' : 'bg-white border-[#C7C7CC] text-[#1D1D1F]'
                          }`}
                        >
                          {t === 'cards' ? 'Photocards' : t === 'categories' ? 'Categorias' : 'Álbuns'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {adminTab === 'cards' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                      <form onSubmit={handlePublishCard} className="lg:col-span-5 rounded-lg border border-[#D1D1D6] bg-[#F5F5F7] p-4 space-y-3 h-fit">
                        <h3 className="text-[13px] font-semibold">Cadastrar Photocard</h3>
                        <input
                          type="text"
                          required
                          value={newCard.name}
                          onChange={(e) => setNewCard({ ...newCard, name: e.target.value })}
                          placeholder="Nome / Identificação"
                          className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <select value={newCard.artistId} onChange={(e) => setNewCard({ ...newCard, artistId: e.target.value })} className="rounded-md border border-[#C7C7CC] bg-white px-2 py-1.5 text-[12px]">
                            {artists.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
                          </select>
                          <select value={newCard.memberId} onChange={(e) => setNewCard({ ...newCard, memberId: e.target.value })} className="rounded-md border border-[#C7C7CC] bg-white px-2 py-1.5 text-[12px]">
                            {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
                          </select>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <select value={newCard.albumId} onChange={(e) => setNewCard({ ...newCard, albumId: e.target.value })} className="rounded-md border border-[#C7C7CC] bg-white px-2 py-1.5 text-[12px]">
                            {albums.map((a) => <option key={a.id} value={a.id}>{a.title}</option>)}
                          </select>
                          <select value={newCard.categoryId} onChange={(e) => setNewCard({ ...newCard, categoryId: e.target.value })} className="rounded-md border border-[#C7C7CC] bg-white px-2 py-1.5 text-[12px]">
                            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                          </select>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <select
                            value={newCard.version}
                            onChange={(e) => setNewCard({ ...newCard, version: e.target.value })}
                            className="rounded-md border border-[#C7C7CC] bg-white px-2 py-1.5 text-[12px]"
                          >
                            <option value="Photobook">Photobook</option>
                            <option value="Digipack">Digipack</option>
                          </select>
                          <select
                            value={newCard.store}
                            onChange={(e) => setNewCard({ ...newCard, store: e.target.value })}
                            className="rounded-md border border-[#C7C7CC] bg-white px-2 py-1.5 text-[12px]"
                          >
                            {uniqueStores.map((store) => (
                              <option key={store} value={store}>
                                {store}
                              </option>
                            ))}
                          </select>
                        </div>
                        <select
                          value={newCard.notes}
                          onChange={(e) => setNewCard({ ...newCard, notes: e.target.value })}
                          className="w-full rounded-md border border-[#C7C7CC] bg-white px-2 py-1.5 text-[12px]"
                        >
                          <option value="">Tipo / Benefício (opcional)</option>
                          <option value="Pre-Order Benefit">Pre-Order Benefit</option>
                          <option value="Fansign">Fansign</option>
                          <option value="Lucky Draw">Lucky Draw</option>
                          <option value="Lottery Prize">Lottery Prize</option>
                          <option value="Gift Pack">Gift Pack</option>
                          <option value="Video Call">Video Call</option>
                          <option value="Showcase">Showcase</option>
                        </select>
                        <div className="grid grid-cols-2 gap-2">
                          <label className="flex flex-col items-center justify-center rounded-md border border-dashed border-[#AEAEB2] bg-white p-3 cursor-pointer text-[11px] text-[#6E6E73]">
                            {newCard.frontPreview ? <img src={newCard.frontPreview} alt="Frente" className="h-16 rounded" /> : <><Upload className="h-4 w-4 mb-1" />Frente</>}
                            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'front')} />
                          </label>
                          <label className="flex flex-col items-center justify-center rounded-md border border-dashed border-[#AEAEB2] bg-white p-3 cursor-pointer text-[11px] text-[#6E6E73]">
                            {newCard.backPreview ? <img src={newCard.backPreview} alt="Verso" className="h-16 rounded" /> : <><ImageIcon className="h-4 w-4 mb-1" />Verso</>}
                            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'back')} />
                          </label>
                        </div>
                        <button type="submit" className="w-full rounded-md bg-[#007AFF] py-1.5 text-[12px] font-medium text-white shadow-sm hover:bg-[#0062CC]">
                          Publicar Photocard
                        </button>
                      </form>

                      <div className="lg:col-span-7 rounded-lg border border-[#D1D1D6] divide-y divide-[#E5E5EA] max-h-[500px] overflow-y-auto">
                        {photocards.map((card) => (
                          <div key={card.id} className="flex items-center justify-between p-3 text-[12px]">
                            <div className="flex items-center gap-3 min-w-0">
                              <img src={card.frontImage} alt={card.name} className="h-10 w-7 rounded object-cover border border-[#D1D1D6]" />
                              <div className="truncate">
                                <div className="font-medium truncate">{card.name}</div>
                                <div className="text-[11px] text-[#6E6E73]">{getCategory(card.categoryId)?.name} · {card.store}</div>
                              </div>
                            </div>
                            <button onClick={() => setPhotocards((p) => p.filter((x) => x.id !== card.id))} className="p-1.5 text-[#8E8E93] hover:text-[#FF3B30]">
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
                        <h3 className="text-[13px] font-semibold">Nova Categoria</h3>
                        <input type="text" required value={newCatName} onChange={(e) => setNewCatName(e.target.value)} placeholder="Nome da categoria" className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]" />
                        <textarea value={newCatDesc} onChange={(e) => setNewCatDesc(e.target.value)} placeholder="Descrição" rows={2} className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]" />
                        <button type="submit" className="w-full rounded-md bg-[#007AFF] py-1.5 text-[12px] font-medium text-white">Adicionar</button>
                      </form>
                      <div className="lg:col-span-7 rounded-lg border border-[#D1D1D6] divide-y divide-[#E5E5EA]">
                        {categories.map((cat) => (
                          <div key={cat.id} className="p-3 flex items-center justify-between text-[12px]">
                            <div>
                              <div className="font-medium">{cat.name}</div>
                              <div className="text-[11px] text-[#6E6E73]">{cat.description}</div>
                            </div>
                            <button onClick={() => setCategories((p) => p.filter((c) => c.id !== cat.id))} className="text-[#8E8E93] hover:text-[#FF3B30]"><Trash2 className="h-4 w-4" /></button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {adminTab === 'albums' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                      <form onSubmit={handleAddAlbum} className="lg:col-span-5 rounded-lg border border-[#D1D1D6] bg-[#F5F5F7] p-4 space-y-3 h-fit">
                        <h3 className="text-[13px] font-semibold">Novo Álbum</h3>
                        <input type="text" required value={newAlbumTitle} onChange={(e) => setNewAlbumTitle(e.target.value)} placeholder="Título do álbum" className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]" />
                        <input type="text" value={newAlbumEra} onChange={(e) => setNewAlbumEra(e.target.value)} placeholder="Era (ex: 3rd Mini Album)" className="w-full rounded-md border border-[#C7C7CC] bg-white px-3 py-1.5 text-[12px]" />
                        <button type="submit" className="w-full rounded-md bg-[#007AFF] py-1.5 text-[12px] font-medium text-white">Criar Álbum</button>
                      </form>
                      <div className="lg:col-span-7 rounded-lg border border-[#D1D1D6] divide-y divide-[#E5E5EA]">
                        {albums.map((alb) => (
                          <div key={alb.id} className="p-3 flex items-center justify-between text-[12px]">
                            <div>
                              <div className="font-medium">{alb.title}</div>
                              <div className="text-[11px] text-[#6E6E73]">{alb.era} · {alb.releaseDate}</div>
                            </div>
                            <button onClick={() => setAlbums((p) => p.filter((a) => a.id !== alb.id))} className="text-[#8E8E93] hover:text-[#FF3B30]"><Trash2 className="h-4 w-4" /></button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>

      {/* Floating macOS Preview Window Modal */}
      {activeCard && (
        <div
          onClick={() => setActiveCard(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[2px] p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-xl bg-white border border-[#B8B8BE] shadow-[0_28px_70px_-15px_rgba(0,0,0,0.35)] overflow-hidden"
          >
            {/* Modal Titlebar */}
            <div
              className="h-10 px-3.5 flex items-center justify-between border-b border-[#D1D1D6]"
              style={{ background: 'linear-gradient(180deg, #F6F6F8 0%, #E7E7EB 100%)' }}
            >
              <button onClick={() => setActiveCard(null)} className="flex items-center gap-1.5" title="Fechar janela">
                <span className="h-3 w-3 rounded-full bg-[#FF5F57] border border-[#E0443E]" />
                <span className="h-3 w-3 rounded-full bg-[#FEBC2E] border border-[#D89E24]" />
                <span className="h-3 w-3 rounded-full bg-[#28C840] border border-[#1AAB29]" />
              </button>
              <span className="text-[12px] font-semibold text-[#1D1D1F] truncate px-2">
                {activeCard.name.replace(/^Kim Jiwoong\s*[—-]\s*/i, '')}
              </span>
              <button onClick={() => setActiveCard(null)} className="text-[#6E6E73] hover:text-[#1D1D1F]">
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-6 bg-[#ECEEF2] p-6 flex flex-col items-center justify-center">
                <img
                  src={activeCard.frontImage}
                  alt={activeCard.name.replace(/^Kim Jiwoong\s*[—-]\s*/i, '')}
                  className="w-full max-w-[210px] aspect-[55/85] rounded-lg object-cover shadow-lg border border-black/10"
                />
              </div>

              <div className="sm:col-span-6 p-6 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-semibold text-[#007AFF] uppercase tracking-wide">
                    {getCategory(activeCard.categoryId)?.name}
                  </div>
                  <h2 className="mt-1 text-[18px] font-semibold text-[#1D1D1F] leading-snug">
                    {activeCard.name.replace(/^Kim Jiwoong\s*[—-]\s*/i, '')}
                  </h2>
                  {activeCard.categoryId !== 'albums' && activeCard.notes && (
                    <p className="mt-2 text-[12px] text-[#6E6E73]">{activeCard.notes}</p>
                  )}

                  <dl className="mt-5 space-y-2 text-[12px] border-t border-[#E5E5EA] pt-4">
                    <div className="flex justify-between">
                      <dt className="text-[#6E6E73]">Álbum</dt>
                      <dd className="font-medium text-[#1D1D1F]">{getAlbum(activeCard.albumId)?.title}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#6E6E73]">Versão</dt>
                      <dd className="font-medium text-[#1D1D1F]">{activeCard.version || '—'}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#6E6E73]">Loja / Evento</dt>
                      <dd className="font-medium text-[#1D1D1F]">{activeCard.store}</dd>
                    </div>
                  </dl>
                </div>

                {/* Native macOS Dialog Action Buttons */}
                <div className="mt-6 pt-4 border-t border-[#E5E5EA] space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setCardStatus(activeCard.id, 'HAVE')}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-md border py-2 text-[12px] font-medium transition-colors ${
                        userStatuses[activeCard.id] === 'HAVE'
                          ? 'bg-[#007AFF] text-white border-[#0062CC]'
                          : 'bg-white text-[#1D1D1F] border-[#C7C7CC] hover:bg-[#F2F2F7]'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                      Tenho
                    </button>
                    <button
                      onClick={() => setCardStatus(activeCard.id, 'WISHLIST')}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-md border py-2 text-[12px] font-medium transition-colors ${
                        userStatuses[activeCard.id] === 'WISHLIST'
                          ? 'bg-[#FF3B30] text-white border-[#D70015]'
                          : 'bg-white text-[#1D1D1F] border-[#C7C7CC] hover:bg-[#F2F2F7]'
                      }`}
                    >
                      <Heart className="h-3.5 w-3.5" />
                      Quero
                    </button>
                  </div>
                  {userStatuses[activeCard.id] && (
                    <button
                      onClick={() => setCardStatus(activeCard.id, null)}
                      className="w-full text-[11px] text-[#6E6E73] hover:text-[#1D1D1F]"
                    >
                      Remover marcação
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 rounded-lg border border-[#C7C7CC] bg-white/95 backdrop-blur px-4 py-2 text-[12px] font-medium text-[#1D1D1F] shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-[#007AFF]" />
          {toast}
        </div>
      )}
    </div>
  );
}