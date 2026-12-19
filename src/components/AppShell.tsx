import type { ReactNode } from 'react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/catalog';
import type { ScreenId } from '../types';
import { Icon } from './Icon';
import { SafeImage } from './SafeImage';
import { Toast } from './Toast';

interface NavItem {
  id: ScreenId;
  label: string;
  icon: string;
  matchScreens: ScreenId[];
}

const BOTTOM_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: 'home', matchScreens: ['home'] },
  {
    id: 'nursing',
    label: 'Services',
    icon: 'grid_view',
    matchScreens: ['nursing', 'diagnostics', 'equipment'],
  },
  { id: 'records', label: 'Records', icon: 'folder_shared', matchScreens: ['records'] },
  { id: 'insurance', label: 'Insurance', icon: 'verified_user', matchScreens: ['insurance'] },
  { id: 'profile', label: 'Profile', icon: 'person', matchScreens: ['profile'] },
];

const DESKTOP_CARE_LINKS: { id: ScreenId; label: string; icon: string; tone: string }[] = [
  { id: 'pharmacy', label: 'Pharmacy Cart', icon: 'medication', tone: 'text-primary' },
  { id: 'diagnostics', label: 'Lab Tests', icon: 'biotech', tone: 'text-secondary' },
  { id: 'symptom-checker', label: 'AI Symptom Triage', icon: 'auto_awesome', tone: 'text-tertiary' },
  { id: 'nursing', label: 'Home Nursing', icon: 'medical_services', tone: 'text-secondary' },
  { id: 'equipment', label: 'Medical Equipment', icon: 'accessible', tone: 'text-primary' },
];

interface AppShellProps {
  children: ReactNode;
  showBottomNav?: boolean;
}

export function AppShell({ children, showBottomNav = true }: AppShellProps) {
  const { screen, navigate, cartCount, unreadCount, location } = useApp();

  return (
    <div className="min-h-screen bg-surface text-on-surface flex">
      <Toast />

      {/* Desktop Left Navigation Rail — mirrors Stitch palette & 5-tab IA */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 sticky top-0 h-screen bg-surface-deep border-r border-outline px-4 pt-12 pb-5 gap-6">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center gap-3 text-left px-2 group"
        >
          <SafeImage
            src={IMAGES.logo}
            alt="ArogyaPulse Logo"
            fallbackIcon="stethoscope"
            className="w-10 h-10 rounded-full object-cover border border-primary shrink-0 shadow-[0_0_12px_rgba(0,245,212,0.28)]"
          />
          <div className="min-w-0">
            <span className="block font-headline text-title-lg text-on-surface tracking-tight truncate">
              ArogyaPulse
            </span>
            <span className="block font-label text-label-sm text-primary truncate">{location}</span>
          </div>
        </button>

        <nav aria-label="Main Navigation" className="flex flex-col gap-1">
          <span className="px-3 pb-1 font-label text-label-sm text-on-surface-variant">
            Explore
          </span>
          {BOTTOM_NAV_ITEMS.map((item) => {
            const active = item.matchScreens.includes(screen);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-label text-label-lg transition-colors duration-150 ${
                  active
                    ? 'bg-surface-container border border-primary/70 text-primary shadow-[0_0_14px_rgba(0,245,212,0.16)]'
                    : 'border border-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
                }`}
              >
                <Icon name={item.icon} filled={active} className="text-[20px] shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <nav aria-label="Care Services" className="flex flex-col gap-1 border-t border-outline pt-4">
          <span className="px-3 pb-1 font-label text-label-sm text-on-surface-variant">
            Care Services
          </span>
          {DESKTOP_CARE_LINKS.map((item) => {
            const active = screen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg font-body text-body-md transition-colors duration-150 ${
                  active
                    ? 'bg-surface-container text-on-surface border border-outline-variant'
                    : 'border border-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon name={item.icon} className={`text-[18px] shrink-0 ${item.tone}`} />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.id === 'pharmacy' && cartCount > 0 && (
                  <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm tabular-nums">
                    {cartCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto rounded-xl bg-error-container/60 border border-error/50 p-3 flex items-center gap-2.5">
          <Icon name="emergency" className="text-error text-[20px] shrink-0" />
          <div className="min-w-0">
            <span className="block font-label text-label-sm text-on-error-container">
              Emergency Help
            </span>
            <span className="block font-mono text-mono-md text-on-surface tabular-nums">
              Call 108 / 112
            </span>
          </div>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={() => navigate('home')}
            className="text-left text-label-sm font-label text-on-surface-variant hover:text-primary px-1 flex items-center gap-1.5"
          >
            <Icon name="notifications" className="text-[16px] text-error" />
            <span>
              {unreadCount} unread alert{unreadCount === 1 ? '' : 's'}
            </span>
          </button>
        )}
      </aside>

      {/* Main Content Canvas */}
      <div className="flex-1 min-w-0 flex flex-col pt-10 lg:pt-12">
        <div className="w-full max-w-[430px] lg:max-w-[960px] mx-auto flex-1 flex flex-col relative">
          {children}
        </div>
      </div>

      {/* Mobile Floating Dark Glass 5-Tab Bottom Navigation Bar */}
      {showBottomNav && (
        <nav
          aria-label="Primary Navigation"
          className="lg:hidden fixed bottom-3 left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-[398px] z-40 bg-surface-container/90 backdrop-blur-md border border-outline-variant rounded-xl px-2 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.6)]"
        >
          <ul className="grid grid-cols-5 items-center">
            {BOTTOM_NAV_ITEMS.map((item) => {
              const active = item.matchScreens.includes(screen);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => navigate(item.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`w-full flex flex-col items-center gap-0.5 py-1 transition-colors duration-120 ${
                      active ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <Icon
                      name={item.icon}
                      filled={active}
                      className={`text-[22px] ${
                        active ? 'drop-shadow-[0_0_8px_rgba(0,245,212,0.6)]' : ''
                      }`}
                    />
                    <span className="font-label text-label-sm">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}
