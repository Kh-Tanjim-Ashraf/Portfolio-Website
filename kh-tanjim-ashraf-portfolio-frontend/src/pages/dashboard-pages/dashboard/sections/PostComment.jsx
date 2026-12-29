import TopPostsByViews from "./TopPostsByViews";
import PostsPerMonth from "./sub-sections/PostsPerMonth";
import RecentComments from "./sub-sections/RecentComments";

export default function PostComment() {
  return (
    <div className="grid grid-cols-2 gap-5">
      {/* Top 5 Posts by Views; */}
      <div className="border border-amber-400/60 grow rounded-4xl py-6 px-8">
        <TopPostsByViews />
      </div>
      {/* Monthly Posts Frequency & Recent Comments */}
      <div className="border border-green-400/60 grow rounded-4xl py-6 px-8 flex flex-col gap-6">
        <h2 className="font-semibold">
          Posts per month (last 6) + recent comments
        </h2>
        {/* Posts & Recent Comments */}
        <div className="grid grid-cols-2 gap-8">
          {/* Posts per Month (last 6) */}
          <PostsPerMonth />
          {/* Recent Comments */}
          <RecentComments />
        </div>
      </div>
    </div>
  );
}
