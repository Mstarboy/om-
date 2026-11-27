import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  LayoutDashboard,
  Compass,
  CalendarDays,
  Bookmark,
  PlusCircle,
  ShieldCheck,
  Search,
  Bell,
  Sun,
  Moon,
  Menu,
  X,
  ChevronRight,
  Settings,
  LogOut,
  LogIn,
  RefreshCw,
  UserCog,
  Check,
  RotateCcw,
} from 'lucide-react';
import { useCampus } from '../services/campusStore';
import { MEDIA_ASSETS } from '../data/seedData';
import { NavRoute } from '../types/campus';
import { MediaImage } from './MediaImage';
import { CommandPalette } from './CommandPalette';
import { ProfileModal } from './ProfileModal';

interface NavItemConfig {
  id: NavRoute;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  group: 'main' | 'community';
}

const NAV_ITEMS: NavItemConfig[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, group: 'main' },
  { id: 'explore', label: 'Explore Services', icon: Compass, group: 'main' },
  { id: 'events', label: 'Events & Notices', icon: CalendarDays, group: 'main' },
  { id: 'saved', label: 'Saved Services', icon: Bookmark, group: 'main' },
  { id: 'submit', label: 'List a Service', icon: PlusCircle, group: 'community' },
  { id: 'admin', label: 'Admin Operations', icon: ShieldCheck, group: 'community' },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'CC';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    route,
    navigate,
    selectedListingId,
    listings,
    pendingListings,
    savedIds,
    user,
    theme,
    toggleTheme,
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    switchRole,
    signOut,
    signInDemo,
    refreshData,
    resetDemoData,
    isLoading,
  } = useCampus();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setNotifOpen(false);
        setAccountMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Outside click handler for dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotifOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedListing = selectedListingId
    ? listings.find((l) => l.listing_id === selectedListingId)
    : null;

  const getBreadcrumbs = () => {
    switch (route) {
      case 'dashboard':
        return [{ label: 'CampusConnect' }, { label: 'Dashboard' }];
      case 'explore':
        return [{ label: 'CampusConnect', route: 'dashboard' as NavRoute }, { label: 'Explore Services' }];
      case 'listing-detail':
        return [
          { label: 'Explore Services', route: 'explore' as NavRoute },
          { label: selectedListing?.business_name || 'Service Detail' },
        ];
      case 'events':
        return [{ label: 'CampusConnect', route: 'dashboard' as NavRoute }, { label: 'Events & Notices' }];
      case 'saved':
        return [{ label: 'CampusConnect', route: 'dashboard' as NavRoute }, { label: 'Saved Services' }];
      case 'submit':
        return [{ label: 'CampusConnect', route: 'dashboard' as NavRoute }, { label: 'List a Service' }];
      case 'admin':
        return [{ label: 'CampusConnect', route: 'dashboard' as NavRoute }, { label: 'Admin Operations' }];
    }
  };

  const breadcrumbs = getBreadcrumbs();

  const handleNavClick = (target: NavRoute) => {
    navigate(target);
    setMobileMenuOpen(false);
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-[#0B1528] text-slate-100 select-none">
      {/* Brand Header */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-white/[0.08] shrink-0">
        <button
          type="button"
          onClick={() => handleNavClick('dashboard')}
          className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-lg"
        >
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-sm shadow-blue-950/50 shrink-0">
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 3L3 8l9 5 9-5-9-5z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3 13l9 5 9-5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3 18l9 5 9-5" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
            </svg>
          </span>
          <span className="font-display text-[17px] font-bold tracking-tight text-white whitespace-nowrap">
            CampusConnect
          </span>
        </button>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Close navigation menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6" aria-label="Main navigation">
        <div>
          <p className="px-3 mb-2 text-[11px] font-medium text-slate-400 tracking-wide">
            Campus Workspace
          </p>
          <ul className="space-y-1">
            {NAV_ITEMS.filter((i) => i.group === 'main').map((item) => {
              const Icon = item.icon;
              const isActive =
                route === item.id || (route === 'listing-detail' && item.id === 'explore');
              const count = item.id === 'saved' ? savedIds.length : undefined;

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 whitespace-nowrap ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-sm shadow-blue-950/40'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {typeof count === 'number' && count > 0 && (
                      <span
                        className={`text-xs font-mono tabular-nums ${
                          isActive ? 'text-blue-100' : 'text-slate-400'
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <p className="px-3 mb-2 text-[11px] font-medium text-slate-400 tracking-wide">
            Directory &amp; Operations
          </p>
          <ul className="space-y-1">
            {NAV_ITEMS.filter((i) => i.group === 'community').map((item) => {
              const Icon = item.icon;
              const isActive = route === item.id;
              const count = item.id === 'admin' ? pendingListings.length : undefined;

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 whitespace-nowrap ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-sm shadow-blue-950/40'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {typeof count === 'number' && count > 0 && (
                      <span
                        className={`text-xs font-mono tabular-nums ${
                          isActive ? 'text-blue-100' : 'text-amber-300'
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Bottom University & Account Footer */}
      <div className="p-3 border-t border-white/[0.08] space-y-2 shrink-0">
        {user.signedIn ? (
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setProfileModalOpen(true);
            }}
            className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] transition-colors text-left"
          >
            <MediaImage
              src={MEDIA_ASSETS.studentAvatar}
              alt={user.name}
              className="w-9 h-9 rounded-full object-cover shrink-0 border border-white/15"
              fallbackLabel={getInitials(user.name)}
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white truncate">{user.name}</p>
              <p className="text-xs text-slate-400 truncate">
                {user.role === 'admin' ? 'Campus Admin' : 'DGU Student'} · {user.semester}
              </p>
            </div>
            <Settings className="w-4 h-4 text-slate-400 shrink-0" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => signInDemo('student')}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors whitespace-nowrap"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign in to DGU Account</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-[260px] shrink-0 fixed inset-y-0 left-0 z-30 border-r border-slate-800/80">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[272px] max-w-[85vw] h-full z-10 shadow-2xl"
            >
              {renderSidebarContent()}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-[260px]">
        {/* Top Bar (h-16, sticky, well within 15% mobile cap) */}
        <header className="sticky top-0 z-20 h-16 bg-white/85 dark:bg-[#0F172A]/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Mobile Trigger + Breadcrumbs */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm min-w-0">
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <React.Fragment key={`${crumb.label}-${idx}`}>
                    {idx > 0 && (
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    )}
                    {crumb.route && !isLast ? (
                      <button
                        type="button"
                        onClick={() => navigate(crumb.route!)}
                        className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        {crumb.label}
                      </button>
                    ) : (
                      <span
                        className={`truncate ${
                          isLast
                            ? 'font-display font-semibold text-slate-900 dark:text-white'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {crumb.label}
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </nav>
          </div>

          {/* Right: Quick Search, Sync, Theme, Notifications, Account */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="flex items-center gap-2.5 h-9 px-3 rounded-lg bg-slate-100/90 dark:bg-slate-800/80 hover:bg-slate-200/75 dark:hover:bg-slate-800 border border-slate-200/70 dark:border-slate-700/80 text-slate-500 dark:text-slate-400 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
              aria-label="Search CampusConnect"
            >
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden sm:inline">Search services, events…</span>
              <kbd className="hidden md:inline-block font-mono text-[10px] text-slate-400 dark:text-slate-500 pl-2">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={refreshData}
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Sync campus directory"
              title="Sync latest updates"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Notifications Dropdown */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((o) => !o);
                  setAccountMenuOpen(false);
                }}
                className="relative inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Open notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-blue-600 text-white text-[10px] font-mono font-semibold flex items-center justify-center tabular-nums">
                    {unreadCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.14 }}
                    className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-900/10 dark:shadow-black/40 overflow-hidden z-40"
                  >
                    <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <span className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                        Notifications
                      </span>
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          onClick={markAllNotificationsRead}
                          className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
                        >
                          Mark all read
                        </button>
                      )}
                    </div>

                    <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80">
                      {notifications.length === 0 ? (
                        <div className="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
                          You are all caught up.
                        </div>
                      ) : (
                        notifications.map((n) => (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => {
                              markNotificationRead(n.id);
                              setNotifOpen(false);
                              if (n.route) {
                                navigate(n.route, n.targetId ? { listingId: n.targetId } : undefined);
                              }
                            }}
                            className={`w-full text-left px-4 py-3.5 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60 ${
                              !n.read ? 'bg-blue-50/40 dark:bg-blue-950/20' : ''
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p
                                className={`text-sm leading-snug ${
                                  !n.read
                                    ? 'font-semibold text-slate-900 dark:text-white'
                                    : 'font-medium text-slate-700 dark:text-slate-300'
                                }`}
                              >
                                {n.title}
                              </p>
                              <span className="text-[11px] font-mono text-slate-400 shrink-0 tabular-nums">
                                {n.timestamp}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                              {n.body}
                            </p>
                          </button>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Account Dropdown */}
            <div className="relative" ref={accountRef}>
              <button
                type="button"
                onClick={() => {
                  setAccountMenuOpen((o) => !o);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
                aria-label="Account menu"
              >
                <MediaImage
                  src={MEDIA_ASSETS.studentAvatar}
                  alt={user.name}
                  className="w-7 h-7 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                  fallbackLabel={getInitials(user.name)}
                />
                <span className="hidden md:inline text-sm font-medium text-slate-700 dark:text-slate-200 max-w-[180px] truncate">
                  {user.signedIn ? user.name : 'Guest'}
                </span>
              </button>

              <AnimatePresence>
                {accountMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.14 }}
                    className="absolute right-0 mt-2 w-64 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-900/10 dark:shadow-black/40 overflow-hidden z-40"
                  >
                    <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                        {user.signedIn ? user.name : 'Guest Visitor'}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {user.signedIn ? user.email : 'Sign in to personalize CampusConnect'}
                      </p>
                    </div>

                    <div className="p-1.5 space-y-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          setAccountMenuOpen(false);
                          setProfileModalOpen(true);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <Settings className="w-4 h-4 text-slate-400" />
                        <span>Profile &amp; Preferences</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          switchRole(user.role === 'admin' ? 'student' : 'admin');
                          setAccountMenuOpen(false);
                        }}
                        className="w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <span className="flex items-center gap-2.5">
                          <UserCog className="w-4 h-4 text-slate-400" />
                          <span>{user.role === 'admin' ? 'Switch to Student' : 'Switch to Admin'}</span>
                        </span>
                        {user.role === 'admin' && <Check className="w-3.5 h-3.5 text-blue-600" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          resetDemoData();
                          setAccountMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <RotateCcw className="w-4 h-4 text-slate-400" />
                        <span>Reset Sample Data</span>
                      </button>
                    </div>

                    <div className="p-1.5 border-t border-slate-100 dark:border-slate-800">
                      {user.signedIn ? (
                        <button
                          type="button"
                          onClick={() => {
                            signOut();
                            setAccountMenuOpen(false);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign out</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            signInDemo('student');
                            setAccountMenuOpen(false);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-colors"
                        >
                          <LogIn className="w-4 h-4" />
                          <span>Sign in as DGU Student</span>
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>

        {/* Clean Minimal Footer */}
        <footer className="mt-auto border-t border-slate-200/70 dark:border-slate-800/80 px-4 sm:px-6 lg:px-8 py-5">
          <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <p>CampusConnect · Built for DGU students, by the campus community.</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => navigate('explore')}
                className="hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Directory
              </button>
              <button
                type="button"
                onClick={() => navigate('events')}
                className="hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Events
              </button>
              <button
                type="button"
                onClick={() => navigate('submit')}
                className="hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                List a service
              </button>
              <button
                type="button"
                onClick={() => navigate('admin')}
                className="hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Operations
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Modals */}
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
      <ProfileModal open={profileModalOpen} onClose={() => setProfileModalOpen(false)} />
    </div>
  );
}
