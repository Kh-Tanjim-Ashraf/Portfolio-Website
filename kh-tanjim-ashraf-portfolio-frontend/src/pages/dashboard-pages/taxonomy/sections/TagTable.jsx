import Button from "../../../../components/ui/Button";

export default function TagTable() {
  const tags = [
    { id: 1, name: "Django", slug: "django" },
    { id: 2, name: "React", slug: "react" },
    { id: 3, name: "Python", slug: "python" },
    { id: 4, name: "PostgreSQL", slug: "postgresql" },
    { id: 5, name: "Docker", slug: "docker" },
    { id: 6, name: "Odoo", slug: "odoo" },
    { id: 7, name: "TypeScript", slug: "typescript" },
    { id: 8, name: "REST API", slug: "rest-api" },
    { id: 9, name: "LLM", slug: "llm" },
    { id: 10, name: "Redis", slug: "redis" },
    { id: 11, name: "Tailwind CSS", slug: "tailwind-css" },
    { id: 12, name: "FastAPI", slug: "fastapi" },
    { id: 13, name: "RAG", slug: "rag" },
    { id: 14, name: "CI/CD", slug: "ci-cd" },
    { id: 15, name: "NGINX", slug: "nginx" },
  ];

  return (
    <div className="bg-slate-500/20 rounded-2xl">
      <div className="wrapper p-4 border border-neutral-500/30 rounded-2xl">
        <table className="table-auto bg-slate-500/30 w-full rounded-2xl">
          <thead>
            <tr className="border-b border-neutral-500/30">
              <th className="text-start pl-8 pt-6 pb-4">#</th>
              <th className="text-start pt-6 pb-4">Name</th>
              <th className="text-end pr-8 pt-6 pb-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tags.map((tag, index) => (
              <tr key={index} className="border-b border-neutral-500/30">
                <td className="pl-8 pr-4 py-2">{tag.id}.</td>
                <td className="pr-4 py-2">{tag.name}</td>
                <td className="pr-8">
                  <div className="flex justify-end gap-2">
                    <span>toggle</span>
                    <span>edit</span>
                    <span>delete</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="w-full">
              <td colSpan="2" className="px-8 py-6 text-slate-700 text-sm">
                Showing 1 to 12 of 32 projects
              </td>
              <td colSpan="1" className="px-8 py-6">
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
