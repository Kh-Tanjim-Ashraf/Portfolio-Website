import Header from "./sections/Header";
import SearchSort from "./sections/SearchSort";
import PostTable from "./sections/PostTable";

export default function Posts() {
  return (
    <div className="p-8 flex flex-col gap-8">
      {/* Header */}
      <Header />
      {/* Search/Sort Section */}
      <SearchSort />
      {/* Post Table */}
      <PostTable />
    </div>
  );
}
