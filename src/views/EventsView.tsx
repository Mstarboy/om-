import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CalendarDays,
  Check,
  Clock3,
  MapPin,
  Megaphone,
  Pin,
  Plus,
  Search,
  Users,
  X,
} from 'lucide-react';
import { useCampus } from '../services/campusStore';
import { AnnouncementPriority, EventCategory } from '../types/campus';

const EVENT_CATEGORIES: ('All' | EventCategory)[] = [
  'All',
  'Clubs & Tech',
  'Academic',
  'Hostel Life',
  'Sports',
];

export function EventsView() {
  const {
    events,
    announcements,
    user,
    toggleRsvp,
    addAnnouncement,
    togglePinAnnouncement,
  } = useCampus();

  const [categoryFilter, setCategoryFilter] = useState<'All' | EventCategory>('All');
  const [onlyMyRsvps, setOnlyMyRsvps] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [composeOpen, setComposeOpen] = useState(false);

  // Announcement compose form state
  const [annTitle, setAnnTitle] = useState('');
  const [annSummary, setAnnSummary] = useState('');
  const [annDetails, setAnnDetails] = useState('');
  const [annCategory, setAnnCategory] = useState<AnnouncementPriority>('Important');
  const [annDept, setAnnDept] = useState('Campus Operations');
  const [annPinned, setAnnPinned] = useState(true);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events.filter((evt) => {
      if (categoryFilter !== 'All' && evt.category !== categoryFilter) return false;
      if (onlyMyRsvps && !evt.rsvped) return false;
      if (!q) return true;
      return (
        evt.title.toLowerCase().includes(q) ||
        evt.venue.toLowerCase().includes(q) ||
        evt.organizer.toLowerCase().includes(q) ||
        evt.description.toLowerCase().includes(q)
      );
    });
  }, [events, categoryFilter, onlyMyRsvps, searchQuery]);

  const sortedAnnouncements = useMemo(() => {
    return [...announcements].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  }, [announcements]);

  const handlePublishNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annSummary.trim()) return;
    addAnnouncement({
      title: annTitle,
      summary: annSummary,
      details: annDetails.trim() || annSummary,
      category: annCategory,
      department: annDept,
      pinned: annPinned,
    });
    setAnnTitle('');
    setAnnSummary('');
    setAnnDetails('');
    setComposeOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6"
    >
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Campus Life &amp; Notices
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Events &amp; Official Announcements
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
            Reserve seats for DGU workshops, demo days, and hostel forums, and track official
            university circulars.
          </p>
        </div>

        {user.role === 'admin' && (
          <button
            type="button"
            onClick={() => setComposeOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Publish Notice</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Events Schedule (7 cols) */}
        <section className="lg:col-span-7 space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search events, venues, or organizers…"
                className="w-full h-10 pl-10 pr-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
              />
            </div>

            <button
              type="button"
              onClick={() => setOnlyMyRsvps((v) => !v)}
              className={`h-10 px-3.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                onlyMyRsvps
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              My RSVPs ({events.filter((e) => e.rsvped).length})
            </button>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {EVENT_CATEGORIES.map((cat) => {
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0B1528] dark:bg-blue-600 text-white'
                      : 'bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {filteredEvents.length === 0 ? (
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-10 text-center">
              <CalendarDays className="w-7 h-7 text-slate-400 mx-auto mb-2.5" />
              <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                No campus events match your filters
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategoryFilter('All');
                  setOnlyMyRsvps(false);
                  setSearchQuery('');
                }}
                className="mt-3 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                Reset event filters
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {filteredEvents.map((evt) => {
                const fillPct = Math.min(100, Math.round((evt.attendees / evt.capacity) * 100));
                return (
                  <article
                    key={evt.id}
                    className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-semibold text-blue-600 dark:text-blue-400">
                            {evt.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{evt.dateLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{evt.organizer}</span>
                        </div>
                        <h2 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                          {evt.title}
                        </h2>
                        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {evt.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleRsvp(evt.id)}
                        className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 self-start ${
                          evt.rsvped
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                            : 'bg-blue-600 hover:bg-blue-700 text-white'
                        }`}
                      >
                        {evt.rsvped && <Check className="w-3.5 h-3.5" />}
                        <span>{evt.rsvped ? 'Seat Reserved' : 'Reserve Seat'}</span>
                      </button>
                    </div>

                    <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="inline-flex items-center gap-1">
                          <Clock3 className="w-3.5 h-3.5 text-slate-400" />
                          <span className="tabular-nums">{evt.timeLabel}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span>{evt.venue}</span>
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="inline-flex items-center gap-1 font-mono tabular-nums text-[11px]">
                          <Users className="w-3.5 h-3.5 text-slate-400" />
                          {evt.attendees}/{evt.capacity}
                        </span>
                        <div className="w-20 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-blue-600 transition-all duration-300"
                            style={{ width: `${fillPct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Right: Official Announcements Board (5 cols) */}
        <aside className="lg:col-span-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Official Notices
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-400 tabular-nums">
              {announcements.length} active
            </span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {sortedAnnouncements.map((ann) => {
              const toneClass =
                ann.category === 'Important'
                  ? 'text-rose-600 dark:text-rose-400'
                  : ann.category === 'Academic'
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-slate-500 dark:text-slate-400';

              return (
                <div key={ann.id} className="p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                      <span className={`font-semibold ${toneClass}`}>{ann.category}</span>
                      <span className="text-slate-300 dark:text-slate-700">·</span>
                      <span className="text-slate-500 dark:text-slate-400">{ann.department}</span>
                      <span className="text-slate-300 dark:text-slate-700">·</span>
                      <span className="font-mono text-[11px] text-slate-400">{ann.publishedAt}</span>
                    </div>

                    {user.role === 'admin' && (
                      <button
                        type="button"
                        onClick={() => togglePinAnnouncement(ann.id)}
                        className={`p-1 rounded-md transition-colors ${
                          ann.pinned
                            ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40'
                            : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                        }`}
                        title={ann.pinned ? 'Unpin notice' : 'Pin notice'}
                        aria-label={ann.pinned ? 'Unpin notice' : 'Pin notice'}
                      >
                        <Pin className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                    {ann.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {ann.details}
                  </p>
                </div>
              );
            })}
          </div>
        </aside>
      </div>

      {/* Publish Announcement Modal (Admin) */}
      <AnimatePresence>
        {composeOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setComposeOpen(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              role="dialog"
              aria-modal="true"
              className="relative z-10 w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  Publish Campus Announcement
                </h2>
                <button
                  type="button"
                  onClick={() => setComposeOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={handlePublishNotice} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                    Headline
                  </label>
                  <input
                    type="text"
                    required
                    value={annTitle}
                    onChange={(e) => setAnnTitle(e.target.value)}
                    placeholder="e.g., Library Extended Hours for Finals"
                    className="w-full h-10 px-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                      Category
                    </label>
                    <select
                      value={annCategory}
                      onChange={(e) => setAnnCategory(e.target.value as AnnouncementPriority)}
                      className="w-full h-10 px-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                    >
                      <option value="Important">Important</option>
                      <option value="Academic">Academic</option>
                      <option value="Hostel">Hostel</option>
                      <option value="Campus Update">Campus Update</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                      Issuing Department
                    </label>
                    <input
                      type="text"
                      value={annDept}
                      onChange={(e) => setAnnDept(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                    Short summary
                  </label>
                  <input
                    type="text"
                    required
                    value={annSummary}
                    onChange={(e) => setAnnSummary(e.target.value)}
                    placeholder="One-line overview shown on the dashboard"
                    className="w-full h-10 px-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                    Full notice details
                  </label>
                  <textarea
                    rows={3}
                    value={annDetails}
                    onChange={(e) => setAnnDetails(e.target.value)}
                    placeholder="Dates, instructions, locations, or contact windows…"
                    className="w-full p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600 resize-none"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={annPinned}
                    onChange={(e) => setAnnPinned(e.target.checked)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                  />
                  <span>Pin this announcement to the top of the board</span>
                </label>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setComposeOpen(false)}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                  >
                    Publish notice
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
