export function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse" aria-busy="true" aria-label="Loading dashboard">
      <div className="h-52 rounded-2xl bg-slate-200/80 dark:bg-slate-800/70" />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-28 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5"
          >
            <div className="h-3 w-24 rounded bg-slate-200 dark:bg-slate-800 mb-4" />
            <div className="h-7 w-16 rounded bg-slate-200 dark:bg-slate-800 mb-2" />
            <div className="h-3 w-32 rounded bg-slate-100 dark:bg-slate-800/60" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 h-80 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800" />
        <div className="lg:col-span-5 h-80 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800" />
      </div>
    </div>
  );
}

export function DirectoryGridSkeleton() {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 animate-pulse"
      aria-busy="true"
      aria-label="Loading directory services"
    >
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="h-52 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 flex flex-col justify-between"
        >
          <div>
            <div className="h-3 w-28 rounded bg-slate-200 dark:bg-slate-800 mb-3" />
            <div className="h-5 w-44 rounded bg-slate-200 dark:bg-slate-800 mb-2.5" />
            <div className="h-3.5 w-full rounded bg-slate-100 dark:bg-slate-800/70 mb-1.5" />
            <div className="h-3.5 w-4/5 rounded bg-slate-100 dark:bg-slate-800/70" />
          </div>
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-4 w-20 rounded bg-slate-100 dark:bg-slate-800/70" />
          </div>
        </div>
      ))}
    </div>
  );
}
