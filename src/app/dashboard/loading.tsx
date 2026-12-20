export default function DashboardLoading() {
  return (
    <div className="animate-pulse space-y-4" aria-busy="true" aria-label="Loading page">
      <div className="flex items-center justify-between">
        <div className="h-7 w-40 rounded bg-surface-2" />
        <div className="h-9 w-32 rounded-lg bg-surface-2" />
      </div>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <div className="card h-20 p-4" />
        <div className="card h-20 p-4" />
        <div className="card h-20 p-4" />
        <div className="card h-20 p-4" />
      </div>
      <div className="card h-56 p-5" />
    </div>
  );
}
