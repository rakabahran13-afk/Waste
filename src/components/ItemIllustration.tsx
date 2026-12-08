import React from 'react';
import { WasteItem } from '../data/wasteItems';

interface ItemIllustrationProps {
  kind: WasteItem['illustrationKey'];
  prepped?: boolean;
  className?: string;
}

export const ItemIllustration: React.FC<ItemIllustrationProps> = ({
  kind,
  prepped = false,
  className = 'w-20 h-20',
}) => {
  switch (kind) {
    case 'soda_can':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect x="24" y="14" width="32" height="52" rx="6" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2.5" />
          <ellipse cx="40" cy="14" rx="16" ry="4" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2" />
          <rect x="24" y="28" width="32" height="18" fill="#0284C7" />
          <path d="M35 37 L40 31 L45 37 L40 43 Z" fill="#F8FAFC" />
          <rect x="34" y="12" width="12" height="3" rx="1.5" fill="#64748B" />
        </svg>
      );

    case 'half_can':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect x="24" y="14" width="32" height="52" rx="6" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2.5" />
          <ellipse cx="40" cy="14" rx="16" ry="4" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2" />
          <rect x="24" y="28" width="32" height="18" fill={prepped ? '#0284C7' : '#D97706'} />
          {!prepped && (
            <>
              <path d="M29 15 Q26 24 30 30" stroke="#F59E0B" strokeWidth="3" fill="none" strokeLinecap="round" />
              <circle cx="30" cy="34" r="2.5" fill="#F59E0B" />
            </>
          )}
          <path d="M35 37 L40 31 L45 37 L40 43 Z" fill="#F8FAFC" />
        </svg>
      );

    case 'pet_bottle':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect x="34" y="8" width="12" height="7" rx="2" fill="#0284C7" stroke="#1E293B" strokeWidth="2" />
          <path d="M34 15 L26 27 V64 C26 67 29 70 32 70 H48 C51 70 54 67 54 64 V27 L46 15 Z" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="26" y="34" width="28" height="14" fill="#38BDF8" opacity="0.7" />
          <line x1="28" y1="54" x2="52" y2="54" stroke="#7DD3FC" strokeWidth="2" />
        </svg>
      );

    case 'milk_jug':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect x="30" y="9" width="14" height="6" rx="2" fill="#DC2626" stroke="#1E293B" strokeWidth="2" />
          <path d="M30 15 L20 28 V65 C20 68 23 70 26 70 H54 C57 70 60 68 60 65 V26 L44 15 Z" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="44" y="29" width="9" height="16" rx="4" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2" />
          <rect x="24" y="49" width="18" height="10" rx="2" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
        </svg>
      );

    case 'glass_bottle':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect x="35" y="8" width="10" height="7" rx="1.5" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
          <path d="M35 15 V26 L26 36 V65 C26 68 29 70 32 70 H48 C51 70 54 68 54 65 V36 L45 26 V15 Z" fill="#CCFBF1" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="28" y="42" width="24" height="16" rx="2" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
          <line x1="33" y1="50" x2="47" y2="50" stroke="#0F766E" strokeWidth="2" />
        </svg>
      );

    case 'pb_jar':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect x="25" y="13" width="30" height="8" rx="2" fill="#0284C7" stroke="#1E293B" strokeWidth="2" />
          <rect x="22" y="21" width="36" height="47" rx="6" fill={prepped ? '#E0F2FE' : '#FDE68A'} stroke="#1E293B" strokeWidth="2.5" />
          {!prepped && (
            <>
              <path d="M24 30 Q34 38 44 31 T56 36 V62 C56 65 54 66 51 66 H29 C26 66 24 64 24 62 Z" fill="#B45309" opacity="0.85" />
              <rect x="28" y="37" width="24" height="14" rx="2" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.5" />
            </>
          )}
          {prepped && (
            <path d="M30 40 L37 47 L51 33" stroke="#0284C7" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          )}
        </svg>
      );

    case 'cardboard_box':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <polygon points="14,30 40,18 66,30 40,42" fill="#E6C29F" stroke="#1E293B" strokeWidth="2.2" />
          <polygon points="14,30 40,42 40,66 14,54" fill="#D4A373" stroke="#1E293B" strokeWidth="2.2" />
          <polygon points="66,30 40,42 40,66 66,54" fill="#BC8A5F" stroke="#1E293B" strokeWidth="2.2" />
          <line x1="27" y1="24" x2="53" y2="36" stroke="#1E293B" strokeWidth="2" />
        </svg>
      );

    case 'pizza_box':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <polygon points="10,36 44,22 70,36 36,50" fill="#E6C29F" stroke="#1E293B" strokeWidth="2.2" />
          <polygon points="10,36 36,50 36,58 10,44" fill="#BC8A5F" stroke="#1E293B" strokeWidth="2.2" />
          <polygon points="70,36 36,50 36,58 70,44" fill="#A47148" stroke="#1E293B" strokeWidth="2.2" />
          <ellipse cx="42" cy="36" rx="11" ry="6" fill="#D97706" opacity="0.55" />
          <circle cx="36" cy="33" r="3" fill="#B45309" opacity="0.6" />
        </svg>
      );

    case 'apple_core':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M40 16 C40 12 44 10 46 11" stroke="#78350F" strokeWidth="3" fill="none" strokeLinecap="round" />
          <ellipse cx="47" cy="14" rx="5" ry="3" fill="#10B981" stroke="#1E293B" strokeWidth="1.5" />
          <path d="M26 22 C31 18 49 18 54 22 C45 30 45 48 54 56 C48 62 32 62 26 56 C35 48 35 30 26 22 Z" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M26 22 C32 18 48 18 54 22" stroke="#DC2626" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M26 56 C32 62 48 62 54 56" stroke="#DC2626" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="38" cy="37" r="2" fill="#451A03" />
          <circle cx="43" cy="41" r="2" fill="#451A03" />
        </svg>
      );

    case 'banana_peel':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect x="37" y="14" width="6" height="8" rx="2" fill="#78350F" stroke="#1E293B" strokeWidth="2" />
          <path d="M38 22 C24 30 16 48 18 58 C24 54 32 45 38 35 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2.2" />
          <path d="M42 22 C56 30 64 48 62 58 C56 54 48 45 42 35 Z" fill="#FDE047" stroke="#1E293B" strokeWidth="2.2" />
          <path d="M37 22 C35 38 36 56 40 62 C44 56 45 38 43 22 Z" fill="#FEF08A" stroke="#1E293B" strokeWidth="2.2" />
        </svg>
      );

    case 'coffee_grounds':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M18 28 L30 62 H50 L62 28 Z" fill="#F5E6D3" stroke="#1E293B" strokeWidth="2.4" />
          <ellipse cx="40" cy="28" rx="22" ry="6" fill="#78350F" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="35" cy="28" r="2" fill="#451A03" />
          <circle cx="44" cy="29" r="2.2" fill="#451A03" />
          <circle cx="39" cy="26" r="1.8" fill="#451A03" />
        </svg>
      );

    case 'chip_bag':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M22 14 H58 L54 22 V58 L58 66 H22 L26 58 V22 Z" fill="#EF4444" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="26" y="25" width="28" height="22" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.5" />
          <circle cx="40" cy="36" r="7" fill="#F59E0B" />
          <line x1="22" y1="18" x2="58" y2="18" stroke="#1E293B" strokeWidth="1.8" />
          <line x1="22" y1="62" x2="58" y2="62" stroke="#1E293B" strokeWidth="1.8" />
        </svg>
      );

    case 'styrofoam':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect x="16" y="34" width="48" height="26" rx="5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M16 36 L22 22 H58 L64 36 Z" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.4" />
          <line x1="16" y1="45" x2="64" y2="45" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="34" y="32" width="12" height="5" rx="2" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.5" />
        </svg>
      );

    case 'receipt':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M24 12 H56 V66 L50 61 L44 66 L38 61 L32 66 L24 61 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <line x1="30" y1="22" x2="50" y2="22" stroke="#475569" strokeWidth="2.5" />
          <line x1="30" y1="31" x2="46" y2="31" stroke="#94A3B8" strokeWidth="2" />
          <line x1="30" y1="39" x2="50" y2="39" stroke="#94A3B8" strokeWidth="2" />
          <line x1="30" y1="47" x2="43" y2="47" stroke="#94A3B8" strokeWidth="2" />
          <line x1="30" y1="54" x2="50" y2="54" stroke="#1E293B" strokeWidth="2.5" />
        </svg>
      );

    case 'coffee_cup':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M23 24 H57 L52 66 H28 Z" fill="#F5F5F4" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M25 36 H55 L53 53 H27 Z" fill="#D6B892" stroke="#1E293B" strokeWidth="1.8" />
          <path d="M20 20 H60 V25 H20 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="28" y="14" width="24" height="6" rx="2" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2" />
        </svg>
      );

    case 'black_plastic':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <polygon points="14,34 66,34 60,58 20,58" fill="#1E293B" stroke="#0F172A" strokeWidth="2.4" />
          <rect x="12" y="28" width="56" height="7" rx="3" fill="#334155" stroke="#0F172A" strokeWidth="2.2" />
          <line x1="40" y1="35" x2="40" y2="56" stroke="#475569" strokeWidth="2" />
        </svg>
      );

    case 'plastic_bag':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M28 16 C28 10 34 10 34 16 V26 H46 V16 C46 10 52 10 52 16 V26 L60 34 L57 65 H23 L20 34 L28 26 Z" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M28 42 Q40 48 52 42" stroke="#94A3B8" strokeWidth="2" fill="none" />
          <path d="M26 52 Q38 56 54 50" stroke="#94A3B8" strokeWidth="2" fill="none" />
        </svg>
      );

    case 'ceramic_mug':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M22 24 H52 V58 C52 63 48 66 43 66 H31 C26 66 22 63 22 58 Z" fill="#FDE68A" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M52 30 H58 C62 30 64 34 64 40 C64 46 62 50 58 50 H52" fill="none" stroke="#1E293B" strokeWidth="3" />
          <path d="M30 24 L36 38 L31 48 L39 58" stroke="#92400E" strokeWidth="2.2" fill="none" />
        </svg>
      );

    case 'power_bank':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect x="22" y="15" width="36" height="50" rx="6" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="27" y="21" width="26" height="32" rx="3" fill="#1E293B" />
          <path d="M42 26 L34 38 H41 L38 48 L47 35 H40 Z" fill="#F59E0B" />
          <circle cx="33" cy="59" r="2" fill="#EF4444" />
          <circle cx="40" cy="59" r="2" fill="#F59E0B" />
          <circle cx="47" cy="59" r="2" fill="#64748B" />
        </svg>
      );

    case 'smartphone':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect x="24" y="10" width="32" height="60" rx="5" fill="#1E293B" stroke="#0F172A" strokeWidth="2.4" />
          <rect x="27" y="16" width="26" height="46" rx="2" fill="#38BDF8" opacity="0.85" />
          <path d="M29 22 L42 36 L34 48 L50 58" stroke="#FFFFFF" strokeWidth="2.2" fill="none" />
          <circle cx="40" cy="65" r="2" fill="#94A3B8" />
        </svg>
      );

    case 'cfl_bulb':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M32 52 H48 L46 66 H34 Z" fill="#94A3B8" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="29" y="45" width="22" height="7" rx="2" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2" />
          <path d="M32 45 V24 C32 16 48 16 48 24 V45" fill="none" stroke="#F8FAFC" strokeWidth="7" strokeLinecap="round" />
          <path d="M32 45 V24 C32 16 48 16 48 24 V45" fill="none" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="27" y1="30" x2="53" y2="27" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
          <line x1="27" y1="38" x2="53" y2="35" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'spray_can':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect x="35" y="11" width="10" height="7" rx="1.5" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2" />
          <path d="M27 25 C27 19 32 18 40 18 C48 18 53 19 53 25 V65 H27 Z" fill="#DC2626" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="27" y="34" width="26" height="18" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.5" />
          <path d="M40 37 L46 47 H34 Z" fill="#D97706" stroke="#1E293B" strokeWidth="1.5" />
        </svg>
      );

    case 'aluminum_foil':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {prepped ? (
            <>
              <circle cx="40" cy="40" r="20" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.5" />
              <path d="M27 35 L36 30 L44 38 L52 33" stroke="#64748B" strokeWidth="2" fill="none" />
              <path d="M29 48 L39 44 L49 50" stroke="#64748B" strokeWidth="2" fill="none" />
            </>
          ) : (
            <>
              <polygon points="14,32 38,20 66,30 56,58 20,56" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.4" />
              <ellipse cx="41" cy="40" rx="11" ry="7" fill="#F59E0B" opacity="0.85" />
              <circle cx="36" cy="39" r="3" fill="#B45309" />
            </>
          )}
        </svg>
      );

    case 'clothes_hanger':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M40 24 C40 17 47 16 47 21 C47 25 40 26 40 31" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <polygon points="40,31 12,54 68,54" fill="none" stroke="#475569" strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
  }
};
