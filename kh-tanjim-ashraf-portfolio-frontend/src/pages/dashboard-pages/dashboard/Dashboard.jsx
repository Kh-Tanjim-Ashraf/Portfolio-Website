import Header from "./sections/Header";
import StatCards from "./sections/StatCards";
import PostComment from "./sections/PostComment";

export default function Dashboard() {
  return (
    <div className="p-8 flex flex-col gap-8">
      {/* Header */}
      <Header />
      {/* Stat Cards */}
      <StatCards />
      {/* Posts & Comments */}
      <PostComment />
    </div>
  );
}
