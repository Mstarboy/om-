import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Clock3,
  Loader2,
  MapPin,
  ShieldCheck,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import { useCampus } from '../services/campusStore';
import { MEDIA_ASSETS } from '../data/seedData';
import { SERVICE_CATEGORIES, ServiceCategory } from '../types/campus';
import { MediaImage } from '../components/MediaImage';
import { getCategoryIcon } from '../utils/categoryIcons';

export function SubmitServiceView() {
  const { submitService, navigate } = useCampus();

  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState<ServiceCategory>('Laundry & Dry Cleaning');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [availability, setAvailability] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [studentNote, setStudentNote] = useState('');

  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const PreviewIcon = getCategoryIcon(category);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!businessName.trim() || !description.trim() || !location.trim() || !priceRange.trim() || !availability.trim()) {
      setFormError('Please complete all required business details before submitting.');
      return;
    }

    if (!phone.trim() && !whatsapp.trim()) {
      setFormError('Add at least one contact option — Phone number or WhatsApp — so students can reach you.');
      return;
    }

    setSubmitting(true);
    try {
      const created = await submitService({
        business_name: businessName,
        category,
        description,
        location,
        price_range: priceRange,
        availability,
        phone,
        whatsapp,
        student_note: studentNote,
      });
      setSubmittedName(created.business_name);
      setBusinessName('');
      setDescription('');
      setLocation('');
      setPriceRange('');
      setAvailability('');
      setPhone('');
      setWhatsapp('');
      setStudentNote('');
    } catch {
      setFormError('Could not submit your listing. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedName) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-8 sm:p-10 text-center space-y-4"
      >
        <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Submission received for review
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
          <span className="font-semibold text-slate-900 dark:text-white">{submittedName}</span> is
          now in the CampusConnect Operations Queue. Once verified, it will appear immediately in
          the DGU Explore Directory.
        </p>

        <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate('admin')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <span>Open Admin Operations Queue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setSubmittedName(null)}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-sm font-medium transition-colors whitespace-nowrap"
          >
            Submit another service
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
          Grow with the campus
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          List your service for DGU students.
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
          Put your local laundry, tiffin, printing, stationery, repair, or ride service directly in
          front of DGU hostel and PG residents.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Card (7 cols) */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-7 space-y-6"
        >
          {formError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 px-4 py-3 text-sm text-rose-700 dark:text-rose-300"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{formError}</span>
            </div>
          )}

          {/* Section 1: Business Details */}
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Business details
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Tell students clearly what you offer and where you operate.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="business-name"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Service or business name
                </label>
                <input
                  id="business-name"
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g., FreshFold Laundry"
                  className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                />
              </div>

              <div>
                <label
                  htmlFor="service-category"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Category
                </label>
                <select
                  id="service-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ServiceCategory)}
                  className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                >
                  {SERVICE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="service-description"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Description
              </label>
              <textarea
                id="service-description"
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe pickup options, turnaround times, or student-friendly plans…"
                className="w-full p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600 resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="service-location"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Location
                </label>
                <input
                  id="service-location"
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., DGU Gate 2"
                  className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                />
              </div>

              <div>
                <label
                  htmlFor="service-price"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Price range
                </label>
                <input
                  id="service-price"
                  type="text"
                  required
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  placeholder="e.g., ₹60–₹180"
                  className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                />
              </div>

              <div>
                <label
                  htmlFor="service-hours"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Availability
                </label>
                <input
                  id="service-hours"
                  type="text"
                  required
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                  placeholder="e.g., 8 AM – 9 PM"
                  className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Contact Options */}
          <div className="pt-5 border-t border-slate-100 dark:border-slate-800 space-y-4">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                How can students reach you?
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Add one or both contact options.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="service-phone"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Phone number
                </label>
                <input
                  id="service-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                />
              </div>

              <div>
                <label
                  htmlFor="service-whatsapp"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  WhatsApp number
                </label>
                <input
                  id="service-whatsapp"
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="service-note"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Student offer or note <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <input
                id="service-note"
                type="text"
                value={studentNote}
                onChange={(e) => setStudentNote(e.target.value)}
                placeholder="e.g., 10% off monthly plans with DGU ID card"
                className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate('explore')}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{submitting ? 'Submitting…' : 'Submit for approval'}</span>
            </button>
          </div>
        </form>

        {/* Right: Live Preview + Why Approval Trust Card (5 cols) */}
        <aside className="lg:col-span-5 space-y-5">
          {/* Live Directory Card Preview */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
            <p className="text-xs font-medium text-slate-400">Live directory preview</p>

            <div>
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <PreviewIcon className="w-4 h-4" />
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {category}
                </span>
              </div>

              <h3 className="mt-3 font-display text-base font-semibold text-slate-900 dark:text-white">
                {businessName.trim() || 'Your Service Name'}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {description.trim() ||
                  'Your service description will appear here so students know exactly what you offer.'}
              </p>

              <div className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {location.trim() || 'DGU Gate / PG Lane'}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Clock3 className="w-3.5 h-3.5" />
                  {availability.trim() || '9 AM – 8 PM'}
                </span>
              </div>
            </div>

            <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-slate-400">Price range</p>
                <p className="font-mono text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                  {priceRange.trim() || '₹50–₹250'}
                </p>
              </div>
              <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
                Pending verification
              </span>
            </div>
          </div>

          {/* Why Approval? */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden">
            <div className="h-36 overflow-hidden relative">
              <MediaImage
                src={MEDIA_ASSETS.servicesHub}
                alt="Campus student plaza and neighborhood market"
                className="w-full h-full object-cover"
                fallbackLabel="DGU Campus Marketplace"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-3 left-5 text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-300" />
                <span className="font-display text-sm font-semibold">Why approval?</span>
              </div>
            </div>
            <div className="p-5 space-y-2.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              <p>
                Every service on CampusConnect is reviewed by DGU student operations to ensure
                accurate contact details, transparent student pricing, and reliable service quality.
              </p>
              <p>
                Approved listings become searchable immediately across the directory and quick-access
                shortcuts.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </motion.div>
  );
}
