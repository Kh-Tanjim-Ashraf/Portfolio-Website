export default function PostsPerMonth() {
  const lastSixMonths = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return (
    <div className="flex flex-col gap-2 justify-end">
      {/* Vertical bar charts */}
      <div className="grid grid-cols-6 items-end gap-4 h-80 border-b border-gray-300">
        <div className="w-10 h-1/4 justify-self-center bg-indigo-500 rounded-t"></div>
        <div className="w-10 h-full justify-self-center bg-indigo-600 rounded-t"></div>
        <div className="w-10 h-3/4 justify-self-center bg-indigo-500 rounded-t"></div>
        <div className="w-10 h-2/4 justify-self-center bg-indigo-500 rounded-t"></div>
        <div className="w-10 h-1/4 justify-self-center bg-indigo-500 rounded-t"></div>
        <div className="w-10 h-3/4 justify-self-center bg-indigo-500 rounded-t"></div>
      </div>
      {/* Last 6 Month Names */}
      <div className="grid grid-cols-6 gap-4 text-xs text-center">
        {lastSixMonths.map((month) => (
          <span key={month} className="font-medium">
            {month}
          </span>
        ))}
      </div>
    </div>
  );
}
