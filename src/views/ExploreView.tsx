import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Search,
  MapPin,
  Clock3,
  Bookmark,
  Phone,
  MessageCircle,
  LayoutGrid,
  List,
  Plus,
  X,
  ArrowUpRight,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { useCampus } from '../services/campusStore';
import { SERVICE_CATEGORIES } from '../types/campus';
import {
  buildWhatsAppUrl,
  getCategoryIcon,
  getCategoryShortLabel,
} from '../utils/categoryIcons';
import { DirectoryGridSkeleton } from '../components/Skeletons';

type SortOption = 'newest' | 'name' | 'category';

interface ExploreViewProps {
  savedOnly?: boolean;
}

export function ExploreView({ savedOnly = false }: ExploreViewProps) {
  const {
    approvedListings,
    savedIds,
    exploreCategoryFilter,
    exploreSearchQuery,
    setExploreCategoryFilter,
    setExploreSearchQuery,
    navigate,
    toggleBookmark,
    isLoading,
    error,
    refreshData,
  } = useCampus();

  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [layoutMode, setLayoutMode] = useState<'grid' | 'list'>('grid');

  const baseListings = useMemo(() => {
    if (savedOnly) {
      return approvedListings.filter((l) => savedIds.includes(l.listing_id));
    }
    return approvedListings;
  }, [approvedListings, savedIds, savedOnly]);

  const filteredListings = useMemo(() => {
    const q = exploreSearchQuery.trim().toLowerCase();
    let list = baseListings.filter((item) => {
      const matchesCat =
        savedOnly ||
        exploreCategoryFilter === 'All services' ||
        item.category === exploreCategoryFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.business_name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.price_range.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'name') {
      list = [...list].sort((a, b) => a.business_name.localeCompare(b.business_name));
    } else if (sortBy === 'category') {
      list = [...list].sort(
        (a, b) =>
          a.category.localeCompare(b.category) ||
          a.business_name.localeCompare(b.business_name)
      );
    } else {
      list = [...list].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    }

    return list;
  }, [baseListings, exploreCategoryFilter, exploreSearchQuery, sortBy, savedOnly]);

  const categories = ['All services', ...SERVICE_CATEGORIES];

  const handleClearFilters = () => {
    setExploreCategoryFilter('All services');
    setExploreSearchQuery('');
    setSortBy('newest');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            {savedOnly ? 'Personal Shortcuts' : 'The Campus Directory'}
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
            {savedOnly ? 'Saved Services' : 'Find what you need around DGU.'}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
            {savedOnly
              ? 'Your pinned local providers for quick calls, WhatsApp pickups, and campus errands.'
              : 'Student-friendly, community-verified services in and around DGU hostels and PG lanes.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('submit')}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>List a Service</span>
        </button>
      </div>

      {/* Controls Bar */}
      <div className="space-y-3.5">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={exploreSearchQuery}
              onChange={(e) => setExploreSearchQuery(e.target.value)}
              placeholder="Search by service name, location (e.g. Gate 2, Bidholi), or need…"
              className="w-full h-11 pl-10 pr-9 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600 transition-colors"
            />
            {exploreSearchQuery && (
              <button
                type="button"
                onClick={() => setExploreSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort & Layout Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort services"
              className="h-11 px-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
            >
              <option value="newest">Newest first</option>
              <option value="name">Name A–Z</option>
              <option value="category">Category</option>
            </select>

            <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setLayoutMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  layoutMode === 'grid'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                aria-label="Grid view"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  layoutMode === 'list'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                aria-label="List view"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs (only on main Explore view) */}
        {!savedOnly && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {categories.map((cat) => {
              const active = exploreCategoryFilter === cat;
              const count =
                cat === 'All services'
                  ? approvedListings.length
                  : approvedListings.filter((l) => l.category === cat).length;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setExploreCategoryFilter(cat)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0B1528] dark:bg-blue-600 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span>{cat === 'All services' ? 'All services' : getCategoryShortLabel(cat)}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? 'text-blue-200' : 'text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Results Meta Line */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <p className="tabular-nums">
          Showing <span className="font-semibold text-slate-900 dark:text-white">{filteredListings.length}</span>{' '}
          {filteredListings.length === 1 ? 'service' : 'services'}
          {!savedOnly && exploreCategoryFilter !== 'All services' && ` in ${exploreCategoryFilter}`}
        </p>
        {(exploreSearchQuery || (!savedOnly && exploreCategoryFilter !== 'All services')) && (
          <button
            type="button"
            onClick={handleClearFilters}
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline whitespace-nowrap"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Content States: Error -> Loading -> Empty -> Populated */}
      {error ? (
        <div className="rounded-xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900/50 p-10 text-center">
          <AlertCircle className="w-8 h-8 text-rose-500 mx-auto mb-3" />
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Unable to load campus services
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
            {error}
          </p>
          <button
            type="button"
            onClick={refreshData}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Retry</span>
          </button>
        </div>
      ) : isLoading ? (
        <DirectoryGridSkeleton />
      ) : filteredListings.length === 0 ? (
        <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-12 text-center">
          <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 mx-auto mb-3.5">
            {savedOnly ? <Bookmark className="w-5 h-5" /> : <Search className="w-5 h-5" />}
          </div>
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            {savedOnly ? 'No saved services yet' : 'No services match that search'}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
            {savedOnly
              ? 'Bookmark laundry, tiffin, printing, or transport providers from the directory so their contact info is one tap away.'
              : 'Try another keyword, clear your category filter, or submit a local provider you trust.'}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {savedOnly ? (
              <button
                type="button"
                onClick={() => navigate('explore', { category: 'All services', search: '' })}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
              >
                Explore Services
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-sm font-semibold transition-colors"
                >
                  Clear filters
                </button>
                <button
                  type="button"
                  onClick={() => navigate('submit')}
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
                >
                  Suggest a Service
                </button>
              </>
            )}
          </div>
        </div>
      ) : layoutMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredListings.map((service) => {
            const Icon = getCategoryIcon(service.category);
            const isSaved = savedIds.includes(service.listing_id);

            return (
              <article
                key={service.listing_id}
                className="group rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700/70 hover:shadow-md hover:shadow-slate-900/5 dark:hover:shadow-black/30 p-5 flex flex-col justify-between transition-all duration-150"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/40 group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center justify-center transition-colors shrink-0">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">
                        {service.category}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleBookmark(service.listing_id)}
                      className={`p-1.5 rounded-lg transition-colors shrink-0 ${
                        isSaved
                          ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40'
                          : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                      aria-label={isSaved ? 'Remove bookmark' : 'Bookmark service'}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('listing-detail', { listingId: service.listing_id })}
                    className="mt-3.5 text-left block w-full"
                  >
                    <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                      {service.business_name}
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {service.description}
                    </p>
                  </button>

                  <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {service.location}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock3 className="w-3.5 h-3.5 text-slate-400" />
                      {service.availability}
                    </span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/90 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-slate-400">Price range</p>
                    <p className="font-mono text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                      {service.price_range}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {service.phone && (
                      <a
                        href={`tel:${service.phone}`}
                        className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        aria-label={`Call ${service.business_name}`}
                        title="Call"
                      >
                        <Phone className="w-4 h-4" />
                      </a>
                    )}
                    {service.whatsapp && (
                      <a
                        href={buildWhatsAppUrl(service.whatsapp, service.business_name)}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
                        aria-label={`WhatsApp ${service.business_name}`}
                        title="WhatsApp"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => navigate('listing-detail', { listingId: service.listing_id })}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        /* High-Density List View */
        <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden divide-y divide-slate-100 dark:divide-slate-800/80">
          {filteredListings.map((service) => {
            const Icon = getCategoryIcon(service.category);
            const isSaved = savedIds.includes(service.listing_id);

            return (
              <div
                key={service.listing_id}
                className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => navigate('listing-detail', { listingId: service.listing_id })}
                  className="flex items-start gap-3.5 text-left min-w-0 flex-1"
                >
                  <span className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                      {service.business_name}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                      {service.description}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                      {service.category} · {service.location} ·{' '}
                      <span className="tabular-nums">{service.availability}</span>
                    </p>
                  </div>
                </button>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pl-12 sm:pl-0">
                  <span className="font-mono text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                    {service.price_range}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleBookmark(service.listing_id)}
                      className={`p-2 rounded-lg transition-colors ${
                        isSaved
                          ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40'
                          : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                      aria-label="Toggle bookmark"
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('listing-detail', { listingId: service.listing_id })}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap"
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
