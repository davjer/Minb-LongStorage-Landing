import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Language } from '../i18n/translations';

interface TechItem {
  id: string;
  name: string;
  role: Record<Language, string>;
}

const TECH_STACK: TechItem[] = [
  {
    id: 'didit',
    name: 'DIDIT',
    role: {
      en: 'Identity Verification',
      fr: 'Vérification d’Identité',
      de: 'Identitätsprüfung',
    },
  },
  {
    id: 'arweave',
    name: 'Arweave',
    role: {
      en: 'Permanent Permaweb',
      fr: 'Stockage Permanent',
      de: 'Permanenter Speicher',
    },
  },
  {
    id: 'irys',
    name: 'Irys',
    role: {
      en: 'Data Provenance',
      fr: 'Provenance des Données',
      de: 'Datenprovenienz',
    },
  },
  {
    id: 'filebase',
    name: 'Filebase',
    role: {
      en: 'IPFS Pinning & S3',
      fr: 'Épinglage IPFS & S3',
      de: 'IPFS-Pinning & S3',
    },
  },
  {
    id: 'pinata',
    name: 'Pinata',
    role: {
      en: 'IPFS Distribution',
      fr: 'Distribution IPFS',
      de: 'IPFS-Verteilung',
    },
  },
  {
    id: 'cloudflare-r2',
    name: 'Cloudflare R2',
    role: {
      en: 'Edge Object Layer',
      fr: 'Couche Objet Edge',
      de: 'Edge-Objektspeicher',
    },
  },
  {
    id: 'firebase',
    name: 'Firebase',
    role: {
      en: 'App & Index Layer',
      fr: 'Couche Applicative',
      de: 'App- & Indexschicht',
    },
  },
  {
    id: 'polygon',
    name: 'Polygon',
    role: {
      en: 'EVM Settlement',
      fr: 'Règlement EVM',
      de: 'EVM-Abwicklung',
    },
  },
  {
    id: 'alchemy',
    name: 'Alchemy RPC',
    role: {
      en: 'Node Infrastructure',
      fr: 'Infrastructure Nœuds',
      de: 'Node-Infrastruktur',
    },
  },
  {
    id: 'openzeppelin',
    name: 'OpenZeppelin',
    role: {
      en: 'Smart Contract Security',
      fr: 'Sécurité Contrats',
      de: 'Contract-Sicherheit',
    },
  },
  {
    id: 'metamask',
    name: 'MetaMask',
    role: {
      en: 'Wallet Custody',
      fr: 'Portefeuille Web3',
      de: 'Wallet-Verwahrung',
    },
  },
  {
    id: 'eip-712',
    name: 'EIP-712',
    role: {
      en: 'Typed Data Signing',
      fr: 'Signatures Typées',
      de: 'Typisierte Signaturen',
    },
  },
  {
    id: 'aes-256',
    name: 'AES-256',
    role: {
      en: 'Payload Encryption',
      fr: 'Chiffrement Fort',
      de: 'Datenverschlüsselung',
    },
  },
  {
    id: 'usdc',
    name: 'USDC',
    role: {
      en: 'Endowment Settlement',
      fr: 'Règlement Dotation',
      de: 'Endowment-Abrechnung',
    },
  },
];

function TechIcon({ id }: { id: string }) {
  switch (id) {
    case 'didit':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <circle cx="9.5" cy="11" r="2.2" />
          <path d="M6.5 16.5c.6-1.6 1.8-2.4 3-2.4s2.4.8 3 2.4" />
          <path d="M15 9.5h3M15 13h2.5" strokeLinecap="round" />
        </svg>
      );
    case 'arweave':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M9.2 15.5L12 8.2l2.8 7.3M10 13.5h4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'irys':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.5" />
          <path d="M12 3v6.5M20 7.5l-5.8 3.2M4 7.5l5.8 3.2" />
        </svg>
      );
    case 'filebase':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" />
          <path d="M5 6.5v5.5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6.5" />
          <path d="M5 12v5.5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V12" />
        </svg>
      );
    case 'pinata':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <path d="M12 3l6.5 6.5-6.5 11.5-6.5-11.5L12 3z" strokeLinejoin="round" />
          <path d="M5.5 9.5h13" />
          <path d="M12 3v18" />
        </svg>
      );
    case 'cloudflare-r2':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <path d="M6.5 17.5h11a4 4 0 0 0 .7-7.94A5.5 5.5 0 0 0 7.4 8.3 4.2 4.2 0 0 0 6.5 17.5z" strokeLinejoin="round" />
          <path d="M9 13.5h6" strokeLinecap="round" />
        </svg>
      );
    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <path d="M5.5 17.5L8 4.5l4.2 6.8L16.5 6l2 11.5L12 21l-6.5-3.5z" strokeLinejoin="round" />
          <path d="M5.5 17.5l6.7-6.2" strokeLinecap="round" />
        </svg>
      );
    case 'polygon':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <path d="M15.5 7.5L12 5.5l-3.5 2v4l3.5 2 3.5-2v-4z" strokeLinejoin="round" />
          <path d="M12 13.5l3.5 2v3l-3.5 2-3.5-2v-3" strokeLinejoin="round" />
        </svg>
      );
    case 'alchemy':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <path d="M9.5 4h5M10.5 4v5.2L6.2 17a2 2 0 0 0 1.75 3h8.1a2 2 0 0 0 1.75-3l-4.3-7.8V4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.5 15.5h7" strokeLinecap="round" />
        </svg>
      );
    case 'openzeppelin':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <path d="M12 3l7 3v5.5c0 4.5-3 8.1-7 9.5-4-1.4-7-5-7-9.5V6l7-3z" strokeLinejoin="round" />
          <path d="M9.5 9.5h5l-5 5h5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'metamask':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <path d="M4.5 5.5l4.8 3.6h5.4l4.8-3.6L18 14l-6 5.5L6 14 4.5 5.5z" strokeLinejoin="round" />
          <path d="M9 12.5l1.5 1.5M15 12.5l-1.5 1.5" strokeLinecap="round" />
        </svg>
      );
    case 'eip-712':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <path d="M7 4h7l4 4v11a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 19V5.5A1.5 1.5 0 0 1 7 4z" strokeLinejoin="round" />
          <path d="M9 13l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'aes-256':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
          <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
          <circle cx="12" cy="15.2" r="1.2" />
        </svg>
      );
    case 'usdc':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 6.5v11M14.5 9.2c0-1-1.1-1.7-2.5-1.7s-2.5.7-2.5 1.7c0 2.3 5 1.4 5 4.1 0 1-1.1 1.7-2.5 1.7s-2.5-.7-2.5-1.7" strokeLinecap="round" />
        </svg>
      );
  }
}

interface TechStackSliderProps {
  language: Language;
  title: string;
  subtitle: string;
  prevLabel: string;
  nextLabel: string;
}

export function TechStackSlider({
  language,
  title,
  subtitle,
  prevLabel,
  nextLabel,
}: TechStackSliderProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches || isPaused) {
      return;
    }

    const intervalId = window.setInterval(() => {
      const container = trackRef.current;
      if (!container) return;
      const maxScrollLeft = container.scrollWidth - container.clientWidth;
      if (maxScrollLeft <= 0) return;

      if (container.scrollLeft >= maxScrollLeft - 4) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: 240, behavior: 'smooth' });
      }
    }, 3200);

    return () => window.clearInterval(intervalId);
  }, [isPaused]);

  function scrollTrack(direction: 'prev' | 'next') {
    const container = trackRef.current;
    if (!container) return;
    const step = Math.min(480, Math.max(240, container.clientWidth * 0.6));
    if (direction === 'prev') {
      if (container.scrollLeft <= 4) {
        container.scrollTo({ left: container.scrollWidth, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: -step, behavior: 'smooth' });
      }
    } else {
      const maxScrollLeft = container.scrollWidth - container.clientWidth;
      if (container.scrollLeft >= maxScrollLeft - 4) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: step, behavior: 'smooth' });
      }
    }
  }

  return (
    <div
      className="mt-12 pt-10 border-t border-slate-200"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-[#0F172A]">{title}</h3>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollTrack('prev')}
            aria-label={prevLabel}
            className="inline-flex items-center justify-center w-10 h-10 bg-white border border-slate-200 rounded-lg text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack('next')}
            aria-label={nextLabel}
            className="inline-flex items-center justify-center w-10 h-10 bg-white border border-slate-200 rounded-lg text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        role="region"
        aria-label={title}
        tabIndex={0}
        className="mt-6 flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth"
      >
        {TECH_STACK.map((item) => (
          <div
            key={item.id}
            className="snap-start shrink-0 w-[196px] bg-white border border-slate-200 rounded-xl p-4 flex items-start gap-3.5"
          >
            <div className="w-10 h-10 rounded-lg bg-[#F8FAFC] border border-slate-200 flex items-center justify-center text-[#1E40AF] shrink-0">
              <TechIcon id={item.id} />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[#0F172A] truncate">{item.name}</div>
              <div className="mt-0.5 text-xs text-slate-500 truncate">{item.role[language]}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
