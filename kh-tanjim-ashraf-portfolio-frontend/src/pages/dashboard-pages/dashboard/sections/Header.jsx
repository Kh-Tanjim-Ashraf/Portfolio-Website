import Button from "../../../../components/ui/Button";

export default function Header() {
  return (
    <>
      <header className="h-32 flex items-center justify-between">
        <h1 className="text-4xl font-semibold">Overview</h1>
        {/* Header Action Buttons */}
        <div className="flex justify-between gap-1">
          {/* Secondary/Utility Button */}
          <Button className="px-4 py-2 rounded-lg bg-amber-600/70">
            Refresh Data
          </Button>
          {/* Primary CTA Button */}
          <button></button>
          <Button className="px-4 py-2 rounded-lg bg-amber-600/70">
            + New Post
          </Button>
        </div>
      </header>
    </>
  );
}
