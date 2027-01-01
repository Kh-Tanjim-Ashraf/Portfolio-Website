import Button from "../../../../components/ui/Button";

export default function TopPostsByViews() {
  const topPosts = [
    {
      name: "Building AI-Native API Pipelines with Django",
      views: "4.2k",
      progress: "100",
    },
    {
      name: "Deploying Multi-tenant Architecture",
      views: "3.1k",
      progress: "80",
    },
    { name: "Docker Containers for Production", views: "2.4k", progress: "70" },
    {
      name: "Creating Trouble Dissactions with Hanks",
      views: "1.8k",
      progress: "50",
    },
    {
      name: "Customer Compatibility & Processes",
      views: "1.4k",
      progress: "40",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Heading */}
      <h2 className="font-semibold">Top 5 posts by views</h2>
      {/* Posts w/ Progress Bars */}
      <div className="flex flex-col gap-6">
        {topPosts.map((post, index) => (
          <div key={index} className="flex flex-col gap-2">
            <p className="flex justify-between">
              {post.name}
              <span>{post.views} views</span>
            </p>
            {/* Progress Bar */}
            <div
              className="w-full h-3 p-0 bg-slate-200 dark:bg-slate-800/20 rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={post.progress}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <div
                className="h-full bg-emerald-500 rounded-full transition-[width] duration-300"
                style={{ width: `${post.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      {/* Post page */}
      <div>
        <Button className="px-4 py-2 rounded-lg bg-amber-600/70">
          View Posts
        </Button>
      </div>
    </div>
  );
}
