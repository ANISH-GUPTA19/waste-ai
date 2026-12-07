import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Bot,
  Camera,
  GraduationCap,
  Home,
  Info,
  LayoutDashboard,
  Leaf,
  Menu,
  Settings,
  X,
} from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { useWasteWiseStore } from '../../hooks/useWasteWiseStore';
import { WasteAssistantDrawer } from '../assistant/WasteAssistantDrawer';

export interface NavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const SIDEBAR_NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Overview', icon: Home },
  { to: '/scanner', label: 'AI Waste Scanner', icon: Camera },
  { to: '/disposal-guide', label: 'Disposal Guide', icon: BookOpen },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/eco-points', label: 'Eco Points', icon: Award },
  { to: '/learning-center', label: 'Learning Center', icon: GraduationCap },
  { to: '/about', label: 'About', icon: Info },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const { totalEcoPoints, data } = useWasteWiseStore();
  const location = useLocation();

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const currentTitle =
    SIDEBAR_NAV_ITEMS.find((item) =>
      item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to)
    )?.label ?? 'WasteWise AI';

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav aria-label="Main navigation" className="space-y-1 px-3 py-4">
      {SIDEBAR_NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                isActive
                  ? 'bg-[#166534] text-white shadow-sm'
                  : 'text-[#172B22] hover:bg-[#F0FDF4] hover:text-[#166534]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#22C55E]' : 'text-[#64748B]'}`}
                />
                <span>{item.label}</span>
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-[#F0FDF4] text-[#172B22]">
      {/* Desktop Left Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-[#E2E8F0] bg-white lg:flex">
        <div className="flex h-16 items-center gap-3 border-b border-[#E2E8F0] px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#166534] text-[#22C55E] shadow-sm">
            <Leaf className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <span className="block text-base font-bold tracking-tight text-[#14532D]">
              WasteWise AI
            </span>
            <span className="block text-[11px] font-medium text-[#64748B]">
              Scan Smart. Waste Less.
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">{renderNavLinks()}</div>

        {/* Sidebar Summary Footer */}
        <div className="border-t border-[#E2E8F0] p-4">
          <div className="rounded-xl bg-[#F0FDF4] p-3.5">
            <p className="text-xs font-semibold text-[#14532D]">Local Activity Summary</p>
            <div className="mt-2 flex items-center justify-between text-xs text-[#64748B]">
              <span>Saved Scans</span>
              <span className="font-semibold text-[#172B22]">{data.scans.length}</span>
            </div>
            <div className="mt-1 flex items-center justify-between text-xs text-[#64748B]">
              <span>Eco Points</span>
              <span className="font-semibold text-[#166534]">{totalEcoPoints} pts</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col bg-white shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-[#E2E8F0] px-5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#166534] text-[#22C55E]">
                  <Leaf className="h-4 w-4" />
                </div>
                <span className="font-bold text-[#14532D]">WasteWise AI</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              {renderNavLinks(() => setMobileMenuOpen(false))}
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#E2E8F0] bg-white/90 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-xl border border-[#E2E8F0] p-2 text-[#172B22] hover:bg-[#F0FDF4] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-base font-bold text-[#14532D] sm:text-lg">{currentTitle}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setAssistantOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F0FDF4] px-3 py-2 text-xs font-semibold text-[#166534] transition hover:border-[#22C55E] sm:px-3.5 sm:text-sm"
            >
              <Bot className="h-4 w-4 text-[#166534]" aria-hidden="true" />
              <span className="hidden sm:inline">WasteWise Assistant</span>
              <span className="sm:hidden">Ask</span>
            </button>

            <NavLink
              to="/scanner"
              className="btn-primary px-3.5 py-2 text-xs sm:px-4 sm:text-sm"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              <span>Scan Waste</span>
            </NavLink>
          </div>
        </header>

        {/* Page Container */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>

      {/* Floating Assistant Drawer */}
      <WasteAssistantDrawer open={assistantOpen} onClose={() => setAssistantOpen(false)} />
    </div>
  );
};
