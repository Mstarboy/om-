import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Clock3,
  Copy,
  Flag,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { useCampus } from '../services/campusStore';
import {
  buildWhatsAppUrl,
  formatPhoneDisplay,
  getCategoryIcon,
} from '../utils/categoryIcons';

export function ServiceDetailView() {
  const {
    listings,
    approvedListings,
    selectedListingId,
    savedIds,
    navigate,
    toggleBookmark,
    suggestListingEdit,
    addToast,
  } = useCampus();

  const [reportOpen, setReportOpen] = useState(false);
  const [reportNote, setReportNote] = useState('');

  const listing = listings.find((l) => l.listing_id === selectedListingId);

  if (!listing) {
    return (
      <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-12 text-center">
        <h1 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          Listing not found
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          This service may have been removed or is no longer active.
        </p>
        <button
          type="button"
          onClick={() => navigate('explore')}
          className="mt-5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
        >
          Back to Explore
        </button>
      </div>
    );
  }

  const Icon = getCategoryIcon(listing.category);
  const isSaved = savedIds.includes(listing.listing_id);
  const related = approvedListings
    .filter((l) => l.category === listing.category && l.listing_id !== listing.listing_id)
    .slice(0, 3);

  const primaryPhone = listing.phone || listing.whatsapp;

  const handleCopyPhone = async () => {
    if (!primaryPhone) return;
    try {
      await navigator.clipboard.writeText(primaryPhone);
      addToast({
        title: 'Contact number copied',
        description: `${formatPhoneDisplay(primaryPhone)} copied to your clipboard.`,
        tone: 'success',
      });
    } catch {
      addToast({
        title: 'Contact number',
        description: formatPhoneDisplay(primaryPhone),
        tone: 'info',
      });
    }
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportNote.trim()) return;
    suggestListingEdit(listing.listing_id, reportNote);
    setReportNote('');
    setReportOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6"
    >
      {/* Back Control */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate('explore')}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all services</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleBookmark(listing.listing_id)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
              isSaved
                ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
            <span>{isSaved ? 'Saved' : 'Save shortcut'}</span>
          </button>

          <button
            type="button"
            onClick={() => setReportOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <Flag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Suggest update</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Details Column */}
        <section className="lg:col-span-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-4">
            <span className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                <span className="font-medium text-slate-500 dark:text-slate-400">
                  {listing.category}
                </span>
                <span className="text-slate-300 dark:text-slate-700">·</span>
                {listing.status === 'approved' ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified for DGU
                  </span>
                ) : (
                  <span className="font-semibold text-amber-600 dark:text-amber-400 capitalize">
                    Status: {listing.status}
                  </span>
                )}
              </div>

              <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                {listing.business_name}
              </h1>
            </div>
          </div>

          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {listing.description}
          </p>

          {/* Structured Key Attributes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-slate-100 dark:border-slate-800">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>Location</span>
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                {listing.location}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Clock3 className="w-3.5 h-3.5" />
                <span>Availability</span>
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                {listing.availability}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Price range</p>
              <p className="mt-1 font-mono text-base font-semibold text-slate-900 dark:text-white tabular-nums">
                {listing.price_range}
              </p>
            </div>
          </div>

          {/* Resident Tip / Verification Note */}
          {(listing.student_note || listing.verified_by) && (
            <div className="pt-5 border-t border-slate-100 dark:border-slate-800 space-y-2">
              {listing.student_note && (
                <div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">
                    Campus Resident Note
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {listing.student_note}
                  </p>
                </div>
              )}
              {listing.verified_by && (
                <p className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>Reviewed &amp; verified by {listing.verified_by}</span>
                </p>
              )}
            </div>
          )}
        </section>

        {/* Right Direct Connect Card */}
        <aside className="lg:col-span-4 rounded-2xl bg-[#0B1528] text-white border border-slate-800 p-6 space-y-5">
          <div>
            <p className="text-xs font-medium text-blue-300">Connect directly</p>
            <h2 className="mt-1 font-display text-xl font-bold text-white">
              Ready to reach out?
            </h2>
            <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
              Ask about availability, student pricing, or hostel gate pickup details directly.
            </p>
          </div>

          <div className="space-y-2.5">
            {listing.whatsapp && (
              <a
                href={buildWhatsAppUrl(listing.whatsapp, listing.business_name)}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message on WhatsApp</span>
              </a>
            )}

            {listing.phone && (
              <a
                href={`tel:${listing.phone}`}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>Call {formatPhoneDisplay(listing.phone)}</span>
              </a>
            )}

            {primaryPhone && (
              <button
                type="button"
                onClick={handleCopyPhone}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/16 border border-white/10 text-slate-100 text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy contact number</span>
              </button>
            )}
          </div>

          <p className="text-xs text-slate-400 pt-3 border-t border-white/10 leading-relaxed">
            Please mention you found them on CampusConnect to confirm student pricing.
          </p>
        </aside>
      </div>

      {/* Related Services */}
      {related.length > 0 && (
        <section className="pt-2 space-y-3.5">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            More in {listing.category}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {related.map((item) => (
              <button
                key={item.listing_id}
                type="button"
                onClick={() => navigate('listing-detail', { listingId: item.listing_id })}
                className="group text-left rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 p-5 transition-all"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.business_name}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" />
                </div>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  {item.description}
                </p>
                <p className="mt-3 text-xs font-mono font-medium text-slate-700 dark:text-slate-300 tabular-nums">
                  {item.price_range} · {item.location}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Suggest Update Modal */}
      <AnimatePresence>
        {reportOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setReportOpen(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              role="dialog"
              aria-modal="true"
              className="relative z-10 w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  Suggest an Update
                </h2>
                <button
                  type="button"
                  onClick={() => setReportOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={handleReportSubmit} className="p-6 space-y-4">
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Let CampusConnect operations know if hours, pricing, or phone details for{' '}
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {listing.business_name}
                  </span>{' '}
                  have changed.
                </p>
                <textarea
                  rows={4}
                  required
                  value={reportNote}
                  onChange={(e) => setReportNote(e.target.value)}
                  placeholder="e.g., New opening hours are 9 AM – 10 PM, or updated WhatsApp number…"
                  className="w-full p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600 resize-none"
                />
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setReportOpen(false)}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                  >
                    Send feedback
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
