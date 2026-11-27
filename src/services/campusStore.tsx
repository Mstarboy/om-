import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_ACTIVITIES,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_EVENTS,
  INITIAL_LISTINGS,
  INITIAL_NOTIFICATIONS,
  INITIAL_SAVED_IDS,
  INITIAL_USER,
} from '../data/seedData';
import {
  ActivityItem,
  Announcement,
  AnnouncementPriority,
  CampusEvent,
  Listing,
  ListingStatus,
  NavRoute,
  NotificationItem,
  ServiceCategory,
  ToastMessage,
  UserProfile,
  UserRole,
} from '../types/campus';

const STORAGE_KEY = 'campusconnect_dgu_state_v2';
const THEME_KEY = 'campusconnect_theme_v2';

interface PersistedState {
  listings: Listing[];
  events: CampusEvent[];
  announcements: Announcement[];
  activities: ActivityItem[];
  notifications: NotificationItem[];
  savedIds: string[];
  user: UserProfile;
}

export interface NewServiceInput {
  business_name: string;
  category: ServiceCategory;
  description: string;
  location: string;
  price_range: string;
  availability: string;
  phone?: string;
  whatsapp?: string;
  student_note?: string;
}

export interface NewAnnouncementInput {
  title: string;
  summary: string;
  details: string;
  category: AnnouncementPriority;
  department: string;
  pinned?: boolean;
}

interface CampusContextValue {
  listings: Listing[];
  approvedListings: Listing[];
  pendingListings: Listing[];
  events: CampusEvent[];
  announcements: Announcement[];
  activities: ActivityItem[];
  notifications: NotificationItem[];
  unreadCount: number;
  savedIds: string[];
  user: UserProfile;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  route: NavRoute;
  selectedListingId: string | null;
  exploreCategoryFilter: string;
  exploreSearchQuery: string;
  setExploreCategoryFilter: (cat: string) => void;
  setExploreSearchQuery: (q: string) => void;
  navigate: (route: NavRoute, options?: { listingId?: string; category?: string; search?: string }) => void;
  isLoading: boolean;
  error: string | null;
  refreshData: () => void;
  clearError: () => void;
  toggleBookmark: (listingId: string) => void;
  toggleRsvp: (eventId: string) => void;
  submitService: (input: NewServiceInput) => Promise<Listing>;
  updateListingStatus: (listingId: string, status: ListingStatus) => void;
  updateListingDetails: (listingId: string, patch: Partial<Listing>) => void;
  deleteListing: (listingId: string) => void;
  suggestListingEdit: (listingId: string, note: string) => void;
  addAnnouncement: (input: NewAnnouncementInput) => void;
  togglePinAnnouncement: (id: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  switchRole: (role: UserRole) => void;
  signOut: () => void;
  signInDemo: (role?: UserRole) => void;
  resetDemoData: () => void;
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const CampusContext = createContext<CampusContextValue | null>(null);

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        listings: INITIAL_LISTINGS,
        events: INITIAL_EVENTS,
        announcements: INITIAL_ANNOUNCEMENTS,
        activities: INITIAL_ACTIVITIES,
        notifications: INITIAL_NOTIFICATIONS,
        savedIds: INITIAL_SAVED_IDS,
        user: INITIAL_USER,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const parsedUser = parsed.user ? { ...INITIAL_USER, ...parsed.user } : INITIAL_USER;
    const isLegacyIdentity =
      parsedUser.name.trim().toLowerCase() === 'ananya sharma' ||
      parsedUser.email.trim().toLowerCase().includes('ananya.sharma');
    const migratedUser: UserProfile = isLegacyIdentity
      ? {
          ...parsedUser,
          name: INITIAL_USER.name,
          email: INITIAL_USER.email,
        }
      : parsedUser;

    return {
      listings: Array.isArray(parsed.listings) && parsed.listings.length > 0 ? parsed.listings : INITIAL_LISTINGS,
      events: Array.isArray(parsed.events) && parsed.events.length > 0 ? parsed.events : INITIAL_EVENTS,
      announcements:
        Array.isArray(parsed.announcements) && parsed.announcements.length > 0
          ? parsed.announcements
          : INITIAL_ANNOUNCEMENTS,
      activities: Array.isArray(parsed.activities) ? parsed.activities : INITIAL_ACTIVITIES,
      notifications: Array.isArray(parsed.notifications) ? parsed.notifications : INITIAL_NOTIFICATIONS,
      savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : INITIAL_SAVED_IDS,
      user: migratedUser,
    };
  } catch {
    return {
      listings: INITIAL_LISTINGS,
      events: INITIAL_EVENTS,
      announcements: INITIAL_ANNOUNCEMENTS,
      activities: INITIAL_ACTIVITIES,
      notifications: INITIAL_NOTIFICATIONS,
      savedIds: INITIAL_SAVED_IDS,
      user: INITIAL_USER,
    };
  }
}

export function CampusProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const stored = localStorage.getItem(THEME_KEY);
      if (stored === 'dark' || stored === 'light') return stored;
    } catch {
      // ignore storage failure
    }
    return 'light';
  });

  const [route, setRoute] = useState<NavRoute>('dashboard');
  const [selectedListingId, setSelectedListingId] = useState<string | null>(null);
  const [exploreCategoryFilter, setExploreCategoryFilter] = useState<string>('All services');
  const [exploreSearchQuery, setExploreSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Initial graceful hydration skeleton (fast, <= 280ms)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 240);
    return () => window.clearTimeout(timer);
  }, []);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Persist state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const pushActivity = useCallback(
    (action: string, target: string, type: ActivityItem['type']) => {
      const item: ActivityItem = {
        id: `act-${Date.now()}`,
        action,
        target,
        timestamp: 'Just now',
        type,
      };
      setState((prev) => ({
        ...prev,
        activities: [item, ...prev.activities].slice(0, 12),
      }));
    },
    []
  );

  const navigate = useCallback(
    (
      nextRoute: NavRoute,
      options?: { listingId?: string; category?: string; search?: string }
    ) => {
      if (options?.listingId !== undefined) {
        setSelectedListingId(options.listingId);
      }
      if (options?.category !== undefined) {
        setExploreCategoryFilter(options.category);
      }
      if (options?.search !== undefined) {
        setExploreSearchQuery(options.search);
      }
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const refreshData = useCallback(() => {
    setError(null);
    setIsLoading(true);
    window.setTimeout(() => {
      setIsLoading(false);
      addToast({
        title: 'Directory synced',
        description: 'Latest campus services, events, and notices are up to date.',
        tone: 'info',
      });
    }, 320);
  }, [addToast]);

  const clearError = useCallback(() => setError(null), []);

  const toggleBookmark = useCallback(
    (listingId: string) => {
      const target = state.listings.find((l) => l.listing_id === listingId);
      if (!target) return;

      setState((prev) => {
        const exists = prev.savedIds.includes(listingId);
        const savedIds = exists
          ? prev.savedIds.filter((id) => id !== listingId)
          : [listingId, ...prev.savedIds];
        return { ...prev, savedIds };
      });

      const wasSaved = state.savedIds.includes(listingId);
      if (wasSaved) {
        addToast({
          title: 'Removed from Saved',
          description: `${target.business_name} was removed from your shortcuts.`,
          tone: 'info',
        });
      } else {
        pushActivity('Saved to shortcuts', target.business_name, 'bookmark');
        addToast({
          title: 'Saved to shortcuts',
          description: `${target.business_name} is now pinned in Saved Services.`,
          tone: 'success',
        });
      }
    },
    [state.listings, state.savedIds, addToast, pushActivity]
  );

  const toggleRsvp = useCallback(
    (eventId: string) => {
      const target = state.events.find((e) => e.id === eventId);
      if (!target) return;

      const nextRsvp = !target.rsvped;
      setState((prev) => ({
        ...prev,
        events: prev.events.map((evt) =>
          evt.id === eventId
            ? {
                ...evt,
                rsvped: nextRsvp,
                attendees: Math.max(0, evt.attendees + (nextRsvp ? 1 : -1)),
              }
            : evt
        ),
      }));

      if (nextRsvp) {
        pushActivity('Confirmed RSVP', target.title, 'event');
        addToast({
          title: 'Seat reserved',
          description: `You are confirmed for ${target.title} (${target.dateLabel}).`,
          tone: 'success',
        });
      } else {
        pushActivity('Cancelled RSVP', target.title, 'event');
        addToast({
          title: 'RSVP cancelled',
          description: `Removed your reservation for ${target.title}.`,
          tone: 'info',
        });
      }
    },
    [state.events, addToast, pushActivity]
  );

  const submitService = useCallback(
    async (input: NewServiceInput): Promise<Listing> => {
      await new Promise((resolve) => window.setTimeout(resolve, 360));
      const newListing: Listing = {
        listing_id: `sub-${Date.now()}`,
        business_name: input.business_name.trim(),
        category: input.category,
        description: input.description.trim(),
        location: input.location.trim(),
        price_range: input.price_range.trim(),
        availability: input.availability.trim(),
        phone: input.phone?.trim() || undefined,
        whatsapp: input.whatsapp?.trim() || undefined,
        student_note: input.student_note?.trim() || undefined,
        status: 'pending',
        created_at: new Date().toISOString(),
      };

      const notif: NotificationItem = {
        id: `not-${Date.now()}`,
        title: 'Service submission received',
        body: `${newListing.business_name} is now queued for CampusConnect admin approval.`,
        timestamp: 'Just now',
        read: false,
        route: 'admin',
      };

      setState((prev) => ({
        ...prev,
        listings: [newListing, ...prev.listings],
        notifications: [notif, ...prev.notifications],
      }));

      pushActivity('Submitted new service', newListing.business_name, 'service');
      addToast({
        title: 'Submission queued for review',
        description: `${newListing.business_name} has been added to the Admin Operations Queue.`,
        tone: 'success',
      });
      return newListing;
    },
    [addToast, pushActivity]
  );

  const updateListingStatus = useCallback(
    (listingId: string, status: ListingStatus) => {
      const target = state.listings.find((l) => l.listing_id === listingId);
      if (!target) return;

      setState((prev) => ({
        ...prev,
        listings: prev.listings.map((item) =>
          item.listing_id === listingId
            ? {
                ...item,
                status,
                verified_by: status === 'approved' ? item.verified_by || 'CampusConnect Admin' : item.verified_by,
              }
            : item
        ),
        notifications:
          status === 'approved'
            ? [
                {
                  id: `not-${Date.now()}`,
                  title: 'Listing published to directory',
                  body: `${target.business_name} is now live for DGU students.`,
                  timestamp: 'Just now',
                  read: false,
                  route: 'listing-detail',
                  targetId: listingId,
                },
                ...prev.notifications,
              ]
            : prev.notifications,
      }));

      const label =
        status === 'approved'
          ? 'Approved listing'
          : status === 'rejected'
            ? 'Rejected listing'
            : 'Moved to pending';
      pushActivity(label, target.business_name, 'admin');
      addToast({
        title: label,
        description:
          status === 'approved'
            ? `${target.business_name} is now visible in Explore Services.`
            : `${target.business_name} status updated to ${status}.`,
        tone: status === 'approved' ? 'success' : 'info',
      });
    },
    [state.listings, addToast, pushActivity]
  );

  const updateListingDetails = useCallback(
    (listingId: string, patch: Partial<Listing>) => {
      const target = state.listings.find((l) => l.listing_id === listingId);
      if (!target) return;

      setState((prev) => ({
        ...prev,
        listings: prev.listings.map((item) =>
          item.listing_id === listingId ? { ...item, ...patch } : item
        ),
      }));

      pushActivity('Updated service details', patch.business_name || target.business_name, 'admin');
      addToast({
        title: 'Listing updated',
        description: `Saved changes to ${patch.business_name || target.business_name}.`,
        tone: 'success',
      });
    },
    [state.listings, addToast, pushActivity]
  );

  const deleteListing = useCallback(
    (listingId: string) => {
      const target = state.listings.find((l) => l.listing_id === listingId);
      if (!target) return;

      setState((prev) => ({
        ...prev,
        listings: prev.listings.filter((item) => item.listing_id !== listingId),
        savedIds: prev.savedIds.filter((id) => id !== listingId),
      }));

      if (selectedListingId === listingId) {
        setSelectedListingId(null);
      }

      pushActivity('Removed listing', target.business_name, 'admin');
      addToast({
        title: 'Listing removed',
        description: `${target.business_name} was permanently deleted from CampusConnect.`,
        tone: 'info',
      });
    },
    [state.listings, selectedListingId, addToast, pushActivity]
  );

  const suggestListingEdit = useCallback(
    (listingId: string, note: string) => {
      const target = state.listings.find((l) => l.listing_id === listingId);
      if (!target) return;

      const notif: NotificationItem = {
        id: `not-${Date.now()}`,
        title: `Update suggestion for ${target.business_name}`,
        body: note.trim(),
        timestamp: 'Just now',
        read: false,
        route: 'admin',
      };
      setState((prev) => ({
        ...prev,
        notifications: [notif, ...prev.notifications],
      }));
      pushActivity('Reported listing update', target.business_name, 'service');
      addToast({
        title: 'Feedback sent to operations',
        description: `Thanks for keeping ${target.business_name} accurate for DGU students.`,
        tone: 'success',
      });
    },
    [state.listings, addToast, pushActivity]
  );

  const addAnnouncement = useCallback(
    (input: NewAnnouncementInput) => {
      const item: Announcement = {
        id: `ann-${Date.now()}`,
        title: input.title.trim(),
        summary: input.summary.trim(),
        details: input.details.trim(),
        category: input.category,
        department: input.department.trim() || 'CampusConnect Operations',
        publishedAt: 'Just now',
        pinned: Boolean(input.pinned),
      };

      const notif: NotificationItem = {
        id: `not-${Date.now()}`,
        title: item.title,
        body: item.summary,
        timestamp: 'Just now',
        read: false,
        route: 'events',
      };

      setState((prev) => ({
        ...prev,
        announcements: [item, ...prev.announcements],
        notifications: [notif, ...prev.notifications],
      }));

      pushActivity('Published campus notice', item.title, 'announcement');
      addToast({
        title: 'Announcement published',
        description: `${item.title} is now live on the Dashboard and Notices board.`,
        tone: 'success',
      });
    },
    [addToast, pushActivity]
  );

  const togglePinAnnouncement = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      announcements: prev.announcements.map((a) =>
        a.id === id ? { ...a, pinned: !a.pinned } : a
      ),
    }));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
    addToast({ title: 'All notifications marked as read', tone: 'info' });
  }, [addToast]);

  const updateProfile = useCallback(
    (patch: Partial<UserProfile>) => {
      setState((prev) => ({
        ...prev,
        user: { ...prev.user, ...patch },
      }));
      addToast({
        title: 'Profile updated',
        description: 'Your campus profile preferences have been saved.',
        tone: 'success',
      });
    },
    [addToast]
  );

  const switchRole = useCallback(
    (role: UserRole) => {
      setState((prev) => ({
        ...prev,
        user: {
          ...prev.user,
          role,
          signedIn: true,
        },
      }));
      addToast({
        title: role === 'admin' ? 'Campus Admin mode enabled' : 'Student view active',
        description:
          role === 'admin'
            ? 'You now have full access to the Operations Listing Queue and notices.'
            : 'Switched back to the standard DGU student experience.',
        tone: 'info',
      });
    },
    [addToast]
  );

  const signOut = useCallback(() => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, signedIn: false, role: 'student' },
    }));
    addToast({
      title: 'Signed out',
      description: 'You are browsing CampusConnect as a guest.',
      tone: 'info',
    });
  }, [addToast]);

  const signInDemo = useCallback(
    (role: UserRole = 'student') => {
      setState((prev) => ({
        ...prev,
        user: { ...prev.user, signedIn: true, role },
      }));
      addToast({
        title: `Signed in as ${state.user.name}`,
        description:
          role === 'admin'
            ? 'Connected with Campus Operations Admin permissions.'
            : 'Connected to your DGU campus account.',
        tone: 'success',
      });
    },
    [state.user.name, addToast]
  );

  const resetDemoData = useCallback(() => {
    setState({
      listings: INITIAL_LISTINGS,
      events: INITIAL_EVENTS,
      announcements: INITIAL_ANNOUNCEMENTS,
      activities: INITIAL_ACTIVITIES,
      notifications: INITIAL_NOTIFICATIONS,
      savedIds: INITIAL_SAVED_IDS,
      user: INITIAL_USER,
    });
    addToast({
      title: 'Workspace reset',
      description: 'Restored default DGU CampusConnect directory and events.',
      tone: 'info',
    });
  }, [addToast]);

  const approvedListings = useMemo(
    () => state.listings.filter((l) => l.status === 'approved'),
    [state.listings]
  );

  const pendingListings = useMemo(
    () => state.listings.filter((l) => l.status === 'pending'),
    [state.listings]
  );

  const unreadCount = useMemo(
    () => state.notifications.filter((n) => !n.read).length,
    [state.notifications]
  );

  const value: CampusContextValue = {
    listings: state.listings,
    approvedListings,
    pendingListings,
    events: state.events,
    announcements: state.announcements,
    activities: state.activities,
    notifications: state.notifications,
    unreadCount,
    savedIds: state.savedIds,
    user: state.user,
    theme,
    toggleTheme,
    route,
    selectedListingId,
    exploreCategoryFilter,
    exploreSearchQuery,
    setExploreCategoryFilter,
    setExploreSearchQuery,
    navigate,
    isLoading,
    error,
    refreshData,
    clearError,
    toggleBookmark,
    toggleRsvp,
    submitService,
    updateListingStatus,
    updateListingDetails,
    deleteListing,
    suggestListingEdit,
    addAnnouncement,
    togglePinAnnouncement,
    markNotificationRead,
    markAllNotificationsRead,
    updateProfile,
    switchRole,
    signOut,
    signInDemo,
    resetDemoData,
    toasts,
    addToast,
    dismissToast,
  };

  return <CampusContext.Provider value={value}>{children}</CampusContext.Provider>;
}

export function useCampus() {
  const ctx = useContext(CampusContext);
  if (!ctx) {
    throw new Error('useCampus must be used within CampusProvider');
  }
  return ctx;
}
