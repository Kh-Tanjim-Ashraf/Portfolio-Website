import Button from "../../../../components/ui/Button";

export default function PostTable() {
  const posts = [
    {
      id: 1,
      title: "Building AI-Native API Pipelines with Django",
      status: "Published",
      views: "4.2K",
      comments: "14",
    },
    {
      id: 2,
      title: "Deploying Multi-tenant Architecture with Odoo",
      status: "Published",
      views: "3.1K",
      comments: "8",
    },
    {
      id: 3,
      title: "Docker Containers for Production & Low-Drama Deploys",
      status: "Published",
      views: "2.4K",
      comments: "5",
    },
    {
      id: 4,
      title: "Cloud LLM Pipelines & Microservices: Practical Lessons",
      status: "Draft",
      views: "-",
      comments: "-",
    },
    {
      id: 5,
      title: "Designing Robust REST Endpoints with Django & React",
      status: "Published",
      views: "1.8K",
      comments: "6",
    },
    {
      id: 6,
      title: "Building Boring Software That Holds Up",
      status: "Draft",
      views: "-",
      comments: "-",
    },
    {
      id: 7,
      title: "Optimizing PostgreSQL Queries for High-Traffic Django Apps",
      status: "Published",
      views: "3.6K",
      comments: "11",
    },
    {
      id: 8,
      title: "Customizing Odoo Modules Without Breaking Core Upgrades",
      status: "Published",
      views: "2.9K",
      comments: "9",
    },
    {
      id: 9,
      title: "Zero-Downtime Migrations in Production Databases",
      status: "Published",
      views: "2.9K",
      comments: "7",
    },
    {
      id: 10,
      title: "Implementing Rate Limiting & Caching with Redis in Python",
      status: "Draft",
      views: "-",
      comments: "-",
    },
    {
      id: 11,
      title: "RAG Architectures That Actually Work in Enterprise Apps",
      status: "Published",
      views: "4.8K",
      comments: "19",
    },
    {
      id: 12,
      title: "Automating CI/CD Workflows with GitHub Actions & Docker",
      status: "Draft",
      views: "-",
      comments: "-",
    },
  ];

  return (
    <div className="bg-slate-500/20 rounded-2xl">
      <div className="wrapper p-4 border border-neutral-500/30 rounded-2xl">
        <table className="table-auto bg-slate-500/30 w-full rounded-2xl">
          <thead>
            <tr className="border-b border-neutral-500/30">
              <th className="text-start pl-8 pt-6 pb-4">#</th>
              <th className="text-start pt-6 pb-4">Title</th>
              <th className="text-start pt-6 pb-4">Status</th>
              <th className="text-start pt-6 pb-4">Views</th>
              <th className="text-start pt-6 pb-4">Comments</th>
              <th className="text-end pr-8 pt-6 pb-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post, index) => (
              <tr key={index} className="border-b border-neutral-500/30">
                <td className="pl-8 py-2">{post.id}.</td>
                <td className="py-2">{post.title}</td>
                <td className="py-2">{post.status}</td>
                <td className="py-2">{post.views}</td>
                <td className="py-2">{post.comments}</td>
                <td className="pr-8 flex justify-end gap-2">
                  <span>toggle</span>
                  <span>edit</span>
                  <span>delete</span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="w-full">
              <td colSpan="5" className="px-8 py-6 text-slate-700 text-sm">
                Showing 1 to 12 of 32 posts
              </td>
              <td className="px-8 py-6">
                <div className="flex justify-end items-center gap-4">
                  <Button className="px-4 py-2 text-sm border cursor-pointer rounded-lg disabled:cursor-not-allowed border-slate-300 hover:bg-sky-800 hover:border-sky-800 hover:text-white transition-all">
                    Prev
                  </Button>
                  <Button className="px-4 py-2 text-sm border cursor-pointer rounded-lg disabled:cursor-not-allowed border-slate-300 hover:bg-sky-800 hover:border-sky-800 hover:text-white transition-all">
                    Next
                  </Button>
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
