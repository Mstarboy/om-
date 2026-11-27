import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Bookmark,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronUp,
  Clock3,
  Compass,
  MapPin,
  Megaphone,
  Plus,
  ShieldCheck,
  Pin,
} from 'lucide-react';
import { useCampus } from '../services/campusStore';
import { MEDIA_ASSETS } from '../data/seedData';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { MediaImage } from '../components/MediaImage';
import { DashboardSkeleton } from '../components/Skeletons';
import { getCategoryIcon } from '../utils/categoryIcons';
import { ServiceCategory } from '../types/campus';

const QUICK_CATEGORIES: { label: string; category: ServiceCategory }[] = [
  { label: 'Laundry', category: 'Laundry & Dry Cleaning' },
  { label: 'Printing', category: 'Printing & Photocopy' },
  { label: 'Food & Tiffins', category: 'Food & Tiffin Services' },
  { label: 'Transport', category: 'Transportation' },
  { label: 'Books & Notes', category: 'Stationery & Books' },
  { label: 'Device Repair', category: 'Mobile & Electronics Repair' },
];

export function DashboardView() {
  const {
    approvedListings,
    pendingListings,
    events,
    announcements,
    activities,
    savedIds,
    user,
    isLoading,
    navigate,
    toggleBookmark,
    toggleRsvp,
  } = useCampus();

  const [expandedAnnouncementId, setExpandedAnnouncementId] = useState<string | null>(
    announcements[0]?.id || null
  );

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  const rsvpedCount = events.filter((e) => e.rsvped).length;
  const featuredServices = approvedListings.slice(0, 4);
  const featuredEvent = events.find((e) => e.featured) || events[0];
  const secondaryEvents = events.filter((e) => e.id !== featuredEvent?.id).slice(0, 3);
  const displayName = user.signedIn ? user.name : 'Guest';

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6"
    >
      {/* Welcome Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-[#0B1528] text-white border border-slate-800/80">
        <MediaImage
          src={MEDIA_ASSETS.heroBanner}
          alt="DGU University Campus Quad at Twilight"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
          fallbackLabel="DGU Campus"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1528]/95 via-[#0F1E3A]/85 to-[#0B1528]/55" />

        <div className="relative px-6 py-7 sm:px-8 sm:py-9 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-medium text-blue-200/90">
              DGU Campus Portal · {user.residence} · {user.semester}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
              Welcome, {displayName}
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
              Discover verified laundry, tiffin, printing, and ride services around DGU, stay ahead
              of campus notices, and reserve seats for upcoming events.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('explore', { category: 'All services', search: '' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-sm shadow-blue-950/50 transition-all duration-150 whitespace-nowrap shrink-0"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('submit')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/15 text-white text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>List a Service</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4-Column Animated KPI Statistics Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4" aria-label="Campus overview metrics">
        <button
          type="button"
          onClick={() => navigate('explore', { category: 'All services' })}
          className="group text-left rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700/70 p-5 transition-all duration-150"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Verified Local Services</span>
            <Compass className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            <AnimatedCounter value={approvedListings.length} />
          </p>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            Across 7 campus categories
          </p>
        </button>

        <button
          type="button"
          onClick={() => navigate('events')}
          className="group text-left rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700/70 p-5 transition-all duration-150"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Upcoming Campus Events</span>
            <CalendarDays className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            <AnimatedCounter value={events.length} />
          </p>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors tabular-nums">
            {rsvpedCount} {rsvpedCount === 1 ? 'event' : 'events'} reserved by you
          </p>
        </button>

        <button
          type="button"
          onClick={() => navigate('saved')}
          className="group text-left rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700/70 p-5 transition-all duration-150"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Saved Shortcuts</span>
            <Bookmark className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            <AnimatedCounter value={savedIds.length} />
          </p>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            Quick-call hostel providers
          </p>
        </button>

        <button
          type="button"
          onClick={() => navigate('admin')}
          className="group text-left rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700/70 p-5 transition-all duration-150"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Review Queue</span>
            <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            <AnimatedCounter value={pendingListings.length} />
          </p>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {pendingListings.length === 0 ? 'All submissions reviewed' : 'Awaiting admin verification'}
          </p>
        </button>
      </section>

      {/* Quick-Access Category Shortcuts */}
      <section aria-label="Quick-access shortcuts">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
            Quick-Access Services
          </h2>
          <button
            type="button"
            onClick={() => navigate('explore', { category: 'All services', search: '' })}
            className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
          >
            Browse all categories
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {QUICK_CATEGORIES.map((item) => {
            const Icon = getCategoryIcon(item.category);
            const count = approvedListings.filter((l) => l.category === item.category).length;
            return (
              <button
                key={item.category}
                type="button"
                onClick={() => navigate('explore', { category: item.category, search: '' })}
                className="flex items-center gap-3 px-3.5 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 hover:bg-blue-50/30 dark:hover:bg-blue-950/20 transition-all duration-150 text-left"
              >
                <span className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                    {item.label}
                  </p>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {count} {count === 1 ? 'listing' : 'listings'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main 2-Column Balanced Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Popular Services + Important Announcements */}
        <div className="lg:col-span-7 space-y-6">
          {/* Popular Around Campus */}
          <section className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  Popular Around Campus
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Trusted local services frequently used by DGU hostel &amp; PG residents
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('explore', { category: 'All services', search: '' })}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
              >
                <span>View directory</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {featuredServices.map((service) => {
                const Icon = getCategoryIcon(service.category);
                const isSaved = savedIds.includes(service.listing_id);
                return (
                  <div
                    key={service.listing_id}
                    className="group px-6 py-4 flex items-start justify-between gap-4 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => navigate('listing-detail', { listingId: service.listing_id })}
                      className="flex items-start gap-3.5 text-left min-w-0 flex-1"
                    >
                      <span className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/40 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                          <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {service.business_name}
                          </h3>
                          <span className="text-xs font-mono font-medium text-slate-700 dark:text-slate-300 tabular-nums">
                            {service.price_range}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                          {service.description}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                          <span>{service.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {service.location}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Clock3 className="w-3 h-3" />
                            {service.availability}
                          </span>
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleBookmark(service.listing_id)}
                      className={`p-2 rounded-lg transition-colors shrink-0 ${
                        isSaved
                          ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40'
                          : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                      aria-label={isSaved ? 'Remove from saved services' : 'Save service'}
                      title={isSaved ? 'Saved' : 'Save shortcut'}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Important Campus Announcements */}
          <section className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Megaphone className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <div>
                  <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    Important Announcements
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('events')}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
              >
                All notices
              </button>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {announcements.slice(0, 3).map((ann) => {
                const isExpanded = expandedAnnouncementId === ann.id;
                const toneColor =
                  ann.category === 'Important'
                    ? 'text-rose-600 dark:text-rose-400'
                    : ann.category === 'Academic'
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-slate-500 dark:text-slate-400';

                return (
                  <div key={ann.id} className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() => setExpandedAnnouncementId(isExpanded ? null : ann.id)}
                      className="w-full text-left flex items-start justify-between gap-4"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                          {ann.pinned && (
                            <span className="inline-flex items-center gap-1 font-medium text-blue-600 dark:text-blue-400">
                              <Pin className="w-3 h-3" />
                              Pinned
                            </span>
                          )}
                          {ann.pinned && <span className="text-slate-300 dark:text-slate-700">·</span>}
                          <span className={`font-semibold ${toneColor}`}>{ann.category}</span>
                          <span className="text-slate-300 dark:text-slate-700">·</span>
                          <span className="text-slate-500 dark:text-slate-400">{ann.department}</span>
                          <span className="text-slate-300 dark:text-slate-700">·</span>
                          <span className="text-slate-400 font-mono text-[11px]">{ann.publishedAt}</span>
                        </div>
                        <h3 className="mt-1.5 font-display text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                          {ann.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {ann.summary}
                        </p>
                      </div>
                      <span className="p-1 text-slate-400 shrink-0 mt-1">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {ann.details}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Column: Upcoming Events + Recent Activity */}
        <div className="lg:col-span-5 space-y-6">
          {/* Upcoming Campus Events */}
          <section className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Upcoming Campus Events
              </h2>
              <button
                type="button"
                onClick={() => navigate('events')}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
              >
                Full schedule
              </button>
            </div>

            {/* Featured Event Spotlight */}
            {featuredEvent && (
              <div className="border-b border-slate-100 dark:border-slate-800">
                <div className="relative h-40 overflow-hidden">
                  <MediaImage
                    src={MEDIA_ASSETS.eventSpotlight}
                    alt={featuredEvent.title}
                    className="w-full h-full object-cover"
                    fallbackLabel={featuredEvent.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
                  <div className="absolute bottom-3.5 left-5 right-5 text-white">
                    <p className="text-[11px] font-medium text-blue-200">
                      Featured · {featuredEvent.category} · {featuredEvent.dateLabel}
                    </p>
                    <h3 className="font-display text-base font-bold leading-snug mt-0.5">
                      {featuredEvent.title}
                    </h3>
                  </div>
                </div>
                <div className="px-5 py-3.5 flex items-center justify-between gap-3">
                  <div className="text-xs text-slate-500 dark:text-slate-400 min-w-0">
                    <p className="truncate">{featuredEvent.venue}</p>
                    <p className="font-mono text-[11px] tabular-nums mt-0.5">
                      {featuredEvent.attendees} / {featuredEvent.capacity} attending
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleRsvp(featuredEvent.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                      featuredEvent.rsvped
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/70'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    {featuredEvent.rsvped && <Check className="w-3.5 h-3.5" />}
                    <span>{featuredEvent.rsvped ? 'Going' : 'RSVP'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Secondary Events List */}
            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {secondaryEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                      {evt.dateLabel} · {evt.timeLabel.split('–')[0].trim()}
                    </p>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate mt-0.5">
                      {evt.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {evt.venue} · {evt.attendees} going
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleRsvp(evt.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      evt.rsvped
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/70'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-blue-600 hover:text-white'
                    }`}
                  >
                    {evt.rsvped ? 'Going' : 'RSVP'}
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Activity Feed */}
          <section className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Recent Activity
              </h2>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {activities.slice(0, 5).map((item) => (
                <div key={item.id} className="px-6 py-3.5 flex items-baseline justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm text-slate-900 dark:text-slate-100 truncate">
                      <span className="font-medium">{item.action}</span>
                      <span className="text-slate-400 mx-1.5">·</span>
                      <span className="text-slate-600 dark:text-slate-300">{item.target}</span>
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 whitespace-nowrap shrink-0 tabular-nums">
                    {item.timestamp}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
