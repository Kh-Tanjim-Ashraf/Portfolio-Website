export default function Header() {
  return (
    <>
      <header className="h-32 bg-slate-500/70 flex items-center justify-between">
        <h1>Overview</h1>
        {/* Header Action Buttons */}
        <div className="flex justify-between gap-4">
          {/* Secondary/Utility Button */}
          <button>Refresh Data</button>
          {/* Primary CTA Button */}
          <button>+ New Post</button>
        </div>
      </header>
    </>
  );
}
