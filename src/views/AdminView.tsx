import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  CheckCircle2,
  Clock3,
  Edit3,
  Eye,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { useCampus } from '../services/campusStore';
import { Listing, ListingStatus, SERVICE_CATEGORIES, ServiceCategory } from '../types/campus';
import { AnimatedCounter } from '../components/AnimatedCounter';

type QueueFilter = 'all' | ListingStatus;

export function AdminView() {
  const {
    listings,
    user,
    switchRole,
    updateListingStatus,
    updateListingDetails,
    deleteListing,
    navigate,
  } = useCampus();

  const [statusFilter, setStatusFilter] = useState<QueueFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingListing, setEditingListing] = useState<Listing | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Listing | null>(null);

  const stats = useMemo(() => {
    const approved = listings.filter((l) => l.status === 'approved').length;
    const pending = listings.filter((l) => l.status === 'pending').length;
    const rejected = listings.filter((l) => l.status === 'rejected').length;
    return { total: listings.length, approved, pending, rejected };
  }, [listings]);

  const filteredQueue = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return listings
      .filter((item) => {
        if (statusFilter !== 'all' && item.status !== statusFilter) return false;
        if (!q) return true;
        return (
          item.business_name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        // Pending items always surface first when viewing All
        if (statusFilter === 'all') {
          const rank = (s: ListingStatus) => (s === 'pending' ? 0 : s === 'approved' ? 1 : 2);
          const diff = rank(a.status) - rank(b.status);
          if (diff !== 0) return diff;
        }
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      });
  }, [listings, statusFilter, searchQuery]);

  // Role Gate preserving original Admin access model with seamless role switch
  if (!user.signedIn || user.role !== 'admin') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl mx-auto mt-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-8 sm:p-10 text-center space-y-4"
      >
        <div className="w-12 h-12 rounded-2xl bg-[#0B1528] text-blue-400 flex items-center justify-center mx-auto">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Admin Operations Access
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-md mx-auto">
          The Operations Listing Queue is reserved for CampusConnect administrators reviewing
          student service submissions ({stats.pending} pending right now).
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => switchRole('admin')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Switch to Campus Admin</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-sm font-medium transition-colors"
          >
            Return to Dashboard
          </button>
        </div>
      </motion.div>
    );
  }

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingListing) return;
    updateListingDetails(editingListing.listing_id, {
      business_name: editingListing.business_name,
      category: editingListing.category,
      location: editingListing.location,
      price_range: editingListing.price_range,
      availability: editingListing.availability,
      description: editingListing.description,
    });
    setEditingListing(null);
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
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">Operations</p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Keep CampusConnect accurate and trusted.
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Review incoming provider submissions, manage published listings, and keep DGU directory
            records verified.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => navigate('submit')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Add Listing</span>
          </button>
          <button
            type="button"
            onClick={() => switchRole('student')}
            className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            Student view
          </button>
        </div>
      </div>

      {/* 4-Column Operations Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {(
          [
            { key: 'all', label: 'Total Listings', value: stats.total, tone: 'text-slate-900 dark:text-white' },
            { key: 'pending', label: 'Pending Review', value: stats.pending, tone: 'text-amber-600 dark:text-amber-400' },
            { key: 'approved', label: 'Approved & Live', value: stats.approved, tone: 'text-emerald-600 dark:text-emerald-400' },
            { key: 'rejected', label: 'Rejected', value: stats.rejected, tone: 'text-rose-600 dark:text-rose-400' },
          ] as const
        ).map((card) => {
          const active = statusFilter === card.key;
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => setStatusFilter(card.key)}
              className={`text-left rounded-xl p-5 border transition-all ${
                active
                  ? 'bg-blue-50/50 dark:bg-blue-950/25 border-blue-400 dark:border-blue-600'
                  : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{card.label}</p>
              <p className={`mt-2 font-display text-3xl font-bold tracking-tight ${card.tone}`}>
                <AnimatedCounter value={card.value} />
              </p>
            </button>
          );
        })}
      </div>

      {/* Listing Queue Panel */}
      <section className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
        {/* Toolbar */}
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 self-start">
            {(['all', 'pending', 'approved', 'rejected'] as QueueFilter[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold capitalize transition-colors whitespace-nowrap ${
                  statusFilter === tab
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter queue…"
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
            />
          </div>
        </div>

        {/* Queue Rows */}
        {filteredQueue.length === 0 ? (
          <div className="p-12 text-center">
            <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              No listings in this view
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Switch status filter or clear your search query.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {filteredQueue.map((item) => {
              const StatusIcon =
                item.status === 'approved'
                  ? CheckCircle2
                  : item.status === 'pending'
                    ? Clock3
                    : XCircle;
              const statusTone =
                item.status === 'approved'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : item.status === 'pending'
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-rose-600 dark:text-rose-400';

              return (
                <div
                  key={item.listing_id}
                  className="px-5 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/35 transition-colors"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                      <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                        {item.business_name}
                      </h3>
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold capitalize ${statusTone}`}>
                        <StatusIcon className="w-3.5 h-3.5" />
                        {item.status}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">
                        {item.price_range}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.availability}</span>
                    </div>
                  </div>

                  {/* Row Actions */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {item.status !== 'approved' && (
                      <button
                        type="button"
                        onClick={() => updateListingStatus(item.listing_id, 'approved')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Approve</span>
                      </button>
                    )}

                    {item.status !== 'rejected' && (
                      <button
                        type="button"
                        onClick={() => updateListingStatus(item.listing_id, 'rejected')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-700 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Reject</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => navigate('listing-detail', { listingId: item.listing_id })}
                      className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      aria-label={`View ${item.business_name}`}
                      title="Preview listing"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setEditingListing(item)}
                      className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      aria-label={`Edit ${item.business_name}`}
                      title="Edit details"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                      aria-label={`Delete ${item.business_name}`}
                      title="Delete listing"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Edit Listing Modal */}
      <AnimatePresence>
        {editingListing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingListing(null)}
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
                  Edit Listing Details
                </h2>
                <button
                  type="button"
                  onClick={() => setEditingListing(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={handleSaveEdit} className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                      Business name
                    </label>
                    <input
                      type="text"
                      required
                      value={editingListing.business_name}
                      onChange={(e) =>
                        setEditingListing({ ...editingListing, business_name: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                      Category
                    </label>
                    <select
                      value={editingListing.category}
                      onChange={(e) =>
                        setEditingListing({
                          ...editingListing,
                          category: e.target.value as ServiceCategory,
                        })
                      }
                      className="w-full h-10 px-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white"
                    >
                      {SERVICE_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      required
                      value={editingListing.location}
                      onChange={(e) =>
                        setEditingListing({ ...editingListing, location: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                      Price range
                    </label>
                    <input
                      type="text"
                      required
                      value={editingListing.price_range}
                      onChange={(e) =>
                        setEditingListing({ ...editingListing, price_range: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                      Hours
                    </label>
                    <input
                      type="text"
                      required
                      value={editingListing.availability}
                      onChange={(e) =>
                        setEditingListing({ ...editingListing, availability: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={editingListing.description}
                    onChange={(e) =>
                      setEditingListing({ ...editingListing, description: e.target.value })
                    }
                    className="w-full p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingListing(null)}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700"
                  >
                    Save changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeleteTarget(null)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              role="dialog"
              aria-modal="true"
              className="relative z-10 w-full max-w-sm rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-4"
            >
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Remove {deleteTarget.business_name}?
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                This permanently deletes the listing from the CampusConnect directory and operations
                queue.
              </p>
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(null)}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteListing(deleteTarget.listing_id);
                    setDeleteTarget(null);
                  }}
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700"
                >
                  Delete listing
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
