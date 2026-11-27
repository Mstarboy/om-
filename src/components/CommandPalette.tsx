import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, ArrowRight, CalendarDays, Compass, PlusCircle, ShieldCheck, X } from 'lucide-react';
import { useCampus } from '../services/campusStore';
import { getCategoryIcon } from '../utils/categoryIcons';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const { approvedListings, events, navigate } = useCampus();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const q = query.trim().toLowerCase();

  const matchedListings = useMemo(() => {
    if (!q) return approvedListings.slice(0, 4);
    return approvedListings
      .filter(
        (l) =>
          l.business_name.toLowerCase().includes(q) ||
          l.category.toLowerCase().includes(q) ||
          l.location.toLowerCase().includes(q) ||
          l.description.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [approvedListings, q]);

  const matchedEvents = useMemo(() => {
    if (!q) return events.slice(0, 2);
    return events
      .filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.venue.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q)
      )
      .slice(0, 4);
  }, [events, q]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Quick search"
            className="relative z-10 w-full max-w-xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 h-14 border-b border-slate-100 dark:border-slate-800">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search campus services, locations, or events…"
                className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
              {/* Services */}
              <div>
                <p className="px-2.5 mb-1.5 text-[11px] font-medium text-slate-400">
                  Verified Campus Services
                </p>
                {matchedListings.length === 0 ? (
                  <p className="px-2.5 py-2 text-xs text-slate-500 dark:text-slate-400">
                    No matching services found.
                  </p>
                ) : (
                  <ul className="space-y-0.5">
                    {matchedListings.map((item) => {
                      const Icon = getCategoryIcon(item.category);
                      return (
                        <li key={item.listing_id}>
                          <button
                            type="button"
                            onClick={() => {
                              navigate('listing-detail', { listingId: item.listing_id });
                              onClose();
                            }}
                            className="w-full flex items-center justify-between gap-3 px-2.5 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors text-left"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0">
                                <Icon className="w-4 h-4" />
                              </span>
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                                  {item.business_name}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                  {item.category} · {item.location}
                                </p>
                              </div>
                            </div>
                            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                              {item.price_range}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Events */}
              {matchedEvents.length > 0 && (
                <div>
                  <p className="px-2.5 mb-1.5 text-[11px] font-medium text-slate-400">
                    Upcoming Events
                  </p>
                  <ul className="space-y-0.5">
                    {matchedEvents.map((evt) => (
                      <li key={evt.id}>
                        <button
                          type="button"
                          onClick={() => {
                            navigate('events');
                            onClose();
                          }}
                          className="w-full flex items-center justify-between gap-3 px-2.5 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors text-left"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                              <CalendarDays className="w-4 h-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                                {evt.title}
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                {evt.dateLabel} · {evt.venue}
                              </p>
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Quick Actions */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <p className="px-2.5 mb-1.5 text-[11px] font-medium text-slate-400">
                  Quick Navigation
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      navigate('explore', { search: query });
                      onClose();
                    }}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                  >
                    <Compass className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    <span>Explore Directory</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      navigate('submit');
                      onClose();
                    }}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                  >
                    <PlusCircle className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    <span>List a Service</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      navigate('admin');
                      onClose();
                    }}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    <span>Admin Operations</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
